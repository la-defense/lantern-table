"use client";
import { useState } from "react";
import { Map as MapIcon, ChevronDown } from "lucide-react";
import type { Game, Pos, Unit } from "./game";
import type { Item } from "./scene";
import { W, H, idx, where } from "./grid";
import { landmark, crop } from "./landmarks";
import { backgrounds, district } from "./terrain";
import { Shadows } from "./atmosphere";
export function Detail({ o }: { o: Item }) {
  const l = landmark(o);
  if (!l) return null;
  return (
    <svg role="img" aria-label={o.name} viewBox={crop(o)} className="detail">
      <image href={backgrounds[l.map]} width="1536" height="1024" />
    </svg>
  );
}
export function Traces({
  game: g,
  hover,
  active,
}: {
  game: Game;
  hover: Pos | null;
  active: boolean;
}) {
  return (
    <svg className="traces" viewBox="0 0 1536 1024" aria-hidden="true">
      {g.scene.items.map((o) => {
        const spot = landmark(o),
          hot = hover && idx(hover) === idx(o);
        if (!spot || (!hot && !active && !o.bright)) return null;
        return (
          <polygon
            key={o.id}
            points={spot.points}
            className={hot ? "shine" : o.used && !o.bright ? "muted" : ""}
          />
        );
      })}
    </svg>
  );
}
export function Atlas({
  game: g,
  x,
  y,
  w,
  h,
  cell,
  lit,
  dm,
  jump,
  unit: u,
}: {
  game: Game;
  x: number;
  y: number;
  w: number;
  h: number;
  cell: number;
  lit: Set<number>;
  dm: boolean;
  jump: (p: Pos) => void;
  unit?: Unit;
}) {
  const [open, toggle] = useState(true);
  const center = {
    x: Math.floor(W / 2 - x / cell),
    y: Math.floor(H / 2 - y / cell),
  };
  const label =
    !dm && g.scene.hidden.includes(idx(center))
      ? "未知区域"
      : district(g.scene.map, center);
  const width = (100 * w) / (W * cell),
    height = (100 * h) / (H * cell);
  function navigate(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    jump({
      x: ((e.clientX - r.left) * W) / r.width - 0.5,
      y: ((e.clientY - r.top) * H) / r.height - 0.5,
    });
  }
  return (
    <div className={"atlas metal" + (open ? " expanded" : "")}>
      <button
        className="atlasTitle"
        title={open ? "收起小地图" : "展开小地图"}
        onClick={() => toggle(!open)}
        aria-expanded={open}
      >
        <MapIcon />
        {open && (
          <>
            <span>{label}</span>
            <ChevronDown />
          </>
        )}
      </button>
      {open && (
        <div
          role="region"
          aria-label="小地图"
          className="atlasMap"
          style={{ backgroundImage: "url(" + backgrounds[g.scene.map] + ")" }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            navigate(e);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) navigate(e);
          }}
          title="点选或拖动以查看区域"
        >
          {(g.scene.fog || !!g.scene.hidden.length) && (
            <Shadows game={g} dm={dm} lit={lit} />
          )}
          <div
            className="windowBox"
            style={{
              width: width + "%",
              height: height + "%",
              left: 50 - (x / (W * cell)) * 100 + "%",
              top: 50 - (y / (H * cell)) * 100 + "%",
            }}
          />
          {g.units
            .filter((t) => t.hp)
            .map((t) => (
              <i
                key={t.id}
                style={where(t)}
                className={u?.id === t.id ? "me" : t.k >= 4 ? "hostile" : ""}
              />
            ))}
        </div>
      )}
    </div>
  );
}
