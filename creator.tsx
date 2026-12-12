"use client";
import { useEffect, useState, useRef } from "react";
import {
  ArrowRight,
  ChevronLeft,
  Bookmark,
  Check,
  Dices,
  Feather,
  Footprints,
  Heart,
  Shield,
  Library,
  UserPlus,
  RotateCcw,
} from "lucide-react";
import {
  type Build,
  attrs,
  jobs,
  races,
  faceIds,
  backgrounds,
  stats,
  skills,
  known,
  granted,
  flexCount,
  extraLang,
  langs,
  fixedLanguages,
  alignments,
  array,
  recommend,
  bonuses,
  cost,
  prices,
  mod,
  signed,
  totalRoll,
  suggest,
  sample,
  stylesFor,
  arcana,
  dragons,
  validate,
  spellSets,
  governs,
  toolPools,
  favored,
  terrains,
  peoples,
  natureMagic,
} from "./phb";
import { derive, loadout, spellbook, skillBonus } from "./hero";
import { type Unit, roll } from "./game";

import { Miniature, TokenChoice } from "./mini";
import { Doll, Faces, Face } from "./doll";
import { armorNames, gearIndex } from "./appearance";
const steps = ["出身", "职业", "属性", "熟练", "定稿"];
const groups = Array.from(new Set(races.map((r) => r.group)));
type Saved = { id: string; data: Build };
const list = (a: string[]) =>
  a.map((s, i) => (
    <option key={i} value={i}>
      {s}
    </option>
  ));
function stored<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}
function toggle(a: number[], i: number, n: number) {
  if (a.includes(i)) return a.filter((v) => v !== i);
  return a.length < n ? [...a, i] : [...a.slice(1), i];
}
function summary(a: number[]) {
  return a
    .map((v, i) => (v ? attrs[i] + " +" + v : ""))
    .filter(Boolean)
    .join(" · ");
}
export function Builder({
  busy,
  submit,
  cta,
  initialCode,
}: {
  busy: boolean;
  submit: (c: Build, code: string) => void;
  cta: string;
  initialCode?: string;
}) {
  const [c, set] = useState<Build>(() => stored("ember.draft.5", sample()));
  const [saved, setSaved] = useState<Saved[]>(() =>
    stored("ember.heroes.5", []),
  );
  const [step, go] = useState(0),
    [msg, say] = useState(""),
    [code, room] = useState(initialCode || "");
  const scroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try {
      localStorage.setItem("ember.draft.5", JSON.stringify(c));
    } catch {}
  }, [c]);
  const patch = (p: Partial<Build>, auto = false) => {
    say("");
    set(auto ? suggest({ ...c, ...p }) : { ...c, ...p });
  };
  const goto = (n: number) => {
    go(n);
    say("");
    if (scroll.current) scroll.current.scrollTop = 0;
  };
  const j = jobs[c.job],
    r = races[c.race],
    bg = backgrounds[c.bg],
    a = stats(c),
    b = bonuses(c),
    styles = stylesFor(c.job);
  const u = { card: c, k: j.k, level: 1, name: c.name } as Unit,
    info = derive(u),
    spells = spellbook(u, a);
  const selectRace = (race: number) =>
    patch({ race, face: race === c.race ? c.face : 0 }, true);
  const distribute = (values: number[], job = c.job, style = c.style) => {
    const a = recommend(job, values);
    if (job === 0 && style === 3) [a[0], a[1]] = [a[1], a[0]];
    return a;
  };
  const selectClass = (job: number) =>
    patch(
      {
        job,
        branch: 0,
        style: 0,
        kit: 0,
        base: c.method === 1 ? c.base : recommend(job, c.base),
      },
      true,
    );
  const fill = (method: number) => {
    const dice =
      method === 2
        ? array.map(() => Array.from({ length: 4 }, () => roll(6)))
        : [];
    patch({
      method,
      dice,
      base: distribute(method === 2 ? dice.map(totalRoll) : array),
    });
  };
  const switchStat = (i: number, k: number) => {
    const base = c.base.slice();
    [base[i], base[k]] = [base[k], base[i]];
    patch({ base });
  };
  function commit(place: boolean) {
    try {
      const data = validate(c);
      const copy = { id: crypto.randomUUID(), data };
      const next = [
        copy,
        ...saved.filter((t) => JSON.stringify(t.data) !== JSON.stringify(data)),
      ];
      try {
        localStorage.setItem("ember.heroes.5", JSON.stringify(next));
        setSaved(next);
      } catch {
        if (!place) throw Error("本机未能保存，请检查浏览器空间");
      }
      if (place) {
        if (initialCode !== undefined && !/^[A-Z2-9]{8}$/.test(code))
          throw Error("请填写完整的 8 位房间码");
        submit(data, code);
      } else say("已存入本机卡册 · " + data.name);
    } catch (e) {
      say((e as Error).message);
    }
  }
  const canUse = known(c);
  const options = (
    label: string,
    key: "trained" | "expert" | "flex",
    ids: number[],
    max: number,
    disabled: number[] = [],
  ) => {
    const chosen = c[key];
    return (
      <section>
        <h3>
          {label}{" "}
          <small>
            {chosen.length} / {max}
          </small>
        </h3>
        <div className="talents">
          {ids.map((i) => (
            <button
              key={i}
              disabled={disabled.includes(i)}
              aria-pressed={chosen.includes(i)}
              onClick={() => {
                const v = toggle(chosen, i, max);
                if (key === "expert") patch({ expert: v });
                else {
                  const temp = { ...c, [key]: v };
                  patch({
                    ...temp,
                    expert: c.expert.filter(
                      (n) => n === 18 || known(temp).includes(n),
                    ),
                  });
                }
              }}
            >
              {i === 18 ? "盗贼工具" : skills[i]}
              {i !== 18 && <small>{attrs[governs[i]][0]}</small>}
              {chosen.includes(i) && <Check />}
            </button>
          ))}
        </div>
      </section>
    );
  };
  return (
    <div className="creation">
      <div className="heroPreview">
        <div className="levelTag">
          PHB · 2014 <span>等级 1</span>
        </div>
        <div className="figureStage">
          {c.layered ? <Doll unit={u} /> : <Miniature k={j.k} />}
        </div>
        <strong>{c.name.trim() || "无名旅人"}</strong>
        <div>
          {r.name} · {j.name} · {bg.name}
        </div>
        <div className="quickNumbers">
          <span>
            <Heart />
            {info.hp}
            <small>生命</small>
          </span>
          <span>
            <Shield />
            {info.ac}
            <small>护甲</small>
          </span>
          <span>
            <Footprints />
            {info.speed}
            <small>速度 / 尺</small>
          </span>
        </div>
        <div className="six">
          {attrs.map((s, i) => (
            <div key={i}>
              {s[0]}
              <b>{a[i]}</b>
            </div>
          ))}
        </div>
        <small>被动察觉 {10 + skillBonus(u, 12, a)}　·　熟练加值 +2</small>
      </div>
      <div className="process">
        <div className="fileBar">
          <Library />
          <select
            aria-label="本机角色卡册"
            value=""
            onChange={(e) => {
              const t = saved.find((v) => v.id === e.target.value);
              if (t) {
                set(t.data);
                goto(0);
              }
            }}
          >
            <option value="">本机卡册 · {saved.length} 张</option>
            {saved.map((t, i) => (
              <option key={t.id} value={t.id}>
                {t.data.name} · {races[t.data.race].name}
                {jobs[t.data.job].name}　#{saved.length - i}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              set(sample());
              goto(0);
            }}
          >
            <UserPlus />
            新建
          </button>
          <button onClick={() => commit(false)}>
            <Bookmark />
            存卡
          </button>
        </div>
        <nav>
          {steps.map((s, i) => (
            <button
              key={s}
              aria-current={step === i ? "step" : undefined}
              onClick={() => goto(i)}
            >
              <span>0{i + 1}</span>
              {s}
            </button>
          ))}
        </nav>
        <div className="bookPage" ref={scroll} key={step}>
          {step === 0 && (
            <>
              <label className="nameField">
                <Feather />
                <input
                  aria-label="角色名"
                  placeholder="为冒险者命名"
                  maxLength={12}
                  value={c.name}
                  onChange={(e) => patch({ name: e.target.value })}
                />
                <small>{c.name.length} / 12</small>
              </label>
              <TokenChoice
                layered={!!c.layered}
                onChange={(layered) => patch({ layered })}
              />
              <h3>选择种族</h3>
              <div className="ancestries">
                {groups.map((s) => {
                  const i = races.findIndex((v) => v.group === s);
                  return (
                    <button
                      key={s}
                      aria-pressed={s === r.group}
                      onClick={() => selectRace(i)}
                    >
                      <Face i={faceIds(i)[0]} cls="kinSample" />
                      {s}
                    </button>
                  );
                })}
              </div>
              {r.group !== r.name && (
                <div className="bookTabs">
                  {races.map(
                    (v, i) =>
                      v.group === r.group && (
                        <button
                          key={i}
                          aria-pressed={c.race === i}
                          onClick={() => selectRace(i)}
                        >
                          {v.name}
                        </button>
                      ),
                  )}
                </div>
              )}
              <div className="booknote">
                {c.race === 0 ? "六项属性各 +1" : summary(b)}　·　基础速度{" "}
                {r.speed} 尺<br />
                {r.traits}
              </div>
              {c.race === 11 && (
                <div className="inlinePair">
                  {c.extra.map((v, i) => (
                    <label key={i}>
                      自选属性 {i + 1}
                      <select
                        value={v}
                        onChange={(e) => {
                          const extra = c.extra.slice();
                          extra[i] = +e.target.value;
                          patch({ extra });
                        }}
                      >
                        {attrs.slice(0, 5).map((a, n) => (
                          <option
                            key={n}
                            value={n}
                            disabled={c.extra[1 - i] === n}
                          >
                            {a} +1
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>
              )}
              {c.race === 3 && (
                <label>
                  精灵戏法
                  <select
                    value={c.trick}
                    onChange={(e) => patch({ trick: +e.target.value })}
                  >
                    {list(arcana)}
                  </select>
                </label>
              )}
              {c.race === 8 && (
                <label>
                  龙族血统
                  <select
                    value={c.dragon}
                    onChange={(e) => patch({ dragon: +e.target.value })}
                  >
                    {list(dragons)}
                  </select>
                </label>
              )}
              {c.layered && (
                <>
                  <h3>
                    容貌 <small> · {r.name}</small>
                  </h3>
                  <Faces unit={u} onPick={(face) => patch({ face })} />
                  <small>换职业会保留这张脸。服装随起始装备变化。</small>
                </>
              )}
            </>
          )}
          {step === 1 && (
            <>
              <h3>
                选择职业 <small>1 级 · 单一职业</small>
              </h3>
              <div className="professions">
                {jobs.map((v, i) => (
                  <button
                    key={i}
                    aria-pressed={i === c.job}
                    onClick={() => selectClass(i)}
                  >
                    {c.layered ? (
                      <Doll unit={u} kit={i === c.job ? gearIndex(u) : i} />
                    ) : (
                      <span className="classMini">
                        <Miniature k={v.k} />
                      </span>
                    )}
                    <b>{v.name}</b>
                    <small>
                      {attrs[v.priority[0]]} · d{v.hd}
                    </small>
                  </button>
                ))}
              </div>
              <div className="booknote">
                {j.features[0]}
                <br />
                豁免熟练 · {j.saves.map((i) => attrs[i]).join("、")}　生命骰 · d
                {j.hd}
              </div>
              {j.branchAt === 1 ? (
                <label>
                  1 级职业分支
                  <select
                    value={c.branch}
                    onChange={(e) => patch({ branch: +e.target.value }, true)}
                  >
                    {list(j.branches)}
                  </select>
                </label>
              ) : (
                <small>{j.branchAt} 级时由 DM 和玩家确定职业分支</small>
              )}
              {c.job === 3 && c.branch === 2 && (
                <div className="inlinePair">
                  {c.school.map((v, i) => (
                    <label key={i}>
                      知识领域专精 {i + 1}
                      <select
                        value={v}
                        onChange={(e) => {
                          const school = c.school.slice();
                          school[i] = +e.target.value;
                          patch({ school }, true);
                        }}
                      >
                        {[4, 5, 7, 8].map((n) => (
                          <option
                            key={n}
                            value={n}
                            disabled={c.school[1 - i] === n}
                          >
                            {skills[n]}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>
              )}
              {c.job === 3 && c.branch === 3 && (
                <label>
                  自然领域技能
                  <select
                    value={c.nature}
                    onChange={(e) => patch({ nature: +e.target.value }, true)}
                  >
                    {[9, 7, 13].map((i) => (
                      <option value={i} key={i}>
                        {skills[i]}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {c.job === 10 && c.branch === 0 && (
                <label>
                  先祖血脉
                  <select
                    value={c.lineage}
                    onChange={(e) => patch({ lineage: +e.target.value })}
                  >
                    {list(dragons)}
                  </select>
                </label>
              )}
              {c.job === 9 && (
                <>
                  <div className="inlinePair">
                    <label>
                      宿敌
                      <select
                        value={c.foe}
                        onChange={(e) =>
                          patch(
                            {
                              foe: +e.target.value,
                              tongue:
                                (
                                  {
                                    0: "深潜语",
                                    2: "天界语",
                                    4: "龙语",
                                    5: "原初语",
                                    6: "木族语",
                                    7: "炼狱语",
                                    8: "巨人语",
                                    13: "地精语",
                                  } as Record<number, string>
                                )[+e.target.value] || "",
                            },
                            true,
                          )
                        }
                      >
                        {list(favored)}
                      </select>
                    </label>
                    <label>
                      偏好地形
                      <select
                        value={c.terrain}
                        onChange={(e) => patch({ terrain: +e.target.value })}
                      >
                        {list(terrains)}
                      </select>
                    </label>
                  </div>
                  {c.foe === 13 && (
                    <div className="inlinePair">
                      {c.people.map((v, i) => (
                        <label key={i}>
                          类人生物 {i + 1}
                          <select
                            value={v}
                            onChange={(e) => {
                              const people = c.people.slice();
                              people[i] = +e.target.value;
                              patch({ people });
                            }}
                          >
                            {peoples.map((p, n) => (
                              <option
                                value={n}
                                key={n}
                                disabled={n === c.people[1 - i]}
                              >
                                {p}
                              </option>
                            ))}
                          </select>
                        </label>
                      ))}
                    </div>
                  )}
                  <label>
                    宿敌的语言 · 与 DM 确认
                    <select
                      value={c.tongue}
                      onChange={(e) => patch({ tongue: e.target.value }, true)}
                    >
                      <option value="">无可学语言</option>
                      {langs.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                </>
              )}
              {c.job === 3 && c.branch === 3 && (
                <label>
                  德鲁伊戏法
                  <select
                    value={c.natureSpell}
                    onChange={(e) => patch({ natureSpell: +e.target.value })}
                  >
                    {list(natureMagic)}
                  </select>
                </label>
              )}
              {!!styles.length && (
                <label>
                  战斗风格 · {c.job === 0 ? 1 : 2} 级生效
                  <select
                    value={c.style}
                    onChange={(e) => patch({ style: +e.target.value })}
                  >
                    {list(styles)}
                  </select>
                </label>
              )}
              <small>
                {c.layered ? armorNames[gearIndex(u)] : "起始装备"} ·{" "}
                {loadout(u)}
                <br />
                常用攻击 · {info.attack}　命中 {signed(info.hit)}　伤害 1d
                {info.die}
                {info.plus ? signed(info.plus) : ""}
              </small>
              {spells && (
                <>
                  <h3>起始法术方案</h3>
                  <div className="bookTabs">
                    {spellSets[c.job].map((_, i) => (
                      <button
                        key={i}
                        aria-pressed={i === c.kit}
                        onClick={() => patch({ kit: i })}
                      >
                        方案 {i + 1}
                      </button>
                    ))}
                  </div>
                  <div className="booknote">
                    戏法 · {spells.cantrip}
                    <br />
                    一环 · {spells.first}
                    {spells.book && (
                      <>
                        <br />
                        法术书 · {spells.book}
                      </>
                    )}
                  </div>
                </>
              )}
            </>
          )}
          {step === 2 && (
            <>
              <div className="bookTabs">
                {["标准数组", "27 点购点", "掷骰生成"].map((s, i) => (
                  <button
                    key={i}
                    aria-pressed={c.method === i}
                    onClick={() => {
                      if (i !== c.method) fill(i);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="attributeHint">
                {c.method === 1 ? (
                  <b>剩余 {27 - cost(c.base)} / 27 点</b>
                ) : c.method === 2 ? (
                  <button onClick={() => fill(2)}>
                    <Dices />
                    重新掷骰
                  </button>
                ) : (
                  <span>15、14、13、12、10、8</span>
                )}
                {c.method === 1 && (
                  <button onClick={() => patch({ base: array.map(() => 8) })}>
                    重置为 8
                  </button>
                )}
                <button onClick={() => patch({ base: distribute(c.base) })}>
                  <RotateCcw />
                  按职业推荐分配
                </button>
              </div>
              <div className="attributeRows">
                <div>
                  <span>属性</span>
                  <span>基础值</span>
                  <span>种族</span>
                  <span>合计</span>
                  <span>调整值</span>
                </div>
                {attrs.map((s, i) => (
                  <div key={i}>
                    <b>
                      {s}
                      {j.priority[0] === i && " ✦"}
                    </b>
                    {c.method === 1 ? (
                      <div className="buy">
                        {[-1, 0, 1].map((d) =>
                          d === 0 ? (
                            <strong key={0}>{c.base[i]}</strong>
                          ) : (
                            <button
                              key={d}
                              aria-label={s + (d > 0 ? "增加" : "减少")}
                              disabled={
                                c.base[i] + d < 8 ||
                                c.base[i] + d > 15 ||
                                cost(c.base) -
                                  prices[c.base[i] - 8] +
                                  prices[c.base[i] + d - 8] >
                                  27
                              }
                              onClick={() =>
                                patch({
                                  base: c.base.map((v, k) =>
                                    k === i ? v + d : v,
                                  ),
                                })
                              }
                            >
                              {d > 0 ? "+" : "−"}
                            </button>
                          ),
                        )}
                      </div>
                    ) : (
                      <select
                        aria-label={s + "基础值"}
                        value={i}
                        onChange={(e) => switchStat(i, +e.target.value)}
                      >
                        {c.base.map((v, n) => (
                          <option key={n} value={n}>
                            {v}
                            {n === i ? "" : " · " + attrs[n]}
                          </option>
                        ))}
                      </select>
                    )}
                    <span>{b[i] ? signed(b[i]) : "—"}</span>
                    <strong>{a[i]}</strong>
                    <span>{signed(mod(a[i]))}</span>
                  </div>
                ))}
              </div>
              <small>
                ✦ 为职业首要属性。
                {c.method === 1
                  ? "种族加值前为 8～15，14 和 15 分别花费 7 和 9 点。"
                  : "选择另一项数值即可交换位置。"}
              </small>
              {c.method === 2 && (
                <div className="booknote">
                  每组 4d6 去最低 · 本机掷骰，入团时公开结果
                  <br />
                  {c.dice.map((r, i) => (
                    <span className="diceRecord" key={i}>
                      {r.join(" + ")} → {totalRoll(r)}
                    </span>
                  ))}
                </div>
              )}
            </>
          )}
          {step === 3 && (
            <>
              <div className="inlinePair">
                <label>
                  人物背景
                  <select
                    value={c.bg}
                    onChange={(e) => patch({ bg: +e.target.value }, true)}
                  >
                    {list(backgrounds.map((t) => t.name))}
                  </select>
                </label>
                <label>
                  阵营
                  <select
                    value={c.alignment}
                    onChange={(e) => patch({ alignment: +e.target.value })}
                  >
                    {list(alignments)}
                  </select>
                </label>
              </div>
              <div className="booknote">
                {bg.feature} · {bg.gold} 金币 {bg.tools && " · " + bg.tools}
                <br />
                已获熟练 ·{" "}
                {granted(c)
                  .map((i) => skills[i])
                  .join("、")}
              </div>
              {options("职业技能", "trained", j.pool, j.count, [
                ...granted(c),
                ...c.flex,
              ])}
              {!!flexCount(c) &&
                options(
                  "自由技能 · 种族或重复熟练补选",
                  "flex",
                  skills.map((_, i) => i),
                  flexCount(c),
                  [...granted(c), ...c.trained],
                )}
              {c.job === 2 &&
                options("游荡者专精", "expert", [...canUse, 18], 2)}
              <small>
                点亮或取消技能。满额时新选择会替换最早的一项。切换职业、种族或背景会重新推荐技能和语言。
              </small>
              {!!c.tools.length && (
                <>
                  <h3>工具熟练</h3>
                  <div className="inlinePair">
                    {toolPools(c).map((pool, i) => (
                      <select
                        aria-label={"工具熟练 " + (i + 1)}
                        key={i}
                        disabled={pool.length === 1}
                        value={c.tools[i]}
                        onChange={(e) => {
                          const tools = c.tools.slice();
                          tools[i] = e.target.value;
                          patch({ tools });
                        }}
                      >
                        {pool.map((t) => (
                          <option
                            key={t}
                            disabled={t !== c.tools[i] && c.tools.includes(t)}
                          >
                            {t}
                          </option>
                        ))}
                      </select>
                    ))}
                  </div>
                </>
              )}
              <h3>
                语言 <small>{fixedLanguages(c).join("、")}</small>
              </h3>
              {!!extraLang(c) && (
                <div className="inlinePair">
                  {c.languages.map((v, i) => (
                    <select
                      key={i}
                      aria-label={"额外语言 " + (i + 1)}
                      value={v}
                      onChange={(e) =>
                        patch({
                          languages: c.languages.map((l, n) =>
                            i === n ? e.target.value : l,
                          ),
                        })
                      }
                    >
                      {langs
                        .filter((l) => !fixedLanguages(c).includes(l))
                        .map((l) => (
                          <option
                            key={l}
                            disabled={v !== l && c.languages.includes(l)}
                          >
                            {l}
                          </option>
                        ))}
                    </select>
                  ))}
                </div>
              )}
            </>
          )}
          {step === 4 && (
            <>
              <h3>
                {c.name || "请填写角色名"} · {r.name}
                {j.name}
              </h3>
              <div className="inlinePair">
                <label>
                  角色名
                  <input
                    value={c.name}
                    maxLength={12}
                    onChange={(e) => patch({ name: e.target.value })}
                  />
                </label>
                {initialCode !== undefined ? (
                  <label>
                    房间码
                    <input
                      value={code}
                      maxLength={8}
                      placeholder="8 位房间码"
                      onChange={(e) =>
                        room(e.target.value.trim().toUpperCase())
                      }
                    />
                  </label>
                ) : (
                  <label>
                    职业方向
                    <div className="lineSummary">
                      {j.branchAt === 1
                        ? j.branches[c.branch]
                        : j.branchAt + " 级选择分支"}
                    </div>
                  </label>
                )}
              </div>
              <div className="booknote">
                {alignments[c.alignment]} · {bg.name} · {bg.gold} 金币
                {c.tools.length > 0 && (
                  <>
                    <br />
                    工具 · {c.tools.join("、")}
                  </>
                )}
                <br />
                豁免 · {j.saves.map((i) => attrs[i]).join("、")}　先攻{" "}
                {signed(mod(a[1]))}
                <br />
                技能 · {canUse.map((i) => skills[i]).join("、")}
                <br />
                语言 · {[...fixedLanguages(c), ...c.languages].join("、")}
                <br />
                装备 · {loadout(u)}
                <br />
                {info.attack} · 命中 {signed(info.hit)} · 1d{info.die}
                {info.plus ? signed(info.plus) : ""} · {info.range} 尺
              </div>
              <label>
                身世与牵绊
                <textarea
                  rows={3}
                  maxLength={220}
                  placeholder="你从哪来，又为什么踏上这座桥？"
                  value={c.bio}
                  onChange={(e) => patch({ bio: e.target.value })}
                />
              </label>
              {c.method === 1 && cost(c.base) < 27 && (
                <small>
                  购点还有 {27 - cost(c.base)}{" "}
                  点未分配，可返回「属性」继续调整。
                </small>
              )}
              <small>
                卡册保存在此浏览器，可复用 1
                级模板。进团后的等级和装备随房间独立保存。起始装备与法术提供预设方案，未自动结算的特性由
                DM 裁定。
              </small>
            </>
          )}
        </div>
        <div className="bookFoot">
          <button onClick={() => goto(step - 1)} disabled={!step}>
            <ChevronLeft />
            上一步
          </button>
          <small role="status">
            {msg ||
              [
                "草稿自动保留在本机",
                "选择职业会更新属性推荐",
                "可自由调整属性",
                "技能与语言已提供推荐",
                "确认后将存入本机卡册",
              ][step]}
          </small>
          {step < 4 ? (
            <button className="gold" onClick={() => goto(step + 1)}>
              下一步
              <ArrowRight />
            </button>
          ) : (
            <button
              className="gold"
              disabled={busy}
              onClick={() => commit(!!cta)}
            >
              <Check />
              {busy ? "正在加入…" : cta || "保存角色"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
