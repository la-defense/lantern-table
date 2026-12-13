import { type Unit, type Game, type Pos, dist, profile } from "./game";
import { type Goods, unitWeight } from "./gear";
import { pass, solid, clearLine, idx } from "./scene";

// Table rule for placing an item on the ground, not an attack.
export function tossRange(u: Unit, v: Goods, n: number) {
  const str = profile(u).stats[0],
    lbs = unitWeight(v) * n;
  if (lbs > str * 1.5) return 0;
  return (
    5 *
    Math.max(
      1,
      Math.min(12, Math.floor((0.75 * str) / Math.sqrt(Math.max(1, lbs)))),
    )
  );
}
export function landing(
  g: Game,
  u: Unit,
  p: Pos,
  range: number,
  lit?: Set<number>,
) {
  if (
    !Number.isInteger(p.x) ||
    !Number.isInteger(p.y) ||
    !pass(g.scene, p) ||
    solid(g.scene, p)
  )
    return "落点不可通行";
  if (dist(u, p) > range) return "超出投掷距离";
  if (lit && !lit.has(idx(p))) return "落点不在视野内";
  if (!clearLine(g.scene, u, p)) return "路线被阻挡";
  return "";
}
