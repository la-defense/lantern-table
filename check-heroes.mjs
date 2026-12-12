import assert from "node:assert/strict";
import {
  sample,
  suggest,
  validate,
  jobs,
  races,
  backgrounds,
  known,
  skills,
} from "./phb.ts";
import { fresh, profile, apply, recruit } from "./game.ts";
import { slots, sub, relics } from "./hero.ts";
let n = 0;
for (const [job, j] of jobs.entries()) {
  for (const race of races.keys())
    for (const bg of backgrounds.keys())
      for (const branch of j.branches.keys()) {
        const c = suggest({ ...sample(job), race, bg, branch, name: "霜叶" });
        try {
          validate(c);
          n++;
        } catch (err) {
          console.log(job, race, bg, branch, c.trained, err.message);
          process.exit(1);
        }
      }
  const g = fresh(false),
    c = { ...sample(job), name: "霜叶" },
    u = recruit(g, c, "player"),
    id = u.id,
    hp = u.hp;
  const act = (op, value, extra = {}) =>
    apply(g, "DM", { op, id, value, ...extra });
  assert.equal(profile(u).hp, hp);
  assert.throws(() => apply(g, "player", { op: "level", value: 2, id }));
  assert.throws(() => apply(g, "other", { op: "skill", value: 1, id }));
  act("skill", 2, { mode: -1 });
  act("save", 1, { mode: 1 });
  assert.throws(() => act("equip", 2));
  g.loot.push(relics[2].key);
  const ac = profile(u).ac;
  act("equip", 2);
  assert.equal(profile(u).ac, ac + 1);
  act("equip", -1);
  assert.equal(profile(u).ac, ac);
  assert.throws(() => act("level", 3));
  for (const value of [2, 3]) {
    act("level", value, {
      mode: 0,
      expert: known(c).slice(0, 2),
      choices: skills
        .map((_, i) => i)
        .filter((i) => !known(c).includes(i))
        .slice(0, 3),
    });
    assert.deepEqual([u.slots, u.upper], slots(u));
    assert.equal(profile(u).hp, u.hp);
  }
  assert.ok(u.hp > hp);
  assert.ok(sub(u));
  assert.throws(() => act("level", 4));
  if (u.upper) {
    act("slot", 2);
    act("slot", 2);
    assert.throws(() => act("slot", 2));
  }
}
for (const job of [0, 2, 4, 5, 7, 11]) {
  const g = fresh(false),
    u = recruit(g, { ...sample(job), name: "吟风" }, "party"),
    id = u.id;
  const cmd = (op, value, who = "DM") =>
    apply(g, who, { op, id, value, turn: g.turn, mode: 0 });
  cmd("level", 2);
  if (job === 0) {
    const ac = profile(u).ac;
    cmd("armor", 0);
    assert.ok(profile(u).ac < ac);
    cmd("armor", 1);
    assert.equal(profile(u).ac, ac);
  }
  if (job === 11) cmd("slot", 1);
  const before = u.pool;
  g.scene.fog = false;
  cmd("start");
  for (let n = 0; g.current !== id && n < 5; n++)
    apply(g, "DM", { op: "end", id: g.current, turn: g.turn });
  assert.equal(g.current, id);
  assert.throws(() => cmd("shortRest"));
  assert.throws(() => cmd("armor", 0));
  if (job === 0) {
    cmd("dodge");
    cmd("surge");
    assert.ok(g.action);
    cmd("dash");
    cmd("wind");
    assert.throws(() => cmd("surge"));
  }
  if (job === 2) {
    const m = g.move;
    cmd("cunning");
    assert.equal(g.move, m * 2);
    assert.ok(!g.bonus && g.action);
  }
  if (job === 4) {
    cmd("rage");
    assert.equal(u.pool, before - 1);
    assert.ok(u.rage);
  }
  if (job === 5 || job === 7) {
    cmd("spend", 0, "party");
    assert.equal(u.pool, before - 1);
    assert.throws(() => cmd("spend"));
  }
  cmd("stop");
  cmd("shortRest");
  if (job === 0) assert.ok(u.wind && u.surge);
  if (job === 11) assert.equal(u.slots, 2);
  if (job === 7) assert.equal(u.pool, before);
  if (job === 5) assert.equal(u.pool, before - 1);
  cmd("rest");
  assert.equal(u.pool, before);
}
const a = { ...sample(), name: "霜叶", method: 1, base: [15, 15, 15, 8, 8, 8] };
validate(a);
assert.throws(() => validate({ ...a, base: [15, 15, 15, 8, 8, 9] }));
const d = {
  ...a,
  method: 2,
  dice: Array.from({ length: 6 }, () => [1, 2, 3, 4]),
  base: Array(6).fill(9),
};
validate(d);
assert.throws(() => validate({ ...d, base: Array(6).fill(10) }));
console.log(n, "combinations + growth, resources, equipment, attributes OK");
