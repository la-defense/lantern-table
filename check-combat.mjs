import assert from "node:assert/strict";
import { practice } from "./practice.ts";
import { apply, profile } from "./game.ts";
import {
  hurt,
  has,
  prepared,
  ac,
  deathSave,
  checkMode,
} from "./combat.ts";
import { rangePreview, library } from "./spells.ts";
let g;
const reset = () => {
  g = practice();
  return g.units;
};
const act = (op, more = {}, who = "DM") =>
  apply(g, who, { op, id: g.current, turn: g.turn, ...more });
const react = (value) => act("react", { target: g.pending.key, value });
const cast = (text, value, p, extra = {}) =>
  act("cast", { text, value, x: p.x, y: p.y, target: p.id, ...extra });
const fixed = (roll, fn) => {
  const orig = crypto.getRandomValues;
  try {
    crypto.getRandomValues = (a) => {
      a[0] = Math.floor(((roll - 0.5) * 4294967296) / 20);
      return a;
    };
    fn();
  } finally {
    crypto.getRandomValues = orig;
  }
};
{
  const [b, e, d, a, c, h, w] = reset();
  const preview = (u, n, p) =>
    rangePreview(
      g,
      u,
      library(u).find((s) => s.name === n),
      p,
    );
  const circle = preview(b, "粉碎音波", w);
  assert.deepEqual(circle.friends, [a]);
  assert.ok(preview(b, "燃烧之手", h).targets.includes(h));
  assert.ok(preview(e, "龙息", w).targets.includes(w));
  assert.throws(() => cast("粉碎音波", 2, w));
  assert.equal(b.upper, 2);
  fixed(10, () => cast("粉碎音波", 2, w, { confirm: a.id }));
  assert.equal(g.fx.effect, "粉碎音波");
  assert.equal(g.fx.origin, b.y * 48 + b.x);
  assert.equal(g.fx.center, w.y * 48 + w.x);
  assert.equal(b.upper, 1);
  assert(!g.action);
  assert(a.hp < profile(a).hp);
  assert.throws(() => cast("燃烧之手", 1, h));
}
{
  const [b, e, d, a, c, h] = reset();
  const move = () => act("move", { x: 12, y: 13 });
  move();
  assert.equal(g.pending.kind, "借机攻击");
  const key = g.pending.key;
  assert.throws(() => act("end"));
  assert.throws(() => act("react", { target: key, value: 1 }, "stranger"));
  fixed(10, () => react(1));
  assert.equal(g.pending.kind, "护盾术");
  assert.equal(b.x, 14);
  assert(h.reacted);
  assert.throws(() => act("react", { target: key, value: 1 }));
  react(1);
  assert.equal(g.fx.effect, "护盾术");
  assert.equal(b.slots, 3);
  assert(b.reacted);
  assert.equal(ac(g, b), 17);
  assert.equal(b.x, 12);
  assert.equal(b.hp, 20);
  assert.equal(g.move, 20);
  assert(!g.pending);
  act("end");
  while (g.current !== b.id) act("end");
  assert(!b.shield);
  assert(!b.reacted);
  reset();
  move();
  react(0);
  assert.equal(g.units[0].x, 12);
  reset();
  act("disengage");
  move();
  assert(!g.pending);
  reset();
  move();
  fixed(10, () => react(1));
  react(0);
  assert(g.units[0].hp < 20);
  assert.equal(g.units[0].x, 12);
}
{
  const [b, e, d, a, c, h] = reset();
  fixed(1, () => cast("人类定身术", 2, h));
  assert(has(g, h, "麻痹"));
  assert(b.focus);
  fixed(19, () => hurt(g, b, 3));
  assert(b.focus);
  fixed(2, () => hurt(g, b, 3));
  assert(!b.focus);
  assert(!has(g, h, "麻痹"));
  act("end");
  cast("龙息", 0, { x: 18, y: 15 });
  assert(e.breathUsed);
  assert.equal(g.fx.effect, "闪电");
  assert(g.fx.cells.length > 1);
  act("end");
  cast("治愈真言", 2, c);
  assert(!g.bonus);
  assert(g.action);
  assert(c.hp);
  assert(!c.death);
  assert.throws(() => cast("疗伤术", 1, c));
  assert(has(g, c, "倒地"));
  act("end");
  act("end");
  act("stand");
  assert.equal(g.move, 18);
}
{
  let [b, e, d, a, c, h] = reset();
  act("condition", { value: 0 });
  assert.equal(checkMode(g, b, 0), -1);
  act("condition", { value: 3, target: h.id });
  act("condition", { value: 4 });
  assert.throws(() => act("move", { x: 13, y: 14 }));
  act("end");
  act("end");
  fixed(20, () => act("aid", { target: c.id }));
  assert(c.death.stable);
  assert(!g.action);
  hurt(g, c, 1, true);
  assert(!c.death.stable);
  assert.equal(c.death.bad, 2);
  fixed(1, () => deathSave(g, c));
  assert(c.death.dead);
  act("stop");
  act("rest");
  assert.equal(c.hp, 0);
  act("hp", { id: c.id, value: 1 });
  assert(!c.death);
  act("condition", { id: b.id, value: 4 });
  act("prepare", { id: b.id, spells: ["护盾术"] });
  assert.deepEqual(prepared(b), ["护盾术"]);
  assert.throws(() => act("prepare", { id: b.id, spells: ["疗伤术"] }));
  assert.throws(() =>
    act("prepare", { id: b.id, spells: ["护盾术", "护盾术"] }),
  );
  [b, e, d, a, c, h] = reset();
  fixed(20, () => {
    for (let i = 0; i < 4; i++) act("end");
  });
  assert.equal(c.hp, 1);
  assert(!c.death);
}
{
  const [b, , , , , goblin] = reset();
  cast("魔法飞弹", 2, goblin);
  assert.equal(g.fx.count, 4);
  assert.equal(g.fx.effect, "魔法飞弹");
  assert.equal(g.fx.center, goblin.y * 48 + goblin.x);
  assert.equal(g.fx.origin, b.y * 48 + b.x);
}
console.log(
  "PASS ranges, allies, slots, reactions, interrupted movement, focus, conditions, death saves, aid and healing",
);
