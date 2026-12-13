import {intercept,pulse} from "./forge"
import {damage,attackInfo,cannotCast} from "./arsenal"
import {armorIssue} from "./gear"
import {hazard} from "./world";
import {
  type Unit,
  type Game,
  type Cmd,
  type Pos,
  profile,
  dist,
  checkDice,
  note,
  mod,
  roll,
  signed,
  abilities,
  requireThat as need,
} from "./game";
import {
  role,
  level,
  skillBonus,
  saveBonus,
  style,
  sub,
  slots,
  spellbook,
} from "./hero";
import { def, worn } from "./gear";
import { idx, pos } from "./grid";
import { clearLine, step } from "./scene";

export const conditions = ["中毒", "倒地", "失明", "恐慌", "麻痹"] as const;
type Condition = (typeof conditions)[number];
export type Combatant = {
  conditions?: Condition[];
  fear?: string;
  reacted?: boolean;
  shield?: boolean;
  breathUsed?: boolean;
  venom?:number;
  epitaph?:string;
  ward?:{hp:number,until:number};
  combo?:number;
  veiled?:boolean;
  prepared?: string[];
  focus?: { x?:number;y?:number;map?:string;name: string; targets: string[]; dc: number; left: number };
  death?: { good: number; bad: number; stable?: boolean; dead?: boolean };
};
type Route = { path: number[]; ignored: string[] };
type Reaction = { key: string; by: string; other: string; resume?: Route } & (
  | { kind: "借机攻击" }
  | { kind: "护盾术"; damage: number; magic: boolean; hit: number }
);
export type Battle = {
  pending?: Reaction;
  disengaged?: boolean;
  bonusSpell?: boolean;
  leveled?: boolean;
  fx?: {
    id: string;
    at: number;
    cells: number[];
    label: string;
    tone: string;
    origin?: number;
    center?: number;
    effect?: string;
    count?: number;
  };
};
export function flash(
  g: Game,
  tiles: number[],
  label: string,
  tone = "fire",
  from?: Pos,
  center?: Pos,
  effect?: string,
  count?: number,
) {
  g.fx = {
    id: crypto.randomUUID(),
    at: Date.now(),
    cells: tiles,
    label,
    tone,
    origin: from && idx(from),
    center: center && idx(center),
    effect,
    count,
  };
}
export function effect(g: Game, u: Unit, name: string) {
  return g.units.some(
    (t) => t.focus?.name === name && t.focus.targets.includes(u.id),
  );
}
export function has(g: Game, u: Unit, c: Condition) {
  return (
    (c==="中毒"&&(u.venom||0)>(g.world?.tick||0)) || !!u.conditions?.includes(c) || (c === "麻痹" && effect(g, u, "人类定身术"))
  );
}
export function ac(g: Game, u: Unit) {
  return (
    profile(u).ac + (u.shield ? 5 : 0) + (effect(g, u, "虔诚护盾") ? 2 : 0)
  );
}
export function stateText(g: Game, u: Unit) {
  const d = u.death;
  return [
    u.tied?"捆绑":"",u.hungry||"",
    !u.hp
      ? d?.dead
        ? "死亡"
        : d?.stable
          ? "稳定"
          : d
            ? "濒死 " + d.good + "✓ " + d.bad + "×"
            : "倒下"
      : "",
    ...conditions.filter((c) => has(g, u, c)).map(c=>c==="中毒"&&u.venom?"中毒 "+(u.venom-(g.world?.tick||0))+" 轮":c),
    u.shield ? "护盾 +5" : "",
    effect(g, u, "虔诚护盾") ? "护甲 +2" : "",
    effect(g, u, "妖火") ? "妖火" : "",
    u.focus ? "专注·" + u.focus.name : "",
    g.current === u.id && g.disengaged ? "撤离" : "",
  ]
    .filter(Boolean)
    .join(" · ");
}
export function release(g: Game, u: Unit) {
  if (u.focus) note(g, "combat", u.name + " 结束专注 · " + u.focus.name);
  delete u.focus;
}
function set(g: Game, u: Unit, c: Condition, on: boolean, source?: string) {
  u.conditions = (u.conditions || []).filter((x) => x !== c);
  if (on) u.conditions.push(c);
  if (c === "恐慌") u.fear = on ? source : undefined;
  if (on && c === "麻痹") {
    u.dodge = false;
    release(g, u);
  }
}
function seesFear(g: Game, u: Unit) {
  return g.units.find(
    (t) =>
      t.id === u.fear && t.hp && has(g, u, "恐慌") && clearLine(g.scene, u, t),
  );
}
export function checkMode(
  g: Game,
  u: Unit,
  m: number,
  strong = false,
  penalty = false,
) {
  const minus = penalty || m < 0 || has(g, u, "中毒") || !!seesFear(g, u);
  const plus = m > 0 || !!(strong && u.rage);
  return Number(plus) - Number(minus);
}
export function saving(g: Game, u: Unit, a: number, dc: number, why: string) {
  const auto = a < 2 && (!u.hp || has(g, u, "麻痹"));
  const adv = (a === 1 && u.dodge && !has(g, u, "失明")) || (a === 0 && u.rage);
  const r = checkDice(u, Number(adv)-Number(a<2&&!!armorIssue(u))),
    b = saveBonus(u, a, profile(u).stats),
    ok = !auto && r.value + b >= dc;
  note(
    g,
    "combat",
    why +
      " · " +
      abilities[a] +
      "豁免 " +
      (auto
        ? "自动失败"
        : "[" +
          r.dice +
          "]" +
          signed(b) +
          " = " +
          (r.value + b) +
          " / DC " +
          dc +
          (ok ? " 成功" : " 失败")),
    u.name,
  );
  return ok;
}
export function sameSide(a: Unit, b: Unit) {
  return a.k >= 4 === b.k >= 4;
}
export function targetable(t: Unit) {
  return !t.death?.dead && (t.hp > 0 || t.k < 4);
}
export function heal(u: Unit, n: number) {
  need(!u.death?.dead, "该角色已死亡，请由 DM 裁定复活");
  const hp = Math.min(profile(u).hp - u.hp, Math.max(0, n));
  u.hp += hp;
  if (u.hp) delete u.death;
  return hp;
}
export function dying(u: Unit) {
  return !u.hp && u.k < 4 && !u.death?.stable && !u.death?.dead;
}
export function hurt(g: Game, u: Unit, n: number, critical = false,adjust=false) {
  if(!adjust&&n>0&&u.hp)n=intercept(g,u,n)
  if (n <= 0 || u.death?.dead) return;
  const old = u.hp;
  const massive = n - old >= profile(u).hp;
  if (old && u.relentless && n >= old && !massive) {
    u.relentless = false;
    u.hp = 1;
    note(g, "combat", "坚韧不屈 · 剩余 1 HP", u.name);
  } else u.hp = Math.max(0, old - n);
  if (!u.hp) {
    release(g, u);
    delete u.rage;
    u.dodge = false;
    if (u.k < 4) {
      set(g, u, "倒地", true);
      const d = (u.death ??= { good: 0, bad: 0 });
      d.stable = false;
      if (!old) d.bad += critical ? 2 : 1;
      d.dead = massive || d.bad >= 3;
      note(
        g,
        "combat",
        u.name +
          (d.dead
            ? massive
              ? " 受到巨量伤害，死亡"
              : " 死亡"
            : " 濒死 · 死亡豁免失败 " + d.bad + "/3"),
      );
    }
  } else if (
    u.focus &&
    !saving(g, u, 2, Math.max(10, Math.floor(n / 2)), "维持专注")
  )
    release(g, u);
  if(!adjust&&u.hp)pulse(g,u,3)
}
function stabilize(u: Unit) {
  u.death = { stable: true, good: 0, bad: 0 };
}
export function deathSave(g: Game, u: Unit) {
  const d = (u.death ??= { good: 0, bad: 0 });
  const r = checkDice(u, 0).value;
  if (r === 20) heal(u, 1);
  else if (r >= 10) d.good++;
  else d.bad += r === 1 ? 2 : 1;
  if (d.bad >= 3) d.dead = true;
  if (d.good >= 3) stabilize(u);
  note(
    g,
    "combat",
    "死亡豁免 · d20 [" +
      r +
      "] · " +
      (r === 20 ? "苏醒，恢复 1 HP" : stateText(g, u)),
    u.name,
  );
}
export function turnEnd(g: Game, u: Unit) {
  for (const t of g.units)
    if (
      t.focus?.name === "人类定身术" &&
      t.focus.targets.includes(u.id) &&
      u.hp &&
      saving(g, u, 4, t.focus.dc, "尝试挣脱")
    )
      release(g, t);
}
export function turnStart(g: Game, u: Unit) {
  g.disengaged = g.bonusSpell = g.leveled = false;
  u.shield = u.reacted = false;
  if (u.focus && --u.focus.left <= 0) release(g, u);
  if (dying(u)) deathSave(g, u);
}
export function shieldRank(u: Unit) {
  return u.slots ? 1 : u.upper ? 2 : 0;
}
export function prepared(u: Unit) {
  const book = spellbook(u, profile(u).stats);
  if (!book) return [];
  const grants = book.granted.split(" ").filter(Boolean);
  if (!book.ready)
    return [
      ...book.first.split(" ").filter(Boolean),
      ...(level(u) >= 2 && role(u) === 10 ? ["燃烧之手"] : []),
      ...(level(u)>=3&&role(u)===5?["沉默术"]:[]),
      ...(level(u) >= 3 && [5, 10, 11].includes(role(u)) ? ["粉碎音波"] : []),
      ...([0, 2].includes(role(u)) ? ["护盾术", "魔法飞弹"] : []),
      ...(role(u) === 9 ? ["疗伤术"] : []),
    ];
  const list = u.prepared ?? [
    ...(role(u) === 1
      ? ["魔法飞弹", "护盾术", "燃烧之手", ...(slots(u)[1] ? ["粉碎音波"] : [])]
      : role(u) === 8
        ? ["疗伤术", "虔诚护盾"]
        : [
            "治愈真言",
            ...(role(u) === 3 ? ["虔诚护盾"] : ["妖火", "疗伤术"]),
            ...(slots(u)[1] ? ["人类定身术"] : []),
          ]),
    ...book.first.split(" "),
  ];
  return [
    ...grants,
    ...Array.from(new Set(list))
      .filter((s) => s && !grants.includes(s))
      .slice(0, book.ready),
  ];
}
export function impact(
  g: Game,
  a: Unit,
  t: Unit,
  n: number,
  hit: number,
  critical: boolean,
  magic = false,
  resume?: Route,
  count?: number,
  attackName?:string,
) {
  if (magic && t.shield) {
    note(g, "combat", "护盾术抵消魔法飞弹", t.name);
    flash(g, [idx(t)], "抵消", "ice", a, t, "护盾术");
    return;
  }
  if (
    t.hp &&
    !critical &&
    (magic || hit < ac(g, t) + 5) &&
    !t.reacted &&
    !cannotCast(g,t) &&
    !has(g, t, "麻痹") &&
    shieldRank(t) &&
    prepared(t).includes("护盾术") &&
    !(g.current === t.id && g.bonusSpell)
  ) {
    g.pending = {
      key: crypto.randomUUID(),
      kind: "护盾术",
      by: t.id,
      other: a.id,
      damage: n,
      hit,
      magic,
      resume,
    };
    note(g, "combat", "等待 " + t.name + " 决定是否施放护盾术");
    return;
  }
  hurt(g, t, n, critical);
  if(!magic)pulse(g,a,2)
  note(g, "combat", t.name + " 受到 " + n + " 点伤害", a.name);
  flash(
    g,
    [idx(t)],
    critical ? "暴击" : magic ? "飞弹" : "命中",
    magic ? "arcane" : "fire",
    a,
    t,
    magic ? "魔法飞弹" : resume ? "借机攻击" : attackName||profile(a).attack,
    count,
  );
}
function damageDie(u: Unit, die: number) {
  const n = roll(die);
  const v = worn(u, "主手");
  const twoHands =
    v &&
    !def(v).range &&
    (def(v).both || (def(v).versatile && !worn(u, "副手")));
  return n <= 2 && style(u) === "巨武器战斗" && (!u.pack || twoHands)
    ? roll(die)
    : n;
}
function attackRoll(
  g: Game,
  u: Unit,
  t: Unit,
  info: ReturnType<typeof profile>,
  d: number,
) {
  const helpless = !t.hp || has(g, t, "麻痹");
  const helper =
    !sameSide(u, t) &&
    g.units.some(
      (x) =>
        x !== u &&
        x !== t &&
        x.hp &&
        !has(g, x, "麻痹") &&
        dist(x, t) <= 5 &&
        sameSide(x, u),
    );
  const adv =
    (u.k === 5 && helper) ||
    helpless ||
    has(g, t, "失明") ||
    (d <= 5 && has(g, t, "倒地")) ||
    effect(g, t, "妖火");
  const dis =
    (t.dodge && !helpless && !has(g, t, "失明")) ||
    has(g, u, "失明") ||
    has(g, u, "倒地") ||
    checkMode(g, u, 0) < 0 ||
    !!t.veiled || !!armorIssue(u) || (d > 5 && has(g, t, "倒地")) ||
    (!!u.card &&
      [6, 7, 9, 10].includes(u.card.race) &&
      ["巨斧", "巨剑", "巨锤", "长弓"].includes(info.attack)) ||
    d > info.range ||
    (info.range > 5 &&
      g.units.some(
        (x) =>
          x.hp &&
          x.k >= 4 !== u.k >= 4 &&
          dist(x, u) <= 5 &&
          !has(g, x, "麻痹") &&
          !has(g, x, "失明"),
      ));
  return { mode: Number(adv) - Number(dis), helper, helpless };
}
export function attackChance(g: Game, u: Unit, t: Unit,kind="attack") {
  const info = attackInfo(u,kind),
    { mode } = attackRoll(g, u, t, info, dist(u, t));
  const min = Math.max(
    2,
    Math.min(sub(u) === "勇士" ? 19 : 20, ac(g, t) - info.hit),
  );
  const single = (21 - min) / 20;
  let chance =
    mode === 1 ? 1 - (1 - single) ** 2 : mode === -1 ? single ** 2 : single;
  if ([6, 7].includes(u.card?.race ?? -1)) {
    // Halfling Luck can replace only one natural 1, even on a two-die roll.
    chance +=
      single *
      (mode === 1
        ? (2 * (min - 1) - 1) / 400
        : mode === -1
          ? (2 * single) / 20
          : 1 / 20);
  }
  return { mode, percent: Math.round(chance * 100) };
}
export function strike(
  g: Game,
  u: Unit,
  t: Unit,
  kind: string,
  resume?: Route,
) {
  const info = attackInfo(u,kind),
    j = role(u),
    d = dist(u, t),
    oa = kind === "借机攻击";
  if (kind === "martial" || (oa && info.range > 5)) {
    if (oa && j !== 7) {
      info.die = 0;
      info.plus = mod(info.stats[0]) + 1;
      info.hit = info.plus + 1;
    } else info.die = 4;
    info.range = 5;
    info.attack = "徒手打击";
  } else if (!oa && j === 7) g.monk = g.turn;
  const { mode, helpless, helper } = attackRoll(g, u, t, info, d);
  const { value: r, dice, lucky } = checkDice(u, mode);
  const natural = r === 20 || (sub(u) === "勇士" && r === 19),
    hit = natural || (r !== 1 && r + info.hit >= ac(g, t)),
    crit = natural || (d <= 5 && helpless);
  const hand = worn(u, kind==="off"?"副手":"主手");
  const sneak =
    hit &&
    (!u.pack ||
      (!!hand &&
        (!!def(hand).fine || !!def(hand).range) &&
        info.attack === hand.base)) &&
    j === 2 &&
    info.die > 0 &&
    (mode > 0 || (helper && mode === 0)) &&
    g.sneak !== g.turn;
  note(
    g,
    "combat",
    (oa ? "借机攻击 · " : sameSide(u, t) ? "攻击友方 · " : "") +
      info.attack +
      " → " +
      (t.veiled?"暗处":t.name) +
      " · " +
      (mode > 0 ? "优势 " : mode < 0 ? "劣势 " : "") +
      "[" +
      dice +
      "]" +
      (lucky ? "幸运重掷" : "") +
      signed(info.hit) +
      " = " +
      (r + info.hit) +
      " / AC " +
      ac(g, t) +
      (hit ? (crit ? " 暴击" : " 命中") : " 未命中") +
      (sneak ? " · 偷袭" : ""),
    u.name,
  );
  if (!hit) {
    flash(g, [idx(t)], "未命中", "miss", u, t, info.attack);
    return;
  }
  if(t.veiled){delete t.veiled;note(g,"combat","暗影散去 · "+t.name+" 现身")} 
  if (sneak) g.sneak = g.turn;
  let n = info.plus + (u.rage && info.range === 5 ? 2 : 0);
  if (info.die) {
    if (crit && u.card?.race === 12 && info.range === 5) n += roll(info.die);
    for (let i = 0; i < (crit ? 2 : 1); i++)
      n +=
        damageDie(u, info.die) +
        (u.k === 5 ? roll(4) : ["巨剑","巨锤"].includes(info.attack) ? damageDie(u, 6) : 0) +
        (sneak ? roll(6) + (level(u) >= 3 ? roll(6) : 0) : 0);
  }
  n=damage(g,u,t,kind,n,info.attack,crit)
  impact(g, u, t, n, r + info.hit, crit, false, resume,undefined,info.attack);
}
export function walk(g: Game, u: Unit, route: Route) {
  const trail = [idx(u)],
    cost = has(g, u, "倒地") ? 10 : 5;
  const fear = seesFear(g, u);
  let p: Pos = u;
  while (route.path.length) {
    const next = pos(route.path[0]);
    if (fear && dist(next, fear) < dist(p, fear)) {
      if (trail.length === 1 && !route.ignored.length)
        throw Error("恐慌中，无法接近恐惧源");
      note(g, "combat", "受恐慌影响，停止移动", u.name);
      break;
    }
    if (g.round && !g.disengaged) {
      const t = g.units.find(
        (x) =>
          x.hp &&
          x.k >= 4 !== u.k >= 4 &&
          g.order.includes(x.id) &&
          !x.reacted &&
          !has(g, x, "麻痹") &&
          !has(g, x, "失明") &&
          !route.ignored.includes(x.id) &&
          dist(x, p) <= 5 &&
          dist(x, next) > 5 &&
          clearLine(g.scene, x, p),
      );
      if (t) {
        g.pending = {
          kind: "借机攻击",
          by: t.id,
          other: u.id,
          key: crypto.randomUUID(),
          resume: route,
        };
        note(
          g,
          "combat",
          u.name + " 即将离开威胁范围 · 等待 " + t.name + " 的反应",
        );
        break;
      }
    }
    trail.push(route.path.shift()!);
    p = next;
    route.ignored = [];
    if (g.round) g.move -= cost;
    if (!g.units.some((t) => t !== u && !dist(t, p)) && (hazard(g,u,p)||step(g, u, p))) break;
  }
  if (trail.length > 1) {
    u.trail = trail;
    Object.assign(u, p);
  }
}
export function react(g: Game, who: string, c: Cmd) {
  const p = g.pending;
  need(p && p.key === c.target && [0, 1].includes(c.value!), "该反应已经处理");
  const u = g.units.find((t) => t.id === p.by)!,
    t = g.units.find((x) => x.id === p.other)!;
  need(who === "DM" || who === u.owner, "请等待反应角色的操作者决定");
  delete g.pending;
  if (c.value) u.reacted = true;
  else note(g, "combat", "放弃" + p.kind, u.name);
  if (p.kind === "借机攻击") {
    p.resume!.ignored.push(u.id);
    if (c.value) strike(g, u, t, "借机攻击", p.resume);
  } else if (c.value) {
    const slot = shieldRank(u);
    need(slot, "法术位不足");
    if (slot === 1) u.slots--;
    else u.upper = (u.upper ?? 0) - 1;
    u.shield = true;
    pulse(g,u,4)
    if (g.current === u.id) g.leveled = true;
    note(
      g,
      "combat",
      "施放护盾术 · 消耗 " +
        slot +
        " 环位，AC +5 至自己下回合开始，抵消本次伤害",
      u.name,
    );
    flash(g, [idx(u)], "格挡", "ice", t, u, "护盾术");
  } else {
    hurt(g, u, p.damage);
    if(!p.magic)pulse(g,t,2)
    note(g, "combat", u.name + " 受到 " + p.damage + " 点伤害");
    flash(
      g,
      [idx(u)],
      "命中",
      p.magic ? "arcane" : "fire",
      t,
      u,
      p.magic ? "魔法飞弹" : p.resume ? "借机攻击" : profile(t).attack,
    );
  }
  const mover = p.kind === "借机攻击" ? t : u;
  if (!g.pending && p.resume && mover.hp) walk(g, mover, p.resume);
}
export function condition(g: Game, u: Unit, c: Cmd) {
  const name = conditions[c.value!];
  need(Number.isInteger(c.value) && name, "未知状态");
  const on = !(name==="中毒"&&u.venom)&&!u.conditions?.includes(name);
  if(name==="中毒")delete u.venom;
  if (on && name === "恐慌")
    need(
      g.units.some((t) => t !== u && t.id === c.target && t.hp),
      "请选择恐惧源",
    );
  set(g, u, name, on, c.target);
  note(g, "combat", u.name + (on ? " 陷入" : " 解除") + name);
}
export function getUp(g: Game, u: Unit) {
  const cost = Math.floor(profile(u).speed / 2);
  need(has(g, u, "倒地") && (!g.round || g.move >= cost), "起身需要一半速度");
  if (g.round) g.move -= cost;
  set(g, u, "倒地", false);
  note(g, "combat", u.name + " 站了起来");
}
export function aid(g: Game, u: Unit, t?: Unit) {
  need(
    u.k < 4 && t && dying(t) && dist(u, t) <= 5 && clearLine(g.scene, u, t),
    "请靠近 5 尺内的濒死队友",
  );
  const r = checkDice(u, checkMode(g, u, 0)).value,
    adj = skillBonus(u, 11, profile(u).stats),
    ok = r + adj >= 10;
  if (ok) stabilize(t);
  if (g.round) g.action = false;
  note(
    g,
    "combat",
    "救助 " +
      t.name +
      " · 医药 " +
      r +
      signed(adj) +
      " / DC 10 · " +
      (ok ? "伤势稳定" : "失败"),
    u.name,
  );
}



