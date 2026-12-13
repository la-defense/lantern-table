import {craft} from "./forge"
import {perform,tag,thrown} from "./world";
import {
  type Game,
  type Unit,
  type Cmd,
  profile,
  dist,
  note,
  roll,
  requireThat as need,
} from "./game";
import {
  type Goods,
  type Pack,
  type Deal,
  catalog,
  def,
  stock,
  newGoods,
  titleOf,
  weight,
  switchGear, light,enchants,
} from "./gear";
import { clearLine, pass, solid, idx, vision } from "./scene";
import { kitOf, contents } from "./kits";
import { landing, tossRange } from "./toss";
import { has, heal, flash, sameSide, targetable } from "./combat";
import { skillBonus } from "./hero";

const integer = (v: number, min = 0, max = 9999) =>
  Number.isSafeInteger(v) && v >= min && v <= max;
export function openChest(g: Game, u: Unit, id: string) {
  const s = stock(g),
    key = g.scene.map + "/" + id;
  const chest = s.chests?.[key];
  if (!chest) return;
  for (const v of chest.items) put(u.pack!, v);
  u.pack!.gold += chest.gold;
  delete s.chests![key];
  note(
    g,
    "system",
    u.name +
      " 收下了宝箱中的物品 · " +
      [
        ...chest.items.map((v) => titleOf(v) + " × " + v.qty),
        ...(chest.gold ? [chest.gold + " 金币"] : []),
      ].join("、"),
  );
}
const clean = (v: unknown, n: number) =>
  typeof v === "string" ? v.trim().slice(0, n) : "";
const near = (g: Game, a: Unit, b: Unit) =>
  dist(a, b) <= 5 && clearLine(g.scene, a, b);
const own = (who: string, u: Unit) => who === "DM" || u.owner === who;
function find(b: Pack, key?: string) {
  const v = b.items.find((i) => i.id === key);
  need(v, "物品已移动或不在行囊中");
  return v;
}
export function take(b: Pack, v: Goods, n: number) {
  need(!v.worn && !v.bound, "请先卸下物品并解除同调");
  need(integer(n, 1) && v.qty >= n, "物品数量不足");
  if (n === v.qty) {
    b.items.splice(b.items.indexOf(v), 1);
    return v;
  }
  v.qty -= n;
  return { ...v, id: crypto.randomUUID(), qty: n };
}
export function put(b: Pack, v: Goods) {
  const existing =
    !v.custom &&
    !v.worn &&
    !def(v).slot &&
    !kitOf(v.base) &&
    b.items.find(
      (i) =>
        !i.custom &&
        i.base === v.base &&
        i.name === v.name &&
        i.supply?.name === v.supply?.name &&
        i.qty + v.qty <= 9999,
    );
  if (existing) existing.qty += v.qty;
  else {
    need(b.items.length < 300, "物品种类过多，请先整理");
    b.items.push(v);
  }
}
function give(source: Pack, dest: Pack, key: string, n: number) {
  if (key === "gp") {
    need(integer(n, 1) && source.gold >= n, "金币不足");
    source.gold -= n;
    dest.gold += n;
  } else put(dest, take(source, find(source, key), n));
}
function describe(b: Pack, key: string, n: number) {
  need(integer(n, 1), "请选择有效数量");
  if (key === "gp") {
    need(b.gold >= n, "金币不足");
    return n + " 金币";
  }
  const v = find(b, key);
  need(!v.worn && !v.bound && v.qty >= n, "请检查数量，卸下物品并解除同调");
  return titleOf(v) + " × " + n;
}
export function inventory(g: Game, who: string, c: Cmd, u?: Unit, t?: Unit) {
  const s = stock(g),
    dm = who === "DM",
    o = c.order;
  need(o && typeof o.do === "string", "请选择物品操作");
  const op = o.do,
    key = o.key || "",
    n = o.qty ?? 1,
    price = o.price ?? 0;
  need(integer(n, 1) && integer(price), "无效的数量或金额");
  if (op === "rule") {
    need(dm && integer(c.value!, 0, 2), "仅 DM 可设置负重");
    s.rule = c.value;
    stock(g);
    return note(g, "system", "负重规则 · " + ["关闭", "标准", "严格"][s.rule!]);
  }
  if (op === "create") {
    need(dm, "仅 DM 可创建物品");
    let dest = o.where === "store" ? s : u?.pack;
    if (typeof o.where === "string" && o.where.startsWith("chest/")) {
      const chest = g.scene.items.find(
        (item) =>
          item.kind === "chest" && !item.used && "chest/" + item.id === o.where,
      );
      need(chest, "宝箱不存在或已经打开");
      dest = (s.chests ??= {})[g.scene.map + "/" + chest.id] ??= {
        gold: 0,
        items: [],
      };
    }
    need(dest, "请选择发放位置");
    if (o.base === "gp") {
      dest.gold += n;
      return;
    }
    const base = clean(o.base, 24),
      bonus = o.bonus ?? 0,
      charges = o.charges ?? 0;
    need(
      Object.hasOwn(catalog, base) &&
        integer(bonus, -3, 3) &&
        integer(charges, 0, 50),
      "请检查物品模板或加值",
    );
    need(
      n === 1 || (!catalog[base].slot && !charges && !o.bind && !kitOf(base)),
      "套组、装备、同调及充能物品必须逐件创建",
    );
    if(o.enchant)need(catalog[base].slot&&enchants.includes(o.enchant)&&(!["余烬","霜纹"].includes(o.enchant)||catalog[base].die),"攻击附魔需要武器，抗性附魔需要可穿戴装备")
    const v = newGoods(base, clean(o.name, 36) || base, n);
    Object.assign(v, {
      custom: true,
      enchant: catalog[base].slot&&enchants.includes(o.enchant)?o.enchant:"",
      desc: clean(o.desc, 250),
      rarity: clean(o.rarity, 10),
      secret: clean(o.secret, 180),
      bind: !!o.bind,
      unknown: !!o.unknown,
      bonus,
      max: charges,
      charges,
    });
    craft(g,v,o,u)
    put(dest, v);
    return;
  }
  if (op === "answer" || op === "cancel") {
    const d = s.deals.find((x) => x.id === key);
    need(d, "这次交互已经处理");
    const a = g.units.find((x) => x.id === d.from),
      b = g.units.find((x) => x.id === d.to);
    need(
      dm ||
        (op === "cancel" &&
          (a?.owner === who || (d.kind === "trade" && b?.owner === who))) ||
        (d.kind === "trade" && b?.owner === who),
      "无权处理",
    );
    s.deals = s.deals.filter((x) => x !== d);
    if (op === "cancel") return;
    need(
      a && b && near(g, a, b) && a.hp && !g.round,
      "交互条件已变化，请取消后重试",
    );
    const from = d.kind === "steal" ? b : a,
      to = from === a ? b : a;
    if (d.kind === "steal" && c.text) {
      d.key = c.text;
      d.qty = 1;
    }
    const label = describe(from.pack!, d.key, d.qty);
    need(b.pack!.gold >= d.price, "买方金币不足");
    give(from.pack!, to.pack!, d.key, d.qty);
    b.pack!.gold -= d.price;
    a.pack!.gold += d.price;
    if (d.kind === "trade")
      note(
        g,
        "system",
        a.name +
          " 与 " +
          b.name +
          " 完成交易 · " +
          label +
          " / " +
          d.price +
          " 金币",
      );
    else
      s.history = [
        a.name +
          (d.kind === "plant" ? " 暗放给 " : " 偷取自 ") +
          b.name +
          " · " +
          label,
        ...s.history,
      ].slice(0, 25);
    return;
  }
  need(u && u.pack && own(who, u), "请先选中自己的角色");
  const b = u.pack;
  if (t && !dm && t.k >= 4 && g.scene.hidden.includes(idx(t)))
    throw Error("无法接触该目标");
  const log = (text: string) => note(g, "system", u.name + " · " + text);
  if(op==="recharge"){
    need(dm&&!g.round,"仅 DM 可在探索时补充充能")
    const v=find(o.where==="store"?s:b,key)
    need(v.magic&&v.max,"请选择工坊遗物")
    v.charges=v.max
    return log("充能已补满")
  }
  if (op === "identify") {
    need(dm, "请由 DM 裁定鉴定");
    const v = find(o.where === "store" ? s : b, key);
    v.unknown = false;
    return log("鉴定出「" + v.name + "」");
  }
  need((u.hp && !has(g, u, "麻痹")) || (dm && !g.round), "当前无法行动");
  if (g.round)
    need(
      g.current === u.id &&
        g.turn === c.turn &&
        [
          "equip","offhand","unequipOff",
          "drink",
          "charge",
          "throw",
          "use",
          "extract","pick","pickAll",
          "loot",
          "lootAll",
        ].includes(op),
      "战斗中只能在自己回合切换主手、使用物品、投掷或搜身",
    );
  const paid =
    !!g.round && ["throw", "use", "extract", "loot", "lootAll", "pick", "pickAll"].includes(op);
  if (paid) need(g.action, "本回合动作已用");
  if (op === "use" || op === "extract") {
    const v = find(b, key);
    need(!v.unknown && (!v.bind || v.bound), "请先鉴定或同调");
    if(op==="use" && tag(v.supply?.name||contents(v)?.[o.index!]?.name||v.base)){
      need(n===1&&u.hp,"每次只能使用一件")
      const i=contents(v)?o.index:undefined
      if(i!==undefined)need(integer(i)&&contents(v)?.[i]?.left,"该物品已经用完")
      if(paid)g.action=false
      return perform(g,u,{v,b,i},{...c,name:"use"})
    }
    if (v.supply) {
      need(op === "use" && v.supply.use, "这件物品可以重复使用");
      take(b, v, n);
      if (paid) g.action = false;
      return log("消耗 " + v.name + " × " + n);
    }
    const parts = contents(v);
    need(parts && integer(o.index!, 0, parts.length - 1), "请选择套组内的物品");
    const part = parts[o.index!];
    need(part.left >= n, "套组中剩余数量不足");
    need(op === "extract" || part.use, "这件物品可以取出重复使用");
    // Older inventories could stack unopened packs. Split the opened copy first.
    if (v.qty > 1) {
      need(b.items.length < 300, "请先整理行囊");
      b.items.push({ ...v, id: crypto.randomUUID(), qty: v.qty - 1 });
      v.qty = 1;
    }
    if (op === "extract") {
      const { name, lbs, use } = part;
      put(b, {
        ...newGoods("杂物", name, n),
        supply: { name, lbs, use, count: 1 },
      });
    }
    const entry = ((v.parts ??= {})[part.index] ??= { used: 0, out: 0 });
    if (op === "extract") entry.out += n;
    else entry.used += n;
    if (paid) g.action = false;
    return log(
      titleOf(v) +
        " · " +
        (op === "extract" ? "取出" : "消耗") +
        part.name +
        " × " +
        n,
    );
  }
  if (op === "throw") {
    const v = find(b, key);
    need(v.qty >= n, "物品数量不足");
    const p = { x: c.x!, y: c.y! },
      range = tossRange(u, v, n);
    need(range > 0, "物品太重，无法投掷");
    need(
      dist(u, p) > 0 && s.drops.length < 200,
      "请选择其他格子或清理地面物品",
    );
    const why = landing(
      g,
      u,
      p,
      range,
      !dm && g.scene.fog ? new Set(vision(g)) : undefined,
    );
    need(!why, why);
    need(u.hp&&n===1,"每次投掷一件物品")
    if(paid)g.action=false
    return thrown(g,u,take(b,v,1),p,c)
  }
  if (op === "equip" || op==="offhand"||op==="unequipOff") {
    const v = find(b, key),
      slot = def(v).slot;
    need(slot && u.k < 4, "此物品无法穿戴");
    if(op==="unequipOff")need(v.worn==="副手"&&light(v),"请选择副手武器")
    if(op==="offhand")need(light(v),"副手请选择轻型近战武器")
    if (g.round) {
      need(
        slot === "主手" && !b.items.some(i=>i.worn==="副手"&&def(i).ac&&(op==="offhand"||def(v).both)) &&
          !(op==="offhand"&&b.items.some(i=>i.worn==="主手"&&def(i).both)),
        "战斗中只能切换主手，无法同时卸盾",
      );
      need(b.swap !== g.turn, "本回合已经更换过武器");
      b.swap = g.turn;
    }
    if (slot === "防具" || slot === "副手") u.armorOff = false;
    if(op==="unequipOff")delete v.worn
    else if(op==="offhand"){
      for(const i of b.items)if(i.worn==="副手"||i.worn==="主手"&&def(i).both)delete i.worn
      v.worn="副手"
    }else {
      const wasFar=b.items.some(i=>i.worn==="主手"&&def(i).range)
      switchGear(b,v)
      const partner=b.items.find(i=>i.id===b.partner&&!i.worn)
      if(wasFar&&v.worn==="主手"&&light(v)&&light(partner)&&!b.items.some(i=>i.worn==="副手"))partner!.worn="副手"
    }
    delete u.combo
    return log((v.worn ? "装备" : "卸下") + "「" + titleOf(v) + "」");
  }
  if (op === "bind") {
    const v = find(b, key);
    need(v.bind && !v.unknown, "请先鉴定需要同调的物品");
    need(
      v.bound || b.items.filter((i) => i.bound).length < 3,
      "最多同调三件物品",
    );
    v.bound = !v.bound;
    return log((v.bound ? "完成同调" : "解除同调") + " · " + titleOf(v));
  }
  if (op === "charge" || op === "drink") {
    need(!g.round || g.action, "本回合动作已用");
    const v = find(b, key);
    need(!v.unknown && (!v.bind || v.bound), "请先鉴定或同调");
    if (op === "charge") {
      need(!v.magic,"请通过遗物能力栏发动")
      need(v.charges, "充能不足");
      v.charges--;
      log(
        "使用「" +
          titleOf(v) +
          "」 · 剩余 " +
          v.charges +
          " 次，效果由 DM 裁定",
      );
    } else {
      need(
        v.base === "治疗药水" &&
          t &&
          targetable(t) &&
          near(g, u, t) &&
          t.hp < profile(t).hp,
        "请选择 5 尺内受伤的生物",
      );
      need(sameSide(u, t) || c.confirm === t.id, "请确认治疗敌方");
      take(b, v, 1);
      const total = heal(t, roll(4) + roll(4) + 2);
      flash(g, [idx(t)], "治疗药水", "heal", u, t, "治愈");
      log("使用「" + titleOf(v) + "」 · " + t.name + " 恢复 " + total + " HP");
    }
    if (g.round) g.action = false;
    return;
  }
  if(op==="pick"||op==="pickAll"){
    const drops=s.drops.filter(d=>d.map===g.scene.map&&(op==="pick"?d.goods.id===key:d.x===c.x&&d.y===c.y))
    need(u.hp&&drops.length&&drops.every(d=>dist(u,d)<=5&&clearLine(g.scene,u,d)&&!g.scene.hidden.includes(idx(d))&&(dm||vision(g).includes(idx(d)))),"请靠近地上的物品")
    for(const d of drops)put(o.where==="store"&&!g.round?s:b,d.goods)
    s.drops=s.drops.filter(d=>!drops.includes(d))
    if(paid)g.action=false
    return log("拾取 "+drops.map(d=>titleOf(d.goods)).join("、"))
  }
  if (op === "drop") {
    const p = { x: c.x ?? u.x, y: c.y ?? u.y };
    need(
      Number.isInteger(p.x) &&
        Number.isInteger(p.y) &&
        pass(g.scene, p) &&
        !solid(g.scene, p) &&
        dist(u, p) <= 5 &&
        clearLine(g.scene, u, p) &&
        s.drops.length < 200,
      "请选择周围 5 尺内的可通行格子",
    );
    const goods = take(b, find(b, key), n);
    s.drops.push({ ...p, map: g.scene.map, goods });
    return log("放下 " + titleOf(goods) + " × " + n);
  }
  if (op === "deposit" || op === "withdraw") {
    const src = op === "deposit" ? b : s,
      label = describe(src, key, n);
    give(src, src === s ? b : s, key, n);
    return log((src === s ? "取出 " : "存入 ") + label);
  }
  need(
    t && t !== u && t.pack && near(g, u, t),
    "请靠近至 5 尺内并保持视线畅通",
  );
  if (op === "loot" || op === "lootAll") {
    need(!t.hp, "对方仍然清醒，请尝试巧手");
    need(u.hp && !has(g, u, "麻痹"), "当前无法搜身");
    const all = op === "lootAll";
    const coins = all ? t.pack.gold : key === "gp" ? n : 0;
    const goods = all ? t.pack.items : key === "gp" ? [] : [find(t.pack, key)];
    need(goods.length || coins, "没有可拾取的物品");
    need(coins <= t.pack.gold, "金币不足");
    // Stage the whole transfer, including stack merges, before either inventory changes.
    const toStore = o.where === "store" && !g.round;
    const source = structuredClone(t.pack),
      dest = structuredClone(toStore ? { items: s.items, gold: s.gold } : b);
    const list: string[] = [];
    for (const item of goods) {
      const current = find(source, item.id);
      delete current.worn;
      delete current.bound;
      const qty = all ? current.qty : n;
      put(dest, take(source, current, qty));
      list.push(titleOf(current) + " × " + qty);
    }
    if (coins) {
      source.gold -= coins;
      dest.gold += coins;
      list.push(coins + " 金币");
    }
    t.pack = source;
    if (toStore) {
      s.items = dest.items;
      s.gold = dest.gold;
    } else u.pack = dest;
    if (paid) g.action = false;
    return log(
      (toStore ? "搜身并存入仓库 · " : "搜身 · ") +
        t.name +
        " · " +
        list.join("、").slice(0, 160),
    );
  }
  if (op === "give") {
    const label = describe(b, key, n);
    give(b, t.pack, key, n);
    return log("交给 " + t.name + " · " + label);
  }
  need(op === "steal" || op === "plant" || op === "trade", "未知的行囊操作");
  need(
    !s.deals.some((d) => d.from === u.id && d.kind === op) &&
      s.deals.length < 50,
    "请先处理已有的同类请求",
  );
  const d: Deal = {
    id: crypto.randomUUID(),
    kind: op,
    from: u.id,
    to: t.id,
    key,
    qty: n,
    price: op === "trade" ? price : 0,
    label: op === "steal" ? "由 DM 选择物品" : describe(b, key, n),
  };
  if (op !== "trade") {
    d.roll = roll(20) + skillBonus(u, 2, profile(u).stats);
    d.dc = t.hp ? 10 + skillBonus(t, 12, profile(t).stats) : 0;
  } else
    note(g, "system", u.name + " 向 " + t.name + " 发起交易 · 请打开行囊确认");
  s.deals.push(d);
}
function visible(v: Goods): Goods {
  if (v.unknown)
    return {
      id: v.id,
      base: v.base,
      name: titleOf(v),
      qty: v.qty,
      worn: v.worn,
      unknown: true,
    };
  const { secret, ...rest } = v;
  return rest;
}
export function publicBags(g: Game, who: string, lit: number[]) {
  const s = g.store;
  if (!s) return g;
  const ids = new Set(g.units.filter((t) => t.owner === who).map((t) => t.id));
  return {
    ...g,
    patterns:undefined,
    units: g.units.map((t) => {
      const b = t.pack;
      if (!b) return t;
      const open =
        ids.has(t.id) ||
        (!t.hp && g.units.some((a) => ids.has(a.id) && near(g, a, t)));
      return {
        ...t,
        epitaph:undefined,
        pack: {
          ...b,
          gold: open ? b.gold : 0,
          burden: open ? undefined : weight(b),
          items: b.items.filter((v) => open || v.worn).map(visible),
        },
      };
    }),
    store: {
      ...s,
      chests: undefined,
      history: [],
      items: s.items.map(visible),
      deals: s.deals.filter(
        (d) => ids.has(d.from) || (d.kind === "trade" && ids.has(d.to)),
      ),
      drops: s.drops
        .filter((d) => d.map === g.scene.map && lit.includes(idx(d)))
        .map((d) => ({
          ...d,
          origin:
            d.origin && lit.includes(idx(d.origin)) ? d.origin : undefined,
          goods: visible(d.goods),
        })),
    },
  };
}



