import assert from "node:assert/strict";
import {
  sample,
  suggest,
  races,
  jobs,
  faceIds,
  faceNames,
} from "./phb.ts";
import { startHero, hasArmor } from "./hero.ts";
import {
  origin,
  gearIndex,
  faceIndex,
  travelWear,
  armorNames,
} from "./appearance.ts";
let count = 0;
for (const race of races.keys())
  for (const [face, i] of faceIds(race).entries()) {
    assert.ok(faceNames[i]);
    for (const job of jobs.keys()) {
      const u = startHero(suggest({ ...sample(job), race, face, name: "晴" }));
      assert.equal(origin(u), race);
      assert.equal(faceIndex(u), i);
      assert.equal(gearIndex(u), job);
      if (hasArmor(u)) {
        u.armorOff = true;
        assert.equal(gearIndex(u), travelWear[job]);
        assert.equal(faceIndex(u), i);
        assert.ok(armorNames[gearIndex(u)]);
      }
      count++;
    }
  }
for (const [style, id] of [
  [0, 0],
  [3, 12],
  [4, 13],
  [5, 14],
])
  assert.equal(gearIndex(startHero({ ...sample(), style, name: "星" })), id);
assert.equal(
  gearIndex({ ...startHero({ ...sample(8), style: 3, name: "月" }), level: 2 }),
  15,
);
console.log(
  "PASS",
  count,
  "kin and class combinations, armor, fighting styles",
);
