import type { Pos } from "./game";
export const W = 48,
  H = 32;
export const cells = Array.from({ length: W * H }, (_, i) => i);
export const idx = (p: Pos) => p.y * W + p.x;
export const pos = (i: number) => ({ x: i % W, y: Math.floor(i / W) });
export const valid = (p: Pos) =>
  Number.isInteger(p.x) &&
  Number.isInteger(p.y) &&
  p.x >= 0 &&
  p.x < W &&
  p.y >= 0 &&
  p.y < H;
export const where = (p: Pos) => ({
  left: ((p.x + 0.5) * 100) / W + "%",
  top: ((p.y + 0.5) * 100) / H + "%",
});
