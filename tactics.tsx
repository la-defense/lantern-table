"use client";
import { useState } from "react";
import {
  Shield,
  BookOpen,
  Feather,
  RotateCcw,
  Flame,
  HeartPulse,
  Sparkles,
  Check,
  Play,
} from "lucide-react";
import { type Game, type Unit, type Cmd, profile, dist } from "./game";
import { skills } from "./phb";
import { spellbook, slots, role, level } from "./hero";
import {
  conditions,
  stateText,
  has,
  dying,
  prepared,
  shieldRank,
  ac,
} from "./combat";
import { library, costError } from "./spells";
import type { Request } from "./requests";
type Props = { g: Game; u: Unit; who: string; act: (c: Cmd) => void };
export function Quick({
  g,
  u,
  who,
  show,
  act,
  demo,
}: Props & { show: (s: string) => void; demo: boolean }) {
  const p = g.pending,
    asks = g.requests?.length || 0;
  if (p) {
    const t = g.units.find((t) => t.id === p.by)!,
      other = g.units.find((t) => t.id === p.other)!,
      can = who === "DM" || t.owner === who;
    return (
      <div className="counter metal">
        <div>
          <b>
            {t.name} · {p.kind}
          </b>
          <small>
            {p.kind === "护盾术"
              ? (p.magic ? "魔法飞弹" : other.name + " 命中 " + p.hit) +
                "，花费 " +
                shieldRank(t) +
                " 环位抵消 " +
                p.damage +
                " 点伤害"
              : other.name + " 正离开威胁范围，是否使用反应？"}
          </small>
        </div>
        {can ? (
          <>
            <button
              className="gold"
              onClick={() => act({ op: "react", target: p.key, value: 1 })}
            >
              使用反应
            </button>
            <button
              onClick={() => act({ op: "react", target: p.key, value: 0 })}
            >
              放弃
            </button>
          </>
        ) : (
          <small>等待对方或 DM 决定</small>
        )}
      </div>
    );
  }
  return (
    <div className="tacticBar metal">
      <button onClick={() => show("tactics")}>
        <BookOpen />
        {library(u).length ? "法术书" : "战术"}
        <span>与状态</span>
      </button>
      <button onClick={() => show("request")}>
        <Feather />
        行动声明{asks > 0 && <i>{asks}</i>}
      </button>
      {demo && (!g.round || g.practice) && (
        <a href="?practice=1">
          {g.practice ? <RotateCcw /> : <Play />}
          {g.practice ? "重来" : "战斗演练"}
        </a>
      )}
      {g.practice && <a href="./">退出</a>}
    </div>
  );
}
export function Tactics({
  g,
  u,
  who,
  act,
  aim,
}: Props & { aim: (s: string) => void }) {
  const dm = who === "DM",
    mine = dm || who === u.owner,
    active =
      mine && !!u.hp && !has(g, u, "麻痹") && (!g.round || g.current === u.id);
  const book = spellbook(u, profile(u).stats),
    list = library(u),
    ready = prepared(u),
    grants = book?.granted.split(" ").filter(Boolean) ?? [];
  const [draft, edit] = useState(ready.filter((n) => !grants.includes(n)));
  const choices = Array.from(
    new Set([
      ...list.filter((s) => s.base).map((s) => s.name),
      ...(book?.book || "").split(" "),
      ...(book?.first || "").split(" "),
    ]),
  ).filter((n) => n && !grants.includes(n));
  const sources = g.units.filter((t) => t !== u && t.hp);
  const [fear, source] = useState(u.fear || sources[0]?.id || "");
  const send = (op: string, value?: number, target?: string) =>
    act({ op, id: u.id, value, target });
  return (
    <div className="folio">
      <div className="situation">
        <b>
          {u.name} · AC {ac(g, u)}
        </b>
        <small>
          {u.hp} / {profile(u).hp} HP　
          {g.round ? (u.reacted ? "反应已用" : "反应可用") : ""}
        </small>
      </div>
      {stateText(g, u) && <p className="conditionLine">{stateText(g, u)}</p>}
      {u.focus && (
        <div className="situation">
          剩 {u.focus.left} 轮 ·{" "}
          {g.units
            .filter((t) => u.focus?.targets.includes(t.id))
            .map((t) => t.name)
            .join("、")}
          {mine && <button onClick={() => send("release")}>结束专注</button>}
        </div>
      )}
      {mine &&
        dying(u) &&
        (!g.round ? (
          <button className="item" onClick={() => send("death")}>
            掷死亡豁免
          </button>
        ) : (
          <small>回合开始时自动死亡豁免。三次成功稳定，三次失败死亡。</small>
        ))}
      {!!list.length && (
        <>
          <div className="situation">
            <h3>{book ? "战斗法术书" : "血统能力"}</h3>
            {book && (
              <small>
                DC {book.dc}　 一环 {u.slots}/{slots(u)[0]}　 二环{" "}
                {u.upper || 0}/{slots(u)[1]}
              </small>
            )}
          </div>
          {!!book?.ready && !g.round && mine && (
            <details>
              <summary>
                调整准备法术　{draft.length} / {book.ready}
              </summary>
              <div className="runes">
                {choices.map((n) => (
                  <button
                    key={n}
                    className={draft.includes(n) ? "lit" : ""}
                    disabled={!draft.includes(n) && draft.length >= book.ready}
                    onClick={() =>
                      edit(
                        draft.includes(n)
                          ? draft.filter((x) => x !== n)
                          : [...draft, n],
                      )
                    }
                  >
                    {draft.includes(n) && <Check />}
                    {n}
                  </button>
                ))}
              </div>
              {!!grants.length && <small>始终准备 · {grants.join("、")}</small>}
              <button
                className="gold"
                onClick={() => act({ op: "prepare", id: u.id, spells: draft })}
              >
                保存准备法术
              </button>
            </details>
          )}
          <div className="verses">
            {list
              .filter((s) => !s.base || ready.includes(s.name))
              .map((s) => {
                const Icon = s.focus
                  ? Sparkles
                  : s.name === "护盾术"
                    ? Shield
                    : s.name.startsWith("治") || s.name === "疗伤术"
                      ? HeartPulse
                      : Flame;
                return (
                  <div className="verse" key={s.name}>
                    <Icon />
                    <div>
                      <b>{s.name}</b>{" "}
                      <small>
                        {s.bonus ? "附赠 · " : s.focus ? "专注 · " : ""}
                        {s.shape}
                        {s.range ? " " + s.range + " 尺" : ""}
                        {s.bonus && s.focus ? " · 专注" : ""}
                      </small>
                      <small>{s.desc}</small>
                    </div>
                    <div className="ranks">
                      {s.shape === "反应" ? (
                        <small>
                          {shieldRank(u) && !u.reacted ? "自动询问" : "不可用"}
                        </small>
                      ) : (
                        (s.base
                          ? [1, 2].filter((n) => n >= s.base && slots(u)[n - 1])
                          : [0]
                        ).map((n) => {
                          const why = costError(g, u, s, n);
                          return (
                            <button
                              key={n}
                              title={why || "在地图上选择目标"}
                              aria-label={s.name + (n ? n + "环" : "")}
                              disabled={!active || !!why}
                              onClick={() => aim("cast|" + s.name + "|" + n)}
                            >
                              {n === 0
                                ? "吐息"
                                : n === 1
                                  ? "一环"
                                  : s.base === 1
                                    ? "升环"
                                    : "二环"}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
          <small>
            {g.round
              ? g.current !== u.id
                ? "等待该角色的回合。"
                : g.bonusSpell
                  ? "附赠施法后，本回合只能再施放动作戏法。"
                  : !g.action
                    ? "动作已用。请检查附赠动作和法术位。"
                    : "选环阶后点击地图预览。更换专注法术将结束旧效果。"
              : "探索时可治疗、调整准备。其余战斗法术进入先攻后使用。"}
            {book ? " 未列出的法术可从角色卡手动扣位，由 DM 裁定。" : ""}
          </small>
        </>
      )}
      {active && (
        <div className="runes">
          {has(g, u, "倒地") && (
            <button onClick={() => send("stand")}>起身 · 半速</button>
          )}
          {!!g.round && (
            <button
              disabled={!g.action || g.disengaged}
              onClick={() => send("disengage")}
            >
              撤离 · 动作
            </button>
          )}
          {!!g.round && role(u) === 2 && level(u) >= 2 && (
            <button
              disabled={!g.bonus || g.disengaged}
              onClick={() => send("disengage", 1)}
            >
              灵巧撤离 · 附赠
            </button>
          )}
          {g.units
            .filter((t) => dying(t) && t !== u && u.k < 4)
            .map((t) => (
              <button
                key={t.id}
                disabled={dist(t, u) > 5 || (!!g.round && !g.action)}
                onClick={() => send("aid", 0, t.id)}
              >
                救助 {t.name} · {dist(t, u) > 5 ? "须靠近 5 尺" : "医药 DC 10"}
              </button>
            ))}
        </div>
      )}
      {dm && (
        <>
          <h3>DM · 状态裁定</h3>
          <div className="runes">
            {conditions.map((n, i) => (
              <button
                key={n}
                className={u.conditions?.includes(n) ? "lit" : ""}
                onClick={() => send("condition", i, fear)}
              >
                {n}
              </button>
            ))}
          </div>
          <label>
            恐惧源　
            <select value={fear} onChange={(e) => source(e.target.value)}>
              {sources.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
          <small>
            点亮或移除手动状态。中毒和恐慌影响攻击与检定，倒地需爬行，失明影响攻击，麻痹使角色无法行动。法术造成的麻痹由专注与回合末豁免控制。
          </small>
        </>
      )}
    </div>
  );
}
function RulingPanel({ g, u, who, act, r }: Props & { r: Request }) {
  const dm = who === "DM",
    mine = dm || who === u.owner;
  const [tests, set] = useState([{ skill: 14, dc: 13, mode: 0 }]),
    [win, yes] = useState(""),
    [loss, no] = useState(""),
    [text, narrate] = useState("");
  return (
    <section className="ruling">
      <h3>
        {u.name} · {r.results ? "待叙述" : r.tests ? "等待掷骰" : "等待裁定"}
      </h3>
      <p>{r.text}</p>
      {dm && !r.tests && (
        <>
          {tests.map((t, i) => (
            <div className="testRow" key={i}>
              <select
                aria-label="技能"
                value={t.skill}
                onChange={(e) =>
                  set(
                    tests.map((x, k) =>
                      k === i ? { ...x, skill: +e.target.value } : x,
                    ),
                  )
                }
              >
                {skills.map((s, k) => (
                  <option value={k} key={k}>
                    {s}
                  </option>
                ))}
              </select>
              DC
              <input
                aria-label="DC"
                type="number"
                min={1}
                max={40}
                value={t.dc || ""}
                onChange={(e) =>
                  set(
                    tests.map((x, k) =>
                      k === i ? { ...x, dc: +e.target.value } : x,
                    ),
                  )
                }
              />
              <select
                aria-label="方式"
                value={t.mode}
                onChange={(e) =>
                  set(
                    tests.map((x, k) =>
                      k === i ? { ...x, mode: +e.target.value } : x,
                    ),
                  )
                }
              >
                {["劣势", "普通", "优势"].map((v, k) => (
                  <option value={k - 1} key={k}>
                    {v}
                  </option>
                ))}
              </select>
              {tests.length > 1 && (
                <button
                  aria-label="删除检定"
                  onClick={() => set(tests.filter((_, k) => k !== i))}
                >
                  ×
                </button>
              )}
            </div>
          ))}
          {tests.length < 3 && (
            <button
              onClick={() => set([...tests, { skill: 2, mode: 0, dc: 15 }])}
            >
              ＋ 追加检定
            </button>
          )}
          <input
            placeholder="全部成功的后果（可选）"
            value={win}
            onChange={(e) => yes(e.target.value)}
            maxLength={180}
          />
          <input
            placeholder="有失败时的后果（可选）"
            value={loss}
            onChange={(e) => no(e.target.value)}
            maxLength={180}
          />
          <button
            className="gold"
            onClick={() =>
              act({ op: "challenge", target: r.key, tests, win, loss })
            }
          >
            发起检定
          </button>
        </>
      )}
      {r.tests && !r.results && (
        <>
          <p>
            {r.tests
              .map(
                (t) =>
                  skills[t.skill] +
                  " DC " +
                  t.dc +
                  " " +
                  ["劣势", "普通", "优势"][t.mode + 1],
              )
              .join(" → ")}
          </p>
          {mine && (
            <button
              className="gold"
              onClick={() => act({ op: "resolve", target: r.key })}
            >
              掷骰并结算
            </button>
          )}
        </>
      )}
      {r.results?.map((n, i) => <small key={i}>{n}</small>)}
      {r.results && (
        <b>{r.won ? r.win || "全部通过" : r.loss || "未全部通过"}</b>
      )}
      {dm && (
        <>
          <input
            maxLength={180}
            value={text}
            placeholder="DM 叙述结果，或直接裁定"
            onChange={(e) => narrate(e.target.value)}
          />
          <button
            className="item"
            onClick={() => act({ op: "close", text, target: r.key })}
          >
            {text ? "记录叙述并结束" : "结束声明"}
          </button>
        </>
      )}
    </section>
  );
}
export function Requests(props: Props) {
  const { g, u, who, act } = props,
    dm = who === "DM",
    heroes = g.units.filter((t) => t.hp && t.k < 4 && (dm || t.owner === who));
  const [id, pick] = useState(heroes.includes(u) ? u.id : heroes[0]?.id),
    [text, type] = useState("");
  return (
    <div className="folio">
      {g.requests?.map((r) => (
        <RulingPanel
          key={r.key}
          {...props}
          u={g.units.find((x) => x.id === r.id)!}
          r={r}
        />
      ))}
      {heroes.length > 0 && (
        <>
          <label>
            以　
            <select value={id} onChange={(e) => pick(e.target.value)}>
              {heroes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            　的身份行动
          </label>
          <textarea
            placeholder="例如，我假装问路，趁守卫分神偷走钥匙……"
            rows={3}
            maxLength={180}
            value={text}
            onChange={(e) => type(e.target.value)}
          />
          <button
            className="gold"
            disabled={!text.trim() || g.requests?.some((x) => x.id === id)}
            onClick={() => {
              act({ op: "declare", id, text });
              type("");
            }}
          >
            声明行动
          </button>
        </>
      )}
      <small>
        全桌可见。DM 可直接裁定，或设置最多三项检定。由角色操作者掷骰，DM
        叙述后果，按需手动调整行动消耗。
      </small>
    </div>
  );
}
