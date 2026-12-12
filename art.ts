import type { Item, Kind } from "./scene";
export const styles = {
  real: "写实绘本",
  anime: "二次元",
  classic: "经典动态",
};
export type Style = keyof typeof styles;

export function look(k: number): Style {
  return [1, 2, 4].includes(k) ? "anime" : "real";
}
export const picture = (key: string) => "/art/" + key + ".webp";
export const figure = (k: number, style: Style, outfit = 0) =>
  picture([style, k, outfit].join("-"));
type Art = {
  kind: Kind;
  label: string;
  verb: string;
  size: number;
  text: string;
  reward?: string;
};
function prop(
  label: string,
  verb: string,
  size: number,
  text: string,
  reward?: string,
): Art {
  return { kind: "prop", label, verb, size, text, reward };
}
export const art: Record<string, Art> = {
  wagon: prop(
    "搁浅的篷车",
    "翻找车厢",
    2.6,
    "草垫下塞着一沓没寄出的明信片。最上面那张画着渡口，石桥还没建起来。",
    "泛黄的渡口明信片",
  ),
  horse: prop(
    "驮马阿栗",
    "梳理鬃毛",
    1.95,
    "阿栗打了个响鼻，把下巴搁在你肩上。鞍袋上绣着一颗歪歪扭扭的栗子。",
  ),
  bush: prop(
    "红莓丛",
    "采摘红莓",
    1.52,
    "枝头还挂着水珠。最红的那几颗，尝起来却酸得让人眯起眼睛。",
    "一小把红莓",
  ),
  mushrooms: prop(
    "灯芯菇",
    "轻触菌盖",
    1.12,
    "一粒粒荧光从菌褶里飘起来，停在你的指尖，像几颗小小的星。",
  ),
  cat: prop(
    "橘猫麦芽",
    "摸摸麦芽",
    0.94,
    "麦芽眯起眼，呼噜声盖过了远处的钟声。就在你以为它睡着时，一只爪子按住了你的袖口。",
  ),
  raven: prop(
    "桥边的鸦",
    "学一声鸦叫",
    1.15,
    "它歪着头看了你很久，忽然用一个老人的嗓音说了句「早安」。",
    "一根泛蓝的鸦羽",
  ),
  bedding: prop(
    "旧铺盖",
    "掀开毯子",
    1.72,
    "枕边压着一张小纸条。「记得给麦芽留半条鱼。」",
  ),
  barrels: prop(
    "橡木桶",
    "轻敲桶壁",
    1.4,
    "两声闷响，一声空响。最小的木桶里传出苹果酒的香气。",
  ),
  sign: prop(
    "褪色的路牌",
    "辨认字迹",
    1.44,
    "上面的箭头指向钟楼，下面的原本指向渡船，有人把它改成了「回家」。",
  ),
  table: prop(
    "摊着地图的木桌",
    "查看桌面",
    2.12,
    "桌上用杯底的酒渍圈出了一片群岛。角落有两行小字，写着一个人想去的地方。",
    "酒渍斑斑的海图",
  ),
  chair: prop(
    "高背木椅",
    "坐一会儿",
    1.14,
    "椅脚短了一截。每晃一下，屋子另一端就传来一声遥远的回响。",
  ),
  shelf: prop(
    "落灰的书架",
    "抽出一本书",
    2.05,
    "《渡口的鸟类》第三版。每一页都夹着羽毛，唯独乌鸦那页夹了一块饼干。",
    "压着紫花的书签",
  ),
  angel: prop(
    "垂翼石像",
    "拂去尘土",
    2.12,
    "石像掌心的小凹槽里积着清水。低头看去，倒影里的你多了一双翅膀。",
  ),
  girl: { kind: "npc", label: "旅人", size: 1.58, verb: "交谈", text: "" },
  keeper: { kind: "npc", label: "守桥人", size: 1.75, verb: "交谈", text: "" },
  fire: { kind: "light", label: "营火", size: 1.33, verb: "添柴", text: "" },
  brazier: { kind: "light", label: "火盆", size: 1.16, verb: "添柴", text: "" },
  fireplace: {
    kind: "light",
    label: "石砌壁炉",
    size: 2.4,
    verb: "添柴",
    text: "",
  },
  chest: { kind: "chest", label: "宝箱", size: 1.25, verb: "打开", text: "" },
  open: { kind: "chest", label: "空箱", size: 1.25, verb: "查看", text: "" },
};
export function artOf(o: Item) {
  if (o.kind === "chest") return o.used ? "open" : "chest";
  if (o.art && Object.hasOwn(art, o.art) && art[o.art].kind === o.kind)
    return o.art;
  if (o.kind === "light") return o.id === "forest-244" ? "fire" : "brazier";
  if (o.kind === "npc") return o.id === "crypt-149" ? "keeper" : "girl";
  return o.kind === "prop" ? "wagon" : "";
}
