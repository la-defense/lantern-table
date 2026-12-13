import type { Unit, Game } from "./game";
import {
  type Build,
  jobs,
  races,
  mod,
  stats,
  known,
  governs,
  stylesFor,
  spellSets,
  validate,
} from "./phb";
export const level = (u: Unit) => u.level ?? 1;
export const role = (u: Unit) => u.card?.job ?? (u.k < 4 ? u.k : -1);
export const relics = [
  {
    key: "泛黄的渡口明信片",
    label: "旧日航线",
    effect: "先攻 +2",
    source: "渡口的篷车",
    color: "#ffbb53",
  },
  {
    key: "褪色的渡口臂章",
    label: "守夜人的脚步",
    effect: "速度 +5 尺",
    source: "寝室的私人物箱",
    color: "#8cebbb",
  },
  {
    key: "刻有月纹的铜铃",
    label: "月纹守护",
    effect: "护甲等级 +1",
    source: "日轮宝库",
    color: "#96b6ff",
  },
  {
    key: "归航曲 ·",
    label: "归航的和声",
    effect: "豁免 +1",
    source: "集齐三段钟声",
    color: "#ecacff",
  },
];
export const available = (g: Game, i: number) =>
  g.loot.some((s) => s.includes(relics[i].key));
export function slots(u: Unit): [number, number] {
  const l = level(u),
    j = role(u);
  if (j === 11) return l === 3 ? [0, 2] : [l, 0];
  if ([8, 9].includes(j)) return l > 1 ? [l === 3 ? 3 : 2, 0] : [0, 0];
  if ([0, 2].includes(j) && l === 3 && u.branch === 2) return [2, 0];
  return [1, 3, 5, 6, 10].includes(j) ? [l + 1, l === 3 ? 2 : 0] : [0, 0];
}
export function feature(u: Unit) {
  const j = role(u),
    l = level(u);
  return j === 4
    ? l === 3
      ? 3
      : 2
    : j === 8
      ? 5 * l
      : j === 5
        ? Math.max(1, mod(u.card ? stats(u.card)[5] : 10))
        : j === 7 && l > 1
          ? l
          : 0;
}
export function restore(u: Unit) {
  [u.slots, u.upper] = slots(u);
  u.wind = role(u) === 0;
  u.surge = role(u) === 0 && level(u) >= 2;
  u.pool = feature(u);
  u.relentless = u.card?.race === 12;
  delete u.rage;
}
export const sub = (u: Unit) => {
  const j = jobs[role(u)];
  return j && level(u) >= j.branchAt
    ? j.branches[u.branch ?? u.card?.branch ?? 0]
    : "";
};
export const style = (u: Unit) => {
  const j = role(u);
  return (j === 0 || level(u) >= 2) && u.card ? stylesFor(j)[u.card.style] : "";
};
export function startHero(card: Build): Unit {
  const c = validate(card);
  const u: Unit = {
    name: c.name,
    id: "",
    x: 0,
    y: 0,
    owner: "DM",
    hp: 0,
    k: jobs[c.job].k,
    init: 0,
    slots: 0,
    dodge: false,
    wind: false,
    level: 1,
    card: c,
    style: c.layered ? "anime" : "classic",
  };
  u.hp = derive(u).hp;
  restore(u);
  return u;
}
export const hasArmor = (u: Unit) =>
  !!u.card && [0, 2, 3, 5, 6, 8, 9, 11].includes(role(u));
export function derive(u: Unit) {
  const c = u.card!,
    j = jobs[c.job],
    a = stats(c),
    r = races[c.race],
    l = level(u),
    st = style(u);
  const [str, dex, con, int, wis, cha] = a.map(mod);
  const draconic = c.job === 10 && c.branch === 0;
  const hp =
    Math.max(1, j.hd + con) +
    (l - 1) * Math.max(1, j.hd / 2 + 1 + con) +
    l * ((draconic ? 1 : 0) + (c.race === 1 ? 1 : 0));
  const archer = c.job === 0 && st === "箭术";
  const armored = hasArmor(u);
  const great = st === "巨武器战斗",
    dual = st === "双武器战斗";
  const shieldless = great || dual;
  const sword = c.job === 9 && ["对决", "双武器战斗"].includes(st);
  let ac = [
    archer ? 11 + dex : 18,
    10 + dex,
    11 + dex,
    16 + Math.min(2, dex),
    10 + dex + con,
    11 + dex,
    13 + dex,
    10 + dex + wis,
    18,
    11 + dex,
    (draconic ? 13 : 10) + dex,
    11 + dex,
  ][c.job];
  if (shieldless && [0, 8].includes(c.job)) ac -= 2;
  if (armored && st === "防御") ac++;
  if (u.armorOff && armored) ac = 10 + dex;
  let speed = r.speed;
  if (
    [0, 8].includes(c.job) &&
    !archer &&
    !u.armorOff &&
    a[0] < 13 &&
    r.group !== "矮人"
  )
    speed -= 10;
  if (c.job === 7 && l >= 2) speed += 10;
  const attacks: [string, number, number, number, number][] = [
    archer ? ["长弓", 150, 8, dex, dex] : ["长剑", 5, 8, str, str],
    ["火焰箭", 120, 10, int, 0],
    ["短弓", 80, 6, dex, dex],
    ["硬头锤", 5, 6, str, str],
    ["巨斧", 5, 12, str, str],
    ["刺剑", 5, 8, Math.max(str, dex), Math.max(str, dex)],
    ["弯刀", 5, 6, Math.max(str, dex), Math.max(str, dex)],
    ["短剑", 5, 6, Math.max(str, dex), Math.max(str, dex)],
    ["长剑", 5, 8, str, str],
    ["长弓", 150, 8, dex, dex],
    ["火焰箭", 120, 10, cha, 0],
    ["魔能爆", 120, 10, cha, 0],
  ];
  if (great) attacks[c.job] = ["巨斧", 5, 12, str, str];
  if (dual || sword)
    attacks[c.job] = ["短剑", 5, 6, Math.max(str, dex), Math.max(str, dex)];
  const [attack, range, die, toHit, damage] = attacks[c.job];
  const hit = 2 + toHit + (st === "箭术" && range > 5 ? 2 : 0);
  const plus = damage + (st === "对决" && range === 5 ? 2 : 0);
  return {
    name: u.name,
    title: j.name,
    race: r.name,
    hp,
    stats: a,
    ac,
    speed,
    attack,
    range,
    die,
    hit,
    plus,
  };
}
export function loadout(u: Unit) {
  const st = style(u),
    j = role(u);
  if (st === "箭术" && j === 0) return "皮甲、长弓、箭袋、探索套组";
  if (st === "巨武器战斗")
    return "链甲、巨斧、" + (j === 8 ? "圣徽、祭司套组" : "探索套组");
  if (st === "双武器战斗" && j === 0) return "链甲、两把短剑、探索套组";
  if (j === 5)
    return "皮甲、刺剑、" + (u.card?.tools?.[0] || "鲁特琴") + "、艺人套组";
  return jobs[j]?.gear;
}
export function expertise(u: Unit) {
  const c = u.card;
  return c
    ? [
        ...c.expert,
        ...(c.job === 3 && c.branch === 2 ? c.school : []),
        ...(u.bardExpert || []),
      ]
    : [];
}
export function skillBonus(u: Unit, i: number, a: number[]) {
  const proficient = u.card
    ? known(u.card).includes(i) || !!u.lore?.includes(i)
    : false;
  return (
    mod(a[governs[i]]) +
    (expertise(u).includes(i)
      ? 4
      : proficient
        ? 2
        : role(u) === 5 && level(u) >= 2
          ? 1
          : 0)
  );
}
export function saveBonus(u: Unit, i: number, a: number[]) {
  return (
    mod(a[i]) +
    (jobs[role(u)]?.saves.includes(i) ? 2 : 0) +
    (u.relic === 3 ? 1 : 0)
  );
}
export function spellbook(u: Unit, a: number[]) {
  const j = role(u),
    l = level(u),
    kit = spellSets[j]?.[u.card?.kit ?? 0],
    caster = jobs[j]?.cast;
  const trained = slots(u).some(Boolean);
  if (!trained) return null;
  const ability = caster === -1 ? 3 : caster;
  const bonus = mod(a[ability]);
  const ready = [1, 3, 6, 8].includes(j)
    ? Math.max(1, bonus + (j === 8 ? Math.floor(l / 2) : l))
    : 0;
  const basics = kit?.[1].split(" ") ?? [];
  if (j === 3)
    for (const s of [
      "创伤术",
      "侦测魔法",
      "防护善恶",
      "侦测毒性和疾病",
      "造水或枯水术",
      "庇护术",
    ])
      if (!basics.includes(s)) basics.push(s);
  if (j === 6)
    for (const s of [
      "神莓术",
      "云雾术",
      "雷鸣波",
      "大步奔行",
      "动物交谈",
      "侦测魔法",
    ])
      if (!basics.includes(s)) basics.push(s);
  const domain = [
    "祝福术 疗伤术",
    "燃烧之手 妖火",
    "命令术 鉴定术",
    "化兽为友 动物交谈",
    "云雾术 雷鸣波",
    "魅惑人类 易容术",
    "神恩 虔诚护盾",
  ];
  const granted = j === 3 ? domain[u.card?.branch ?? 0].split(" ") : [];
  const cantrip = kit?.[0] || "";
  const first = [
    ...new Set([
      ...granted,
      ...(ready
        ? basics.filter((t) => !granted.includes(t)).slice(0, ready)
        : basics),
    ]),
  ].join(" ");
  return {
    ability,
    dc: 10 + bonus,
    hit: 2 + bonus,
    ready,
    first,
    cantrip,
    book: j === 1 ? basics.join(" ") : "",
    granted: granted.join(" "),
  };
}
export const skillButton = (u: Unit) => {
  const j = role(u);
  if (j === 0 && level(u) >= 2 && u.surge && !u.wind)
    return ["surge", "动作如潮"];
  return (
    [
      ["wind", "回气"],
      ["magic", "魔法飞弹"],
      level(u) >= 2 ? ["cunning", "灵巧疾走"] : ["", ""],
      ["word", "治愈真言"],
      ["rage", "狂暴"],
      ["word", "治愈真言"],
      ["word", "治愈真言"],
      ["", ""],
      ["lay", "圣疗"],
      ["", ""],
      ["magic", "魔法飞弹"],
      ["", ""],
    ][j] || ["", ""]
  );
};
