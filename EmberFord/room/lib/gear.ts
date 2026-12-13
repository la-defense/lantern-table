import { kitOf, kitBases, kitWeight, type Supply } from "./kits";
import type { Game, Unit, Pos } from "./game";
import { mod, races, backgrounds } from "./phb";
import { loadout, role, level, style, relics } from "./hero";

export const places = [
  "主手",
  "副手",
  "防具",
  "头部",
  "足部",
  "披风",
  "饰品",
  "戒指",
] as const;
export type Place = (typeof places)[number];
type Base = {
  slot?: Place;
  weight: number;
  die?: number;
  range?: number;
  fine?: boolean;
  both?: boolean;
  versatile?: number;
  ac?: number;
  cap?: number;
  str?: number;
  noisy?: boolean;
  focus?: boolean;
};
const weapon = (
  weight: number,
  die: number,
  extra: Partial<Base> = {},
): Base => ({ weight, die, slot: "主手", ...extra });
export const catalog: Record<string, Base> = {
  长剑: weapon(3, 8, { versatile: 10 }),
  刺剑: weapon(2, 8, { fine: true }),
  短剑: weapon(2, 6, { fine: true }),
  弯刀: weapon(3, 6, { fine: true }),
  匕首: weapon(1, 4, { fine: true }),
  手斧: weapon(2, 6),
  硬头锤: weapon(4, 6),
  长棍: weapon(4, 6, { versatile: 8 }),
  巨锤: weapon(10,6,{both:true}),
  箭矢: {weight:.05},
  巨斧: weapon(7, 12, { both: true }),
  巨剑: weapon(6, 6, { both: true }),
  短弓: weapon(2, 6, { range: 80, both: true }),
  长弓: weapon(2, 8, { range: 150, both: true }),
  飞镖: weapon(0.25, 4, { range: 20, fine: true }),
  奥术法器: { slot: "主手", weight: 1, focus: true },
  盾牌: { weight: 6, slot: "副手", ac: 2 },
  木盾: { weight: 6, slot: "副手", ac: 2 },
  皮甲: { weight: 10, slot: "防具", ac: 11 },
  鳞甲: { weight: 45, slot: "防具", ac: 14, cap: 2, noisy: true },
  链甲: { weight: 55, slot: "防具", ac: 16, cap: 0, str: 13, noisy: true },
  板甲: { weight: 65, slot: "防具", ac: 18, cap: 0, str: 15, noisy: true },
  靴子:{slot:"足部",weight:2},
  头盔: { slot: "头部", weight: 2 },
  披风: { slot: "披风", weight: 1 },
  护符: { slot: "饰品", weight: 0 },
  戒指: { slot: "戒指", weight: 0 },
  治疗药水: { weight: 0.5 },
  法术书: { weight: 3 },
  ...kitBases,
  箭袋: { weight: 1 },
  杂物: { weight: 1 },
  "口粮（1 日）":{weight:2}, "水袋（盛满）":{weight:5}, 空水袋:{weight:1}, 火把:{weight:1}, 火绒盒:{weight:1}, 铺盖卷:{weight:7},
  "麻绳（50 尺）":{weight:10}, "灯油（1 瓶）":{weight:1}, "滚珠袋（1,000 颗）":{weight:2}, 盗贼工具:{weight:1},
};
export type Goods = {
  magic?:import("./forge").Magic;
  anchor?:import("./forge").Mark;
  id: string;
  base: string;
  name: string;
  qty: number;
  parts?: Record<number, { used: number; out: number }>;
  supply?: Supply;
  worn?: Place;
  bonus?: number;
  rarity?: string;
  desc?: string;
  secret?: string;
  unknown?: boolean;
  bind?: boolean;
  bound?: boolean;
  charges?: number;
  max?: number;
  custom?: boolean;
  enchant?:string;
};
export type Pack = {
  ammoReady?:boolean;
  spent?:number;
  melee?:string;
  ranged?:string;
  partner?:string;
  kitsReady?: boolean;
  items: Goods[];
  gold: number;
  swap?: number;
  rule?: number;
  burden?: number;
};
export type Drop = Pos & {
  map: string;
  goods: Goods;
  origin?: Pos;
  flight?: string;
};
export type Deal = {
  id: string;
  from: string;
  to: string;
  key: string;
  qty: number;
  price: number;
  kind: "trade" | "steal" | "plant";
  roll?: number;
  dc?: number;
  label: string;
};
export type Stores = Pack & {
  chests?: Record<string, Pack>;
  drops: Drop[];
  deals: Deal[];
  rewards: Record<string, number>;
  history: string[];
};
export type Order = {
  magic?:import("./forge").Magic;
  archive?:boolean;
  ready?:boolean;
  enchant?:string;
  do: string;
  index?: number;
  key?: string;
  qty?: number;
  price?: number;
  where?: string;
  name?: string;
  base?: string;
  desc?: string;
  secret?: string;
  rarity?: string;
  bonus?: number;
  unknown?: boolean;
  bind?: boolean;
  charges?: number;
};
export const def = (v: Goods) =>
  Object.hasOwn(catalog, v.base) ? catalog[v.base] : catalog.杂物;
export const titleOf = (v: Goods) => (v.unknown ? "未鉴定的" + v.base : v.name);
export const unitWeight = (v: Goods) =>
  kitOf(v.base) ? kitWeight(v) : (v.supply?.lbs ?? def(v).weight);
export const weight = (b: Pack) =>
  b.burden ??
  Math.round(
    (b.gold / 50 + b.items.reduce((n, v) => n + unitWeight(v) * v.qty, 0)) *
      100,
  ) / 100;
export const worn = (u: Unit, slot: Place) =>
  u.pack?.items.find((v) => v.worn === slot);
export const activeBonus = (v?: Goods) =>
  v && !v.unknown && (!v.bind || v.bound) ? v.bonus || 0 : 0;
export function noisy(u: Unit) {
  const armor = worn(u, "防具");
  return !!(!u.armorOff && armor && def(armor).noisy);
}
export function penalty(b: Pack, str: number) {
  if (b.rule === 0) return 0;
  const w = weight(b);
  return w > str * 15
    ? 100
    : b.rule === 2
      ? w > str * 10
        ? 20
        : w > str * 5
          ? 10
          : 0
      : 0;
}
export function starter(u: Unit): Pack {
  const b: Pack = { items: [], gold: u.card ? backgrounds[u.card.bg].gold : 0 };
  const list =
    u.k === 5
      ? []
      : u.k === 4
        ? ["弯刀", "短弓"]
        : loadout(u).replace("两把短剑", "短剑、短剑").split("、");
  const j = role(u),
    st = style(u);
  // Keep the preset cleric's original AC 18 with a shield.
  if (j === 3 && !u.card) list[0] = "链甲";
  if (j === 9 && ["对决", "双武器战斗"].includes(st))
    list.unshift(...list.splice(list.indexOf("短剑"), 1));
  const preferred =
    j === 1 || j === 10 || j === 11 ? "奥术法器" : j === 7 ? "短剑" : undefined;
  for (const name of list) {
    const base = Object.hasOwn(catalog, name) ? name : "杂物",
      spec = catalog[base],
      slot = spec.slot;
    const v: Goods = {
      base,
      name,
      id: u.id + "-" + b.items.length,
      qty: name === "飞镖" ? 10 : 1,
    };
    if (
      u.k < 4 &&
      slot &&
      !b.items.some((x) => x.worn === slot) &&
      !(slot === "主手" && preferred && name !== preferred) &&
      !(slot === "副手" && ["双武器战斗", "巨武器战斗"].includes(st))
    )
      v.worn = slot;
    b.items.push(v);
  }
  if(st==="双武器战斗"&&u.k<4){
    const other=b.items.find(i=>!i.worn&&light(i))
    if(other)other.worn="副手"
  }
  if(j===2&&u.k<4&&!list.includes("盗贼工具"))b.items.push(newGoods("盗贼工具"));
  b.kitsReady = true;
  if (u.k === 4) b.gold = 3;
  return b;
}
export const newGoods = (base: string, name = base, qty = 1): Goods => ({
  base,
  name,
  qty,
  id: crypto.randomUUID(),
});
export function stock(g: Game) {
  const s = (g.store ??= {
    items: [],
    gold: 0,
    drops: [],
    deals: [],
    rule: 1,
    rewards: {},
    history: [],
  } as Stores);
  for (const u of g.units) {
    if (!u.pack) {
      u.pack = starter(u);
      if (g.practice && u.k < 4) {
        u.pack.gold = 25;
        u.pack.items.push({
          ...newGoods("治疗药水", "治疗药水", 2),
          id: u.id + "-pot",
        });
      }
    }
    // Older class templates omitted these packs. Grant once, never refill spent packs.
    if (!u.pack.kitsReady) {
      if ([2, 3, 6, 8].includes(role(u))) {
        const base = loadout(u)
          .split("、")
          .find((n) => kitOf(n));
        if (base && !u.pack.items.some((v) => v.base === base))
          u.pack.items.push({ ...newGoods(base), id: u.id + "-kit" });
      }
      u.pack.kitsReady = true;
    }
    if(!u.pack.ammoReady){
      u.pack.ammoReady=true
      if(u.pack.items.some(v=>bow(v.base))&&!u.pack.items.some(v=>v.base==="箭矢"))
        u.pack.items.push(newGoods("箭矢","箭矢",20))
    }
    u.pack.rule = s.rule;
  }
  const counts = new Map<string, number>();
  for (const label of g.loot) {
    if (relics.some((r) => label.includes(r.key))) continue;
    const key = "$" + label,
      n = (counts.get(label) || 0) + 1;
    counts.set(label, n);
    if ((s.rewards[key] || 0) >= n) continue;
    s.rewards[key] = n;
    const item = newGoods(
      Object.hasOwn(catalog, label) ? label : "杂物",
      label,
    );
    item.id = "loot-" + Object.keys(s.rewards).indexOf(key) + "-" + n;
    s.items.push(item);
  }
  return s;
}
export function trained(u: Unit, base: string) {
  const j = role(u);
  if ([0, 4, 8, 9].includes(j)) return true;
  if (["匕首", "飞镖", "长棍"].includes(base)) return true;
  if(u.card && [3,4].includes(u.card.race)&&["长剑","短剑","短弓","长弓"].includes(base))return true
  if(u.card && [1,2].includes(u.card.race)&&base==="手斧")return true
  if ([1, 10].includes(j)) return false;
  if (["手斧", "硬头锤", "短弓"].includes(base)) return true;
  if ([2, 5].includes(j) && ["短剑", "长剑", "刺剑"].includes(base))
    return true;
  if ((base === "短剑" && j === 7) || (base === "弯刀" && j === 6)) return true;
  return (
    !!u.card &&
    [3, 4].includes(u.card.race) &&
    ["长剑", "短剑", "长弓", "短弓"].includes(base)
  );
}
export function equipped<
  T extends {
    ac: number;
    speed: number;
    attack: string;
    range: number;
    die: number;
    hit: number;
    plus: number;
    stats: number[];
  },
>(u: Unit, k: T) {
  if (!u.pack || u.k >= 4) return k;
  const j = role(u),
    st = style(u),
    [str, dex, con, , wis] = k.stats.map(mod);
  const weapon = worn(u, "主手"),
    shell = !u.armorOff ? worn(u, "防具") : undefined,
    guard = worn(u,"副手") && (!u.armorOff || !def(worn(u,"副手")!).ac) ? worn(u,"副手") : undefined;
  const a = shell && def(shell),
    shield = guard ? def(guard).ac || 0 : 0;
  const unarmored =
    j === 4
      ? con
      : j === 7 && !guard
        ? wis
        : j === 10 && u.card?.branch === 0
          ? 3
          : 0;
  k.ac =
    (a
      ? (a.ac || 10) +
        (a.cap === 0 ? 0 : Math.min(dex, a.cap ?? 10)) +
        (st === "防御" ? 1 : 0)
      : 10 + dex + unarmored) + shield;
  for (const v of u.pack.items)
    if (
      v.worn &&
      v.worn !== "主手" && !(v.worn==="副手"&&def(v).die) &&
      (!u.armorOff || !["防具", "副手"].includes(v.worn))
    )
      k.ac += activeBonus(v);
  k.speed = u.card ? races[u.card.race].speed : k.speed;
  if (j === 7 && level(u) >= 2 && !a && !guard) k.speed += 10;
  if (
    a?.str &&
    u.pack.rule !== 2 &&
    k.stats[0] < a.str &&
    (!u.card || races[u.card.race].group !== "矮人")
  )
    k.speed -= 10;
  k.speed = Math.max(0, k.speed - penalty(u.pack, k.stats[0]));
  const m = weapon && def(weapon);
  if (m?.focus && [1, 10, 11].includes(j)) {
    k.hit += activeBonus(weapon);
    return k;
  }
  if (!weapon || !m?.die) {
    k.attack = "徒手打击";
    k.range = 5;
    k.die = j === 7 ? 4 : 0;
    const v = j === 7 ? Math.max(str, dex) : str;
    k.hit = 2 + v;
    k.plus = v + (k.die ? 0 : 1);
    return k;
  }
  const modif = m.fine ? Math.max(str, dex) : m.range ? dex : str;
  k.attack = weapon.base;
  k.range = m.range || 5;
  k.die = m.versatile && !guard ? m.versatile : m.die;
  k.hit =
    modif +
    (trained(u, weapon.base) ? 2 : 0) +
    (st === "箭术" && m.range ? 2 : 0) +
    activeBonus(weapon);
  k.plus =
    modif +
    (st === "对决" && !defenderBlade(u) && !m.range && !m.both && (!m.versatile || guard) ? 2 : 0) +
    activeBonus(weapon);
  return k;
}
export function switchGear(b: Pack, item: Goods) {
  const slot = def(item).slot;
  if (!slot) return;
  if (item.worn===slot) {
    delete item.worn;
    return;
  }
  if(slot==="主手"){
    const prev=b.items.find(i=>i.worn==="主手")
    if(prev)b[def(prev).range?"ranged":"melee"]=prev.id
    if(def(item).both)b.partner=b.items.find(i=>i.worn==="副手"&&def(i).die)?.id
  }
  for (const v of b.items)
    if (
      v.worn === slot ||
      (slot === "主手" && def(item).both && v.worn === "副手") ||
      (slot === "副手" && v.worn === "主手" && def(v).both)
    )
      delete v.worn;
  item.worn = slot;
}



export const bow=(base:string)=>["长弓","短弓"].includes(base)
export const light=(v?:Goods)=>!!v&&["短剑","弯刀","匕首","手斧"].includes(v.base)
export const defenderBlade=(u:Unit)=>!!worn(u,"副手")&&!!def(worn(u,"副手")!).die
export function ammo(u:Unit){
  return u.pack?.items.reduce((s,i)=>s+(i.base==="箭矢"&&!i.unknown&&(!i.bind||i.bound)?i.qty:0),0)||0
}
export function swapTo(u:Unit){
  if(!u.pack||u.k>=4)return
  const b=u.pack,main=worn(u,"主手"),far=!!(main&&def(main).range)
  const candidates=b.items.filter(v=>!v.worn&&def(v).die&&!!def(v).range!==far)
  return candidates.find(v=>v.id===(far?b.melee:b.ranged))||candidates[0]
}
export function armorIssue(u:Unit){
  if(u.armorOff||u.k>=4)return ""
  const j=role(u),a=worn(u,"防具"),off=worn(u,"副手")
  const heavy=j===0||j===8||(j===3&&(!u.card||u.card.branch===0))
  const medium=heavy||[3,4,6,9].includes(j)
  if(off&&def(off).ac&&!medium)return "不熟练盾牌"
  if(!a)return ""
  const tier=def(a).cap===0?3:def(a).cap===2?2:1
  const trained=heavy?3:medium||u.card?.race===2?2:[2,5,11].includes(j)?1:0
  return trained<tier?"不熟练"+a.base:""
}
export const enchants=["","余烬","霜纹","避火","守雷","护体"]
export function power(i?:Goods){
  return i?.worn&&!i.unknown&&(!i.bind||i.bound)?i.enchant:""
}

