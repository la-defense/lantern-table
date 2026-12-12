"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import {
  MousePointer2,
  Hand,
  Ruler,
  MapPin,
  Grid3X3,
  Sparkles,
  Plus,
  Minus,
  Scan,
  Focus,
  Crosshair,
  X,
  Compass,
} from "lucide-react";
import {
  kinds,
  profile,
  dist,
  paths,
  type Unit,
  type Cmd,
  type Pos,
  type Game,
} from "./game";
import { CombatFx } from "./combat-fx";
import { legalTarget } from "./hotbar";
import { slots } from "./hero";
import { stateText } from "./combat";
import { library, rangePreview } from "./spells";
import { Face } from "./doll";
import { faceIndex, usesLayers } from "./appearance";
import { Atlas, Traces } from "./atlas";
import { W, H, where } from "./grid";
import { hit, verb, landmark, flame } from "./landmarks";
import { Walker } from "./mini";
import { Particles, Shadows } from "./atmosphere";
import { idx, pos, valid, vision, type Item } from "./scene";
import { brushes, symbols } from "./editor";
import { art, artOf, picture } from "./art";
import { Check } from "lucide-react";
export function Portrait({ k, unit }: { k: number; unit?: Unit }) {
  if (unit && usesLayers(unit))
    return (
      <span className="face kinPortrait">
        <Face i={faceIndex(unit)} />
      </span>
    );
  return (
    <span
      className="face"
      style={{
        backgroundPosition: (k % 3) * 50 + "% " + (k > 2 ? 100 : 0) + "%",
      }}
    />
  );
}
export function Life({ u }: { u: Unit }) {
  return (
    <span className="life">
      <i style={{ width: (u.hp / profile(u).hp) * 100 + "%" }} />
    </span>
  );
}
type Props = {
  game: Game;
  u: Unit | undefined;
  select: (u: Unit) => void;
  can: boolean;
  act: (c: Cmd) => void;
  mode: string;
  setMode: (s: string) => void;
  spawn: number;
  focus: number;
  mini: boolean;
  editing: boolean;
  brush: string;
  preview: boolean;
  dm: boolean;
  editItem: (o: Item) => void;
  newItem: (kind: string, p: Pos) => void;
};
const tools = [
  ["move", "选择 / 移动", MousePointer2],
  ["pan", "拖动地图", Hand],
  ["measure", "测量距离", Ruler],
  ["ping", "标记位置", MapPin],
] as const;
export default function Board({
  game: g,
  u,
  select,
  can,
  act,
  mode,
  setMode,
  spawn,
  focus,
  mini,
  editing,
  brush,
  preview,
  dm,
  editItem,
  newItem,
}: Props) {
  const s = g.scene;
  const lit = useMemo(() => new Set(s.lit ?? vision(g)), [g, s]);
  const movingObject = useRef<Item | null>(null);
  const [ghost, aim] = useState<Pos | null>(null);
  const rectRef = useRef<Pos | null>(null);
  const [rect, draw] = useState<{ start: Pos; end: Pos } | null>(null);
  const painting =
    editing && !preview && mode === "move" && Object.hasOwn(brushes, brush);
  const frame = useRef<HTMLDivElement>(null);
  const [size, resize] = useState({ w: 1000, h: 700 });
  const [z, zoom] = useState(1),
    [offset, pan] = useState({ x: 0, y: 0 });
  const [latched, latch] = useState(false);
  const [held, lightUp] = useState(false);
  const highlight = latched || held;
  const [grid, toggle] = useState(false),
    [from, setFrom] = useState<Pos | null>(null),
    [hover, over] = useState<Pos | null>(null);
  const [lock, lockOn] = useState<Pos | null>(null);
  const aimKey = mode.split("|").slice(0, 2).join("|");
  useEffect(() => lockOn(null), [aimKey, u?.id, g.turn]);
  const spell =
    mode.startsWith("cast|") && u
      ? library(u).find((t) => t.name === mode.split("|")[1])
      : undefined;
  const rank = Number(mode.split("|")[2]);
  const aimAt = lock || hover;
  const area =
    spell && u && aimAt && valid(aimAt)
      ? rangePreview(g, u, spell, aimAt)
      : null;
  const targeting = !!(
    g.round &&
    u &&
    can &&
    (spell?.shape === "单体" ||
      ["attack", "martial", "aid", "lay"].includes(mode))
  );
  const legal = useMemo(
    () =>
      targeting && u
        ? g.units
            .map((t) => ({ t, label: legalTarget(g, u, t, mode) }))
            .filter((x) => x.label)
        : [],
    [g, u, mode, targeting],
  );
  const [fx, play] = useState<Game["fx"]>();
  const lastFx = useRef(g.fx?.id);
  useEffect(() => {
    if (!g.fx || lastFx.current === g.fx.id) return;
    lastFx.current = g.fx.id;
    play(g.fx);
    const timer = setTimeout(() => play(undefined), 1450);
    return () => clearTimeout(timer);
  }, [g.fx?.id]);
  const eTouch = useRef(false),
    overlap = useRef(false);
  const drag = useRef<{
    x: number;
    y: number;
    dx: number;
    dy: number;
    moved: boolean;
  } | null>(null);
  const [marker, mark] = useState(false);
  useEffect(() => {
    const b = frame.current!;
    const obs = new ResizeObserver(() =>
      resize({ w: b.clientWidth, h: b.clientHeight }),
    );
    obs.observe(b);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!g.mark) return;
    mark(true);
    const t = setTimeout(
      () => mark(false),
      Math.max(0, Math.min(4500, g.mark.at + 4500 - Date.now())),
    );
    return () => clearTimeout(t);
  }, [g.mark?.at]);
  useEffect(() => setFrom(null), [mode]);
  const base = Math.max(size.w / 30, size.h / 20, 30);
  const cell = base * z;
  const bound = (x: number, k: number) => Math.max(-k, Math.min(k, x));
  const edgeX = Math.max(0, (W * cell - size.w) / 2),
    edgeY = Math.max(0, (H * cell - size.h) / 2);
  const x = bound(offset.x, edgeX),
    y = Math.max(
      -edgeY - (edgeY ? Math.max(0, 108 - cell) : 0),
      Math.min(edgeY, offset.y),
    );
  const { cost, prev } = useMemo(() => {
    const prev = new Map<number, number>();
    return { prev, cost: u ? paths(g, u, prev) : new Map<number, number>() };
  }, [g, u]);
  const destination =
    hover &&
    valid(hover) &&
    mode === "move" &&
    !editing &&
    can &&
    !g.units.some((t) => !dist(t, hover)) &&
    !s.items.some((o) => !dist(o, hover) && !!artOf(o))
      ? idx(hover)
      : -1;
  const route: number[] = [];
  if (destination !== -1 && cost.has(destination))
    for (let i = destination; i !== undefined; i = prev.get(i)!) route.push(i);
  const jump = (p: Pos, c = cell) =>
    pan({ x: (W / 2 - p.x - 0.5) * c, y: (H / 2 - p.y - 0.5) * c });
  const see = (t?: Unit) => {
    if (t) jump(t);
  };
  const follow = useRef("");
  useEffect(() => {
    if (!u) return;
    const before = follow.current;
    follow.current = u.id;
    if (
      !before ||
      (focus && before !== u.id) ||
      Math.abs((u.x + 0.5 - W / 2) * cell + x) > size.w / 2 - 62 ||
      Math.abs((u.y + 0.5 - H / 2) * cell + y) > size.h / 2 - 111
    )
      see(u);
  }, [u?.x, u?.y, u?.id, size.w, size.h]);
  useEffect(() => {
    if (focus) see(u);
  }, [focus]);
  const change = (d: number, px = 0, py = 0) => {
    const n = Math.max(0.18, Math.min(2.6, Math.round((z + d) * 100) / 100));
    zoom(n);
    pan({ x: px + ((x - px) * n) / z, y: py + ((y - py) * n) / z });
    over(null);
  };
  useEffect(() => {
    function down(e: KeyboardEvent) {
      if (e.key === "Alt") lightUp(true);
    }
    function up(e: KeyboardEvent) {
      if (e.key === "Alt") lightUp(false);
    }
    function blur() {
      lightUp(false);
    }
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);
  const point = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const gx = (e.clientX - r.left) / cell,
      gy = (e.clientY - r.top) / cell;
    const p = { x: Math.floor(gx), y: Math.floor(gy) };
    if (
      mode === "move" &&
      !e.shiftKey &&
      (!editing || brush === "inspect") &&
      !g.units.some((t) => !dist(t, p))
    ) {
      const spot = s.items.find((o) => hit(o, gx * 32, gy * 32));
      if (spot) return { x: spot.x, y: spot.y };
    }
    if (
      mini &&
      !e.shiftKey &&
      !editing &&
      (spell?.shape === "单体" ||
        ["move", "aid", "attack", "magic", "word", "lay", "martial"].includes(
          mode,
        )) &&
      !g.units.some((t) => !dist(t, p)) &&
      !s.items.some((o) => idx(o) === idx(p) && !!artOf(o))
    ) {
      const body = g.units.find(
        (t) =>
          t.x === p.x &&
          t.y === p.y + 1 &&
          gy >= p.y + 0.16 &&
          Math.abs(gx - t.x - 0.5) < 0.46,
      );
      if (body) return { x: body.x, y: body.y };
    }
    if (
      mode === "move" &&
      !g.round &&
      !editing &&
      !e.shiftKey &&
      !g.units.some((t) => !dist(t, p)) &&
      !s.items.some((o) => !dist(o, p))
    ) {
      const obj = s.items.find((o) => {
        if (o.fixed) return false;
        const a = art[artOf(o)];
        return (
          a &&
          Math.abs(gx - o.x - 0.5) < Math.min(0.88, a.size * 0.36) &&
          gy > o.y + 0.82 - a.size * 0.81 &&
          gy < o.y + 0.85
        );
      });
      if (obj) return { x: obj.x, y: obj.y };
    }
    return p;
  };
  const choose = (p: Pos, t?: Unit) => {
    if (preview && mode !== "measure") return;
    if (spell) {
      lockOn({ x: p.x, y: p.y });
      return;
    }
    if (mode === "ping") {
      act({ op: "ping", ...p });
      setMode("move");
    } else if (mode === "measure") {
      if (from && eTouch.current) {
        if (overlap.current) {
          setFrom(null);
          over(null);
          overlap.current = false;
        } else {
          over(p);
          overlap.current = true;
        }
      } else if (from) {
        setFrom(null);
        over(null);
      } else {
        setFrom(p);
        over(p);
        overlap.current = false;
      }
    } else if (mode === "add") {
      act({ op: "add", k: spawn, ...p });
    } else if (
      ["attack", "word", "magic", "lay", "martial", "aid"].includes(mode)
    ) {
      if (t) act({ op: mode, id: u?.id, target: t.id });
    } else if (mode === "move") {
      if (preview) return;
      const o = s.items.find((item) => idx(item) === idx(p));
      if (editing && brush !== "inspect") {
        if (!painting) newItem(brush, p);
        return;
      }
      if (o && (editing || (!t && (!!artOf(o) || (dm && o.used))))) {
        editItem(o);
        return;
      }
      if (editing) return;
      if (t) select(t);
      else if (can && u) act({ op: "move", id: u.id, ...p });
    } else if (mode.startsWith("manual|") || mode === "release") return;
    else if (t && !editing) select(t);
    else if (can && u && mode === "move") act({ op: "move", id: u.id, ...p });
  };
  const pickedTarget = hover && legal.find(({ t }) => !dist(t, hover));
  const hint =
    mode === "measure"
      ? from
        ? "选择终点 · 再次点击清除"
        : "点击地图选择测距起点"
      : mode === "ping"
        ? "点击地图向全队标记位置"
        : mode === "add"
          ? "点击空地放置" + kinds[spawn].title
          : mode === "pan"
            ? "拖动以平移地图"
            : mode === "aid"
              ? "选择相邻的濒死队友"
              : mode === "word" || mode === "lay"
                ? "选择要治疗的队友"
                : ["attack", "magic", "martial"].includes(mode)
                  ? pickedTarget
                    ? pickedTarget.t.name +
                      " · " +
                      dist(u!, pickedTarget.t) +
                      " 尺 · " +
                      pickedTarget.label +
                      " 命中"
                    : legal.length
                      ? "选择敌人 · 预计命中率"
                      : "没有可攻击的目标"
                  : "";
  return (
    <div
      ref={frame}
      className={"viewport " + (spell ? "casting" : mode)}
      onWheel={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        change(
          e.deltaY < 0 ? 0.1 : -0.1,
          e.clientX - r.left - r.width / 2,
          e.clientY - r.top - r.height / 2,
        );
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        setMode("move");
        setFrom(null);
      }}
    >
      <div
        className={"world " + s.map + " " + s.sky}
        style={
          {
            width: cell * W,
            height: cell * H,
            left: size.w / 2 - (W / 2) * cell + x,
            top: size.h / 2 - (H / 2) * cell + y,
            "--cell": cell + "px",
          } as React.CSSProperties
        }
        onPointerDown={(e) => {
          if (e.button === 2) return;
          eTouch.current = e.pointerType === "touch";
          if (editing && !preview && mode === "move" && brush === "inspect")
            movingObject.current =
              s.items.find((o) => !o.fixed && idx(o) === idx(point(e))) || null;
          if (painting) {
            const p = point(e);
            rectRef.current = p;
            draw({ start: p, end: p });
            e.currentTarget.setPointerCapture(e.pointerId);
            return;
          }
          drag.current = {
            x: e.clientX,
            y: e.clientY,
            dx: x,
            dy: y,
            moved: false,
          };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (rectRef.current) {
            const end = point(e);
            if (valid(end)) draw({ start: rectRef.current, end });
            return;
          }
          const d = drag.current;
          if (d) {
            const dx = e.clientX - d.x,
              dy = e.clientY - d.y;
            if (Math.hypot(dx, dy) > 6) d.moved = true;
            if (d.moved && movingObject.current) {
              aim(point(e));
              return;
            }
            if (d.moved) pan({ x: d.dx + dx, y: d.dy + dy });
          } else if (e.pointerType !== "touch") over(point(e));
        }}
        onPointerLeave={() => over(null)}
        onPointerCancel={() => {
          drag.current = null;
          rectRef.current = null;
          draw(null);
          movingObject.current = null;
          aim(null);
        }}
        onPointerUp={(e) => {
          if (rectRef.current) {
            const a = rectRef.current,
              b = point(e);
            rectRef.current = null;
            draw(null);
            if (valid(b) && painting)
              act({ op: "brush", text: brush, ...a, x2: b.x, y2: b.y });
            return;
          }
          const d = drag.current;
          drag.current = null;
          const obj = movingObject.current;
          movingObject.current = null;
          aim(null);
          if (d?.moved && obj && editing && !preview) {
            const p = point(e);
            if (valid(p) && dist(p, obj) > 0)
              act({ op: "relocate", target: obj.id, ...p });
            return;
          }
          if (!d || d.moved) return;
          const p = point(e);
          if (!valid(p)) return;
          choose(
            p,
            g.units.find((t) => !dist(t, p)),
          );
        }}
      >
        {s.walls.map((n) => (
          <div key={"w" + n} className="tile masonry" style={where(pos(n))} />
        ))}
        <div className="illumination" />
        {s.sky !== "day" &&
          g.units
            .filter((t) => t.k < 4 && t.hp)
            .map((t) => <div className="aura" key={t.id} style={where(t)} />)}
        <Particles scene={s} />
        {s.items
          .filter((o) => o.kind === "light")
          .map((o) => (
            <div
              key={o.id}
              className={o.bright ? "lamp bright" : "lamp"}
              style={where(flame(o))}
            />
          ))}
        {(grid || editing || !!g.round) && <div className="grid" />}
        <Traces
          game={g}
          hover={mode === "move" ? hover : null}
          active={highlight || (editing && !preview)}
        />
        {!!route.length && (
          <svg className="traces" viewBox="0 0 1536 1024">
            <polyline
              points={route
                .map((i) => {
                  const { x, y } = pos(i);
                  return (x + 0.5) * 32 + "," + (y + 0.5) * 32;
                })
                .join(" ")}
            />
          </svg>
        )}
        {[...s.items]
          .sort((a, b) => a.y - b.y)
          .map((o) => {
            const key = artOf(o),
              a = art[key],
              hot = hover && idx(hover) === idx(o) && mode === "move";
            if (landmark(o)) return null;
            if (a)
              return (
                <div
                  className={
                    "scenery " +
                    key +
                    (hot ? " hot" : "") +
                    (highlight ? " glinting" : "") +
                    (o.bright ? " stoked" : "")
                  }
                  key={o.id}
                  style={
                    { ...where(o), "--extent": a.size } as React.CSSProperties
                  }
                >
                  <img draggable={false} alt={o.name} src={picture(key)} />
                  {editing && !preview && <i />}
                  {o.used && !editing && key === "cat" && (
                    <span className="purr" aria-hidden="true">
                      ♥
                    </span>
                  )}
                </div>
              );
            if (!dm || !editing) return null;
            const Icon = o.used ? Check : symbols[o.kind];
            return (
              <div
                className={
                  "prop " +
                  o.kind +
                  (o.used ? " used" : "") +
                  (editing ? " editingProp" : "")
                }
                style={where(o)}
                key={o.id}
              >
                <Icon />
                {hot && (
                  <span className="nametag">
                    {o.name}
                    {o.used ? " · 已触发" : " · 仅 DM"}
                  </span>
                )}
              </div>
            );
          })}
        {dm &&
          s.hidden.map((i) => (
            <div key={"h" + i} className="tile sealed" style={where(pos(i))} />
          ))}
        {(s.fog || s.hidden.length > 0) && (
          <Shadows game={g} lit={lit} dm={dm} />
        )}
        {ghost && valid(ghost) && (
          <div className="tile drawRect" style={where(ghost)} />
        )}
        {rect && (
          <div
            className="drawRect"
            style={{
              left: Math.min(rect.start.x, rect.end.x) * cell,
              top: Math.min(rect.start.y, rect.end.y) * cell,
              width: (Math.abs(rect.start.x - rect.end.x) + 1) * cell,
              height: (Math.abs(rect.start.y - rect.end.y) + 1) * cell,
            }}
          />
        )}

        {!!g.round &&
          can &&
          mode === "move" &&
          Array.from(cost)
            .filter(([i, c]) => c <= g.move && c > 0)
            .map(([i]) => (
              <div key={i} className="tile possible" style={where(pos(i))} />
            ))}
        {hover &&
          valid(hover) &&
          !s.items.some((o) => !!artOf(o) && idx(o) === idx(hover)) &&
          mode === "move" &&
          (can || (editing && !preview)) &&
          !g.units.some((t) => !dist(t, hover)) && (
            <div className="tile hover" style={where(hover)}>
              {(!!g.round || !!route.length) && (
                <span>{cost.get(idx(hover)) ?? "×"} 尺</span>
              )}
            </div>
          )}
        {from && hover && mode === "measure" && (
          <>
            <svg className="line" width="100%" height="100%">
              <line
                x1={(from.x + 0.5) * cell}
                y1={(from.y + 0.5) * cell}
                x2={(hover.x + 0.5) * cell}
                y2={(hover.y + 0.5) * cell}
                stroke="#fff0ac"
                strokeDasharray="6 3"
                strokeWidth="3"
              />
            </svg>
            <b className="measureLabel" style={where(hover)}>
              {dist(from, hover)} 尺
            </b>
          </>
        )}
        {area?.cells.map((i) => (
          <div
            key={"spell" + i}
            className={
              "tile inRange " +
              (area.error
                ? "blocked"
                : area.friends.some((t) => idx(t) === i)
                  ? "danger"
                  : area.targets.some((t) => idx(t) === i)
                    ? "victim"
                    : "")
            }
            style={where(pos(i))}
          />
        ))}
        {spell && aimAt && valid(aimAt) && (
          <div className="tile cross" style={where(aimAt)} />
        )}
        {fx && <CombatFx key={fx.id} cue={fx} />}
        {g.units.map((t) => (
          <Walker
            key={t.id}
            unit={t}
            mini={mini}
            stacked={g.units.some(
              (other) => other.x === t.x && other.y === t.y + 1,
            )}
            selected={u?.id === t.id}
            turn={t.id === g.current}
            choose={() => choose(t, t)}
            title={
              t.name +
              " · " +
              profile(t).title +
              " · " +
              t.hp +
              " HP " +
              stateText(g, t)
            }
          >
            {!mini && <Portrait k={t.k} unit={t} />}
            <Life u={t} />
            {hover && !dist(hover, t) && !targeting && (
              <span className="nametag">
                {t.name} · {t.hp} HP
                {u && u !== t ? " · " + dist(u, t) + " 尺" : ""}
              </span>
            )}
            {t.id === u?.id && <span className="pointer" />}
            {(t.dodge || stateText(g, t)) && (
              <b className="statusTag">
                {stateText(g, t).split(" · ")[0] || "闪避"}
              </b>
            )}
          </Walker>
        ))}
        {mode === "move" &&
          hover &&
          s.items
            .filter((o) => artOf(o) && idx(o) === idx(hover))
            .map((o) => (
              <div key={o.id} className="artLabel" style={where(o)}>
                <span className="nametag">
                  {o.name} · {editing && !preview ? "编辑" : verb(o)}
                </span>
              </div>
            ))}
        {legal.map(({ t, label }) => (
          <div
            key={"pick" + t.id}
            style={where(t)}
            className={
              "tile targetHalo " +
              (u && u.k >= 4 === t.k >= 4 ? "friendly" : "hostile")
            }
          >
            {label !== "选取" && (
              <span
                className={
                  label.includes("劣势")
                    ? "low"
                    : label.includes("优势")
                      ? "high"
                      : ""
                }
              >
                {label.split(" ").at(-1)}
              </span>
            )}
          </div>
        ))}
        {marker && g.mark && (
          <div className="marker" style={where(g.mark)}>
            <MapPin />
            {g.mark.by}
          </div>
        )}
      </div>
      <div className="shade" />
      {spell && u && (
        <div className="aimBox metal">
          <div>
            <b>
              {spell.name}　{rank ? rank + " 环 · " : ""}
              {spell.shape} {spell.range} 尺 · {spell.bonus ? "附赠" : "动作"}{" "}
              {rank === 2 && spell.base === 1
                ? (
                    {
                      魔法飞弹: "4 枚",
                      燃烧之手: "4d6",
                      疗伤术: "2d8 + 调整值",
                      治愈真言: "2d4 + 调整值",
                    } as Record<string, string>
                  )[spell.name]
                : ""}
            </b>
            <small
              className={area?.friends.length || area?.error ? "warning" : ""}
            >
              {area?.error ||
                (area?.friends.length
                  ? "⚠ 波及友军 " +
                    area.friends.map((x) => x.name).join("、") +
                    "　"
                  : "") +
                  (area?.targets.length
                    ? "命中范围内 · " +
                      area.targets.map((x) => x.name).join("、")
                    : lock
                      ? "范围内没有角色"
                      : "点击地图锁定，可再次点选调整")}
            </small>
            {spell.focus && u.focus && (
              <small className="warning">将结束 {u.focus.name}</small>
            )}
          </div>
          {spell.base === 1 && slots(u)[0] > 0 && slots(u)[1] > 0 && (
            <div className="aimRanks">
              {[1, 2].map((n) => (
                <button
                  aria-pressed={n === rank}
                  disabled={!(n === 1 ? u.slots : u.upper)}
                  key={n}
                  onClick={() => setMode("cast|" + spell.name + "|" + n)}
                >
                  {n === 1 ? "一环" : "升至二环"}
                </button>
              ))}
            </div>
          )}
          <button
            className="gold"
            disabled={!lock || !!area?.error || !area || !can}
            onClick={() => {
              if (lock && area)
                act({
                  op: "cast",
                  id: u.id,
                  text: spell.name,
                  value: rank,
                  x: lock.x,
                  y: lock.y,
                  target: area.targets[0]?.id,
                  confirm: area.friends
                    .map((x) => x.id)
                    .sort()
                    .join(","),
                });
            }}
          >
            {area?.friends.length ? "确认误伤" : rank ? "确认施法" : "确认吐息"}
          </button>
          <button aria-label="取消施法" onClick={() => setMode("move")}>
            <X />
          </button>
        </div>
      )}
      {!editing && (edgeX > 1 || edgeY > 1) && (
        <Atlas
          game={g}
          x={x}
          y={y}
          w={size.w}
          h={size.h}
          cell={cell}
          lit={lit}
          dm={dm}
          jump={jump}
          unit={u}
        />
      )}
      <div className="rail metal">
        {tools
          .filter(([key]) => !preview || key !== "ping")
          .map(([key, label, Icon]) => (
            <button
              key={key}
              title={label}
              aria-label={label}
              className={mode === key ? "on" : ""}
              onClick={() => setMode(key === mode ? "move" : key)}
            >
              <Icon />
            </button>
          ))}
        <hr />
        <button
          title="高亮场景物件 · 按住 Alt"
          aria-label="高亮场景物件"
          aria-pressed={highlight}
          className={highlight ? "on" : ""}
          onClick={() => latch(!latched)}
        >
          <Sparkles />
        </button>
        <button
          title="显示或隐藏网格"
          aria-label="切换网格"
          className={grid ? "on" : ""}
          onClick={() => toggle(!grid)}
        >
          <Grid3X3 />
        </button>
      </div>
      <div className="zoom metal">
        <button title="缩小" onClick={() => change(-0.15)}>
          <Minus />
        </button>
        <button
          className="ratio"
          title="重置视图"
          onClick={() => {
            zoom(1);
            if (u) jump(u, base);
            else pan({ x: 0, y: 0 });
          }}
        >
          {Math.round(z * 100)}%
        </button>
        <button title="放大" onClick={() => change(0.15)}>
          <Plus />
        </button>
        <i />
        <button
          title="适应地图"
          onClick={() => {
            zoom(Math.min(size.w / W, size.h / H) / base);
            pan({ x: 0, y: 0 });
          }}
        >
          <Scan />
        </button>
        <button title="定位角色" onClick={() => see(u)}>
          <Focus />
        </button>
      </div>
      {hint && (
        <button className="hint metal" onClick={() => setMode("move")}>
          <Crosshair />
          {hint}
          <X />
        </button>
      )}
      {!g.round && (
        <div className="location">
          <Compass />
          <span>{s.name}</span>
        </div>
      )}
    </div>
  );
}
