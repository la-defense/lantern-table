// node --import tsx scripts/check-atlas.mjs
import assert from "node:assert/strict";
import { fresh, paths, dist, apply } from "./game.ts";
import {
  pass,
  solid,
  upgrade,
  idx,
  pos,
  playerView,
  vision,
} from "./scene.ts";
import { district } from "./terrain.ts";
import { cells } from "./grid.ts";
import { landmark, hit } from "./landmarks.ts";
const g = fresh(true);
for (const map of ["forest", "crypt"]) {
  if (map === "crypt") apply(g, "DM", { op: "travel" });
  const s = g.scene;
  for (const t of g.units)
    assert(pass(s, t) && !solid(s, t), t.name + " spawn");
  if (map === "crypt") {
    assert(!JSON.stringify(playerView(g)).includes("沉钟的遗物"));
    assert(!vision(g).includes(idx({ x: 40, y: 4 })));
    s.hidden = [];
  }
  const u = g.units[0];
  const area = Array.from(paths(g, u).keys()).map(pos);
  console.log(
    map,
    "reachable",
    area.length,
    "zones",
    new Set(area.map((p) => district(map, p))).size,
  );
  const misses = [];
  for (const o of s.items) {
    const targets = area.filter(
      (p) => dist(p, o) <= (["trap", "story"].includes(o.kind) ? 0 : 5),
    );
    if (!targets.length) misses.push(o.name);
    if (landmark(o)) {
      const canSee = targets.some((p) => {
        const fake = { ...g, units: [{ ...u, ...p }] };
        return vision(fake).includes(idx(o));
      });
      if (!canSee) misses.push(o.name + " invisible");
    }
  }
  assert.deepEqual(misses, []);
  const off = cells.filter(
    (i) =>
      pass(s, pos(i)) &&
      !solid(s, pos(i)) &&
      !g.units.some((t) => idx(t) === i) &&
      !area.some((p) => idx(p) === i),
  );
  assert.equal(off.length, 0, "all floors connected");
  assert.equal(new Set(s.items.map(idx)).size, s.items.length);
  const before = JSON.stringify(g);
  upgrade(g);
  assert.equal(JSON.stringify(g), before);
}
const choir = fresh(true);
for (const key of ["tower", "chapel", "bells"]) {
  if (key === "chapel") apply(choir, "DM", { op: "travel" });
  const member = choir.units[0],
    spot = choir.scene.items.find((o) => o.id === key);
  const dest = Array.from(paths(choir, member).keys())
    .map(pos)
    .find((p) => dist(p, spot) === 5 && !choir.units.some((t) => !dist(t, p)));
  assert(dest);
  for (let i = 0; i < 4 && dist(member, spot) > 5; i++)
    apply(choir, "DM", { op: "move", id: member.id, ...dest });
  for (let i = 0; i < 2; i++)
    apply(choir, "DM", { op: "interact", id: member.id, target: key });
}
assert.equal(choir.echoes.length, 3);
assert.equal(choir.loot.filter((x) => x.includes("乐谱")).length, 1);
console.log("PASS three echoes, cross-map progress and single reward");
assert(
  hit(
    g.scene.items.find((o) => o.id === "chapel"),
    768,
    110,
  ),
);
assert(
  !hit(
    g.scene.items.find((o) => o.id === "chapel"),
    15,
    560,
  ),
);
const old = fresh(true);
old.scene = {
  map: "forest",
  name: "渡口",
  sky: "rain",
  fog: true,
  hidden: [],
  walls: [50],
  seen: [185],
  items: [
    {
      ...old.scene.items.find((o) => o.kind === "chest"),
      used: true,
      x: 7,
      y: 5,
    },
    { ...old.scene.items[0], x: 11, y: 6, id: "custom", secret: "保留" },
  ],
};
old.loot = ["手记"];
upgrade(old);
assert(old.scene.items.find((o) => o.id === "forest-127").used);
assert.equal(old.scene.items.find((o) => o.id === "custom").secret, "保留");
assert.deepEqual(old.loot, ["手记"]);
assert.equal(old.scene.sky, "rain");
for (const t of old.units) assert(pass(old.scene, t) && !solid(old.scene, t));
console.log("PASS v3 saves, map access, polygon hit testing");
