import {pulse,invoke,replenish} from "./forge"
import {shoot} from './explore'
import {recover,cannotCast} from './arsenal'
import {armorIssue} from './gear'
import {advance,camp,field,shortBed,hazard,lightOil,type World} from "./world";
import {
  type Item,
  type Scene,
  type Atlas,
  createScene,
  edit,
  pass,
  solid,
  clearLine,
  spawnSpot,
  interact,
  step,
  idx,
  pos,
  upgrade,
  vision,
} from "./scene";
import { type Build, jobs, attrs, skills, known } from "./phb";
import {
  derive,
  role,
  level,
  startHero,
  slots,
  restore,
  hasArmor,
  style,
  feature,
  sub,
  spellbook,
  skillBonus,
  saveBonus,
  relics,
  available,
} from "./hero";
import {
  type Pack,
  type Stores,
  type Order,
  stock,
  equipped,
  noisy,
} from "./gear";
import { inventory } from "./inventory";
import { W, H, valid } from "./grid";
import {
  type Battle,
  type Combatant,
  walk,
  react,
  hurt,
  has,
  aid,
  condition,
  checkMode,
  turnEnd,
  flash,
  turnStart,
  deathSave,
  dying,
  release,
  getUp,
  strike,
  heal,
  sameSide,
  targetable,
} from "./combat";
import { cast, prepare } from "./spells";
import { handle, type Request, type Ruling } from "./requests";
export const kinds = [
  {
    title: "战士",
    race: "人类",
    name: "凯恩",
    hp: 12,
    ac: 18,
    stats: [16, 14, 14, 10, 12, 8],
    speed: 30,
    attack: "长剑",
    range: 5,
    hit: 5,
    die: 8,
    plus: 3,
  },
  {
    title: "法师",
    race: "高等精灵",
    name: "希尔薇",
    hp: 8,
    ac: 12,
    stats: [8, 14, 14, 16, 12, 10],
    speed: 30,
    attack: "火焰箭",
    range: 120,
    hit: 5,
    die: 10,
    plus: 0,
  },
  {
    title: "游荡者",
    race: "木精灵",
    name: "蕾娜",
    hp: 10,
    ac: 14,
    stats: [10, 16, 14, 12, 14, 8],
    speed: 35,
    attack: "短弓",
    range: 80,
    hit: 5,
    die: 6,
    plus: 3,
  },
  {
    title: "牧师",
    race: "人类",
    name: "阿玛拉",
    hp: 10,
    ac: 18,
    stats: [14, 10, 14, 10, 16, 12],
    speed: 30,
    attack: "硬头锤",
    range: 5,
    hit: 4,
    die: 6,
    plus: 2,
  },
  {
    title: "哥布林",
    race: "类人生物",
    name: "哥布林",
    hp: 7,
    ac: 15,
    stats: [8, 14, 10, 10, 8, 8],
    speed: 30,
    attack: "弯刀",
    range: 5,
    hit: 4,
    die: 6,
    plus: 2,
  },
  {
    title: "狼",
    race: "野兽",
    name: "灰狼",
    hp: 11,
    ac: 13,
    stats: [12, 15, 12, 3, 12, 6],
    speed: 40,
    attack: "撕咬",
    range: 5,
    hit: 4,
    die: 4,
    plus: 2,
  },
];
export const abilities = ["力量", "敏捷", "体质", "智力", "感知", "魅力"];
export const mod = (s: number) => Math.floor((s - 10) / 2);
export const signed = (s: number) => (s >= 0 ? "+" + s : String(s));
export type Pos = { x: number; y: number };
import { faceIds } from "./phb";
import { origin } from "./appearance";
import { styles, type Style } from "./art";
type Appearance = {
  layered?: boolean;
  visage?: number;
  style?: Style;
  outfit?: number;
};
export type Unit = Pos &
  Combatant &
  Appearance & {
    id: string;
    name: string;
    k: number;
    hp: number;
    init: number;
    slots: number;
    wind: boolean;
    dodge: boolean;
    owner: string;
    card?: Build;
    level?: number;
    branch?: number;
    relic?: number;
    pool?: number;
    upper?: number;
    surge?: boolean;
    rage?: number;
    armorOff?: boolean;
    pack?: Pack;
    relentless?: boolean;
    bardExpert?: number[];
    lore?: number[];
    trail?: number[];
    tied?: boolean; food?: number; water?: number; torch?: number; bedDay?:number; hungry?: string; burnAt?: number;
  };
export type Entry = {
  type: string;
  by: string;
  text: string;
  at: number;
  total?: number;
};
export type Game = Battle & {
  patterns?:import("./forge").Blueprint[];
  world?:World;
  requests?: Request[];
  practice?: boolean;
  scene: Scene;
  vault?: Atlas;
  loot: string[];
  store?: Stores;
  echoes?: string[];
  monk?: number;
  sneak?: number;
  title: string;
  units: Unit[];
  log: Entry[];
  round: number;
  order: string[];
  current: string;
  move: number;
  action: boolean;
  bonus: boolean;
  turn: number;
  mark?: Pos & { at: number; by: string };
};
export type Cmd = Appearance &
  Ruling & {
    spells?: string[];
    order?: Order;
    confirm?: string;
    card?: Build;
    choices?: number[];
    expert?: number[];
    op: string;
    id?: string;
    target?: string;
    k?: number;
    name?: string;
    x?: number;
    y?: number;
    value?: number;
    die?: number;
    count?: number;
    mode?: number;
    text?: string;
    turn?: number;
    ability?: number;
    x2?: number;
    y2?: number;
    item?: Item;
    map?: string;
  };
export function profile(u: Unit) {
  const base = u.card ? derive(u) : { ...kinds[u.k] };
  if (!u.card && u.k < 4)
    base.hp +=
      (level(u) - 1) * Math.max(1, jobs[u.k].hd / 2 + 1 + mod(base.stats[2]));
  equipped(u, base);
  if (u.relic === 1) base.speed += 5;
  if (u.relic === 2) base.ac++;
  return base;
}
export const dist = (a: Pos, b: Pos) =>
  5 * Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
export const roll = (sides: number) =>
  1 +
  Math.floor(
    (crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296) * sides,
  );
// Halfling Luck rerolls only one die, even with advantage or disadvantage.
export function checkDice(u: Unit, mode: number) {
  const dice = [roll(20)];
  if (mode) dice.push(roll(20));
  const one = dice.indexOf(1),
    lucky = one >= 0 && [6, 7].includes(u.card?.race ?? -1);
  if (lucky) dice[one] = roll(20);
  const value = mode === -1 ? Math.min(...dice) : Math.max(...dice);
  return { value, dice, lucky };
}
export function requireThat(ok: unknown, msg: string): asserts ok {
  if (!ok) throw Error(msg);
}
const clean = (s: unknown, max: number) =>
  typeof s === "string" ? s.trim().slice(0, max) : "";
export function note(
  g: Game,
  type: string,
  text: string,
  by = "主持人",
  total?: number,
) {
  g.log.push({ type, text, by, total, at: Date.now() });
  g.log = g.log.slice(-90);
}
export function unit(
  k: number,
  x: number,
  y: number,
  id: string,
  owner = "DM",
  name = kinds[k].name,
): Unit {
  return {
    id,
    k,
    x,
    y,
    owner,
    name,
    hp: kinds[k].hp,
    slots: k === 1 || k === 3 ? 2 : 0,
    wind: k === 0,
    dodge: false,
    init: 0,
  };
}
export function fresh(demo: boolean, title = ""): Game {
  const units = [unit(4, 28, 14, "g"), unit(5, 32, 16, "w")];
  if (demo)
    units.unshift(
      unit(0, 15, 15, "a"),
      unit(1, 12, 14, "b"),
      unit(2, 10, 16, "c"),
      unit(3, 8, 14, "d"),
    );
  const g: Game = {
    scene: createScene("forest"),
    loot: [],
    title: clean(title, 20) || "余烬渡口",
    units,
    log: [],
    round: 0,
    turn: 0,
    order: [],
    current: "",
    move: 0,
    action: true,
    bonus: true,
  };
  note(
    g,
    "story",
    "暮色渐沉，石桥对岸传来一声低吼。篝火旁的行囊还在，守桥人却不见了。",
  );
  if (demo) {
    note(g, "chat", "桥那头有动静。要我先去看看吗？", "蕾娜");
    note(g, "roll", "感知检定 · 1d20 + 2", "蕾娜", 17);
    note(g, "story", "你发现断柱后藏着一只哥布林。它身旁的灰狼正盯着桥面。");
  }
  return g;
}
export function paths(g: Game, u: Unit, prev?: Map<number, number>) {
  const seen = new Map<number, number>(),
    queue: Pos[] = [u];
  const key = idx;
  const threatened =
    g.round && has(g, u, "恐慌")
      ? g.units.find((t) => t.id === u.fear && t.hp && clearLine(g.scene, u, t))
      : undefined;
  const taken = new Set(
    g.units
      .filter((t) => t !== u && t.hp > 0 && t.k >= 4 !== u.k >= 4)
      .map(key),
  );
  seen.set(key(u), 0);
  if (!profile(u).speed || u.tied) return seen;
  for (let i = 0; i < queue.length; i++) {
    const p = queue[i];
    for (const [dx, dy] of [
      [0, 1],
      [1, 0],
      [0, -1],
      [-1, 0],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ]) {
      const x = p.x + dx,
        y = p.y + dy,
        n = y * W + x;
      if (
        (threatened && dist({ x, y }, threatened) < dist(p, threatened)) ||
        seen.has(n) ||
        taken.has(n) ||
        !pass(g.scene, { x, y }) ||
        solid(g.scene, { x, y })
      )
        continue;
      if (
        dx &&
        dy &&
        !pass(g.scene, { x: p.x + dx, y: p.y }) &&
        !pass(g.scene, { x: p.x, y: p.y + dy })
      )
        continue;
      prev?.set(n, key(p));
      seen.set(n, seen.get(key(p))! + (g.round && has(g, u, "倒地") ? 10 : 5));
      queue.push({ x, y });
    }
  }
  return seen;
}
export function add(
  g: Game,
  k: number,
  name: string,
  owner: string,
  pos?: Pos,
) {
  requireThat(!g.round, "请在探索阶段增减角色");
  requireThat(
    Number.isInteger(k) && k >= 0 && k < 6 && g.units.length < 18,
    "角色类型有误或人数已满",
  );
  const p = pos || spawnSpot(g.scene, g.units);
  requireThat(
    p &&
      pass(g.scene, p) &&
      !g.scene.items.some((t) => !dist(t, p)) &&
      !g.units.some((t) => !dist(t, p)),
    "请选择未占用的地面",
  );
  let label = clean(name, 12) || kinds[k].name;
  if (g.units.some((t) => t.name === label)) {
    let i = 2;
    while (g.units.some((t) => t.name === label + i)) i++;
    label += i;
  }
  const t = unit(k, p.x, p.y, crypto.randomUUID(), owner, label);
  g.units.push(t);
  if (k < 4 || vision(g).includes(idx(t)))
    note(g, "system", label + " 加入了场景");
  return t;
}
export function recruit(g: Game, c: Build, owner: string) {
  const hero = startHero(c);
  const t = add(g, hero.k, hero.name, owner);
  Object.assign(t, hero, { name: t.name, x: t.x, y: t.y, owner, id: t.id });
  return t;
}
function finish(g: Game) {
  delete g.pending;
  g.disengaged = g.leveled = g.bonusSpell = false;
  g.round = 0;
  g.current = "";
  g.order = [];
  g.turn++;
  g.units.forEach((t) => {
    t.dodge = false;
    t.shield = t.reacted = false;
    delete t.combo;
    delete t.rage;
  });
  note(g, "system", "战斗结束，恢复自由探索");
}
function startTurn(g: Game, u: Unit) {
  g.current = u.id;
  g.turn++;
  u.dodge = false;
  if (u.rage && g.round >= u.rage) delete u.rage;
  g.move = profile(u).speed;
  g.action = true;
  g.bonus = true;
  note(g, "system", "第 " + g.round + " 轮 · 轮到 " + u.name + " 行动");
  turnStart(g, u);
  pulse(g,u,5)
  if(u.hp&&hazard(g,u,u,false)&&!dying(u))check(g);
}
function nextTurn(g: Game) {
  const prev = g.units.find((t) => t.id === g.current);
  if (prev) turnEnd(g, prev);
  const i = g.order.indexOf(g.current);
  for (let n = 1; n <= g.order.length; n++) {
    const at = (i + n) % g.order.length;
    if (at === 0) {g.round++;advance(g,1)}
    const next = g.units.find(
      (t) => t.id === g.order[at] && (t.hp > 0 || dying(t)),
    );
    if (next) {
      startTurn(g, next);
      return;
    }
  }
  finish(g);
}
function check(g: Game) {
  if (!g.round || g.pending) return;
  const alive = g.units.filter((t) => t.hp > 0 && g.order.includes(t.id));
  if (!alive.some((t) => t.k >= 4) || !alive.some((t) => t.k < 4)) finish(g);
  else if (
    !alive.some((t) => t.id === g.current) &&
    !g.units.some((t) => t.id === g.current && dying(t))
  )
    nextTurn(g);
}
export function apply(g: Game, who: string, c: Cmd) {
  upgrade(g);
  stock(g);
  requireThat(!c.map || c.map === g.scene.map, "场景已切换，请重试");
  const dm = who === "DM",
    actor = g.units.find((t) => t.owner === who),
    by = dm ? "主持人" : actor?.name || "玩家";
  const u = g.units.find((t) => t.id === c.id),
    target = g.units.find((t) => t.id === c.target);
  const p = { x: c.x!, y: c.y! };
  const v = c.value!;
  if (c.op === "react") {
    react(g, who, c);
    return check(g);
  }
  requireThat(
    !g.pending || ["stop", "chat", "ping"].includes(c.op),
    "正在等待反应，请先处理",
  );
  if(c.op==="epitaph"){
    requireThat(dm&&u&&!g.round,"请由主持人在探索时撰写遗言")
    u.epitaph=clean(c.text,100)
    return
  }
  if(c.op==="veil"){
    requireThat(dm&&!g.round&&u&&u.k>=4,"仅主持人可在探索中设置敌方隐形")
    u.veiled=!u.veiled
    return
  }
  if (c.op === "field") {field(g,who,c,u);return check(g)}
  if (c.op === "bag") {
    const active = g.round && g.units.find((t) => t.id === g.current);
    const speed = active ? profile(active).speed : 0;
    inventory(g, who, c, u, target);
    if (active && profile(active).speed < speed)
      g.move = Math.max(0, g.move + profile(active).speed - speed);
    return check(g);
  }
  if (["declare", "challenge", "resolve", "close"].includes(c.op))
    return handle(g, who, c);
  if (c.op === "condition") {
    requireThat(dm && u, "仅 DM 可以设置状态");
    return condition(g, u, c);
  }
  if (c.op === "end") {
    requireThat(
      g.round &&
        u &&
        g.current === u.id &&
        g.turn === c.turn &&
        (dm || u.owner === who),
      "当前并非该角色的回合",
    );
    return nextTurn(g);
  }
  if (c.op === "death") {
    requireThat(
      !g.round && u && dying(u) && (dm || u.owner === who),
      "战斗中将在回合开始时自动豁免",
    );
    return deathSave(g, u);
  }
  if (c.op === "release") {
    requireThat(
      u && u.focus && (dm || u.owner === who),
      "不可操控该角色或未专注",
    );
    return release(g, u);
  }
  if (u && ["slot", "cantrip", "spend", "interact"].includes(c.op))
    requireThat(!has(g, u, "麻痹"), "麻痹中，无法行动");

  if (
    [
      "travel",
      "sky",
      "fog",
      "undo",
      "rename",
      "brush",
      "relocate",
      "deleteItem",
      "rearm",
      "item",
    ].includes(c.op)
  ) {
    requireThat(dm, "仅主持人可以编辑场景");
    return edit(g, c);
  }
  if (c.op === "recruit") {
    requireThat(dm && c.card, "仅 DM 可以向场景添加角色");
    recruit(g, c.card, "DM");
    return;
  }
  if (c.op === "level") {
    requireThat(
      dm &&
        !g.round &&
        u &&
        u.k < 4 &&
        level(u) < 3 &&
        c.value === level(u) + 1,
      "仅 DM 可在探索时提升一级，当前上限为 3 级",
    );
    const job = jobs[role(u)],
      was = profile(u),
      [s1, s2] = slots(u),
      max = feature(u);
    if (job.branchAt === c.value) {
      requireThat(
        Number.isInteger(c.mode) && job.branches[c.mode!],
        "请选择本级职业分支",
      );
      if (role(u) === 5 && u.card) {
        const proficient = known(u.card),
          more = c.mode === 0 ? c.choices : [],
          expert = c.expert;
        requireThat(
          Array.isArray(more) &&
            more.length === (c.mode === 0 ? 3 : 0) &&
            new Set(more).size === more.length &&
            more.every(
              (i) =>
                Number.isInteger(i) &&
                i >= 0 &&
                i < 18 &&
                !proficient.includes(i),
            ),
          "请为逸闻学院选择三项新技能",
        );
        requireThat(
          Array.isArray(expert) &&
            expert.length === 2 &&
            expert[0] !== expert[1] &&
            expert.every((i) => [...proficient, ...more].includes(i)),
          "请选择两项专精",
        );
        u.lore = more;
        u.bardExpert = expert;
      }
      u.branch = c.mode;
    }
    u.level = c.value;
    const next = profile(u),
      [t1, t2] = slots(u);
    if (u.hp) u.hp += next.hp - was.hp;
    if (role(u) === 11 && t2) {
      u.upper = u.slots;
      u.slots = 0;
    } else {
      u.slots += t1 - s1;
      u.upper = (u.upper || 0) + t2 - s2;
    }
    u.pool = (u.pool || 0) + feature(u) - max;
    if (role(u) === 0 && u.level === 2) u.surge = true;
    return note(
      g,
      "system",
      u.name +
        " 升至 " +
        u.level +
        " 级 · " +
        job.name +
        " " +
        sub(u) +
        " · 最大生命 +" +
        (next.hp - was.hp),
    );
  }
  if (c.op === "armor") {
    requireThat(
      u &&
        hasArmor(u) &&
        (dm || u.owner === who) &&
        !g.round &&
        (v === 0 || v === 1),
      "请在探索阶段更换自己角色的防具",
    );
    u.armorOff = v === 0;
    return note(
      g,
      "system",
      u.name +
        (u.armorOff ? " 卸下" : " 穿上") +
        "防具 · AC " +
        profile(u).ac +
        " · 速度 " +
        profile(u).speed +
        " 尺",
    );
  }
  if (c.op === "equip") {
    requireThat(
      u && u.k < 4 && (dm || u.owner === who) && !g.round,
      "请在探索时选择自己的冒险者",
    );
    requireThat(
      Number.isInteger(v) &&
        (v === -1 || (v >= 0 && v < relics.length && available(g, v))),
      "行囊中没有这件遗物",
    );
    requireThat(
      v === -1 || !g.units.some((t) => t.relic === v && t !== u),
      "这件遗物已被队友佩戴",
    );
    u.relic = v === -1 ? undefined : v;
    return note(
      g,
      "system",
      u.name +
        (v === -1
          ? " 卸下了遗物"
          : " 佩戴「" + relics[v].label + "」 · " + relics[v].effect),
    );
  }
  if (c.op === "skill" || c.op === "save") {
    const save = c.op === "save";
    let mode = c.mode ?? 0;
    requireThat(
      u &&
        u.k < 4 &&
        (dm || who === u.owner) &&
        Number.isInteger(v) &&
        v >= 0 &&
        v < (save ? 6 : 18) &&
        [-1, 0, 1].includes(mode),
      "请检查检定选项",
    );
    const a = profile(u).stats,
      adj = save ? saveBonus(u, v, a) : skillBonus(u, v, a);
    if (!save) mode = checkMode(g, u, mode, v === 0, v === 3 && noisy(u));
    else if (v < 2 && (has(g, u, "麻痹") || !u.hp))
      return note(g, "roll", abilities[v] + "豁免自动失败", u.name);
    else if (((u.rage && v === 0) || (u.dodge && v === 1)) && mode !== 1)
      mode++;
    if(armorIssue(u)&&v<(save?2:4))mode=mode>0?0:-1
    const { dice: rolls, lucky, value } = checkDice(u, mode);
    const result = value + adj;
    return note(
      g,
      "roll",
      (save ? attrs[v] + "豁免" : skills[v] + "检定") +
        " · " +
        (mode === 1 ? "优势 " : mode === -1 ? "劣势 " : "") +
        "d20" +
        signed(adj) +
        " [" +
        rolls.join(", ") +
        "]" +
        (lucky ? " · 幸运重掷" : ""),
      u.name,
      result,
    );
  }
  if (c.op === "spend") {
    requireThat(
      u &&
        (dm || u.owner === who) &&
        u.hp &&
        u.pool &&
        [5, 7].includes(role(u)),
      "该角色没有可用的职业资源",
    );
    if (g.round) {
      requireThat(
        g.current === u.id && g.turn === c.turn && g.bonus,
        "需要在自己的回合使用附赠动作",
      );
      g.bonus = false;
    }
    u.pool--;
    return note(
      g,
      "combat",
      u.name +
        " 使用" +
        (role(u) === 5 ? "诗人激励 · d6" : "气") +
        " · 剩余 " +
        u.pool +
        " 次，效果由 DM 裁定",
    );
  }
  let place=""
  if(u&&["slot","cantrip"].includes(c.op)){
    requireThat(!cannotCast(g,u),cannotCast(g,u))
    if(c.x!=null||c.y!=null){
      requireThat(valid(p),"指定施法位置")
      place=" → ("+p.x+", "+p.y+")"
      flash(g,[idx(p)],"待裁定","arcane",u,p,"施法")
    }
  }
  if (c.op === "cantrip") {
    requireThat(
      u &&
        u.hp &&
        (dm || who === u.owner) &&
        !u.rage &&
        typeof c.text === "string" &&
        c.text &&
        spellbook(u, profile(u).stats)?.cantrip.split(" ").includes(c.text),
      "请检查角色与戏法",
    );
    requireThat(
      !g.round || g.current === u.id && c.turn === g.turn && g.action,
      "需要本回合的动作",
    );
    if(g.round)g.action = false;else advance(g,1);
    pulse(g,u,4)
    return note(
      g,
      "combat",
      "施放戏法 · " + c.text +place+ "，效果由 DM 裁定",
      u.name,
    );
  }
  if (c.op === "slot") {
    requireThat(
      u && (dm || u.owner === who) && u.hp && [1, 2].includes(v),
      "请检查法术位",
    );
    if (g.round)
      requireThat(
        g.current === u.id && g.turn === c.turn && g.action,
        "需要在自己的回合使用动作",
      );
    requireThat(
      !u.rage && (!g.round || !g.bonusSpell),
      "无法在狂暴或附赠施法后使用",
    );
    if(!g.round)advance(g,1)
    const pool = v === 1 ? "slots" : "upper";
    requireThat(u[pool], "法术位已耗尽");
    u[pool] = (u[pool] ?? 0) - 1;
    pulse(g,u,4)
    if (g.round) {
      g.action = false;
      g.leveled = true;
    }
    return note(
      g,
      "combat",
      u.name +
        " 消耗一个" +
        (v === 1 ? "一" : "二") +
        "环法术位 · " +
        (clean(c.text, 24) || "效果由 DM 裁定")+place+" · 主持裁定",
    );
  }
  if (c.op === "wear") {
    requireThat(u && (dm || u.owner === who), "仅可更换自己角色的外观");
    if (u.k < 4) {
      requireThat(
        Number.isInteger(c.visage) &&
          faceIds(origin(u))[c.visage!] !== undefined,
        "请选择该种族的容貌",
      );
      requireThat(
        c.style === undefined || c.style === "classic" || c.style === "anime",
        "请选择可用的棋子风格",
      );
      u.visage = c.visage;
      u.layered = c.style !== "classic";
      u.style = u.layered ? "anime" : "classic";
      u.outfit = 0;
      return;
    }
    const { style, outfit } = c;
    requireThat(
      typeof style === "string" && Object.hasOwn(styles, style) && outfit === 0,
      "请选择可用的外观",
    );
    u.style = style;
    u.outfit = outfit;
    return;
  }
  if (c.op === "interact") {
    requireThat(u && u.hp && (dm || u.owner === who), "请选中自己的角色");
    return interact(g, u, c.target);
  }
  if (c.op === "chat") {
    const msg = clean(c.text, 280);
    requireThat(msg, "请输入内容");
    return note(g, dm ? "story" : "chat", msg, by);
  }
  if (c.op === "ping") {
    requireThat(
      Number.isInteger(p.x) &&
        Number.isInteger(p.y) &&
        p.x >= 0 &&
        p.x < W &&
        p.y >= 0 &&
        p.y < H,
      "地图范围外",
    );
    g.mark = { ...p, by, at: Date.now() };
    return;
  }
  if (c.op === "roll") {
    const die = c.die!,
      count = c.count!,
      mode = c.mode || 0;
    requireThat(
      [4, 6, 8, 10, 12, 20, 100].includes(die) &&
        Number.isInteger(count) &&
        count >= 1 &&
        count <= 10 &&
        Number.isInteger(v) &&
        Math.abs(v) <= 99 &&
        [-1, 0, 1].includes(mode),
      "骰子参数有误",
    );
    requireThat(
      !mode || (die === 20 && count === 1),
      "优势与劣势仅支持单次 d20",
    );
    const a = c.ability;
    if (a !== undefined)
      requireThat(
        u &&
          (dm || u.owner === who) &&
          Number.isInteger(a) &&
          a >= 0 &&
          a < 6 &&
          count === 1 &&
          die === 20 &&
          v === mod(profile(u).stats[a]),
        "检定参数有误",
      );
    const rolls =
      a !== undefined && u
        ? checkDice(u, mode).dice
        : Array.from({ length: mode ? 2 : count }, () => roll(die));
    const sum =
      (mode === 1
        ? Math.max(...rolls)
        : mode === -1
          ? Math.min(...rolls)
          : rolls.reduce((a, b) => a + b, 0)) + v;
    return note(
      g,
      "roll",
      (a === undefined ? "" : abilities[a] + "检定 · ") +
        (mode === 1 ? "优势 " : mode === -1 ? "劣势 " : "") +
        (mode ? 1 : count) +
        "d" +
        die +
        (v ? signed(v) : "") +
        " [" +
        rolls.join(", ") +
        "]",
      a !== undefined ? u!.name : by,
      sum,
    );
  }
  if (
    ["start", "stop", "add", "remove", "hp", "rest", "shortRest"].includes(c.op)
  ) {
    requireThat(dm, "仅主持人可以操作");
    if (c.op === "start") {
      const lit = vision(g);
      const actors = g.units.filter((t) => t.k < 4 || lit.includes(idx(t)));
      for(const t of actors)delete t.veiled
      requireThat(
        !g.round &&
          [true, false].every((side) =>
            actors.some((t) => t.k >= 4 === side && t.hp > 0),
          ),
        "需要双方都有可见且可行动的角色",
      );
      for (const t of actors)
        t.init =
          checkDice(t, 0).value +
          mod(profile(t).stats[1]) +
          (t.relic === 0 ? 2 : 0) +
          (role(t) === 5 && level(t) >= 2 ? 1 : 0);
      const order = actors.sort(
        (a, b) => b.init - a.init || profile(b).stats[1] - profile(a).stats[1],
      );
      g.order = order.map((t) => t.id);
      g.round = 1;
      note(
        g,
        "system",
        "战斗开始 · 先攻 " +
          order
            .filter((t) => t.hp)
            .map((t) => t.name + " " + t.init)
            .join(" · "),
      );
      return startTurn(g, order.find((t) => t.hp > 0 || dying(t))!);
    }
    if (c.op === "stop") {
      requireThat(g.round, "尚未开始战斗");
      return finish(g);
    }
    if (c.op === "add") {
      add(g, c.k!, c.name || "", "DM", p);
      return;
    }
    if (c.op === "shortRest") {
      requireThat(!g.round, "战斗时无法短休");
      advance(g,600);
      for (const t of g.units.filter((t) => t.k < 4)) {
        shortBed(g,t);
        replenish(t,1)
        t.breathUsed = false;
        if (role(t) === 0) {
          t.wind = true;
          t.surge = level(t) >= 2;
        }
        if (role(t) === 7) t.pool = feature(t);
        if (role(t) === 11) [t.slots, t.upper] = slots(t);
      }
      return note(
        g,
        "system",
        "全队完成短休 · 恢复回气、动作如潮、气和契约法术位。生命骰由 DM 结算。",
      );
    }
    if (c.op === "rest") {
      requireThat(!g.round, "战斗时无法长休");
      camp(g,true);return;
    }
    requireThat(u, "请选择角色");
    if (c.op === "remove") {
      requireThat(
        !g.round && u.owner === "DM",
        "只能在探索时移除主持人控制的单位",
      );
      g.requests = g.requests?.filter((r) => r.id !== u.id);
      g.store!.deals = g.store!.deals.filter(
        (d) => d.from !== u.id && d.to !== u.id,
      );
      g.units = g.units.filter((t) => t !== u);
      return note(g, "system", u.name + " 离开了场景");
    }
    requireThat(Number.isInteger(v), "请输入生命值");
    if (v < u.hp) {
      const pre = u.relentless;
      u.relentless = false;
      hurt(g, u, u.hp - Math.max(0, v),false,true);
      u.relentless = pre;
    } else {
      u.hp = Math.min(profile(u).hp, v);
      if (u.hp) delete u.death;
    }
    note(g, "system", u.name + " 的生命值调整为 " + u.hp);
    return check(g);
  }
  requireThat(u && u.hp && (dm || u.owner === who), "无法操控该角色");
  requireThat(!has(g, u, "麻痹"), "麻痹中，无法行动");
  const info = profile(u),
    j = role(u);
  if (g.round)
    requireThat(
      g.current === u.id && c.turn === g.turn,
      "当前并非该角色的回合",
    );
  if(c.op==="invoke"){
    invoke(g,u,c)
    return check(g)
  }
  if(["attack","off","bolt"].includes(c.op)){
    shoot(g,u,c)
    return check(g)
  }
  if(c.op==="recoverArrows"){recover(g,u);advance(g,10);return}
  if (c.op === "prepare") return prepare(g, u, c);
  if (c.op === "stand") return getUp(g, u);
  if (c.op === "aid") {
    requireThat(!g.round || g.action, "没有可用动作");
    return aid(g, u, target);
  }
  if (c.op === "cast" || c.op === "magic" || c.op === "word") {
    if (c.op !== "cast") {
      requireThat(target, "请选择目标");
      c = {
        ...c,
        x: target.x,
        y: target.y,
        text: c.op === "word" ? "治愈真言" : "魔法飞弹",
        value: 1,
      };
    }
    if (
      !dm &&
      g.scene.fog &&
      ["人类定身术", "魔法飞弹", "治愈真言", "疗伤术", "虔诚护盾"].includes(
        c.text!,
      )
    )
      requireThat(
        vision(g).includes(idx({ x: c.x!, y: c.y! })),
        "目标不在队伍视野内",
      );
    cast(g, u, c);
    if(c.text!=="龙息")pulse(g,u,4)
    return check(g);
  }
  if (c.op === "move") {
    requireThat(info.speed > 0, "已超出负重，请先减轻行囊");
    requireThat(
      pass(g.scene, p) &&
        !solid(g.scene, p) &&
        !g.units.some((t) => t !== u && !dist(t, p)),
      "目标格无法通行",
    );
    if (!dm && g.scene.fog)
      requireThat(
        vision(g).includes(idx(p)) || g.scene.seen.includes(idx(p)),
        "请先靠近这片未探索区域",
      );
    const prev = new Map<number, number>();
    const cost = paths(g, u, prev).get(idx(p));
    requireThat(cost !== undefined, "没有可走的路径");
    if (g.round) requireThat(g.move >= cost, "剩余移动距离不足");
    const route: number[] = [];
    for (let i = idx(p); i !== idx(u); i = prev.get(i)!) route.unshift(i);
    if(!g.round&&route.length)advance(g,1);
    walk(g, u, { path: route, ignored: [] });
    return check(g);
  }
  requireThat(g.round, "请先进入战斗");
  if (c.op === "disengage") {
    const quick = j === 2 && level(u) >= 2 && v === 1;
    requireThat(!g.disengaged && (quick ? g.bonus : g.action), "无法撤离");
    if (quick) g.bonus = false;
    else g.action = false;
    g.disengaged = true;
    return note(g, "combat", "撤离 · 本回合移动不会引发借机攻击", u.name);
  }
  if (c.op === "surge") {
    requireThat(
      j === 0 && u.surge && !g.action,
      "请先消耗动作，并确认动作如潮可用",
    );
    u.surge = false;
    g.action = true;
    return note(g, "combat", "动作如潮 · 获得额外动作", u.name);
  }
  const bonus = ["wind", "word", "cunning", "rage", "martial"].includes(c.op);
  requireThat(
    bonus ? g.bonus : g.action,
    bonus ? "附赠动作已用完" : "本回合动作已用完",
  );
  let msg = "";
  if (c.op === "dash" || c.op === "cunning") {
    requireThat(!bonus || (j === 2 && level(u) >= 2), "无法使用该能力");
    g.move += info.speed;
    msg = "疾走，移动距离增加 " + info.speed + " 尺";
  } else if (c.op === "dodge") {
    u.dodge = true;
    msg = "采取闪避姿态，直至下个回合";
  } else if (c.op === "rage") {
    requireThat(j === 4 && u.pool && !u.rage, "狂暴不可用");
    u.pool--;
    release(g, u);
    u.rage = g.round + 10;
    msg = "进入狂暴 · 力量近战伤害 +2，受到的物理攻击伤害减半";
  } else if (c.op === "wind") {
    requireThat(j === 0 && u.wind, "回气已耗尽");
    u.wind = false;
    const hp = Math.min(info.hp - u.hp, roll(10) + level(u));
    u.hp += hp;
    flash(g, [idx(u)], "回气", "heal", u, u, "回气");
    msg = "回气，恢复 " + hp + " 点生命";
  } else {
    requireThat(target, "请选择目标");
    requireThat(
      g.order.includes(target.id) && clearLine(g.scene, u, target),
      "目标不在战斗中或视线受阻",
    );
    const d = dist(u, target);
    requireThat(targetable(target), "目标已死亡或被击败");
    if (c.op === "lay") {
      requireThat(
        j === 8 && d <= 5 && u.pool && target.hp < profile(target).hp,
        "请靠近受伤的目标并检查圣疗池",
      );
      if (!sameSide(u, target))
        requireThat(c.confirm === target.id, "请确认治疗敌方");
      const hp = Math.min(5, u.pool, profile(target).hp - target.hp);
      heal(target, hp);
      flash(g, [idx(target)], "圣疗", "heal", u, target, "圣疗");
      u.pool -= hp;
      msg =
        (sameSide(u, target) ? "圣疗 · " : "圣疗 · 治疗敌方 · ") +
        target.name +
        " 恢复 " +
        hp +
        " 点生命";
    } else {
      requireThat(target.id !== u.id, "请选择自身以外的目标");
      if (sameSide(u, target))
        requireThat(c.confirm === target.id, "请确认攻击友方");
      requireThat(
        (c.op === "martial" && j === 7 && g.monk === g.turn) &&
          d <=
            (info.range === 80 ? 320 : info.range === 150 ? 600 : info.range),
        "目标超出攻击范围",
      );
      strike(g, u, target, c.op);
    }
  }
  if (bonus) g.bonus = false;
  else g.action = false;
  if (msg) note(g, "combat", msg, u.name);
  check(g);
}



