import { publicBags, openChest } from "./inventory";
import { hurt, has } from "./combat";
import {
  type Game,
  type Unit,
  type Cmd,
  type Pos,
  unit,
  note,
  checkDice,
  profile,
  dist,
} from "./game";
import { saveBonus } from "./hero";
import { art, artOf } from "./art";
import { W, idx, pos, valid, cells } from "./grid";
import { arrivals, blocksView, isFloor, sealed } from "./terrain";
import { landmarks, landmark } from "./landmarks";
export { idx, pos, valid };
import {quiet} from "./arsenal"
export type Kind = "prop" | "npc" | "chest" | "trap" | "story" | "light";
export type Item = Pos & {
  device?:string; integrity?:number;
  id: string;
  kind: Kind;
  fixed?: boolean;
  art?: string;
  reward?: string;
  bright?: boolean;
  locked?: boolean; revealed?:boolean; concealed?:boolean; extinguished?:boolean;
  name: string;
  text: string;
  secret: string;
  need?: string;
  reply?: string;
  dc: number;
  damage: number;
  unlock: boolean;
  used: boolean;
};
export type MapKey = "forest" | "crypt";
export type Scene = {
  map: MapKey;
  name: string;
  edition?: number;
  items: Item[];
  walls: number[];
  hidden: number[];
  fog: boolean;
  sky: "day" | "night" | "rain";
  seen: number[];
  undo?: string[];
  lit?: number[];
  zones?:import("./world").Zone[];
};
export type Atlas = {
  scene: Scene;
  enemies: Unit[];
  spots: Record<string, Pos>;
};
export const names = {
  prop: "陈设",
  npc: "人物",
  chest: "宝箱",
  trap: "陷阱",
  story: "剧情",
  light: "火光",
};
function ensure(ok: unknown, msg: string): asserts ok {
  if (!ok) throw Error(msg);
}
export function createScene(map: MapKey): Scene {
  const crypt = map === "crypt";
  const s: Scene = {
    map,
    name: crypt ? "沉钟地窖" : "余烬渡口",
    edition: 4,
    items: [],
    walls: [],
    hidden: crypt ? cells.filter((i) => sealed(pos(i))) : [],
    fog: crypt,
    sky: crypt ? "night" : "day",
    seen: [],
  };
  function put(
    id: string,
    kind: Kind,
    x: number,
    y: number,
    name: string,
    text: string,
    secret = "",
    unlock = false,
  ) {
    const o: Item = {
      id,
      kind,
      name,
      x,
      y,
      text,
      secret,
      dc: 12,
      damage: 3,
      unlock,
      used: false,
    };
    s.items.push(o);
    return o;
  }
  if (!crypt) {
    const mila = put(
      "forest-245",
      "npc",
      9,
      23,
      "守桥人之女 · 米菈",
      "父亲最后一次巡夜，带走了那枚铜铃。你们能帮我找找吗？西岸桥头的箱子里有他的手记。",
      "向玩家暗示地窖入口藏在东岸。",
    );
    mila.need = "刻有月纹的铜铃";
    mila.reply =
      "这是父亲的铃……你听，桥下的钟声停了。米菈把铜铃系回桥栏。渡口的第一艘船终于靠了岸。";
    put(
      "forest-181",
      "story",
      24,
      15,
      "桥心的回声",
      "脚下响了三声钟。日轮钟庭东侧，石门缓缓开启，露出一条通往地下的石阶。",
      "此时可带领全队进入沉钟地窖。",
    );
    put(
      "forest-184",
      "trap",
      30,
      15,
      "震响符文",
      "尘土扬起，脚下的符文发出刺耳的嗡鸣。",
    );
  } else {
    put(
      "crypt-149",
      "npc",
      9,
      14,
      "失踪的守桥人",
      "小心红毯尽头的铭文。沿长廊向东走到罗盘中央，东北方的宝库就会开启。",
      "他有意避谈自己为何来到这里。",
    );
    put(
      "crypt-179",
      "story",
      24,
      14,
      "沉钟苏醒",
      "罗盘开始旋转，东北方的墙壁沉入地下，空气中飘出一缕松香。",
      "踏上罗盘后开启宝库。",
      true,
    );
    put(
      "crypt-176",
      "trap",
      13,
      15,
      "碎裂的铭文",
      "石缝里迸出一阵冰冷的蓝光。",
    );
  }
  for (const l of landmarks.filter((t) => t.map === map)) {
    const o = put(l.id, l.kind, l.x, l.y, l.name, l.text);
    o.fixed = true;
    o.reward = l.reward;
    o.art = l.art;
  }
  return s;
}
// v3 stored tile numbers in a 24-column grid, including its built-in walls.
// Transfer progress and custom placements once. Never seed a redacted view.
function expand(old: Scene, pieces: Pos[]) {
  if (old.edition === 4 || old.lit) return;
  const s = createScene(old.map),
    crypt = s.map === "crypt";
  s.name = old.name;
  s.sky = old.sky;
  s.fog = old.fog;
  const oldWall = (x: number, y: number) =>
    crypt &&
    (x === 0 ||
      x === 23 ||
      y === 0 ||
      y === 15 ||
      ((x === 6 || x === 17) && (y < 6 || y > 9)) ||
      ((y === 4 || y === 11) && (x < 5 || x > 18)) ||
      ((x === 8 || x === 15) && (y === 5 || y === 10)));
  const oldSeal = (x: number, y: number) =>
    crypt && x >= 18 && x <= 22 && y >= 1 && y <= 5;
  const larger = (arr: number[], skip?: (x: number, y: number) => boolean) =>
    arr.flatMap((i) => {
      const x = i % 24,
        y = Math.floor(i / 24);
      if (skip?.(x, y)) return [];
      const n = idx({ x: x * 2, y: y * 2 });
      return [n, n + 1, n + W, n + W + 1];
    });
  const blocked = new Set(s.items.map(idx));
  s.walls = larger(old.walls, oldWall).filter(
    (i) => !blocked.has(i) && isFloor(s.map, pos(i)),
  );
  if (!old.hidden.some((i) => oldSeal(i % 24, Math.floor(i / 24))))
    s.hidden = [];
  s.hidden = [...new Set([...s.hidden, ...larger(old.hidden, oldSeal)])];
  s.seen = larger(old.seen);
  const reserved = new Set(s.items.map(idx));
  function place(p: Pos) {
    const goal = { x: p.x * 2 + 1, y: p.y * 2 + 1 };
    const n = cells
      .filter((i) => !reserved.has(i) && pass(s, pos(i)))
      .sort((a, b) => dist(pos(a), goal) - dist(pos(b), goal))[0];
    if (n === undefined) throw Error("旧地图没有可用位置");
    reserved.add(n);
    Object.assign(p, pos(n));
    delete (p as Unit).trail;
  }
  for (const o of old.items) {
    const v = s.items.find((t) => t.id === o.id);
    if (v) {
      const custom =
        !o.id.startsWith("decor-") ||
        o.secret ||
        o.unlock ||
        o.text !== art[o.art || ""]?.text ||
        o.name !== art[o.art || ""]?.label ||
        o.reward !== art[o.art || ""]?.reward;
      if (custom && o.kind === v.kind) {
        const { x, y, fixed } = v;
        Object.assign(v, o, { x, y, fixed });
        if (
          !o.secret &&
          o.kind === "light" &&
          [
            "壁灯",
            "油灯",
            "秘室火盆",
            "月火",
            "古老的火盆",
            "石阶火盆",
          ].includes(o.name)
        )
          v.name = landmark(v)?.name || o.name;
      }
      v.used = o.used;
      v.bright = o.bright;
    } else if (
      !o.id.startsWith("decor-") ||
      o.secret ||
      o.unlock ||
      o.name !== art[o.art || ""]?.label ||
      o.text !== art[o.art || ""]?.text ||
      o.reward !== art[o.art || ""]?.reward
    ) {
      const copy = { ...o };
      place(copy);
      s.items.push(copy);
    }
  }
  for (const p of pieces) place(p);
  Object.assign(old, s, { undo: [] });
}
export function upgrade(g: Game) {
  if (!g.scene)
    g.scene = { ...createScene("forest"), edition: undefined, items: [] };
  if (g.scene.edition !== 4 && !g.scene.lit) {
    expand(g.scene, g.units);
    delete g.mark;
  }
  if (g.vault)
    expand(g.vault.scene, [
      ...g.vault.enemies,
      ...Object.values(g.vault.spots),
    ]);
  g.loot ??= [];
  return g;
}
export function pass(s: Scene, p: Pos) {
  return (
    valid(p) &&
    isFloor(s.map, p) &&
    !s.walls.includes(idx(p)) &&
    !s.hidden.includes(idx(p))
  );
}
export const solid = (s: Scene, p: Pos) =>
  s.items.some(
    (o) =>
      idx(o) === idx(p) && ["npc", "chest", "light", "prop"].includes(o.kind),
  );
export function spawnSpot(s: Scene, occupied: Unit[], preferred?: Pos) {
  const choices = preferred ? [preferred] : [];
  choices.push(...arrivals[s.map]);
  const start = arrivals[s.map][0];
  const nearby = cells
    .map(pos)
    .filter((p) => dist(p, start) <= 35)
    .sort((a, b) => dist(a, start) - dist(b, start));
  choices.push(...nearby);
  return [...choices, ...cells.map(pos)].find(
    (p) =>
      pass(s, p) &&
      !s.items.some((o) => idx(o) === idx(p) && (!o.used || solid(s, p))) &&
      !occupied.some((t) => !dist(p, t)),
  );
}
// Grid sight lines stop at masonry and sealed rooms.
export function clearLine(s: Scene, a: Pos, b: Pos) {
  const n = dist(a, b) / 5;
  for (let i = 1; i < n; i++) {
    const j = idx({
      x: Math.round(a.x + ((b.x - a.x) * i) / n),
      y: Math.round(a.y + ((b.y - a.y) * i) / n),
    });
    if (s.items.some(o=>o.device==="wall"&&idx(o)===j)||blocksView(s.map, j) || s.walls.includes(j) || s.hidden.includes(j))
      return false;
  }
  return true;
}
export function vision(g: Game) {
  const s = g.scene;
  const eyes = g.units.filter((t) => t.k < 4 && t.hp);
  const radius = s.sky === "day" ? 6 : s.sky === "rain" ? 5 : 4;
  const lights = s.items.filter(
    (o) => o.kind === "light" && !o.extinguished && !s.hidden.includes(idx(o)),
  );
  const moving=[...eyes.filter(a=>(a.torch||0)>(g.world?.tick||0)),...(s.zones||[]).filter(z=>z.kind==='fire')]
  return cells.filter((i) => {
    if (s.hidden.includes(i)) return false;
    if (!s.fog) return true;
    const p = pos(i);
    return eyes.some((a) => {
      const d = dist(a, p) / 5;
      return (
        (d <= radius || (d<=9&&moving.some(l=>dist(l,p)<=40&&clearLine(s,l,p))) ||
          (d <= radius + 3 &&
            lights.some(
              (l) => dist(l, p) <= (l.bright ? 20 : 10) && clearLine(s, l, p),
            ))) &&
        clearLine(s, a, p)
      );
    });
  });
}
export function remember(g: Game) {
  if (g.scene.fog)
    g.scene.seen = Array.from(new Set([...g.scene.seen, ...vision(g)]));
}
export function playerView(g: Game, who = ""): Game {
  const s = g.scene,
    lit = vision(g);
  const seen = s.seen.filter((i) => !s.hidden.includes(i));
  const allowed = new Set([...lit, ...seen]);
  const units = g.units
    .filter((t) => !t.veiled && (t.k < 4 || lit.includes(idx(t)) || g.order.includes(t.id)))
    .map((t) =>
      t.k >= 4 && t.trail?.some((i) => !lit.includes(i))
        ? { ...t, trail: undefined }
        : t,
    );
  const scene: Scene = {
    edition: 4,
    map: s.map,
    name: s.name,
    sky: s.sky,
    fog: s.fog,
    lit,
    zones:(s.zones||[]).filter(z=>lit.includes(idx(z))&&(z.kind!=="rope"||lit.includes(idx({x:z.ex!,y:z.ey!})))),
    seen,
    walls: s.walls.filter((i) => allowed.has(i)),
    hidden: cells.filter((i) => !allowed.has(i)),
    items: s.items
      .filter(
        (o) =>
          lit.includes(idx(o)) && !o.concealed &&
          (o.revealed || !(["trap", "story"].includes(o.kind) && !o.used)),
      )
      .map((o) => ({
        ...o,
        reward: undefined,
        secret: "",
        need: "",
        reply: "",
        text: o.used ? o.text : "",
        damage: 0,
        dc: 0,
        unlock: false,
      })),
  };
  const { vault, ...base } = g;
  return publicBags({ ...base, scene, units }, who, lit);
}
function travel(g: Game) {
  const old = g.scene,
    crypt = old.map === "forest";
  const next = g.vault || {
    scene: createScene(crypt ? "crypt" : "forest"),
    enemies: crypt
      ? [
          unit(4, 27, 15, "keeper", "DM", "守钟精怪"),
          unit(5, 31, 14, "hound", "DM", "墓园犬"),
        ]
      : [unit(4, 28, 14, "g"), unit(5, 32, 16, "w")],
    spots: {} as Record<string, Pos>,
  };
  const party = g.units.filter((t) => t.k < 4);
  ensure(party.length + next.enemies.length <= 18, "目的地单位已满");
  const spots = Object.fromEntries(
    party.map((t) => [t.id, { x: t.x, y: t.y }]),
  );
  g.vault = { scene: old, enemies: g.units.filter((t) => t.k >= 4), spots };
  g.scene = next.scene;
  const arrived = [...next.enemies];
  for (const hero of party) {
    const p = spawnSpot(g.scene, arrived, next.spots[hero.id]);
    ensure(p, "目的地没有足够的落脚点");
    arrived.push({ ...hero, ...p, trail: undefined });
  }
  g.units = [...arrived.slice(next.enemies.length), ...next.enemies];
  g.turn++;
  delete g.mark;
  note(g, "system", "全队进入「" + g.scene.name + "」");
}
function rememberEdit(s: Scene) {
  const { undo, seen, lit, zones, ...data } = s;
  s.undo = [...(undo || []).slice(-6), JSON.stringify(data)];
}
const trim = (v: unknown, n: number) =>
  typeof v === "string" ? v.trim().slice(0, n) : "";
export function edit(g: Game, c: Cmd) {
  const s = g.scene;
  ensure(!g.round || c.op === "sky", "请在探索阶段编辑场景");
  if (c.op === "travel") return travel(g);
  if (c.op === "undo") {
    const last = s.undo?.pop();
    ensure(last, "没有可撤销的编辑");
    const prev = JSON.parse(last) as Scene;

    ensure(
      !g.units.some((t) => !pass(prev, t) || solid(prev, t)),
      "请先移开占用该位置的角色",
    );
    Object.assign(s, prev);
    return;
  }
  if (!g.round) rememberEdit(s);
  if (c.op === "sky") {
    ensure(["day", "night", "rain"].includes(c.text || ""), "请选择光照");
    s.sky = c.text as Scene["sky"];
    return;
  }
  if (c.op === "fog") {
    s.fog = !!c.value;
    s.seen = [];
    return;
  }
  if (c.op === "rename") {
    const name = trim(c.name, 16);
    ensure(name, "请输入地图名");
    s.name = name;
    return;
  }
  if (c.op === "brush") {
    const from = { x: c.x!, y: c.y! },
      to = { x: c.x2!, y: c.y2! };
    ensure(
      valid(from) &&
        valid(to) &&
        ["wall", "hide", "reveal", "erase"].includes(c.text || ""),
      "请选择地图区域",
    );
    const brush = c.text!;
    const rect = cells.filter((i) => {
      const { x, y } = pos(i);
      return (x - from.x) * (x - to.x) <= 0 && (y - from.y) * (y - to.y) <= 0;
    });
    if (brush === "wall" || brush === "hide")
      ensure(!g.units.some((t) => rect.includes(idx(t))), "请避开已有角色");
    if (brush === "wall")
      ensure(!s.items.some((o) => rect.includes(idx(o))), "请避开已有场景物件");
    if (brush === "wall") s.walls = Array.from(new Set([...s.walls, ...rect]));
    if (brush === "erase") s.walls = s.walls.filter((i) => !rect.includes(i));
    if (brush === "hide")
      s.hidden = Array.from(new Set([...s.hidden, ...rect]));
    if (brush === "reveal")
      s.hidden = s.hidden.filter((i) => !rect.includes(i));
    return;
  }
  const existing = s.items.find((o) => o.id === c.target);
  if (c.op === "relocate") {
    ensure(existing, "找不到物件");
    ensure(!existing.fixed, "底图互动点的位置固定，可编辑内容");
    const p = { x: c.x!, y: c.y! };
    ensure(
      valid(p) &&
        isFloor(s.map, p) &&
        !s.walls.includes(idx(p)) &&
        !s.items.some((o) => o !== existing && idx(o) === idx(p)) &&
        !g.units.some((t) => idx(t) === idx(p)),
      "请选择未被占用的地面",
    );
    Object.assign(existing, p);
    return;
  }
  if (c.op === "deleteItem" || c.op === "rearm") {
    ensure(existing, "找不到物件");
    if (c.op === "deleteItem") s.items = s.items.filter((o) => o !== existing);
    else {
      delete existing.integrity;
      existing.used = false;
      existing.bright = false;
    }
    return;
  }
  const o = c.item!;
  ensure(
    o && Object.hasOwn(names, o.kind) && typeof o.kind === "string" && valid(o),
    "物件格式错误",
  );
  ensure(!c.target || existing, "物件已经移除");
  ensure(existing || s.items.length < 64, "每张地图最多放置 64 个物件");
  ensure(
    !s.walls.includes(idx(o)) &&
      (existing?.fixed
        ? idx(o) === idx(existing) && o.kind === existing.kind
        : isFloor(s.map, o)) &&
      !s.items.some((t) => t !== existing && idx(t) === idx(o)) &&
      !g.units.some((t) => idx(t) === idx(o)),
    "请选择未占用的地面",
  );
  const name = trim(o.name, 18),
    text = trim(o.text, 360);
  ensure(name && (text || o.kind === "light"), "请填写名称和内容");
  ensure(
    Number.isInteger(o.damage) &&
      o.damage >= 0 &&
      o.damage <= 30 &&
      Number.isInteger(o.dc) &&
      o.dc >= 1 &&
      o.dc <= 30,
    "请检查陷阱数值",
  );
  const need = trim(o.need, 48),
    reply = trim(o.reply, 260);
  ensure(!!need === !!reply, "物品关键词和后续对白需要一起填写");
  const data: Item = {
    need,
    reply,
    x: o.x,
    y: o.y,
    name,
    text,
    kind: o.kind,
    device:o.kind==="prop"&&["wall","cord"].includes(o.device)?o.device:o.kind==="trap"&&o.device==="rune"?"rune":undefined,
    revealed:o.kind==="trap"&&o.device==="rune"||existing?.revealed,
    locked:o.kind==="chest"&&!!o.locked,
    art: existing?.fixed
      ? existing.art
      : artOf({ ...o, id: existing?.id || "" }),
    reward: o.kind === "prop" ? trim(o.reward, 64) : undefined,
    bright: existing?.bright || false,
    secret: trim(o.secret, 240),
    dc: o.dc,
    damage: o.damage,
    unlock: !!o.unlock,
    used: existing?.used || false,
    id: existing?.id || crypto.randomUUID(),
  };
  if (existing) Object.assign(existing, data);
  else s.items.push(data);
}
export const melody = [
  { id: "tower", name: "渡口 · 日轮钟庭", pitch: 392, word: "启航" },
  { id: "chapel", name: "地窖 · 月钟礼拜堂", pitch: 494, word: "守望" },
  { id: "bells", name: "地窖 · 六钟回廊", pitch: 587, word: "归来" },
];
function hear(g: Game, o: Item) {
  const sound = melody.find((t) => t.id === o.id);
  if (!o.fixed || !sound || g.echoes?.includes(o.id)) return "";
  const heard = (g.echoes ??= []);
  heard.push(o.id);
  if (heard.length < melody.length)
    return (
      " 你记下了「" +
      sound.word +
      "」的音调。归航曲 " +
      heard.length +
      " / 3，可在行囊中查看。"
    );
  g.loot.push("归航曲 · 一张用三种墨色记下的乐谱");
  g.loot = g.loot.slice(-80);
  return " 三声钟音连成了归航曲。远处有人和着旋律摇起船桨。队伍获得了「归航曲」乐谱。";
}
export function interact(g: Game, u: Unit, id?: string) {
  const s = g.scene,
    o = s.items.find((t) => t.id === id);
  ensure(u.k < 4 && !g.round, "请选择冒险者，在探索阶段互动");
  ensure(
    o &&
      !o.concealed && vision(g).includes(idx(o)) &&
      ["npc", "chest", "light", "prop"].includes(o.kind),
    "无法互动",
  );
  ensure(!o.device,"请瞄准机关使用攻击或法术")
  ensure(dist(u, o) <= 5, "请先移动到相邻一格");
  ensure(!o.used || o.kind !== "chest", "宝箱已经打开");
  ensure(!o.locked,"宝箱上锁了，可用盗贼工具、破坏或声明其他行动");
  if (o.kind === "light") {
    o.extinguished=false;
    o.bright = !o.bright;
    note(
      g,
      "story",
      u.name +
        (o.bright
          ? " 添了几根柴，火光照亮了更远的角落。"
          : " 拨散了柴火，火光渐渐柔和下来。"),
      o.name,
    );
  } else if (o.kind === "prop") {
    const reward = !o.used && o.reward;
    if (reward) {
      g.loot.push(reward);
      g.loot = g.loot.slice(-80);
    }
    note(
      g,
      "story",
      o.text + (reward ? " 队伍获得「" + reward + "」。" : "") + hear(g, o),
      u.name + " · " + o.name,
    );
  } else if (o.kind === "chest") {
    openChest(g, u, o.id);
    g.loot.push(o.text);
    g.loot = g.loot.slice(-80);
    note(g, "story", u.name + " 打开「" + o.name + "」，全队获得 " + o.text);
  } else
    note(
      g,
      "story",
      o.need && o.reply && g.loot.some((l) => l.includes(o.need!))
        ? o.reply
        : o.text,
      o.name,
    );
  o.used = true;
  s.undo = [];
  if (o.unlock) s.hidden = [];
}
export function step(g: Game, u: Unit, p: Pos) {
  if (u.k >= 4) return false;
  const s = g.scene;
  const o = s.items.find(
    (o) =>
      !o.used &&
      ["trap", "story"].includes(o.kind) &&
      (idx(o) === idx(p) ||
        (o.id === "forest-181" &&
          o.x === 24 &&
          o.y === 15 &&
          p.x === 24 &&
          p.y >= 13 &&
          p.y <= 16) ||
        (o.id === "crypt-179" && o.x === 24 && o.y === 14 && dist(o, p) <= 5)),
  );
  if (!o) return false;
  if(o.device==="rune"&&quiet(g,o)){
    note(g,"combat",o.name+" · 咒文被沉默压制，机关未触发")
    return false
  }
  o.used = true;
  s.undo = [];
  if (o.unlock) s.hidden = [];
  if (o.kind === "story") note(g, "story", o.text, o.name);
  else {
    const r = checkDice(u, u.dodge ? 1 : 0).value,
      d = saveBonus(u, 1, profile(u).stats),
      pass = !has(g, u, "麻痹") && r + d >= o.dc;
    if (!pass) hurt(g, u, o.damage);
    note(
      g,
      "combat",
      o.text +
        " " +
        u.name +
        " 敏捷豁免 " +
        (r + d) +
        " / DC " +
        o.dc +
        (pass ? "，成功避开。" : "，受到 " + o.damage + " 点伤害。"),
      o.name,
    );
  }
  return true;
}


