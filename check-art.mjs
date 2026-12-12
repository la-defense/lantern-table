import assert from "node:assert/strict";
import { existsSync } from "node:fs";
const url = "http://127.0.0.1:" + (process.argv[2] || 5173) + "/api/room";
async function request(op, { code, token } = {}, body = {}, reject = false) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ op, code, token, ...body }),
  });
  const data = await res.json();
  if (reject) assert(data.error, "expected rejection");
  else assert(data.game, data.error);
  return data;
}
for (const atlas of ["kin", "gear"])
  assert(existsSync("" + atlas + ".webp"));
for (const style of ["real", "anime"])
  for (const k of [4, 5])
    assert(existsSync("" + [style, k, 0].join("-") + ".webp"));
const dm = await request("create");
const a = await request("join", dm, { k: 0, name: "风" });
const b = await request("join", dm, { k: 1, name: "雪" });
const act = async (p, cmd, reject = false) =>
  (await request("act", p, { cmd }, reject)).game;
const sync = async (p) => (await request("sync", p)).game;
const id = a.game.units.find((t) => t.owner === a.who).id;
const change = { op: "wear", id, visage: 1, style: "anime" };
await act(b, change, true);
await act(a, { ...change, visage: 6 }, true);
await act(a, { ...change, visage: -1 }, true);
await act(a, change);
const hero = (await sync(b)).units.find((t) => t.id === id);
assert.equal(hero.visage, 1);
assert.equal(hero.style, "anime");
assert.equal(hero.hp, 12);
await act(a, { ...change, style: "classic" });
const simple = (await sync(b)).units.find((t) => t.id === id);
assert.equal(simple.layered, false);
assert.equal(simple.visage, 1);
await act(a, change);
const wagon = dm.game.scene.items.find((o) => o.art === "wagon");
assert(wagon.reward);
assert(!JSON.stringify(a.game).includes(wagon.reward));
const use = { op: "interact", id, target: wagon.id };
await act(a, use, true);
await act(a, { op: "move", id, x: 6, y: 7 });
await Promise.all([act(a, use), act(a, use)]);
assert.deepEqual((await sync(b)).loot, [wagon.reward]);
const cat = dm.game.scene.items.find((o) => o.id === "camp");
await act(dm, { op: "deleteItem", target: cat.id });
assert(!(await sync(a)).scene.items.some((o) => o.id === cat.id));
const item = {
  ...cat,
  id: "",
  x: 7,
  y: 22,
  art: "chair",
  name: "空椅",
  reward: "纪念品",
  text: "木椅的故事",
};
await act(dm, { op: "item", item });
assert(!JSON.stringify(await sync(a)).includes(item.reward));
await act(a, { op: "move", id, x: 8, y: 24 });
const fire = dm.game.scene.items.find((o) => o.name === "营火");
const light = { ...use, target: fire.id };
await act(a, light);
assert((await sync(b)).scene.items.find((o) => o.id === fire.id).bright);
await act(dm, { op: "travel" });
const crypt = await sync(dm);
assert(crypt.scene.items.some((o) => o.art === "fireplace"));
assert.equal(crypt.units.find((t) => t.id === id).visage, 1);
await act(dm, { op: "travel" });
const old = await sync(dm);
assert(old.scene.items.find((o) => o.id === fire.id).bright);
assert(old.scene.items.find((o) => o.id === wagon.id).used);
assert(!old.scene.items.find((o) => o.id === cat.id));
assert(old.scene.items.find((o) => o.name === item.name));
await act(a, light);
assert(!(await sync(b)).scene.items.find((o) => o.id === fire.id).bright);
console.log(
  "PASS outfit control and sync, prop distance, concurrent rewards, editing, fire and travel persistence",
);
