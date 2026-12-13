import {
  type Game,
  type Cmd,
  requireThat as need,
  checkDice,
  note,
  signed,
  profile,
} from "./game";
import { governs, skills } from "./phb";
import { skillBonus } from "./hero";
import { noisy } from "./gear";
import { checkMode } from "./combat";
type Test = { skill: number; mode: number; dc: number };
export type Ruling = { tests?: Test[]; win?: string; loss?: string };
export type Request = Ruling & {
  key: string;
  id: string;
  text: string;
  results?: string[];
  won?: boolean;
};
const clean = (s?: string) =>
  typeof s === "string" ? s.trim().slice(0, 180) : "";
export function handle(g: Game, who: string, c: Cmd) {
  const dm = who === "DM",
    list = (g.requests ??= []);
  if (c.op === "declare") {
    const u = g.units.find((t) => t.id === c.id);
    need(
      u && u.k < 4 && u.hp && (dm || u.owner === who) && clean(c.text),
      "请选择自己的角色并输入行动",
    );
    need(!list.some((x) => x.id === u.id), "请先完成上一项声明");
    list.push({ key: crypto.randomUUID(), id: u.id, text: clean(c.text) });
    return note(g, "chat", "声明行动 · " + clean(c.text), u.name);
  }
  const r = list.find((x) => x.key === c.target);
  need(r, "该行动已结束");
  const u = g.units.find((t) => t.id === r.id)!;
  if (c.op === "close") {
    need(dm, "仅 DM 可裁定");
    g.requests = list.filter((x) => x !== r);
    return note(g, "story", u.name + " · " + (clean(c.text) || "本次行动结束"));
  }
  if (c.op === "challenge") {
    const a = c.tests;
    need(
      dm && !r.tests && Array.isArray(a) && a.length >= 1 && a.length <= 3,
      "仅 DM 可设置 1 至 3 次检定",
    );
    r.tests = Array.from(a, ({ skill, mode, dc }) => {
      need(
        Number.isInteger(skill) &&
          skills[skill] &&
          [-1, 0, 1].includes(mode) &&
          Number.isInteger(dc) &&
          dc >= 1 &&
          dc <= 40,
        "请检查技能、投骰方式和难度",
      );
      return { skill, mode, dc };
    });
    r.win = clean(c.win);
    r.loss = clean(c.loss);
    return note(
      g,
      "system",
      "请 " +
        u.name +
        " 检定 · " +
        r.tests.map((x) => skills[x.skill] + " DC " + x.dc).join(" → "),
    );
  }
  need(r.tests && !r.results && (dm || u.owner === who), "请等待声明者掷骰");
  let won = true;
  r.results = r.tests.map(({ skill, mode, dc }) => {
    const adj = skillBonus(u, skill, profile(u).stats),
      m = checkMode(g, u, mode, governs[skill] === 0, skill === 3 && noisy(u)),
      { dice, value, lucky } = checkDice(u, m);
    const ok = value + adj >= dc;
    if (!ok) won = false;
    const msg =
      skills[skill] +
      (m === 1 ? " 优势" : m === -1 ? " 劣势" : "") +
      " [" +
      dice +
      "]" +
      signed(adj) +
      (lucky ? " 幸运重掷" : "") +
      " = " +
      (value + adj) +
      " / DC " +
      dc +
      (ok ? " 成功" : " 失败");
    note(g, "roll", msg, u.name, value + adj);
    return msg;
  });
  r.won = won;
  note(
    g,
    "system",
    (won ? "全部通过" : "未全部通过") +
      " · " +
      ((won ? r.win : r.loss) || "等待 DM 叙述结果"),
    u.name,
  );
}
