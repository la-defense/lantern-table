import { type Game, type Unit, profile, signed, dist } from "./game";
import { level, role, slots, spellbook } from "./hero";
import {
  has,
  dying,
  targetable,
  prepared,
  shieldRank,
  attackChance,
} from "./combat";
import { library, costError, rangePreview } from "./spells";
import { clearLine } from "./scene";

import {bow,ammo,worn,light,swapTo,armorIssue,trained,titleOf} from "./gear"
import {canOff,attackInfo,cannotCast,typeOf} from "./arsenal"
type Cost = "动作" | "附赠" | "反应" | "移动" | "自由";
export type Choice = {
  key: string;
  name: string;
  icon: string;
  tone: string;
  cost: Cost;
  desc: string;
  why?: string;
  mode?: string;
  value?: number;
  rank?: number;
  dm?: boolean;
  focus?: boolean;
};
const spellsTone: Record<string, string> = {
  魔法飞弹: "violet",
  护盾术: "ice",
  燃烧之手: "fire",
  粉碎音波: "sky",
  疗伤术: "life",
  治愈真言: "life",
  虔诚护盾: "sun",
  妖火: "violet",
  人类定身术: "rose",
  龙息: "ice",
};
export function barChoices(g: Game, u: Unit, who: string) {
  const k = profile(u),
    j = role(u),
    l = level(u),
    own = who === "DM" || u.owner === who;
  const list: Choice[] = [];
  const idle = g.pending
    ? "等待反应结算"
    : !own
      ? "由该角色的操作者决定"
      : !u.hp
        ? "倒下时无法行动"
        : has(g, u, "麻痹")
          ? "麻痹中，无法行动"
          : "";
  function add(
    key: string,
    name: string,
    icon: string,
    tone: string,
    cost: Cost,
    desc: string,
    why = "",
    mode?: string,
    more: Partial<Choice> = {},
  ) {
    const missing =
      !g.round ? "" : cost === "反应"
        ? u.reacted
          ? "本轮反应已用"
          : ""
        : cost === "自由"
          ? ""
          : u.id !== g.current
            ? "还未轮到该角色"
            : cost === "动作" && !g.action
              ? "本回合动作已用"
              : cost === "附赠" && !g.bonus
                ? "附赠动作已用"
                : "";
    list.push({
      key,
      name,
      icon,
      tone,
      cost,
      desc,
      why: idle || missing || why,
      mode,
      ...more,
    });
  }
  const sc = ["火焰箭", "魔能爆"].includes(k.attack);
  add(
    "attack",
    k.attack,
    sc ? "bolt" : k.range > 5 ? "bow" : "sword",
    sc ? "fire" : "sun",
    "动作",
    (sc ? "戏法" : "攻击") +
      " · " +
      k.range +
      " 尺 · 命中 " +
      signed(k.hit) +
      " · " +
      (u.k === 5 || ["巨剑","巨锤"].includes(k.attack) ? "2" : "1") +
      "d" +
      k.die +
      (k.plus ? signed(k.plus) : "") +
      " "+typeOf(k.attack)+(bow(k.attack)?" · 余 "+ammo(u)+" 支箭":"")+
      (armorIssue(u)?" · "+armorIssue(u)+"，攻击劣势":!sc&&u.k<4&&worn(u,"主手")&&!trained(u,k.attack)?" · 不熟练，无熟练加值":"")+"。可瞄准角色、物件或空地。",
    sc?cannotCast(g,u):bow(k.attack)&&!ammo(u)?"没有可用箭矢":"",
    "attack",
  );
  add("bag", "行囊", "bag", "gold", "自由", "查看背包、切换主手与使用物品。");
  const potions = u.pack?.items
    .filter((v) => v.base === "治疗药水" && !v.unknown && (!v.bind || v.bound))
    .reduce((n, v) => n + v.qty, 0);
  if (potions)
    add(
      "potion",
      "药水 ×" + potions,
      "potion",
      "life",
      "动作",
      "选择自己或 5 尺内的伤者，恢复 2d4+2 HP。",
    );
  add(
    "dash",
    "疾走",
    "dash",
    "gold",
    "动作",
    "本回合额外获得 " + k.speed + " 尺移动距离。",
  );
  add(
    "dodge",
    "闪避",
    "dodge",
    "gold",
    "动作",
    "攻击者对你的攻击具有劣势，敏捷豁免具有优势，持续到自己下回合开始。",
  );
  add(
    "disengage",
    "撤离",
    "disengage",
    "gold",
    "动作",
    "本回合移动不会引发借机攻击。",
    g.disengaged ? "已经撤离" : "",
  );
  if (u.k < 4) {
    const down = g.units.filter((t) => t !== u && dying(t));
    add(
      "aid",
      "救助",
      "aid",
      "life",
      "动作",
      "选择 5 尺内的濒死队友。医药检定 DC 10，成功则伤势稳定。",
      !down.length
        ? "目前没有濒死队友"
        : !down.some((t) => dist(u, t) <= 5 && clearLine(g.scene, u, t))
          ? "先靠近濒死队友至 5 尺内"
          : "",
      "aid",
    );
  }
  if (has(g, u, "倒地"))
    add(
      "stand",
      "起身",
      "stand",
      "gold",
      "移动",
      "花费一半速度起身，解除倒地。",
      g.move < Math.floor(k.speed / 2) ? "剩余移动距离不足" : "",
    );
  if (j === 0) {
    add(
      "wind",
      "回气",
      "wind",
      "life",
      "附赠",
      "恢复 1d10+" + l + " HP，短休恢复。",
      !u.wind ? "已用完，请短休" : u.hp >= k.hp ? "生命值已满" : "",
    );
    if (l >= 2)
      add(
        "surge",
        "动作如潮",
        "surge",
        "sun",
        "自由",
        "立刻获得一个额外动作，短休恢复。",
        u.id !== g.current
          ? "还未轮到该角色"
          : !u.surge
            ? "已用完，请短休"
            : g.action
              ? "先消耗动作"
              : "",
      );
  }
  if (j === 2 && l >= 2) {
    add(
      "cunning",
      "灵巧疾走",
      "dash",
      "violet",
      "附赠",
      "额外获得 " + k.speed + " 尺移动距离。",
    );
    add(
      "quick",
      "灵巧撤离",
      "disengage",
      "violet",
      "附赠",
      "本回合移动不触发借机攻击。",
      g.disengaged ? "已经撤离" : "",
      undefined,
      { value: 1 },
    );
  }
  if (j === 4)
    add(
      "rage",
      "狂暴",
      "rage",
      "fire",
      "附赠",
      "力量近战伤害 +2，物理攻击伤害减半。剩余 " + u.pool + " 次。",
      u.rage ? "已在狂暴" : !u.pool ? "狂暴已用完" : "",
    );
  if (j === 7)
    add(
      "martial",
      "武艺",
      "武艺",
      "sun",
      "附赠",
      "一次徒手攻击，5 尺，1d4" + signed(k.plus) + "。",
      g.monk === g.turn ? "" : "先进行一次攻击",
      "martial",
    );
  if (j === 5 || j === 7)
    add(
      "spend",
      j === 5 ? "诗人激励" : "气",
      j === 5 ? "激励" : "气",
      "sun",
      "附赠",
      "剩余 " + (u.pool || 0) + " 次，消耗一次，效果由 DM 裁定。",
      !u.pool ? "职业资源不足" : "",
      undefined,
      { dm: true },
    );
  if (j === 8)
    add(
      "lay",
      "圣疗",
      "lay",
      "life",
      "动作",
      "触碰 5 尺内的受伤生物，恢复至多 5 HP。圣疗池剩余 " + u.pool + "。",
      !u.pool ? "圣疗池已用完" : "",
      "lay",
    );
  for (const s of library(u)) {
    if (s.base) continue;
    add(
      s.name,
      s.name,
      s.name,
      "ice",
      "动作",
      s.shape + " " + s.range + " 尺 · " + s.desc,
      costError(g, u, s, 0),
      "cast|" + s.name + "|0",
    );
  }
  const book = spellbook(u, k.stats),
    known = prepared(u),
    spells = library(u);
  for (const s of spells) {
    if (!s.base || !known.includes(s.name)) continue;
    const reaction = s.shape === "反应",
      n = s.base === 1 && !u.slots && u.upper ? 2 : s.base;
    add(
      s.name,
      s.name,
      s.name,
      spellsTone[s.name] || "sky",
      reaction ? "反应" : s.bonus ? "附赠" : "动作",
      (reaction ? "自动询问" : s.shape + " " + s.range + " 尺") +
        " · " +
        s.desc +
        (s.focus ? "。需要专注。" : ""),
      reaction
        ? !shieldRank(u)
          ? "法术位不足"
          : u.rage
            ? "狂暴中无法施法"
            : g.current === u.id && g.bonusSpell
              ? "附赠施法限制"
              : ""
        : costError(g, u, s, n),
      reaction ? undefined : "cast|" + s.name + "|" + n,
      { rank: n, focus: s.focus },
    );
  }
  if (book) {
    const manual = (name: string, rank: number) => {
      const why = u.rage
        ? "狂暴中无法施法"
        : rank && g.bonusSpell
          ? "附赠施法限制"
          : rank && !(u.slots || u.upper)
            ? "法术位不足"
            : "";
      add(
        name,
        name,
        name,
        rank ? "lilac" : "sky",
        "动作",
        (rank ? "登记法术位" : "戏法 · 无需法术位") + "，效果由 DM 裁定。",
        why,
        "manual|" + name + "|" + rank,
        { rank, dm: true },
      );
    };
    for (const n of known)
      if (n && !spells.some((s) => s.name === n))
        manual(n, !u.slots && slots(u)[1] ? 2 : 1);
    for (const n of book.cantrip.split(" "))
      if (n && n !== k.attack) manual(n, 0);
  }
  if (u.focus)
    add(
      "release",
      "结束专注",
      "release",
      "rose",
      "自由",
      "结束 " + u.focus.name + "，移除持续效果。",
      "",
      "release",
    );
  if(light(worn(u,"主手"))&&light(worn(u,"副手"))){
    const k2=attackInfo(u,"off")
    add("off","副手 · "+k2.attack,"sword","rose","附赠","命中 "+signed(k2.hit)+" · 1d"+k2.die+signed(k2.plus)+" "+typeOf(k2.attack)+"。战斗时先用轻型主手攻击。",canOff(g,u)?"":"先用轻型主手攻击","off")
  }
  const swap=swapTo(u)
  if(swap){
    const shield=worn(u,"副手")
    const blocked=g.round&&(u.pack!.swap===g.turn||shield&&["盾牌","木盾"].includes(shield.base))
    add("swap","换用 "+titleOf(swap),bow(swap.base)?"bow":"sword","gold","自由","切换到另一组武器。战斗每回合一次，盾牌请提前卸下。",blocked?"本轮已切换或持盾":g.round&&g.current!==u.id?"等待回合":"")
  }
  if(!g.round&&(u.pack?.spent||0)>=2)add("recoverArrows","回收箭矢","bow","life","自由","搜索 1 分钟，回收 "+Math.floor(u.pack!.spent!/2)+" 支箭。")
  for(const c of list)if(c.mode?.startsWith("manual|")||c.cost==="反应"){
    c.why=c.why||cannotCast(g,u)
    if(c.dm)c.desc+=" 点选落点记录位置。"
    if(["火焰箭","魔能爆"].includes(c.name)){
      c.mode="bolt";c.dm=false;c.icon="bolt";c.desc="120 尺 · 1d10 "+typeOf(c.name)+" · 可指定地格"
    }
  }
  if(!g.round)return list.filter(c=>c.mode&&c.mode!=="martial"&&c.mode!=="aid"&&c.mode!=="lay"||["bag","swap","recoverArrows","potion"].includes(c.key))
  return list;
}
export function legalTarget(g: Game, u: Unit, t: Unit, mode: string) {
  if (!targetable(t) || g.round&&!g.order.includes(t.id) || !clearLine(g.scene, u, t))
    return "";
  const d = dist(u, t);
  if (mode === "aid") return d <= 5 && dying(t) ? "救助" : "";
  if (mode === "lay") return d <= 5 && t.hp < profile(t).hp ? "圣疗" : "";
  if (mode.startsWith("cast|")) {
    const s = library(u).find((x) => x.name === mode.split("|")[1]);
    return s?.shape === "单体" && !rangePreview(g, u, s, t).error ? "选取" : "";
  }
  if (!["attack","bolt","off", "martial"].includes(mode) || t.id === u.id) return "";
  const r = attackInfo(u,mode).range;
  if (d > (r === 80 ? 320 : r === 150 ? 600 : r)) return "";
  const { mode: m, percent } = attackChance(g, u, t,mode);
  return (m > 0 ? "优势 " : m < 0 ? "劣势 " : "") + percent + "%";
}

