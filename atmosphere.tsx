"use client";
import { useEffect, useRef } from "react";
import type { Game } from "./game";
import type { Scene } from "./scene";
import { flame } from "./landmarks";
import { W, H } from "./grid";
import { pos } from "./scene";
export function Shadows({
  game: g,
  lit,
  dm,
}: {
  game: Game;
  lit: Set<number>;
  dm: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const s = g.scene;
  useEffect(() => {
    const ctx = canvas.current!.getContext("2d")!;
    const w = 1152,
      h = 768,
      l = w / W;
    ctx.clearRect(0, 0, w, h);
    const shade = dm ? "rgba(14,14,39,.23)" : "rgba(5,12,24,.68)";
    const hidden = new Set(s.hidden);
    // A solid shroud protects undiscovered tiles. Feather into the visible side only.
    for (const [color, depth] of [
      [shade, 1],
      ["#080e17", 2],
    ] as const) {
      const mask = document.createElement("canvas");
      mask.width = w;
      mask.height = h;
      const c = mask.getContext("2d")!;
      c.fillStyle = color;
      for (let i = 0; i < W * H; i++) {
        if (
          depth === 1
            ? s.fog && !lit.has(i) && !hidden.has(i)
            : !dm && hidden.has(i)
        ) {
          const p = pos(i);
          c.fillRect(p.x * l, p.y * l, l, l);
        }
      }
      ctx.filter = "blur(7px)";
      ctx.drawImage(mask, 0, 0);
      ctx.filter = "none";
      ctx.drawImage(mask, 0, 0);
    }
  }, [s, lit, dm]);
  return (
    <canvas
      aria-hidden="true"
      width="1152"
      height="768"
      ref={canvas}
      className="veil"
    />
  );
}
export function Particles({ scene: s }: { scene: Scene }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const sources = s.items
    .filter((o) => o.kind === "light")
    .map((o) => {
      const p = flame(o);
      return p.x + ":" + p.y;
    })
    .join(",");
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const screen = ref.current!,
      c = screen.getContext("2d")!;
    const w = screen.width,
      h = screen.height;
    const lights = sources
      ? sources.split(",").map((n) => {
          const [x, y] = n.split(":").map(Number);
          return { x, y };
        })
      : [];
    const rand = (max: number) => Math.random() * max;
    const rain = s.sky === "rain";
    const bits = Array.from({ length: rain ? 270 : 62 }, () => ({
      x: rand(w),
      y: rand(h),
      v: rand(1),
      phase: rand(6.28),
    }));
    let id = 0,
      prev = 0;
    function draw(now: number) {
      id = requestAnimationFrame(draw);
      if (now - prev < 32) return;
      const dt = Math.min((now - prev) / 1000, 0.08);
      prev = now;
      const t = now / 1000;
      c.clearRect(0, 0, w, h);
      for (const p of bits) {
        if (rain) {
          p.x -= dt * (95 + 70 * p.v);
          p.y += dt * (455 + 320 * p.v);
          if (p.x < 0) p.x += w;
          if (p.y > h) p.y -= h;
          c.strokeStyle = "rgba(206,229,249," + (0.12 + p.v * 0.25) + ")";
          c.lineWidth = p.v + 0.4;
          c.beginPath();
          c.moveTo(p.x, p.y);
          c.lineTo(p.x + 3, p.y - 14);
          c.stroke();
        } else {
          p.x += dt * (7 + p.v * 13 + Math.sin(t + p.phase) * 10);
          p.y += dt * (4 * Math.sin(t + p.phase) - 3 - p.v * 3);
          if (p.x > w) p.x -= w;
          if (p.y < 0) p.y += h;
          const alpha = (0.5 + 0.5 * Math.sin(t * 1.8 + p.phase)) * 0.75;
          c.fillStyle = "rgba(255,221,136," + alpha + ")";
          c.beginPath();
          c.arc(p.x, p.y, 0.65 + 1.25 * p.v, 0, Math.PI * 2);
          c.fill();
        }
      }
      c.globalCompositeOperation = "lighter";
      for (const p of lights) {
        const x = ((p.x + 0.5) * w) / W,
          y = ((p.y + 0.5) * h) / H;
        for (let j = 0; j < 10; j++) {
          const phase = (t * (0.53 + j * 0.023) + j * 0.23 + p.x) % 1;
          const xx = x + (1 + phase * 8) * Math.sin(j * 20 + t * 3) + phase * 7,
            yy = y - 29 * phase;
          c.fillStyle = "rgba(255,147,41," + (1 - phase) + ")";
          c.beginPath();
          c.arc(
            xx,
            yy,
            (1 - phase) * (j % 3 === 0 ? 2 : 1.3) + 0.25,
            0,
            Math.PI * 2,
          );
          c.fill();
        }
      }
      c.globalCompositeOperation = "source-over";
    }
    id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, [sources, s.sky]);
  return (
    <canvas
      aria-hidden="true"
      className="sparks"
      ref={ref}
      width={1200}
      height={800}
    />
  );
}
// Locally generated stereo ambience. No streaming or microphone access.
export function useAmbience(
  audio: React.MutableRefObject<AudioContext | null>,
  s: Scene,
  level: number,
  enabled: boolean,
) {
  const output = useRef<GainNode | null>(null);
  useEffect(() => {
    const ctx = audio.current;
    if (!enabled || !ctx) return;
    const bus = ctx.createGain();
    output.current = bus;
    bus.gain.value = 0;
    bus.connect(ctx.destination);
    let running = true;
    const sources: AudioScheduledSourceNode[] = [];
    const rain = s.sky === "rain",
      cave = s.map === "crypt";
    function noise(hz: number, q: number, strength: number, pan: number) {
      const n = ctx!.createBufferSource(),
        b = ctx!.createBuffer(1, ctx!.sampleRate * 4, ctx!.sampleRate);
      const data = b.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      n.buffer = b;
      n.loop = true;
      const f = ctx!.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = hz;
      f.Q.value = q;
      const a = ctx!.createGain();
      a.gain.value = strength;
      const stereo = ctx!.createStereoPanner();
      stereo.pan.value = pan;
      const drift = ctx!.createOscillator(),
        depth = ctx!.createGain();
      drift.frequency.value = 0.095 + Math.random() * 0.08;
      depth.gain.value = strength * 0.24;
      drift.connect(depth);
      depth.connect(a.gain);
      drift.start();
      n.connect(f);
      f.connect(a);
      a.connect(stereo);
      stereo.connect(bus);
      n.start();
      sources.push(n, drift);
    }
    noise(210, 0.84, 0.34, -0.4);
    noise(360, 0.75, 0.18, 0.44);
    if (rain) {
      noise(2950, 0.6, 0.12, 0.68);
      noise(5700, 0.7, 0.105, -0.66);
    } else if (!cave) {
      noise(1350, 0.8, 0.11, -0.74);
      noise(2160, 1, 0.08, 0.76);
    }
    function ring(
      hz: number,
      length: number,
      volume: number,
      delay = 0,
      end = hz,
    ) {
      const o = ctx!.createOscillator(),
        gain = ctx!.createGain(),
        t = ctx!.currentTime + delay;
      o.frequency.value = hz;
      o.frequency.exponentialRampToValueAtTime(end, t + length);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(
        volume,
        t + Math.min(0.15, length * 0.14),
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
      o.connect(gain);
      gain.connect(bus);
      o.start(t);
      o.stop(t + length + 0.1);
    }
    let timer: ReturnType<typeof setTimeout>;
    function accents() {
      if (!running) return;
      if (cave) {
        const f = [146.83, 220, 293.66][Math.floor(Math.random() * 3)];
        ring(f, 5, 0.065);
        ring(f * 2.02, 4, 0.023);
        ring(f * 2.96, 2, 0.016);
        ring(650, 0.44, 0.032, 1.6, 1310);
      } else if (!rain) {
        const f = s.sky === "night" ? 3460 : 1780 + Math.random() * 640;
        for (let i = 0; i < 3; i++)
          ring(
            f + i * 45,
            0.21,
            0.022,
            i * 0.23,
            f * (s.sky === "night" ? 1.03 : 1.46),
          );
      } else ring(73, 2.2, 0.039, 0.3, 40);
      timer = setTimeout(accents, 4200 + Math.random() * 4300);
    }
    accents();
    const duck = () =>
      bus.gain.setTargetAtTime(
        document.hidden ? 0 : level / 100,
        ctx.currentTime,
        0.22,
      );
    duck();
    document.addEventListener("visibilitychange", duck);
    return () => {
      running = false;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", duck);
      bus.gain.setTargetAtTime(0, ctx.currentTime, 0.075);
      for (const src of sources) src.stop(ctx.currentTime + 0.38);
      setTimeout(() => bus.disconnect(), 500);
      output.current = null;
    };
  }, [s.map, s.sky, enabled]);
  useEffect(() => {
    const target = output.current;
    if (target && !document.hidden)
      target.gain.setTargetAtTime(level / 100, target.context.currentTime, 0.1);
  }, [level]);
}
