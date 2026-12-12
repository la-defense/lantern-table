import assert from "node:assert/strict";
const url = "http://127.0.0.1:" + (process.argv[2] || 5173) + "/api/room";
async function send(params, fail = false) {
  const resp = await fetch(url, {
    method: "POST",
    body: JSON.stringify(params),
    headers: { "content-type": "application/json" },
  });
  const r = await resp.json();
  if (fail) assert.ok(r.error, "Expected a rejection");
  else assert.ok(r.game, r.error || "Missing scene");
  return r;
}
const dm = await send({ op: "create" }),
  player = await send({ op: "join", code: dm.code, name: "星河", k: 2 });
const act = async (p, cmd, fail = false) =>
  send({ op: "act", token: p.token, code: p.code, cmd }, fail);
const sync = async (p) => send({ op: "sync", token: p.token, code: p.code });
const hero = (g) => g.units.find((t) => t.owner === player.who);
const id = hero(player.game).id;
const move = (x, y, fail = false) =>
  act(player, { op: "move", id, x, y }, fail);
const brush = (text, x, y, x2 = x, y2 = y) => ({
  op: "brush",
  text,
  x,
  y,
  x2,
  y2,
});
assert.equal((await sync(player)).token, player.token);
for (const op of [
  "travel",
  "relocate",
  "brush",
  "item",
  "sky",
  "undo",
  "rearm",
  "fog",
  "rename",
  "deleteItem",
])
  await act(player, { op }, true);
const secret = "主持人独享";
const item = {
  id: "",
  kind: "chest",
  x: 15,
  y: 14,
  name: "私藏",
  text: "隐秘奖励",
  secret,
  damage: 0,
  dc: 1,
  unlock: false,
};
let a = await act(dm, { op: "item", item });
const chest = a.game.scene.items.find((t) => t.name === item.name);
assert(chest);
await act(dm, { op: "relocate", target: chest.id, x: 4, y: 10 });
assert(
  (await sync(player)).game.scene.items.find((t) => t.id === chest.id).x === 4,
);
await act(dm, { op: "undo" });
await act(dm, brush("hide", 14, 14, 15, 14));
let b = await sync(player);
assert(!JSON.stringify(b).includes(secret));
assert(!JSON.stringify(b).includes(item.text));
assert(!JSON.stringify(b).includes(item.name));
await act(player, { op: "interact", target: chest.id, id }, true);
await act(dm, { op: "undo" });
b = await sync(player);
assert(b.game.scene.items.some((t) => t.name === item.name));
assert(!JSON.stringify(b).includes(item.text));
assert(!JSON.stringify(b).includes(secret));
b = await act(player, { op: "interact", target: chest.id, id });
assert.deepEqual(b.game.loot, [item.text]);
await act(player, { op: "interact", target: chest.id, id }, true);
await act(dm, brush("wall", 16, 14, 16, 15));
await move(16, 15, true);
await act(dm, brush("erase", 16, 14, 16, 15));
await move(16, 15);
await act(dm, {
  op: "item",
  item: {
    ...item,
    kind: "trap",
    x: 17,
    y: 15,
    dc: 30,
    damage: 2,
    name: "地板机关",
  },
});
assert(!JSON.stringify(await sync(player)).includes("地板机关"));
b = await move(25, 15);
assert.equal(hero(b.game).x, 17);
assert.equal(hero(b.game).hp, 8);
b = await move(25, 15);
assert.equal(hero(b.game).x, 24);
assert(b.game.log.at(-1).text.includes("钟"));
console.log(
  "PASS role separation, private notes, terrain, loot, path traps and story",
);
a = await act(dm, { op: "travel" });
assert.equal(a.game.scene.map, "crypt");
assert.equal(hero(a.game).hp, 8);
b = await sync(player);
assert(!b.game.vault);
assert.equal(b.game.units.length, 1);
assert(!JSON.stringify(b.game).includes("沉钟的遗物"));
await act(dm, { op: "fog", value: 0 });
b = await sync(player);
assert(!JSON.stringify(b.game).includes("沉钟的遗物"));
await move(41, 5, true);
const npc = b.game.scene.items.find((o) => o.kind === "npc");
b = await act(player, { op: "interact", id, target: npc.id });
assert(b.game.log.at(-1).text.includes("罗盘"));
await move(13, 14);
await move(19, 14);
b = await move(24, 14);
assert(b.game.scene.items.some((o) => o.name === "沉钟的遗物"));
const relic = b.game.scene.items.find((o) => o.name === "沉钟的遗物");
await move(35, 14);
await move(41, 5);
b = await act(player, { op: "interact", id, target: relic.id });
assert(b.game.loot.some((l) => l.includes("铜铃")));
a = await act(dm, { op: "travel" });
assert.equal(hero(a.game).x, 24);
assert.equal(a.game.scene.map, "forest");
assert.equal(a.game.loot[0], item.text);
assert(a.game.scene.items.find((t) => t.id === chest.id).used);
const mila = a.game.scene.items.find((o) => o.kind === "npc");
await move(8, 23);
b = await act(player, { op: "interact", id, target: mila.id });
assert(b.game.log.at(-1).text.includes("第一艘船"));
console.log(
  "PASS two linked maps, fog, NPC, hidden room unlock, return and persistence",
);
