import assert from "node:assert/strict";
import { apply } from "./game.ts";
import { barChoices, legalTarget } from "./hotbar.ts";
import { sample } from "./phb.ts";
import { restore, startHero, spellbook } from "./hero.ts";
import { profile } from "./game.ts";
import { prepared, attackChance } from "./combat.ts";
import { practice } from "./practice.ts";
for (let j = 0; j < 12; j++)
  for (let lvl = 1; lvl <= 3; lvl++) {
    const g = practice(),
      u = startHero({ ...sample(j), name: "行者" });
    Object.assign(u, { id: "b", x: 14, y: 14, level: lvl, owner: "owner" });
    restore(u);
    g.units[0] = u;
    const list = barChoices(g, u, "owner"),
      byKey = (k) => list.find((t) => t.key === k);
    assert.equal(new Set(list.map((x) => x.key)).size, list.length);
    for (const op of ["dash", "dodge", "disengage", "attack", "aid"])
      assert(byKey(op));
    assert(barChoices(g, u, "other").every((t) => t.why));
    for (const spell of [
      ...prepared(u),
      ...(spellbook(u, profile(u).stats)?.cantrip || "").split(" "),
    ]) {
      if (spell)
        assert(
          list.some((item) => item.name === spell),
          j + " missing " + spell,
        );
    }
    g.action = false;
    for (const item of barChoices(g, u, "owner"))
      if (item.cost === "动作") assert(item.why);
    if (j === 0 && lvl >= 2)
      assert(!barChoices(g, u, "owner").find((x) => x.key === "surge").why);
    if (j === 2 && lvl >= 2)
      assert(!barChoices(g, u, "owner").find((x) => x.key === "quick").why);
  }
{
  const g = practice(),
    [b, e, d, a, c, h, w] = g.units;
  assert.equal(legalTarget(g, b, h, "attack"), "劣势 30%");
  assert.equal(legalTarget(g, b, e, "attack"), "");
  assert.equal(legalTarget(g, b, w, "cast|人类定身术|2"), "");
  assert.equal(legalTarget(g, d, c, "aid"), "救助");
  assert.equal(legalTarget(g, b, c, "aid"), "");
  assert.equal(legalTarget(g, d, c, "cast|治愈真言|1"), "选取");
  h.x = 16;
  assert.deepEqual(attackChance(g, b, h), { mode: 0, percent: 55 });
  h.conditions = ["失明"];
  assert.deepEqual(attackChance(g, b, h), { mode: 1, percent: 80 });
  g.scene.walls.push(14 * 48 + 15);
  assert.equal(legalTarget(g, b, h, "attack"), "");
  b.owner = "player";
  const cast = (who, text = "魔法伎俩") =>
    apply(g, who, { op: "cantrip", text, turn: g.turn, id: b.id });
  assert.throws(() => cast("outsider"));
  assert.throws(() => cast("player", "粉碎音波"));
  cast("player");
  assert.equal(g.action, false);
  assert.equal(b.slots, 4);
  assert.throws(() => cast("player"));
  assert(!barChoices(g, b, "player").find((i) => i.key === "护盾术").why);
}
console.log(
  "PASS 12 classes, levels 1–3, spells, action costs, legal targets, odds and cantrip ownership",
);
