"use client";
import { useId, useRef, useLayoutEffect, type ReactNode } from "react";
import { Doll } from "./doll";
import { usesLayers } from "./appearance";
import { relics } from "./hero";
import { figure, look } from "./art";
import { where as at } from "./grid";
import { idx, pos } from "./scene";
import type { Unit } from "./game";
export function TokenChoice({
  layered,
  onChange,
}: {
  layered: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="bookTabs tokenChoice" role="group" aria-label="棋子风格">
      <button
        type="button"
        aria-pressed={!layered}
        onClick={() => onChange(false)}
      >
        简约小人
      </button>
      <button
        type="button"
        aria-pressed={layered}
        onClick={() => onChange(true)}
      >
        二次元职业装
      </button>
    </div>
  );
}
export function Walker({
  unit: t,
  children,
  stacked,
  selected,
  turn,
  mini,
  choose,
  title,
}: {
  unit: Unit;
  children: ReactNode;
  stacked: boolean;
  selected: boolean;
  turn: boolean;
  mini: boolean;
  choose: () => void;
  title: string;
}) {
  const style =
    t.k < 4 ? (usesLayers(t) ? "anime" : "classic") : t.style || look();
  const ref = useRef<HTMLButtonElement>(null);
  const last = useRef({ x: t.x, y: t.y, hp: t.hp });
  const anim = useRef<Animation | null>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const before = last.current;
    last.current = { x: t.x, y: t.y, hp: t.hp };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (t.hp !== before.hp) {
      const span = document.createElement("span");
      span.className = "loss";
      span.textContent = (t.hp > before.hp ? "+" : "") + (t.hp - before.hp);
      span.style.color = t.hp > before.hp ? "#b2ffcb" : "#ffa78e";
      el.appendChild(span);
      const pop = span.animate(
        [
          { opacity: 0, transform: "translateY(0)" },
          { opacity: 1, offset: 0.16 },
          { opacity: 1, offset: 0.65 },
          { opacity: 0, transform: "translateY(-44px)" },
        ],
        1250,
      );
      pop.onfinish = () => span.remove();
    }
    if (idx(before) === idx(t)) return;
    const route =
      t.trail && t.trail[0] === idx(before) ? t.trail.map(pos) : [before, t];
    const turnLeft = before.x > t.x;
    el.style.setProperty("--facing", turnLeft ? "-1" : "1");
    const frames = route.map(at);
    if (anim.current?.playState === "running") {
      const a = getComputedStyle(el);
      frames[0] = { left: a.left, top: a.top };
      anim.current.cancel();
    }
    const duration = Math.min(2450, route.length * 152);
    el.classList.add("moving");
    const walk = el.animate(frames, { duration, easing: "linear" });
    anim.current = walk;
    walk.onfinish = () => el.classList.remove("moving");
  }, [t.x, t.y, t.hp]);
  return (
    <button
      ref={ref}
      className={
        "piece " +
        (stacked ? "stacked " : "") +
        (selected ? "selected " : "") +
        (t.k >= 4 ? "foe " : "") +
        (t.hp ? "" : "fallen ") +
        (turn ? "turn " : "") +
        (mini ? "mini " + style : "")
      }
      style={at(t)}
      aria-label={t.name + " " + t.hp + "点生命"}
      title={title}
      onClick={(e) => {
        if (!e.detail) choose();
      }}
    >
      {mini &&
        (style === "classic" ? (
          <Miniature k={t.k} />
        ) : t.k < 4 ? (
          <Doll unit={t} cls="painted" />
        ) : (
          <img
            draggable={false}
            className={"painted type" + t.k}
            alt=""
            src={figure(t.k, style, 0)}
          />
        ))}
      {mini && style !== "classic" && !!t.hp && (
        <span
          className={"dust outfit" + (t.armorOff ? 1 : 0) + " hero" + t.k}
          aria-hidden="true"
        >
          <i />
          <i />
          <i />
        </span>
      )}
      {t.relic !== undefined && (
        <i className="sigil" style={{ color: relics[t.relic].color }} />
      )}
      {children}
    </button>
  );
}
const palette = [
  ["#ac2930", "#501528", "#f8d082", "#3a2522", "#d59869"],
  ["#9468e5", "#3c285f", "#d6efff", "#ece4ef", "#f7c5ad"],
  ["#428d65", "#183e36", "#edb766", "#a84722", "#edaa74"],
  ["#fcf1d0", "#906343", "#ffe077", "#322334", "#985335"],
  ["#d65528", "#602436", "#eea045", "#5e261f", "#83ae4a"],
  ["#768996", "#233143", "#efbe64", "#303849", "#d5c6a6"],
];
export function Miniature({ k }: { k: number }) {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const [color, dark, trim, hair, skin] = palette[k];
  const grad = "url(#c" + id + ")",
    steel = "url(#s" + id + ")",
    wolf = k === 5,
    hood = k === 2 || k === 4;
  return (
    <svg
      aria-hidden="true"
      className={"figurine model" + k}
      viewBox="0 0 80 100"
      fill="none"
      stroke="#1e1720"
      strokeWidth="2.1"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id={"c" + id} x2="1" y2=".6">
          <stop stopColor={dark} />
          <stop offset=".4" stopColor={color} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={"s" + id} x2=".9" y2="1">
          <stop stopColor="#60647a" />
          <stop offset=".4" stopColor="#fef4d4" />
          <stop offset=".56" stopColor="#adbbcc" />
          <stop offset="1" stopColor="#364456" />
        </linearGradient>
      </defs>
      {wolf ? (
        <g transform="translate(0 8)">
          <path
            className="tail"
            d="M24 61Q-2 68 3 29L11 40 17 35Q14 46 30 47"
            fill={grad}
          />
          <path d="M11 57Q12 38 39 38L56 27 65 52 52 67 24 66Z" fill={grad} />
          {[14, 27, 45, 57].map((x, i) => (
            <g key={x} className={i % 2 ? "foot1" : "foot2"}>
              <path
                d={"M" + x + " 56l1 21h11l-4-7 4-16"}
                fill={i % 2 ? color : dark}
              />
            </g>
          ))}
          <g className="breath">
            <path
              d="M32 27L28 7 44 18 56 18 72 8 69 30 76 47 66 44 62 55 52 62 32 49 21 51 27 39 21 39Z"
              fill={grad}
            />
            <path
              d="M31 39L43 44 52 34 63 44 71 40 60 54 51 58 38 52Z"
              fill={skin}
            />
            <path d="M36 31L46 36 42 39Z M66 31L57 36 61 39Z" fill="#ffb532" />
            <path d="M46 46H58L52 52Z" fill="#271d1e" />
          </g>
        </g>
      ) : (
        <g transform={k === 4 ? "translate(0 13) scale(.93 .86)" : ""}>
          <path
            className="cloak"
            d="M25 41Q22 60 6 82L24 78 34 88 54 76 63 80 53 45Z"
            fill={grad}
            stroke={trim}
          />
          <g className="foot1">
            <path d="M27 63L28 82 23 87 24 91H37L39 65Z" fill="#402c26" />
            <path d="M26 72L38 74 36 81 27 79Z" fill={k === 0 ? steel : dark} />
          </g>
          <g className="foot2">
            <path d="M43 65L45 89H60Q61 84 54 82L55 66Z" fill="#372822" />
            <path d="M43 73L56 71 55 80 45 81Z" fill={k === 0 ? steel : dark} />
          </g>
          <g className="breath">
            <path
              d="M24 42L54 40 60 55 53 62 61 73 42 77 39 67 36 77 20 72 29 57Z"
              fill={grad}
            />
            <path
              d="M23 44L43 50 56 41 51 59 41 65 28 59Z"
              fill={k === 0 ? steel : grad}
              stroke={trim}
            />
            <path d="M25 61L54 60 55 66 25 67Z" fill="#452720" />
            <path d="M36 61H45V67H36Z" fill={trim} />
            <g className="swing">
              <path d="M26 46Q15 47 15 67L24 69 33 49Z" fill={grad} />
              <circle cx="19" cy="68" r="5" fill={skin} />
              <path
                d="M16 55Q13 38 31 42L32 49 27 57Z"
                fill={k === 0 ? steel : grad}
                stroke={trim}
              />
            </g>
            <path d="M52 42Q65 41 67 59L57 63 49 50Z" fill={grad} />
            <circle cx="63" cy="61" r="5" fill={skin} />
            {k === 0 && (
              <path
                d="M9 56L19 51 31 57Q34 75 19 81 6 75 9 56Z M19 57L15 65 19 72 24 65Z"
                fill={grad}
                stroke={trim}
              />
            )}
            {(k === 1 || k === 3) && (
              <>
                <path d="M66 83L69 32" stroke="#613e26" strokeWidth="5" />
                <path d="M66 82L69 32" stroke={trim} />
                <path
                  d="M68 40L60 29 69 17 78 29Z"
                  fill={k === 1 ? "#a467ff" : "#ffaf3d"}
                  stroke={trim}
                />
                <circle
                  className="glint"
                  cx="69"
                  cy="29"
                  r="5"
                  fill="#fffcce"
                  stroke="none"
                />
              </>
            )}
            <path
              d="M21 38L17 21 30 9 50 9 61 22 59 42 64 53 49 49 42 37 24 51 15 48Z"
              fill={hair}
            />
            {(k === 1 || k === 2 || k === 4) && (
              <path
                d="M31 29L8 22Q16 41 31 40M56 30L74 23Q66 40 51 38"
                fill={skin}
              />
            )}
            <path d="M26 25Q42 7 59 25L57 39Q43 55 27 40Z" fill={skin} />
            <path d="M32 31L38 32M50 32L55 30" strokeWidth="3.5" />
            <path d="M45 34L48 37 44 38" stroke="#71412d" strokeWidth="1.5" />
            {hood ? (
              <path
                d="M20 42Q10 18 27 10L43 3 58 13Q67 20 62 41L53 26 43 19 29 27Z"
                fill={grad}
                stroke={trim}
              />
            ) : (
              <path
                d="M21 38L16 22 23 19 19 13 36 11 47 4 65 16 59 28 49 17 38 27 39 20 28 29Z"
                fill={hair}
              />
            )}
            {k === 0 && (
              <path d="M26 33Q42 48 58 36L54 45 43 49 30 44Z" fill={hair} />
            )}
            {k === 3 && (
              <path d="M20 21L34 19 43 10 51 19 62 21 44 27Z" fill={trim} />
            )}
            {k === 1 && (
              <path
                d="M9 25L25 15 20 5 45 2 60 16 73 22 52 24 39 19 24 27Z"
                fill={grad}
                stroke={trim}
              />
            )}
            <path
              d="M26 42Q45 54 57 42L54 50 41 55 26 49Z"
              fill={color}
              stroke={trim}
            />
          </g>
        </g>
      )}
    </svg>
  );
}
