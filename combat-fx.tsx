"use client";
import { useEffect, useRef } from "react";
import { W, H, pos } from "./grid";
import type { Game } from "./game";

type Cue = NonNullable<Game["fx"]>;
const tau = 2 * Math.PI;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const noise = (i: number) => {
  const v = Math.sin(17.4 * i + 155.2) * 43577;
  return v - Math.floor(v);
};
const colors: Record<string, string> = {
  治愈: "#38ffae",
  火焰: "#ff6623",
  毒素: "#8bd93b",
  强酸: "#c0f13b",
  寒冷: "#87ecff",
  闪电: "#61c6ff",
  粉碎音波: "#bc93ff",
  魔法飞弹: "#d283ff",
  护盾术: "#51ceff",
  虔诚护盾: "#ffd477",
  人类定身术: "#ff629a",
  妖火: "#ce8aff",
  火焰箭: "#ff782f",
  魔能爆: "#37efdc",
};
function geometry(cue: Cue) {
  const hit = cue.cells[Math.floor(cue.cells.length / 2)] ?? cue.center ?? 0;
  const start = pos(cue.origin ?? hit),
    end = pos(cue.center ?? hit);
  const cells = cue.cells.map(pos);
  const points = [start, ...cells, ...(cells.length ? [] : [end])];
  const left = Math.min(...points.map((p) => p.x)) - 3,
    top = Math.min(...points.map((p) => p.y)) - 3;
  const width = Math.max(...points.map((p) => p.x)) - left + 4,
    height = Math.max(...points.map((p) => p.y)) - top + 4;
  const xy = (p: typeof start) => ({
    x: p.x - left + 0.5,
    y: p.y - top + 0.38,
  });
  const a = xy(start),
    b = xy(end),
    tiles = cells.map(xy);
  // Cones and lines are aimed by direction. Anchor their edges to the actual affected cells.
  const effect = cue.effect || cue.label;
  const ray = ["火焰", "强酸", "闪电", "寒冷", "毒素"].includes(effect);
  const dest = ray ? tiles[Math.floor(tiles.length / 2)] || a : b;
  return { a, b: dest, tiles, left, top, width, height, effect, ray };
}
function animate(el: HTMLCanvasElement, cue: Cue) {
  const ctx = el.getContext("2d");
  if (!ctx) return;
  const { a, b, tiles, effect, width, height, ray } = geometry(cue);
  const mode = cue.tone,
    miss = mode === "miss",
    heal = mode === "heal",
    shield = ["虔诚护盾", "护盾术"].includes(effect),
    sonic = effect === "粉碎音波";
  const color = miss
    ? "#d2dde1"
    : heal
      ? colors.治愈
      : colors[effect] || "#ffbd68";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scale = Math.min(76, 1900 / Math.max(width, height));
  el.width = Math.ceil(width * scale);
  el.height = Math.ceil(height * scale);
  ctx.scale(scale, scale);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const glow = (x: number, y: number, r: number, c: string, v: number) => {
    if (v <= 0 || r <= 0) return;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, "#fffaea");
    grad.addColorStop(0.25, c);
    grad.addColorStop(1, c + "00");
    ctx.globalAlpha = clamp(v);
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  };
  const line = (points: typeof tiles, w: number, c: string, v: number) => {
    if (!points.length || v <= 0 || w <= 0) return;
    ctx.globalAlpha = clamp(v);
    ctx.beginPath();
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    for (const p of points) ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };
  const ring = (
    p: typeof a,
    r: number,
    h: number,
    v: number,
    w = 0.046,
    c = color,
  ) => {
    if (r <= 0 || v <= 0) return;
    ctx.globalAlpha = clamp(v);
    ctx.lineWidth = w;
    ctx.strokeStyle = c;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, r, r * h, 0, 0, tau);
    ctx.stroke();
  };
  const arc = (t: number, bend: number, end = b) => ({
    x:
      a.x +
      (end.x - a.x) * t +
      bend * (end.y - a.y) * Math.sin(Math.PI * t) * 0.14,
    y: a.y + (end.y - a.y) * t - Math.sin(Math.PI * t) * bend,
  });
  const burst = (
    p: typeof b,
    t: number,
    count: number,
    r: number,
    rise = false,
  ) => {
    for (let i = 0; i < count; i++) {
      const theta = i * 2.4,
        age = clamp((t - noise(i) * 0.16) * 1.25);
      if (!age || age >= 1) continue;
      const d = (1 - (1 - age) ** 3) * r * (0.3 + 0.7 * noise(i + 103)),
        dx = Math.cos(theta) * d,
        dy = rise ? -age * 1.7 : Math.sin(theta) * d + age * age * 0.7;
      const x = p.x + dx,
        y = p.y + dy;
      line(
        [
          { x: x - dx * 0.13, y: y - dy * 0.13 },
          { x, y },
        ],
        0.032 + noise(i) * 0.036,
        i % 4 ? color : "#fff9b9",
        1 - age,
      );
      glow(x, y, 0.11, color, (1 - age) * 0.7);
    }
  };
  const origin = performance.now();
  let id = 0;
  const draw = (now: number) => {
    const t = (now - origin) / 1000;
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    if (reduced) {
      for (const p of tiles) ring(p, 0.55, 0.88, 0.9, 0.055);
    } else if (ray) {
      for (const [i, p] of tiles.entries()) {
        const d = Math.hypot(a.x - p.x, a.y - p.y),
          age = clamp(t - d * 0.054);
        if (!age || age >= 1) continue;
        const alpha = Math.sin(age * Math.PI) ** 0.65;
        if (effect === "闪电") {
          const jagged = Array.from({ length: 10 }, (_, j) => {
            const q = arc(j / 9, 0, p),
              seed = Math.floor(t * 15) * 37 + j;
            return j === 0 || j === 9
              ? q
              : {
                  x: q.x + (noise(seed) - 0.5) * 0.38,
                  y: q.y + (noise(seed + 22) - 0.5) * 0.38,
                };
          });
          line(jagged, 0.15, color, alpha * 0.18);
          line(jagged, 0.037, "#d8faff", alpha * 0.92);
        } else {
          for (let j = 0; j < 6; j++) {
            const f = clamp(age * 2.4 - j * 0.06),
              q = arc(f, 0.35 * noise(i + j), p);
            glow(
              q.x + 0.35 * (noise(i * 6 + j) - 0.5),
              q.y - age * (j % 3) * 0.31,
              0.26 + 0.32 * f,
              color,
              0.6 * alpha,
            );
          }
        }
        glow(p.x, p.y, 0.78, color, alpha * 0.5);
        burst(p, age, 6, 0.48, true);
      }
    } else if (heal || shield || mode === "ice") {
      const life = clamp(t / 1.15),
        v = Math.sin(life * Math.PI);
      for (const p of tiles) {
        if (shield) {
          ring(p, 0.75, 0.99, v, 0.065);
          ring(p, 0.64, 1, v * 0.7, 0.025, "#e6fbff");
          for (let i = 0; i < 6; i++) {
            const angle = (i * tau) / 6 + life;
            glow(
              p.x + 0.74 * Math.cos(angle),
              p.y + 0.74 * Math.sin(angle),
              0.18,
              color,
              v,
            );
          }
        } else {
          for (let i = 0; i < 3; i++)
            ring(
              { x: p.x, y: p.y + 0.51 - ((life + i / 3) % 1) * 1.45 },
              0.53,
              0.31,
              v * 0.85,
            );
          burst(p, life, heal ? 19 : 7, 0.69, true);
          if (heal) {
            line(
              [
                { x: p.x - 0.25, y: p.y },
                { x: p.x + 0.25, y: p.y },
              ],
              0.12,
              "#afffcc",
              v,
            );
            line(
              [
                { x: p.x, y: p.y - 0.25 },
                { x: p.x, y: p.y + 0.25 },
              ],
              0.12,
              "#afffcc",
              v,
            );
          }
        }
        glow(p.x, p.y, 0.9, color, v * 0.34);
      }
    } else {
      const volley = effect === "魔法飞弹",
        ranged =
          volley ||
          sonic ||
          ["火焰箭", "魔能爆", "长弓", "短弓"].includes(effect);
      const age = clamp(t - (ranged ? 0.32 : 0.13));
      if (ranged) {
        for (let i = 0; i < (volley ? (cue.count ?? 3) : 1); i++) {
          const f = (t - i * 0.054) / 0.38;
          if (f > 1.45 || f < 0) continue;
          const end = {
            x: b.x + (miss ? 0.66 : 0),
            y: b.y - (miss ? 0.53 : 0),
          };
          for (let j = 0; j < 13; j++) {
            const phase = f - j * 0.023;
            if (phase < 0 || phase > 1) continue;
            const q = arc(phase, volley ? [-0.42, 0.42, 1, 1.5][i] : 0.39, end);
            glow(q.x, q.y, 0.05 + 0.2 * (1 - j / 13), color, 0.87 - j * 0.06);
          }
        }
      } else {
        const theta = Math.atan2(b.y - a.y, b.x - a.x);
        for (let i = 0; i < (cue.label === "暴击" ? 2 : 1); i++) {
          const points = [];
          for (let j = 0; j < 22; j++) {
            const f = (t - i * 0.12) * 3.2 - j * 0.027;
            if (f < 0 || f > 1) continue;
            const angle = theta + (i ? -1 : 1) * (f - 0.5) * 2.8;
            points.push({
              x: b.x + 0.81 * Math.cos(angle) - 0.45 * Math.cos(theta),
              y:
                b.y +
                0.81 * Math.sin(angle) -
                0.45 * Math.sin(theta) -
                (miss ? 0.57 : 0),
            });
          }
          line(points, 0.18, color, 0.38);
          line(points, 0.062, "#fff6c9", 0.98);
        }
      }
      if (!miss && age > 0) {
        if (sonic) {
          for (let i = 0; i < 3; i++) {
            const q = clamp((age - i * 0.09) * 1.28);
            ring(
              b,
              2.45 * Math.sqrt(q),
              0.94,
              1 - q,
              0.08 * (1 - q) + 0.02,
              i === 1 ? "#ffe3ff" : color,
            );
          }
          for (const p of tiles)
            glow(
              p.x,
              p.y,
              0.71,
              color,
              0.57 * clamp(1 - Math.abs(age - 0.23) * 3),
            );
        }
        const crit = cue.label === "暴击";
        glow(b.x, b.y, crit ? 1.5 : 0.9, color, clamp(1 - age * 2.8));
        burst(
          b,
          age,
          sonic || crit ? 32 : 14,
          sonic ? 2.4 : crit ? 1.75 : 0.97,
        );
      }
    }
    ctx.globalCompositeOperation = "source-over";
    const v = reduced ? 1 : clamp((t - 0.23) * 8) * clamp((1.38 - t) * 3.5);
    if (v > 0) {
      ctx.save();
      ctx.scale(0.01, 0.01);
      ctx.globalAlpha = v;
      ctx.textAlign = "center";
      ctx.font = 'bold 41px "Microsoft YaHei",sans-serif';
      ctx.lineWidth = 8.2;
      ctx.strokeStyle = "#18121b";
      ctx.fillStyle = "#fff5d8";
      const y = b.y - 1.2 - (reduced ? 0 : 0.52 * t);
      ctx.strokeText(cue.label, b.x * 100, y * 100);
      ctx.fillText(cue.label, b.x * 100, y * 100);
      ctx.restore();
    }
    if (!reduced && t < 1.4) id = requestAnimationFrame(draw);
  };
  draw(origin);
  return () => cancelAnimationFrame(id);
}
export function CombatFx({ cue }: { cue: Cue }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { left, top, width, height } = geometry(cue);
  useEffect(() => {
    if (ref.current) return animate(ref.current, cue);
  }, [cue]);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: "absolute",
        pointerEvents: "none",
        zIndex: 14,
        left: (left * 100) / W + "%",
        top: (top * 100) / H + "%",
        width: (width * 100) / W + "%",
        height: (height * 100) / H + "%",
      }}
    />
  );
}
