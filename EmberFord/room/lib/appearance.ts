import type { Unit } from "./game";
import { faceIds } from "./phb";
import { role, style } from "./hero";

// Earlier saves stored "anime" automatically. Only the new explicit choice opts in.
export const usesLayers = (u: Unit) =>
  u.k < 4 && (u.layered ?? u.card?.layered) === true;
export const origin = (u: Unit) => u.card?.race ?? [0, 3, 4, 0][u.k];
export const localFace = (u: Unit) => {
  const variant = u.visage ?? u.card?.face ?? (u.k === 3 ? 1 : 0);
  return faceIds(origin(u))[variant] === undefined ? 0 : variant;
};
export const faceIndex = (u: Unit) => faceIds(origin(u))[localFace(u)];
export const travelWear: Record<number, number> = {
  0: 16,
  2: 17,
  3: 18,
  5: 19,
  6: 20,
  8: 21,
  9: 22,
  11: 23,
};
export const armorNames =
  "苍蓝链甲 星纹长袍 绯巾皮甲 日轮鳞甲 兽裘战衣 紫绒演出服 林叶披肩 禅修练功服 朱披圣铠 巡林皮甲 焰纹法衣 暮紫契衣 蓝衣弓手 巨斧链甲 双剑链甲 巨斧圣铠 蓝纹常衫 轻旅便装 祈祷袍 旅歌衬衣 苔叶长袍 白金短袍 林间便装 夜色长衣".split(
    " ",
  );
export function gearIndex(u: Unit) {
  const j = role(u),
    s = style(u);
  if (u.armorOff && travelWear[j] !== undefined) return travelWear[j];
  if (j === 0) {
    if (s === "箭术") return 12;
    if (s === "巨武器战斗") return 13;
    if (s === "双武器战斗") return 14;
  }
  if (j === 8 && s === "巨武器战斗") return 15;
  return j;
}
export const buildOf = (i: number) =>
  [1, 2].includes(i)
    ? "dwarf"
    : [6, 7, 9, 10].includes(i)
      ? "small"
      : [8, 12].includes(i)
        ? "broad"
        : "regular";
export function atlas(index: number, rows: number) {
  return (
    ((index % 4) * 100) / 3 +
    "% " +
    (Math.floor(index / 4) * 100) / (rows - 1) +
    "%"
  );
}
