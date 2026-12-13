import type { Goods } from "./gear";

// 2014 Basic Rules, Equipment Packs. Weights are gameplay estimates for unlisted items.
// Indexes are persisted per pack. Append new entries rather than reordering.
export type Supply = { name: string; count: number; lbs: number; use?: string };
const supply = (
  name: string,
  lbs: number,
  count = 1,
  use?: string,
): Supply => ({ name, lbs, count, use });
const bag = supply("背囊", 5),
  roll = supply("铺盖卷", 7),
  tinder = supply("火绒盒", 1),
  torch = supply("火把", 1, 10, "点燃"),
  food = (n: number) => supply("口粮（1 日）", 2, n, "食用"),
  water = supply("水袋（盛满）", 5),
  rope = supply("麻绳（50 尺）", 10),
  candle = (n: number) => supply("蜡烛", 0.05, n, "点燃"),
  bar = supply("撬棍", 5),
  hammer = supply("锤子", 3),
  spike = supply("岩钉", 0.25, 10, "打入"),
  ink = supply("墨水（1 瓶）", 0.1, 1, "用尽"),
  pen = supply("墨水笔", 0.05),
  oil = supply("灯油（1 瓶）", 1, 2, "用掉");
export const kits: Record<string, Supply[]> = {
  探索套组: [
    bag,
    roll,
    supply("餐具盒", 1),
    tinder,
    torch,
    food(10),
    water,
    rope,
  ],
  地城套组: [bag, bar, hammer, spike, torch, tinder, food(10), water, rope],
  艺人套组: [
    bag,
    roll,
    supply("戏服", 4, 2),
    candle(5),
    food(5),
    water,
    supply("易容工具", 3),
  ],
  学者套组: [
    bag,
    supply("学识典籍", 5),
    ink,
    pen,
    supply("羊皮纸", 0.01, 10, "书写"),
    supply("一小袋沙", 0.25, 1, "用尽"),
    supply("小刀", 0.25),
  ],
  窃贼套组: [
    bag,
    supply("滚珠袋（1,000 颗）", 2, 1, "撒出"),
    supply("细绳（10 尺）", 0.1),
    supply("铃铛", 0.1),
    candle(5),
    bar,
    hammer,
    spike,
    supply("附盖提灯", 2),
    oil,
    food(5),
    tinder,
    water,
    rope,
  ],
  祭司套组: [
    bag,
    supply("毛毯", 3),
    candle(10),
    tinder,
    supply("施舍箱", 1),
    supply("熏香块", 0.1, 2, "焚香"),
    supply("香炉", 1),
    supply("祭服", 4),
    food(2),
    water,
  ],
  外交官套组: [
    supply("箱子", 25),
    supply("地图或卷轴匣", 1, 2),
    supply("高档服装", 6),
    ink,
    pen,
    supply("油灯", 1),
    oil,
    supply("纸张", 0.01, 5, "书写"),
    supply("香水（1 瓶）", 0.1, 1, "用尽"),
    supply("封蜡", 0.1, 1, "用尽"),
    supply("肥皂", 0.1, 1, "用尽"),
  ],
};
export const kitOf = (base: string) =>
  Object.hasOwn(kits, base) ? kits[base] : undefined;
export const kitBases = Object.fromEntries(
  Object.entries(kits).map(([key, parts]) => [
    key,
    { weight: roundWeight(parts.reduce((sum, p) => sum + p.lbs * p.count, 0)) },
  ]),
);
export function roundWeight(n: number) {
  return Math.round(n * 100) / 100;
}
export function contents(v: Goods) {
  return kitOf(v.base)?.map((p, index) => {
    const used = v.parts?.[index]?.used || 0,
      out = v.parts?.[index]?.out || 0;
    return { ...p, index, used, out, left: p.count - used - out };
  });
}
export const kitWeight = (v: Goods) =>
  roundWeight(contents(v)!.reduce((sum, p) => sum + p.lbs * p.left, 0));
