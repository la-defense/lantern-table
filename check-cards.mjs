import { sample } from "./phb.ts";
// Use only against a running local preview.
import assert from "node:assert/strict";
const base = "http://127.0.0.1:" + (process.argv[2] || 5173) + "/api/room";
async function call(op, person = {}, body = {}, reject = false) {
  const { token, code } = person;
  const resp = await fetch(base, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ op, token, code, ...body }),
  });
  const v = await resp.json();
  if (reject) assert.ok(v.error, "expected rejection");
  else assert.ok(v.game, v.error || "expected game");
  return v;
}
const act = (s, cmd, reject) => call("act", s, { cmd }, reject);
const dm = await call("create", {}, { title: "星落" });
const card = { ...sample(1), name: "南风", hp: 999, level: 10 };
for (const bad of [
  { job: 12 },
  { race: -1 },
  { base: [18, 18, 18, 18, 18, 18] },
  { trained: [0, 0] },
])
  await call("join", dm, { card: { ...card, ...bad } }, true);
const a = await call("join", dm, { card }),
  b = await call("join", dm, { card: { ...sample(2), name: "兰" } });
const me = (r) => r.game.units.find((x) => x.owner === a.who);
const id = me(a).id;
assert.equal(me(a).card.hp, undefined);
assert.equal(me(a).level, 1);
await act(b, { op: "wear", id, visage: 1 }, true);
await act(a, { op: "wear", id, visage: 2 }, true);
await act(a, { op: "wear", id, visage: 1 });
assert.equal(me(await call("sync", b)).visage, 1);
await act(b, { op: "slot", id, value: 1 }, true);
await act(a, { op: "level", id, value: 2, mode: 1 }, true);
await act(a, { op: "recruit", card }, true);
await act(a, { op: "slot", id, value: 1 });
await act(dm, { op: "level", id, value: 2, mode: 1 });
const sync = me(await call("sync", a));
assert.equal(sync.slots, 2);
assert.equal(sync.branch, 1);
assert.equal(sync.level, 2);
await act(a, { op: "skill", id, value: 5, mode: 1 });
console.log("Room: card, validation, permissions, slot, level, sync OK");
