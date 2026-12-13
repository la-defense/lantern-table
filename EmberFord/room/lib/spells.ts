import {
  type Game,
  type Unit,
  type Cmd,
  type Pos,
  requireThat as need,
  mod,
  roll,
  profile,
  note,
  dist,
} from "./game";
import { slots, role, sub, spellbook } from "./hero";
import { idx, valid } from "./grid";
import { clearLine, pass } from "./scene";
import { dragons } from "./phb";
import {
  impact,
  sameSide,
  targetable,
  has,
  hurt,
  heal,
  saving,
  prepared,
  release,
  flash,
} from "./combat";
import {falling,scenery} from "./explore"
import {cannotCast,mitigate} from "./arsenal"
import {advance} from "./world"
import {pos} from "./grid"
type Shape = "单体" | "直线" | "锥形" | "圆形" | "方形" | "反应";
type Spell = {
  name: string;
  base: number;
  range: number;
  shape: Shape;
  desc: string;
  bonus?: boolean;
  focus?: boolean;
};
const spells: Spell[] = [
  {name:"沉默术",base:2,range:120,shape:"圆形",focus:true,desc:"半径 20 尺，压制声控符文，阻止言语施法，免疫雷鸣。至多 100 轮"},
  {
    name: "魔法飞弹",
    base: 1,
    range: 120,
    shape: "单体",
    desc: "集中 3 枚飞弹，每枚 1d4+1，升环多 1 枚",
  },
  {
    name: "护盾术",
    base: 1,
    range: 0,
    shape: "反应",
    desc: "能挡住命中时询问，AC +5，免疫魔法飞弹",
  },
  {
    name: "燃烧之手",
    base: 1,
    range: 15,
    shape: "锥形",
    desc: "3d6 火焰，升环 +1d6，敏捷成功减半",
  },
  {
    name: "粉碎音波",
    base: 2,
    range: 60,
    shape: "圆形",
    desc: "半径 10 尺，3d8 雷鸣，体质成功减半",
  },
  {
    name: "治愈真言",
    base: 1,
    range: 60,
    shape: "单体",
    bonus: true,
    desc: "恢复 1d4 + 施法调整值，升环 +1d4",
  },
  {
    name: "疗伤术",
    base: 1,
    range: 5,
    shape: "单体",
    desc: "恢复 1d8 + 施法调整值，升环 +1d8",
  },
  {
    name: "虔诚护盾",
    base: 1,
    range: 60,
    shape: "单体",
    bonus: true,
    focus: true,
    desc: "AC +2，持续至多 100 轮",
  },
  {
    name: "人类定身术",
    base: 2,
    range: 60,
    shape: "单体",
    focus: true,
    desc: "类人生物感知失败后麻痹，回合末重试，至多 10 轮",
  },
  {
    name: "妖火",
    base: 1,
    range: 60,
    shape: "方形",
    focus: true,
    desc: "20 尺立方，敏捷失败时被攻击有优势，至多 10 轮",
  },
];
export function library(u: Unit) {
  const book = spellbook(u, profile(u).stats),
    j = role(u),
    max = slots(u)[1] ? 2 : 1;
  const names = prepared(u);
  const extra =
    j === 1
      ? ["魔法飞弹", "护盾术", "燃烧之手", "粉碎音波", "人类定身术"]
      : j === 3
        ? ["虔诚护盾", "疗伤术", "治愈真言", "人类定身术"]
        : j === 6
          ? ["妖火", "疗伤术", "治愈真言", "人类定身术"]
          : j === 8
            ? ["疗伤术", "虔诚护盾"]
            : [];
  const list = spells.filter(
    (s) =>
      book &&
      s.base <= max &&
      (names.includes(s.name) || extra.includes(s.name)||s.name==="沉默术"&&[3,5].includes(j)),
  );
  if (u.card?.race === 8) {
    const i = u.card.dragon,
      line = i < 5;
    list.push({
      name: "龙息",
      base: 0,
      range: line ? 30 : 15,
      shape: line ? "直线" : "锥形",
      desc:
        dragons[i] +
        " 2d6，" +
        ([6, 8, 9].includes(i) ? "体质" : "敏捷") +
        "成功减半，短休恢复",
    });
  }
  return list;
}
export function prepare(g: Game, u: Unit, c: Cmd) {
  const book = spellbook(u, profile(u).stats);
  const list = c.spells;
  need(
    !g.round &&
      book?.ready &&
      Array.isArray(list) &&
      list.length <= book.ready &&
      new Set(list).size === list.length,
    "请在探索时按准备上限调整",
  );
  const can = [
    ...library(u).map((s) => s.name),
    ...book.book.split(" "),
    ...book.first.split(" "),
  ];
  need(
    list.every(
      (n) => n && can.includes(n) && !book.granted.split(" ").includes(n),
    ),
    "无法准备此法术",
  );
  u.prepared = list.slice();
  note(g, "system", u.name + " 更新准备法术 · " + prepared(u).join("、"));
}
export function isSupport(name: string) {
  return ["疗伤术", "治愈真言", "虔诚护盾"].includes(name);
}
export function rangePreview(g: Game, u: Unit, s: Spell, p: Pos) {
  const ray = s.shape === "锥形" || s.shape === "直线",
    one = s.shape === "单体";
  const center = ray ? u : p,
    r = ray ? s.range / 5 : one ? 0 : s.name==="沉默术"?4:2;
  const dx = p.x - u.x,
    dy = p.y - u.y,
    len = Math.hypot(dx, dy) || 1;
  const cells: number[] = [];
  let error = !valid(p)
    ? "超出地图"
    : ray && !dist(u, p)
      ? "请指定朝向"
      : !ray && dist(u, p) > s.range
        ? "超出射程"
        : !ray && (!pass(g.scene, p) || !clearLine(g.scene, u, p))
          ? "视线受阻"
          : "";
  for (let x = center.x - r; x <= center.x + r; x++)
    for (let y = center.y - r; y <= center.y + r; y++) {
      const at = { x, y };
      if (!valid(at) || !pass(g.scene, at) || !clearLine(g.scene, center, at))
        continue;
      const a = x - center.x,
        b = y - center.y;
      if (ray) {
        const forward = (a * dx + b * dy) / len,
          side = Math.abs(a * dy - b * dx) / len;
        if (
          forward <= 0 ||
          forward > r + 0.49 ||
          side > (s.shape === "直线" ? 0.5 : forward / 2)
        )
          continue;
      } else if (s.shape === "圆形" && Math.hypot(a, b) > r) continue;
      else if (s.shape === "方形" && (a === 2 || b === 2)) continue;
      cells.push(idx(at));
    }
  const support = isSupport(s.name)||s.name==="沉默术";
  const targets = g.units.filter(
    (t) =>
      cells.includes(idx(t)) &&
      (!g.round || g.order.includes(t.id)) &&
      targetable(t)&&(!one||!t.veiled),
  );
  if (
    one &&
    u.k < 4 &&
    g.scene.fog &&
    g.scene.lit &&
    !g.scene.lit.includes(idx(p))
  )
    error ||= "目标不在队伍视野内";
  if (one && !targets.length && g.round) error ||= "请选择角色";
  if (one && !support && targets.some((t) => t.id === u.id))
    error ||= "请选择自身以外的目标";
  if (s.name === "人类定身术" && targets.some((t) => t.k === 5 || !t.hp))
    error ||= "请选择清醒的类人生物";
  if (one && has(g, u, "失明") && s.range > 5) error ||= "失明中看不见目标";
  const friends = support ? [] : targets.filter((t) => sameSide(u, t));
  if(["粉碎音波","燃烧之手","龙息"].includes(s.name))
    for(const t of falling(g,u,cells))if(!friends.includes(t))friends.push(t)
  const assist = isSupport(s.name) && targets.find((t) => !sameSide(u, t));
  const caution = assist
    ? s.name === "虔诚护盾"
      ? "保护敌方"
      : "治疗敌方"
    : !friends.length
      ? ""
      : !one
        ? "波及友军"
        : s.name === "人类定身术"
          ? "定身友方"
          : "攻击友方";
  const confirm = assist
    ? assist.id
    : friends
        .map((t) => t.id)
        .sort()
        .join(",");
  return { cells, targets, error, friends, caution, confirm };
}
export function costError(g: Game, u: Unit, s: Spell, rank: number) {
  if (s.base && !prepared(u).includes(s.name)) return "尚未准备";
  if (s.base && cannotCast(g,u))return cannotCast(g,u);
  if (!s.base && u.breathUsed) return "需要休息";
  if (
    s.base &&
    (![1, 2].includes(rank) ||
      rank < s.base ||
      !(rank === 1 ? u.slots : u.upper))
  )
    return "法术位不足";
  if (g.round) {
    if (g.current !== u.id) return "等待回合";
    if (s.bonus ? !g.bonus : !g.action)
      return s.bonus ? "附赠动作已用" : "动作已用";
    if (s.base && (g.bonusSpell || (s.bonus && g.leveled)))
      return "附赠施法限制";
  }
  return "";
}
export function cast(g: Game, u: Unit, c: Cmd) {
  const s = library(u).find((x) => x.name === c.text),
    rank = c.value!;
  need(
    s && s.shape !== "反应" && (s.base || rank === 0),
    "请选择可主动施放的法术",
  );
  const cost = costError(g, u, s, rank);
  need(!cost, cost);
  const p = { x: c.x!, y: c.y! };
  need(valid(p), "请选择有效的格子");
  const { targets, cells, error, caution, confirm } = rangePreview(g, u, s, p);
  need(!error, error);
  if (s.shape === "单体")
    need((c.target||"") === (targets[0]?.id||""), "目标已经移动，请重新选取");
  if (confirm)
    need(
      c.confirm === confirm,
      s.shape === "单体"
        ? "请确认" + caution
        : "友军位置有变化，请再次确认范围",
    );
  if (g.round) {
    if (s.bonus) g.bonus = false;
    else g.action = false;
    if (s.base) {
      g.leveled = true;
      if (s.bonus) g.bonusSpell = true;
    }
  }
  if(!g.round)advance(g,1)
  delete u.veiled
  if (!s.base) u.breathUsed = true;
  else if (rank === 1) u.slots--;
  else u.upper = (u.upper ?? 0) - 1;
  const stats = profile(u).stats,
    book = spellbook(u, stats),
    dc = s.base ? book!.dc : 10 + mod(stats[2]);
  const name = s.name,
    t = targets[0],
    d = u.card?.dragon ?? 0;
  const dice = (n: number, sides: number) =>
    Array.from({ length: n }, () => roll(sides));
  note(
    g,
    "combat",
    (rank ? rank + " 环 · " : "") +
      name +
      " → " +
      (targets.map((x) => x.name).join("、") || "空地") +
      (caution ? " · " + caution : ""),
    u.name,
  );
  if(name==="沉默术"){
    release(g,u)
    u.focus={name,dc,targets:[],left:100,x:p.x,y:p.y,map:g.scene.map}
    flash(g,cells,name,"ice",u,p,name)
    return
  }
  if(s.shape==="单体"&&!t){
    flash(g,cells,"落空","miss",u,p,name)
    return note(g,"combat",name+" 落空 · 已消耗 "+rank+" 环法术位",u.name)
  }
  if (name === "魔法飞弹") {
    const die = roll(4) + 1;
    note(g, "combat", rank + 2 + " 枚 × " + die + " 力场", u.name);
    return impact(
      g,
      u,
      t,
      (rank + 2) * die,
      0,
      false,
      true,
      undefined,
      rank + 2,
    );
  }
  if (name === "疗伤术" || name === "治愈真言") {
    const n =
      dice(rank, s.bonus ? 4 : 8).reduce((a, b) => a + b) +
      mod(stats[book!.ability]) +
      (sub(u) === "生命领域" ? 2 + rank : 0);
    note(g, "combat", t.name + " 恢复 " + heal(t, n) + " HP", u.name);
    flash(g, cells, "治愈", "heal", u, p, name);
    return;
  }
  if (s.focus) {
    release(g, u);
    const affected = targets.filter(
      (x) =>
        name === "虔诚护盾" || !saving(g, x, name === "妖火" ? 1 : 4, dc, name),
    );
    if (name === "人类定身术") for (const x of affected) release(g, x);
    if (affected.length)
      u.focus = {
        name,
        targets: affected.map((x) => x.id),
        left: name === "虔诚护盾" ? 100 : 10,
        dc,
      };
    flash(g, cells, name, "ice", u, p, name);
    return;
  }
  const shatter = name === "粉碎音波",
    con = shatter || (!s.base && [6, 8, 9].includes(d));
  const result = dice(!s.base ? 2 : shatter ? 3 : rank + 2, shatter ? 8 : 6),
    total = result.reduce((a, b) => a + b);
  const type = shatter ? "雷鸣" : s.base ? "火焰" : dragons[d].split("·")[1];
  note(
    g,
    "combat",
    type + " [" + result + "] = " + total + " · DC " + dc,
    u.name,
  );
  for (const x of targets) {
    let n = saving(g, x, con ? 2 : 1, dc, name) ? Math.floor(total / 2) : total;
    n=mitigate(g,x,n,type)
    if(n>0)delete x.veiled
    hurt(g, x, n);
    note(g, "combat", x.name + " 受到 " + n + " 点" + type + "伤害", u.name);
  }
  for(const i of cells)scenery(g,pos(i),type,total)
  flash(
    g,
    cells,
    name,
    shatter ? "arcane" : type === "火焰" ? "fire" : "ice",
    u,
    p,
    shatter ? name : type,
  );
}

