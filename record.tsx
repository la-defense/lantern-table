"use client";
import { prepared } from "./combat";
import { useState } from "react";
import { ArrowUpCircle, Check, ScrollText, Dices, Gem } from "lucide-react";
import { type Unit, type Cmd, type Game, profile } from "./game";
import {
  jobs,
  skills,
  attrs,
  alignments,
  backgrounds,
  fixedLanguages,
  known,
  governs,
  races,
  signed,
  mod,
  arcana,
  dragons,
  natureMagic,
  favoredName,
  terrains,
} from "./phb";
import {
  role,
  level,
  available,
  relics,
  saveBonus,
  skillBonus,
  slots,
  feature,
  hasArmor,
  loadout,
  style,
  sub,
  spellbook,
  expertise,
} from "./hero";
type Props = {
  g: Game;
  u: Unit;
  dm: boolean;
  own: boolean;
  act: (c: Cmd) => void;
};
export function RecordBook({ g, u, dm, own, act }: Props) {
  const [tab, open] = useState(0),
    [mode, select] = useState(0),
    [branch, choose] = useState(0),
    [lore, learn] = useState<number[]>([]),
    [expert, master] = useState<number[]>([]),
    [spell, cast] = useState("");
  const c = u.card,
    job = role(u),
    j = jobs[job],
    k = profile(u),
    l = level(u),
    next = l + 1;
  const [low, high] = slots(u),
    spells = spellbook(u, k.stats),
    trained = [...(c ? known(c) : []), ...(u.lore || [])],
    exp = expertise(u);
  const can = own && !g.round;
  const pick = (arr: number[], v: number, n: number) =>
    arr.includes(v) ? arr.filter((x) => x !== v) : [...arr.slice(-(n - 1)), v];
  const isBard = job === 5 && !!c && next === 3;
  const bonus =
    mod(k.stats[2]) +
    (c?.race === 1 ? 1 : 0) +
    (job === 10 && c?.branch === 0 ? 1 : 0);
  return (
    <div className="record">
      <div className="bookTabs">
        {["履历", "检定", "装备", "成长", ...(spells ? ["法术"] : [])].map(
          (v, i) => (
            <button key={i} aria-pressed={tab === i} onClick={() => open(i)}>
              {v}
            </button>
          ),
        )}
      </div>
      {tab === 0 && (
        <>
          <h3>
            等级 {l} · {j.name} {sub(u)}
          </h3>
          <p>
            {j.features.slice(0, l).join(" · ")} {style(u) && " · " + style(u)}
            <br />
            熟练加值 +2　被动察觉 {10 + skillBonus(u, 12, k.stats)}　先攻{" "}
            {signed(
              mod(k.stats[1]) +
                (u.relic === 0 ? 2 : 0) +
                (job === 5 && l >= 2 ? 1 : 0),
            )}
          </p>
          {c ? (
            <>
              <div className="booknote">
                {alignments[c.alignment]} · {backgrounds[c.bg].name} ·{" "}
                {backgrounds[c.bg].feature} · {backgrounds[c.bg].gold} 金币
                <br />
                {races[c.race].traits} {c.race === 3 && " · " + arcana[c.trick]}
                {c.race === 8 && " · " + dragons[c.dragon]}
                {job === 10 &&
                  c.branch === 0 &&
                  " · 先祖 " + dragons[c.lineage]}
                {job === 3 &&
                  c.branch === 3 &&
                  " · " + natureMagic[c.natureSpell]}
                {job === 9 && (
                  <>
                    <br />
                    宿敌 · {favoredName(c)}　地形 · {terrains[c.terrain]}
                  </>
                )}
                {!!c.tools?.length && (
                  <>
                    <br />
                    工具 · {c.tools.join("、")}
                  </>
                )}
                <br />
                语言 · {[...fixedLanguages(c), ...c.languages].join("、")}
                <br />
                熟练 · {trained.map((i) => skills[i]).join("、")}
                {!!exp.length && (
                  <>
                    <br />
                    专精 · {exp.map((i) => skills[i] || "盗贼工具").join("、")}
                  </>
                )}
                <br />
                属性来源 · {
                  ["标准数组", "27 点购点", "4d6 去最低"][c.method]
                } · {c.base.join(" / ")}
                {c.method === 2 && (
                  <>
                    <br />
                    本机掷骰 · {c.dice.map((r) => r.join("+")).join(" / ")}
                  </>
                )}
              </div>
              {c.bio && <p>{c.bio}</p>}
            </>
          ) : (
            <small>
              快速预设角色，保留初始数值。完整背景和技能请从车卡创建。
            </small>
          )}
          {job === 0 && (
            <p>
              回气 · {u.wind ? "可用" : "已用"} · 1d10 + {l} 生命
              {l > 1 ? "　动作如潮 · " + (u.surge ? "可用" : "已用") : ""}
            </p>
          )}
          {job === 2 && (
            <p>
              每回合一次，队友贴近目标且无劣势，偷袭额外造成 {l === 3 ? 2 : 1}d6
              伤害。
            </p>
          )}
          {!!feature(u) && (
            <small>
              {job === 4
                ? "狂暴"
                : job === 8
                  ? "圣疗池"
                  : job === 5
                    ? "诗人激励"
                    : "气"}{" "}
              · {u.pool ?? 0} / {feature(u)}{" "}
              {(job === 5 || job === 7) && (
                <button
                  className="item"
                  disabled={
                    !own ||
                    !u.hp ||
                    !u.pool ||
                    (!!g.round && (!g.bonus || g.current !== u.id))
                  }
                  onClick={() => act({ op: "spend", id: u.id })}
                >
                  <Dices />
                  使用一次{job === 5 ? "诗人激励 · d6" : "气"} · 效果手动结算
                  {g.round ? "，消耗附赠动作" : ""}
                </button>
              )}
            </small>
          )}
          <small>职业特性与法术仅部分自动结算，其余由 DM 裁定。</small>
        </>
      )}
      {tab === 1 && (
        <>
          <div className="bookTabs">
            {["劣势", "普通", "优势"].map((s, i) => (
              <button
                key={i}
                aria-pressed={i - 1 === mode}
                onClick={() => select(i - 1)}
              >
                {s}
              </button>
            ))}
          </div>
          <h3>豁免检定</h3>
          <div className="checks">
            {attrs.map((s, i) => (
              <button
                key={s}
                className={j.saves.includes(i) ? "trained" : ""}
                disabled={!own}
                onClick={() => act({ op: "save", id: u.id, value: i, mode })}
              >
                {s} <b>{signed(saveBonus(u, i, k.stats))}</b>
              </button>
            ))}
          </div>
          <h3>技能检定</h3>
          <small>金色为熟练，✦ 为专精。点击掷骰。</small>
          <div className="checks">
            {skills.map((s, i) => (
              <button
                key={s}
                title={attrs[governs[i]]}
                className={trained.includes(i) ? "trained" : ""}
                disabled={!own}
                onClick={() => act({ op: "skill", id: u.id, value: i, mode })}
              >
                {s}
                {exp.includes(i) ? "✦" : ""}
                <b>{signed(skillBonus(u, i, k.stats))}</b>
              </button>
            ))}
          </div>
        </>
      )}
      {tab === 2 && (
        <>
          <h3>初始装备</h3>
          <p>
            {c ? loadout(u) : "快速预设 · " + k.attack + " · 护甲等级 " + k.ac}
          </p>
          <small>
            常用攻击 · {k.attack}　命中 {signed(k.hit)}　伤害 1d{k.die}
            {k.plus ? signed(k.plus) : ""}
          </small>
          {hasArmor(u) && (
            <button
              className="item"
              disabled={!can}
              onClick={() =>
                act({ op: "armor", id: u.id, value: u.armorOff ? 1 : 0 })
              }
            >
              <Gem />
              <span>
                {u.armorOff ? "穿上" : "卸下"}整套防具
                <small>
                  含随身盾牌（如有） · AC {k.ac} →{" "}
                  {profile({ ...u, armorOff: !u.armorOff }).ac}
                </small>
              </span>
            </button>
          )}
          <h3>遗物 · 本团规则</h3>
          <small>
            探索时可佩戴一件，队伍共享，每件只供一人使用。更换会卸下旧遗物。
          </small>
          {relics.map((v, i) => {
            const t = g.units.find((a) => a.relic === i),
              equipped = u === t,
              has = available(g, i);
            return (
              <button
                key={i}
                className="item relic"
                aria-pressed={equipped}
                disabled={!can || (!has && !equipped) || (!!t && !equipped)}
                onClick={() =>
                  act({ op: "equip", id: u.id, value: equipped ? -1 : i })
                }
              >
                <Gem style={{ color: v.color }} />
                <span>
                  {v.label}
                  <small>
                    {v.effect} ·{" "}
                    {has
                      ? (g.loot.find((l) => l.includes(v.key)) || "").split(
                          "，",
                        )[0]
                      : v.source}
                  </small>
                </span>
                <small>
                  {equipped ? "卸下" : t ? t.name : has ? "佩戴" : "未获得"}
                </small>
              </button>
            );
          })}
        </>
      )}
      {tab === 3 && (
        <>
          <h3>里程碑升级 · 等级 {l} / 3</h3>
          {j.features.map((v, i) => (
            <div key={v} className="stepFeature">
              {l > i ? <Check /> : <ArrowUpCircle />}
              {i + 1} 级 · {v}
            </div>
          ))}
          {l < 3 ? (
            <>
              <div className="booknote">
                下一级生命上限 +{Math.max(1, j.hd / 2 + 1 + bonus)} · 固定成长值
                <br />
                新能力 · {j.features[l]}
              </div>
              {j.branchAt === next && (
                <label>
                  选择职业分支
                  <select
                    disabled={!dm}
                    value={branch}
                    onChange={(e) => {
                      choose(+e.target.value);
                      master([]);
                      learn([]);
                    }}
                  >
                    {j.branches.map((v, i) => (
                      <option key={v} value={i}>
                        {v}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {isBard && branch === 0 && (
                <>
                  <h3>额外技能 {lore.length}/3</h3>
                  <div className="talents">
                    {skills.map(
                      (s, i) =>
                        !trained.includes(i) && (
                          <button
                            key={s}
                            aria-pressed={lore.includes(i)}
                            onClick={() => {
                              learn(pick(lore, i, 3));
                              master([]);
                            }}
                          >
                            {s}
                          </button>
                        ),
                    )}
                  </div>
                </>
              )}
              {isBard && (
                <>
                  <h3>专精 {expert.length}/2</h3>
                  <div className="talents">
                    {[...trained, ...(branch === 0 ? lore : [])].map((i) => (
                      <button
                        key={i}
                        aria-pressed={expert.includes(i)}
                        onClick={() => master(pick(expert, i, 2))}
                      >
                        {skills[i]}
                      </button>
                    ))}
                  </div>
                </>
              )}
              <small>
                {dm
                  ? "请和玩家约定里程碑及分支。升级后不能降级。"
                  : "由 DM 在探索阶段确认升级和职业分支。"}
              </small>
              {dm && (
                <button
                  disabled={!!g.round}
                  className="gold"
                  onClick={() =>
                    act({
                      op: "level",
                      id: u.id,
                      value: next,
                      mode: branch,
                      choices: lore,
                      expert,
                    })
                  }
                >
                  <ArrowUpCircle />
                  确认升至 {next} 级
                </button>
              )}
            </>
          ) : (
            <p>已达到本次试玩等级上限。</p>
          )}
        </>
      )}
      {tab === 4 && spells && (
        <>
          <h3>施法属性 · {attrs[spells.ability]}</h3>
          <p>
            法术攻击 {signed(spells.hit)}　豁免 DC {spells.dc}
            {spells.ready > 0 && "　可准备 " + spells.ready + " 个"}
          </p>
          <div className="booknote">
            {spells.cantrip && (
              <>
                戏法 · {spells.cantrip}
                <br />
              </>
            )}
            {spells.first && (
              <>
                {spells.ready ? "当前准备" : "已知法术"} ·{" "}
                {prepared(u).filter(Boolean).join(" ") || "无"}
                <br />
              </>
            )}
            {spells.book && (
              <>
                起始法术书 · {spells.book}
                <br />
              </>
            )}
            {spells.granted && <>领域法术 · {spells.granted}</>}
          </div>
          <small>
            战斗栏直接结算的法术会自动扣位。其余法术可在此登记，由 DM
            裁定效果。战斗中登记会使用一个动作。
          </small>
          <input
            aria-label="法术名称"
            placeholder="登记法术名（选填）"
            value={spell}
            maxLength={24}
            onChange={(e) => cast(e.target.value)}
          />
          {[low, high].map(
            (n, i) =>
              n > 0 && (
                <button
                  key={i}
                  className="item"
                  disabled={
                    !own ||
                    !(i ? u.upper : u.slots) ||
                    (!!g.round && (!g.action || g.current !== u.id))
                  }
                  onClick={() =>
                    act({ op: "slot", id: u.id, value: i + 1, text: spell })
                  }
                >
                  <ScrollText />
                  消耗{i === 0 ? "一" : "二"}环法术位 · {i ? u.upper : u.slots}{" "}
                  / {n}
                </button>
              ),
          )}
        </>
      )}
    </div>
  );
}
