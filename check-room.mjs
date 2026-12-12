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
const dm = await call("create", {}, { title: "桥上相逢" });
assert.equal(dm.who, "DM");
const [a, b] = await Promise.all([
  call("join", dm, { name: "甲", k: 0 }),
  call("join", dm, { name: "乙", k: 1 }),
]);
const res = await call("sync", dm);
assert.equal(res.game.units.length, 4);
assert.ok(!JSON.stringify(res.game).includes(a.token));
const mine = (p) => res.game.units.find((t) => t.owner === p.who).id;
const x = mine(a),
  y = mine(b);
await act(a, { op: "move", id: y, x: 14, y: 14 }, true);
await act(a, { op: "start" }, true);
await act(b, { op: "prepare", id: y, spells: ["燃烧之手", "护盾术"] });
await act(a, { op: "prepare", id: y, spells: [] }, true);
await act(a, { op: "condition", id: y, value: 1 }, true);
await act(dm, { op: "condition", id: y, value: 0 });
const story = await act(b, {
  op: "declare",
  id: y,
  text: "佯装问路，拿走钥匙",
});
const target = story.game.requests[0].key;
const tests = [
  { skill: 14, mode: 1, dc: 13 },
  { skill: 2, mode: -1, dc: 15 },
];
await act(a, { op: "challenge", target, tests }, true);
await act(dm, {
  op: "challenge",
  target,
  tests,
  win: "钥匙入手",
  loss: "被发现了",
});
await act(a, { op: "resolve", target }, true);
const rolled = await act(b, { op: "resolve", target });
assert.equal(rolled.game.requests[0].results.length, 2);
assert.ok(rolled.game.requests[0].results[1].includes("劣势"));
await act(b, { op: "resolve", target }, true);
const done = await act(dm, { op: "close", target, text: "守卫抬起头来" });
assert.equal(done.game.requests.length, 0);
await act(dm, { op: "condition", id: y, value: 0 });
console.log(
  "PASS room declarations, DM decisions, actor checks, replay protection, spell preparation",
);
await act(b, { op: "hp", id: x, value: 0 }, true);
await call("sync", { code: dm.code, token: "no" }, {}, true);
await Promise.all([
  act(a, { op: "move", id: x, x: 16, y: 15 }),
  act(b, { op: "move", id: y, x: 13, y: 14 }),
]);
const check = await call("sync", b);
assert.equal(check.game.units.find((t) => t.id === x).x, 16);
assert.equal(check.game.units.find((t) => t.id === y).x, 13);
console.log(
  "PASS simultaneous joins, control isolation, concurrent movement, reconnect",
);
await Promise.all([
  act(a, { op: "chat", text: "出发" }),
  act(b, { op: "roll", die: 20, value: 2, count: 1, mode: 1 }),
]);
let r = await act(dm, { op: "start" });
assert(r.game.log.some((l) => l.text === "出发"));
assert(r.game.log.some((l) => l.total >= 3 && l.total <= 22));
assert.equal(r.game.round, 1);
await call("join", dm, { k: 1, name: "丙" }, true);
for (let i = 0; i < 4; i++) {
  const { turn, current: id } = r.game;
  const p = id === x ? a : id === y ? b : dm;
  await act(p === a ? b : a, { op: "end", turn, id }, true);
  const first = await act(p, { op: "dash", turn, id });
  assert.equal(first.game.move, r.game.move * 2);
  await act(p, { op: "dodge", turn, id }, true);
  r = await act(p, { op: "end", turn, id });
  await act(p, { op: "end", turn, id }, true);
}
assert.equal(r.game.round, 2);
r = await act(dm, { op: "stop" });
assert.equal(r.game.round, 0);
console.log(
  "PASS initiative, turn ownership, action economy, stale orders, return to exploration",
);
