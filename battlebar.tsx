"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  BookOpen,
  Feather,
  Footprints,
  RotateCcw,
  Shield,
  ChevronRight,
  X,
  LogOut,
  Hourglass,
} from "lucide-react";
import { profile, type Game, type Unit, type Cmd } from "./game";
import { slots, level, spellbook } from "./hero";
import { barChoices, type Choice } from "./hotbar";
import { ac, stateText, has } from "./combat";
import { Portrait } from "./board";
import { Sigil } from "./sigils";

type Props = {
  g: Game;
  u: Unit;
  who: string;
  mode: string;
  tool: (s: string) => void;
  show: (s: string) => void;
  act: (c: Cmd) => void;
  select: (u: Unit, focus: boolean) => void;
  dialog: string;
};

function resource(name: string, active: boolean, cost: string) {
  return (
    <span className={"economy " + (active ? "" : "spent")}>
      <i data-cost={cost} />
      {name}
      {!active && <s>已用</s>}
    </span>
  );
}
function slotMeter(label: string, n: number, max: number) {
  return max > 0 ? (
    <span className="slotMeter" aria-label={label + "法术位 " + n + "/" + max}>
      {label}
      <em>
        {Array.from({ length: max }, (_, index) => (
          <i key={index} className={index < n ? "full" : ""} />
        ))}
      </em>
      <small>
        {n}/{max}
      </small>
    </span>
  ) : null;
}
export function BattleBar({
  g,
  u,
  who,
  mode,
  tool,
  show,
  act,
  select,
  dialog,
}: Props) {
  const k = profile(u),
    items = barChoices(g, u, who),
    current = g.units.find((t) => t.id === g.current)!,
    myTurn = u.id === g.current;
  const [hover, point] = useState(""),
    [pinned, pin] = useState(""),
    [width, measure] = useState(830);
  const shelf = useRef<HTMLDivElement>(null);
  const [first, second] = slots(u),
    dm = who === "DM",
    text = stateText(g, u),
    book = spellbook(u, k.stats);
  const held = items.find((x) => x.key === (pinned || hover));
  const [kind, spell, raw] = mode.split("|"),
    rank = Number(raw);
  const manual = kind === "manual",
    release = kind === "release";
  const pending = manual || release;
  const compact = width < 500;
  const maxCols = Math.max(4, Math.floor(width / (compact ? 54 : 65)));
  const rows = Math.min(compact ? 3 : 2, Math.ceil(items.length / maxCols));
  const cols = Math.ceil(items.length / rows);
  useEffect(() => {
    const el = shelf.current!;
    const ob = new ResizeObserver(([entry]) =>
      measure(entry.contentRect.width),
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, []);
  function useItem(item: Choice) {
    point("");
    pin("");
    if (item.why || item.cost === "反应") {
      pin(item.key);
      return;
    }
    if (item.mode) {
      tool(mode === item.mode ? "move" : item.mode);
      return;
    }
    act({
      op: item.key === "quick" ? "disengage" : item.key,
      id: u.id,
      value: item.value,
    });
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        dialog ||
        g.pending ||
        e.repeat ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.shiftKey ||
        (e.target as HTMLElement)?.closest(
          "input,textarea,select,[contenteditable]",
        )
      )
        return;
      if (e.key === "Escape") {
        pin("");
        point("");
        return;
      }
      if (/^[0-9]$/.test(e.key)) {
        const choice = items[(Number(e.key) || 10) - 1];
        if (choice) {
          e.preventDefault();
          useItem(choice);
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  useEffect(() => {
    pin("");
    point("");
  }, [mode, g.turn, g.pending?.key, dialog]);
  const inactive = !!g.pending || (!dm && who !== current.owner);
  const blocked = !u.hp || has(g, u, "麻痹");
  return (
    <>
      {g.practice && (
        <div className="drillNav metal">
          <a href="?practice=1">
            <RotateCcw />
            重来
          </a>
          <a href="?practice=0">
            <LogOut />
            退出
          </a>
        </div>
      )}
      <section className="battleBar" aria-label="战斗快捷栏">
        <div className="emberPersona">
          <button
            className="heroPlate"
            onClick={() => show("sheet")}
            title="查看角色卡"
          >
            <div className="avatarSeal">
              <Portrait k={u.k} unit={u} />
              <span className="acGem">
                <Shield />
                {ac(g, u)}
              </span>
            </div>
            <div className="plateStats">
              <strong>{u.name}</strong>
              <small>
                {u.k < 4 ? "Lv." + level(u) + " " : ""}
                {k.title}
              </small>
              <div className="vigor">
                <i style={{ width: (u.hp / k.hp) * 100 + "%" }} />
                <b>
                  {u.hp} / {k.hp}
                </b>
              </div>
            </div>
          </button>
          <div className="plateLinks">
            <button onClick={() => show("tactics")} title="战术与法术书">
              <BookOpen />
              状态
            </button>
            <button onClick={() => show("request")} title="自由行动声明">
              <Feather />
              声明{g.requests?.length ? " " + g.requests.length : ""}
            </button>
          </div>
        </div>
        <div className="battleShelf" ref={shelf}>
          <div className="resourceLine">
            {myTurn ? (
              <>
                {resource("动作", g.action, "动作")}
                {resource("附赠", g.bonus, "附赠")}
              </>
            ) : (
              <button
                className="returnTurn"
                onClick={() => select(current, true)}
              >
                回到 {current.name} <ChevronRight />
              </button>
            )}
            {resource("反应", !u.reacted, "反应")}
            <span className="steps">
              <Footprints />
              {myTurn ? g.move : k.speed} 尺
            </span>
            {book && (
              <>
                <span className="split" />
                {slotMeter("一环", u.slots, first)}
                {slotMeter("二环", u.upper || 0, second)}
                <span className="dcStat">DC {book.dc}</span>
              </>
            )}
            {u.pool !== undefined && u.pool > 0 && (
              <span className="poolStat">余 {u.pool}</span>
            )}
            {text && (
              <button
                className="ailments"
                title={text}
                onClick={() => show("tactics")}
              >
                {text}
              </button>
            )}
          </div>
          <div
            className={"skillRack " + (rows > 1 ? "twin" : "single")}
            style={{ "--cols": cols } as CSSProperties}
          >
            {items.map((item, i) => {
              const active =
                !!item.mode &&
                (item.mode === mode ||
                  ((kind === "cast" || manual) && item.key === spell));
              const tag =
                item.cost === "反应"
                  ? "反"
                  : item.rank === 2
                    ? "Ⅱ"
                    : item.rank === 1
                      ? "Ⅰ"
                      : item.rank === 0
                        ? "戏"
                        : item.focus
                          ? "专"
                          : "";
              return (
                <button
                  key={item.key}
                  aria-label={
                    (item.key === "attack" ? "攻击 · " : "") + item.name
                  }
                  aria-pressed={active}
                  aria-disabled={!!item.why}
                  className={
                    "runeKey tone-" +
                    item.tone +
                    (active ? " armed" : "") +
                    (item.why ? " unavailable" : "")
                  }
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") {
                      point(item.key);
                      pin("");
                    }
                  }}
                  onPointerLeave={() => point("")}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(":focus-visible"))
                      point(item.key);
                  }}
                  onBlur={() => point("")}
                  onClick={() => useItem(item)}
                >
                  <span className="glyph">
                    <Sigil name={item.icon} />
                  </span>
                  {i < 10 && <kbd>{(i + 1) % 10}</kbd>}
                  {tag && (
                    <strong className="spellTier">
                      {active && rank === 2 ? "Ⅱ" : tag}
                    </strong>
                  )}
                  <i data-cost={item.cost} />
                  <span
                    className={
                      "runeLabel " + (item.name.length >= 5 ? "longName" : "")
                    }
                  >
                    {item.name}
                  </span>
                  {item.dm && <em>DM</em>}
                </button>
              );
            })}
          </div>
        </div>
        <div className="passTurn">
          <button
            className="endSeal"
            disabled={inactive}
            onClick={() => act({ op: "end", id: g.current })}
          >
            <Hourglass />
            {g.pending ? "等待反应" : inactive ? "等待回合" : "结束回合"}
          </button>
          {dm && (
            <button className="stopEncounter" onClick={() => show("stop")}>
              结束战斗
            </button>
          )}
        </div>

        {held && !g.pending && (
          <div
            role="tooltip"
            className={"runeTip tone-" + held.tone + (pinned ? " pinned" : "")}
            style={
              {
                "--fraction": ((items.indexOf(held) % cols) + 0.5) / cols,
              } as CSSProperties
            }
          >
            <div>
              <Sigil name={held.icon} />
              <b>
                {held.key === "attack" ? "攻击 · " : ""}
                {held.name}
              </b>
              <i data-cost={held.cost} />
              {held.cost}
              {held.rank ? " · " + held.rank + " 环" : ""}
              {pinned && (
                <button aria-label="收起说明" onClick={() => pin("")}>
                  <X />
                </button>
              )}
            </div>
            <p>{held.desc}</p>
            {held.why && <small>{held.why}</small>}
          </div>
        )}
        {pending && !g.pending && (
          <div className="manualBox metal">
            <div>
              <b>{release ? "结束 " + u.focus?.name : spell}</b>
              <small>
                {release
                  ? "将移除持续效果"
                  : rank
                    ? "使用动作与法术位，由 DM 裁定"
                    : "使用动作，效果由 DM 裁定"}
              </small>
            </div>
            {manual && !!rank && !!first && !!second && (
              <div className="aimRanks">
                {[1, 2].map((n) => (
                  <button
                    key={n}
                    aria-pressed={rank === n}
                    disabled={!(n === 1 ? u.slots : u.upper)}
                    onClick={() => tool("manual|" + spell + "|" + n)}
                  >
                    {n} 环
                  </button>
                ))}
              </div>
            )}
            <button
              className="gold"
              onClick={() =>
                act({
                  op: release ? "release" : rank ? "slot" : "cantrip",
                  text: spell,
                  value: rank,
                  id: u.id,
                })
              }
            >
              {release ? "结束专注" : "确认登记"}
            </button>
            <button onClick={() => tool("move")} aria-label="取消">
              <X />
            </button>
          </div>
        )}
        {myTurn && blocked && !g.pending && !held && (
          <button className="skipTurn metal" onClick={() => show("tactics")}>
            {text} · 无法行动
          </button>
        )}
      </section>
    </>
  );
}
