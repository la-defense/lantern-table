import {db} from "./sqlite.mjs";
import { fresh, apply, add, recruit, type Game } from "./game";
import { upgrade, remember, playerView } from "./scene";
type State = { game: Game; keys: Record<string, string> };
function send(body: object, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}
export async function POST(request: Request) {

  if (!db) return send({ error: "房间数据库尚未连接" }, 503);
  try {
    if (!request.headers.get("content-type")?.startsWith("application/json"))
      return send({ error: "需要 JSON" }, 400);
    const data = await request.text();
    if (data.length > 4200) return send({ error: "请求过长" }, 400);
    const { op, code, token, cmd, version, name, k, title, card } =
      JSON.parse(data);
    if (op === "create") {
      const id = Array.from(
        crypto.getRandomValues(new Uint8Array(8)),
        (a) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[a % 32],
      ).join("");
      const key = crypto.randomUUID();
      const state: State = { game: fresh(false, title), keys: { [key]: "DM" } };
      await db
        .prepare("INSERT INTO rooms(code,revision,data) VALUES(?,1,?)")
        .bind(id, JSON.stringify(state))
        .run();
      return send({
        code: id,
        token: key,
        who: "DM",
        game: state.game,
        version: 1,
      });
    }
    if (typeof code !== "string" || !/^[A-Z2-9]{8}$/.test(code))
      return send({ error: "请输入 8 位房间码" }, 400);
    for (let i = 0; i < 6; i++) {
      const row = await db
        .prepare("SELECT revision,data FROM rooms WHERE code=?")
        .bind(code)
        .first();
      if (!row) return send({ error: "找不到这个房间" }, 404);
      const { revision } = row;
      const state: State = JSON.parse(row.data);
      const game = upgrade(state.game);
      let key = token,
        who =
          typeof key === "string" && Object.hasOwn(state.keys, key)
            ? state.keys[key]
            : "";
      if (op === "join") {
        if (
          !card &&
          (!Number.isInteger(k) ||
            k < 0 ||
            k > 3 ||
            typeof name !== "string" ||
            !name.trim())
        )
          return send({ error: "请输入角色名并选择职业" }, 400);
        key = crypto.randomUUID();
        who = crypto.randomUUID();
        if (card) recruit(game, card, who);
        else add(game, k, name, who);
        state.keys[key] = who;
      } else {
        if (!who) return send({ error: "身份失效，请重新加入" }, 403);
        if (op === "sync")
          return send(
            version === revision
              ? { version }
              : {
                  version: revision,
                  game: who === "DM" ? game : playerView(game),
                  who,
                  code,
                  token: key,
                },
          );
        if (op !== "act" || !cmd) return send({ error: "无效指令" }, 400);
        apply(game, who, cmd);
      }
      remember(game);
      const result = await db
        .prepare(
          "UPDATE rooms SET revision=?,data=? WHERE code=? AND revision=?",
        )
        .bind(revision + 1, JSON.stringify(state), code, revision)
        .run();
      if (result.meta.changes)
        return send({
          game: who === "DM" ? game : playerView(game),
          version: revision + 1,
          who,
          token: key,
          code,
        });
    }
    return send({ error: "房间正忙，请再试一次" }, 409);
  } catch (e) {
    const message = e instanceof Error ? e.message : "";
    return send(
      {
        error: /^[\u4e00-\u9fa5]/.test(message)
          ? message
          : "暂时无法处理请求，请重试",
      },
      400,
    );
  }
}
