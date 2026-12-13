// The 2014 core roster. Class and ancestry are separate from the four legacy token archetypes.
export const attrs = ["力量", "敏捷", "体质", "智力", "感知", "魅力"];
export const skills =
  "运动 体操 巧手 隐匿 奥秘 历史 调查 自然 宗教 驯兽 洞悉 医药 察觉 求生 欺瞒 威吓 表演 游说".split(
    " ",
  );
export const governs = [0, 1, 1, 1, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5, 5, 5, 5];
const all = skills.map((_, i) => i);
// The saved face is a variant within an ancestry. Versions 1–5 stored a global
// portrait number (0..11). Unknown variants fall back to the first local face.
export const faceIds = (race: number) =>
  race === 0 ? [0, 14, 16, 30, 31, 15] : [race, 16 + race];
export const faceNames =
  "栗发蓝眸 铜须 金扣银须 月桂金叶 秋叶 银发红瞳 栗色卷发 金色鬈发 赤鳞 翠发 铜镜 红棕卷发 乌发獠牙 紫发弯角 褐发琥珀眼 素首 黑发琥珀眼 铜色双辫 雪色双辫 金发碧眸 青叶 霜发红瞳 蜜金短发 褐色卷发 苍鳞 绿须 金框眼镜 栗发青瞳 青色发辫 黑发弯角 黑色短卷发 藤紫短发".split(
    " ",
  );
export const array = [15, 14, 13, 12, 10, 8];
export const prices = [0, 1, 2, 3, 4, 5, 7, 9];
export const cost = (a: number[]) =>
  a.reduce((s, v) => s + (prices[v - 8] ?? 99), 0);
export const mod = (s: number) => Math.floor((s - 10) / 2);
export const signed = (s: number) => (s >= 0 ? "+" + s : String(s));
export const langs =
  "矮人语 精灵语 巨人语 侏儒语 地精语 半身人语 兽人语 龙语 深渊语 天界语 深潜语 炼狱语 原初语 木族语 地底通用语".split(
    " ",
  );
const race = (
  group: string,
  name: string,
  bonus: string,
  speed: number,
  language: string,
  traits: string,
  extra = 0,
) => ({
  group,
  name,
  bonus: bonus.split("").map(Number),
  speed,
  language,
  traits,
  extra,
});
export const races = [
  race("人类", "人类", "111111", 30, "", "多才多艺 · 自选一种额外语言", 1),
  race(
    "矮人",
    "丘陵矮人",
    "002010",
    25,
    "矮人语",
    "黑暗视觉 · 矮人韧性 · 每级生命 +1",
  ),
  race(
    "矮人",
    "山地矮人",
    "202000",
    25,
    "矮人语",
    "黑暗视觉 · 矮人韧性 · 轻中甲训练",
  ),
  race(
    "精灵",
    "高等精灵",
    "020100",
    30,
    "精灵语",
    "黑暗视觉 · 敏锐感官 · 精类血统 · 法师戏法",
    1,
  ),
  race(
    "精灵",
    "木精灵",
    "020010",
    35,
    "精灵语",
    "黑暗视觉 · 敏锐感官 · 野性面具",
  ),
  race(
    "精灵",
    "卓尔精灵",
    "020001",
    30,
    "精灵语",
    "卓越黑暗视觉 · 敏锐感官 · 日光敏感 · 舞光术",
  ),
  race(
    "半身人",
    "轻足半身人",
    "020001",
    25,
    "半身人语",
    "小型 · 幸运 · 勇气 · 天生善藏",
  ),
  race(
    "半身人",
    "强心半身人",
    "021000",
    25,
    "半身人语",
    "小型 · 幸运 · 勇气 · 强心韧性",
  ),
  race("龙裔", "龙裔", "200001", 30, "龙语", "龙族血统 · 吐息 · 伤害抗性"),
  race(
    "侏儒",
    "森林侏儒",
    "010200",
    25,
    "侏儒语",
    "小型 · 黑暗视觉 · 侏儒狡黠 · 次级幻影",
  ),
  race(
    "侏儒",
    "岩侏儒",
    "001200",
    25,
    "侏儒语",
    "小型 · 黑暗视觉 · 侏儒狡黠 · 工匠学识",
  ),
  race(
    "半精灵",
    "半精灵",
    "000002",
    30,
    "精灵语",
    "黑暗视觉 · 精类血统 · 自选两项技能",
    1,
  ),
  race(
    "半兽人",
    "半兽人",
    "201000",
    30,
    "兽人语",
    "黑暗视觉 · 威吓熟练 · 坚韧不屈 · 凶蛮攻击",
  ),
  race(
    "提夫林",
    "提夫林",
    "000102",
    30,
    "炼狱语",
    "黑暗视觉 · 火焰抗性 · 奇术",
  ),
];
export const dragons =
  "黑龙·强酸 蓝龙·闪电 黄铜龙·火焰 青铜龙·闪电 赤铜龙·强酸 金龙·火焰 绿龙·毒素 红龙·火焰 银龙·寒冷 白龙·寒冷".split(
    " ",
  );
export const alignments =
  "守序善良 中立善良 混乱善良 守序中立 绝对中立 混乱中立 守序邪恶 中立邪恶 混乱邪恶".split(
    " ",
  );
function bg(
  name: string,
  a: number,
  b: number,
  gold: number,
  extra: number,
  feature: string,
  tools: string,
) {
  return { name, skills: [a, b], gold, extra, feature, tools };
}
export const backgrounds = [
  bg("士兵", 0, 15, 10, 0, "军衔", "游戏套组、陆运载具"),
  bg("侍僧", 10, 8, 15, 2, "信徒庇护", ""),
  bg("骗子", 14, 2, 15, 0, "第二身份", "易容工具、伪造工具"),
  bg("罪犯", 14, 3, 15, 0, "犯罪联系人", "游戏套组、盗贼工具"),
  bg("艺人", 1, 16, 15, 0, "广受欢迎", "易容工具、乐器"),
  bg("平民英雄", 9, 13, 10, 0, "平民之谊", "工匠工具、陆运载具"),
  bg("行会工匠", 10, 17, 15, 1, "行会成员", "工匠工具"),
  bg("隐士", 11, 8, 5, 1, "独特发现", "草药工具"),
  bg("贵族", 5, 17, 25, 1, "特权地位", "游戏套组"),
  bg("化外之民", 0, 13, 10, 1, "漫游者", "乐器"),
  bg("智者", 4, 5, 10, 2, "研究员", ""),
  bg("水手", 0, 12, 10, 0, "船上通行", "领航工具、水运载具"),
  bg("流浪儿", 2, 3, 10, 0, "城市秘密", "易容工具、盗贼工具"),
];
function job(
  name: string,
  k: number,
  hd: number,
  priority: string,
  saves: number[],
  count: number,
  pool: number[],
  branchAt: number,
  branches: string,
  features: string,
  gear: string,
  cast = -1,
) {
  return {
    name,
    k,
    hd,
    priority: priority.split("").map(Number),
    saves,
    count,
    pool,
    branchAt,
    branches: branches.split(" "),
    features: features.split("|"),
    gear,
    cast,
  };
}
export const jobs = [
  job(
    "战士",
    0,
    10,
    "021453",
    [0, 2],
    2,
    [1, 9, 0, 5, 10, 15, 12, 13],
    3,
    "勇士 战斗大师 奥法骑士",
    "战斗风格 · 回气|动作如潮|武术范型",
    "链甲、盾牌、长剑、探索套组",
  ),
  job(
    "法师",
    1,
    6,
    "312450",
    [3, 4],
    2,
    [4, 5, 10, 6, 11, 8],
    2,
    "防护学派 咒法学派 预言学派 惑控学派 塑能学派 幻术学派 死灵学派 变化学派",
    "施法 · 奥术回想|奥术传承|二环法术",
    "法术书、奥术法器、长棍、学者套组",
    3,
  ),
  job(
    "游荡者",
    2,
    8,
    "124350",
    [1, 3],
    4,
    [1, 0, 14, 10, 15, 6, 12, 16, 17, 2, 3],
    3,
    "盗贼 刺客 诡术师",
    "专精 · 偷袭 · 盗贼黑话|灵巧动作|游荡者范型",
    "皮甲、短弓、刺剑、盗贼工具、窃贼套组",
  ),
  job(
    "牧师",
    3,
    8,
    "420135",
    [4, 5],
    2,
    [5, 10, 11, 17, 8],
    1,
    "生命领域 光明领域 知识领域 自然领域 风暴领域 诡术领域 战争领域",
    "施法 · 神圣领域|引导神力|二环法术",
    "鳞甲、盾牌、硬头锤、圣徽、祭司套组",
    4,
  ),
  job(
    "野蛮人",
    0,
    12,
    "021435",
    [0, 2],
    2,
    [9, 0, 15, 7, 12, 13],
    3,
    "狂战士道途 图腾战士道途",
    "狂暴 · 无甲防御|鲁莽攻击 · 危险感知|原初道途",
    "巨斧、探索套组、手斧",
  ),
  job(
    "吟游诗人",
    2,
    8,
    "512430",
    [1, 5],
    3,
    all,
    3,
    "逸闻学院 勇气学院",
    "施法 · 诗人激励|万事通 · 休憩曲|诗人学院 · 专精",
    "皮甲、刺剑、鲁特琴、艺人套组",
    5,
  ),
  job(
    "德鲁伊",
    3,
    8,
    "421305",
    [3, 4],
    2,
    [4, 9, 10, 11, 7, 12, 8, 13],
    2,
    "大地结社 月亮结社",
    "德鲁伊语 · 施法|荒野形态 · 德鲁伊结社|二环法术",
    "皮甲、木盾、弯刀、德鲁伊法器、探索套组",
    4,
  ),
  job(
    "武僧",
    2,
    8,
    "142035",
    [0, 1],
    2,
    [1, 0, 5, 10, 8, 3],
    3,
    "散打宗 暗影宗 四象宗",
    "武艺 · 无甲防御|气 · 无甲移动|宗派 · 拨挡飞弹",
    "短剑、飞镖、探索套组",
  ),
  job(
    "圣武士",
    0,
    10,
    "052143",
    [4, 5],
    2,
    [0, 10, 15, 11, 17, 8],
    3,
    "奉献之誓 古贤之誓 复仇之誓",
    "神圣感知 · 圣疗|战斗风格 · 施法 · 至圣斩|神圣誓言 · 神佑",
    "链甲、盾牌、长剑、圣徽、祭司套组",
    5,
  ),
  job(
    "游侠",
    2,
    10,
    "142035",
    [0, 1],
    3,
    [9, 0, 10, 6, 7, 12, 3, 13],
    3,
    "猎人 驯兽师",
    "宿敌 · 自然探索者|战斗风格 · 施法|游侠范型 · 原初意识",
    "皮甲、长弓、两把短剑、探索套组",
    4,
  ),
  job(
    "术士",
    1,
    6,
    "512430",
    [2, 5],
    2,
    [4, 14, 10, 15, 17, 8],
    1,
    "龙族血脉 狂野魔法",
    "施法 · 术法起源|魔力泉涌|超魔",
    "奥术法器、匕首、探索套组",
    5,
  ),
  job(
    "邪术师",
    1,
    8,
    "521430",
    [4, 5],
    2,
    [4, 14, 5, 15, 6, 7, 8],
    1,
    "邪魔宗主 至高妖精 旧日支配者",
    "异界宗主 · 契约魔法|魔能祈唤|契约恩赐",
    "皮甲、奥术法器、匕首、地城套组",
    5,
  ),
];
export const arcana =
  "火焰箭 光亮术 法师之手 次级幻影 冷冻射线 魔法伎俩 修复术 传讯术 酸液飞溅 电爪 舞光术 交友术 毒气喷溅 克敌机先".split(
    " ",
  );
export const stylesFor = (j: number) =>
  j === 0
    ? ["防御", "对决", "保护", "箭术", "巨武器战斗", "双武器战斗"]
    : j === 8
      ? ["防御", "对决", "保护", "巨武器战斗"]
      : j === 9
        ? ["箭术", "防御", "对决", "双武器战斗"]
        : [];
export const natureMagic =
  "德鲁伊伎俩 神导术 修复术 毒气喷溅 燃火 提升抗性 橡棍术 荆棘之鞭".split(" ");
export const terrains = "极地 海岸 沙漠 森林 草原 山地 沼泽 幽暗地域".split(
  " ",
);
export const favored =
  "异怪 野兽 天界生物 构装生物 龙类 元素生物 精类 邪魔 巨人 怪兽 泥怪 植物 亡灵 两种类人生物".split(
    " ",
  );
export const peoples =
  "人类 矮人 精灵 半身人 侏儒 兽人 地精 大地精 豺狼人 狗头人 蜥蜴人 鱼人 熊地精".split(
    " ",
  );
export type Build = {
  layered?: boolean;
  natureSpell: number;
  terrain: number;
  foe: number;
  people: number[];
  tongue: string;
  lineage: number;
  tools: string[];
  name: string;
  race: number;
  job: number;
  bg: number;
  face: number;
  branch: number;
  style: number;
  extra: number[];
  base: number[];
  method: number;
  dice: number[][];
  trained: number[];
  flex: number[];
  expert: number[];
  languages: string[];
  alignment: number;
  bio: string;
  dragon: number;
  trick: number;
  school: number[];
  nature: number;
  kit: number;
};
export const spellSets: Record<number, string[][]> = {
  1: [
    [
      "火焰箭 法师之手 魔法伎俩",
      "魔法飞弹 护盾术 侦测魔法 法师护甲 睡眠术 羽落术",
    ],
    [
      "火焰箭 次级幻影 光亮术",
      "魔法飞弹 羽落术 寻获魔宠 油腻术 无声幻影 鉴定术",
    ],
  ],
  3: [
    ["神导术 圣火术 奇术", "治愈真言 祝福术 疗伤术 命令术"],
    ["光亮术 圣火术 维生术", "治愈真言 虔诚护盾 灾祸术 侦测魔法"],
  ],
  5: [
    ["恶言相加 法师之手", "治愈真言 不谐低语 妖火 睡眠术"],
    ["恶言相加 传讯术", "治愈真言 塔莎狂笑术 魅惑人类 英雄气概"],
  ],
  6: [
    ["燃火 神导术", "治愈真言 纠缠术 神莓术 妖火"],
    ["德鲁伊伎俩 橡棍术", "治愈真言 疗伤术 动物交谈 跳跃术"],
  ],
  10: [
    ["火焰箭 法师之手 魔法伎俩 光亮术", "魔法飞弹 护盾术"],
    ["火焰箭 次级幻影 冷冻射线 电爪", "魔法飞弹 睡眠术"],
  ],
  11: [
    ["魔能爆 交友术", "脆弱诅咒 艾嘉西斯之铠"],
    ["魔能爆 法师之手", "炼狱叱喝 魅惑人类"],
  ],
};
export function bonuses(c: Build) {
  const b = [...races[c.race].bonus];
  if (c.race === 11) for (const i of c.extra) b[i]++;
  return b;
}
export function stats(c: Build) {
  const b = bonuses(c);
  return c.base.map((v, i) => v + b[i]);
}
export function recommend(j: number, values = array) {
  const out: number[] = [];
  jobs[j].priority.forEach(
    (a, i) => (out[a] = [...values].sort((a, b) => b - a)[i]),
  );
  return out;
}
export function racialSkills(c: Build) {
  return races[c.race].group === "精灵" ? [12] : c.race === 12 ? [15] : [];
}
export function granted(c: Build) {
  return Array.from(
    new Set([
      ...backgrounds[c.bg].skills,
      ...racialSkills(c),
      ...(c.job === 3 && c.branch === 2 ? c.school : []),
      ...(c.job === 3 && c.branch === 3 ? [c.nature] : []),
    ]),
  );
}
export function flexCount(c: Build) {
  return (
    (c.race === 11 ? 2 : 0) +
    2 +
    racialSkills(c).length +
    (c.job === 3 && c.branch === 2
      ? 2
      : c.job === 3 && c.branch === 3
        ? 1
        : 0) -
    granted(c).length
  );
}
export const known = (c: Build) => [...granted(c), ...c.trained, ...c.flex];
export const favoredName = (c: Build) =>
  c.foe === 13 ? c.people.map((i) => peoples[i]).join("、") : favored[c.foe];
const crafts =
  "铁匠工具 酿酒工具 石匠工具 炼金工具 书法工具 木匠工具 制图工具 鞋匠工具 厨师工具 玻璃匠工具 珠宝匠工具 皮匠工具 画具 陶匠工具 修补工具 织布工具 木雕工具".split(
    " ",
  );
const music = "鲁特琴 竖琴 笛子 风笛 鼓 排箫 肖姆管 号角 提琴 扬琴".split(" ");
const games = "骰子 龙棋 扑克牌 三龙牌".split(" ");
const toolGroups: Record<string, string[]> = {
  游戏套组: games,
  工匠工具: crafts,
  乐器: music,
};
export function toolPools(c: Build) {
  const pools: string[][] = [];
  if (races[c.race].group === "矮人") pools.push(crafts.slice(0, 3));
  if (c.job === 5) pools.push(music, music, music);
  if (c.job === 7) pools.push([...crafts, ...music]);
  if (c.job === 2) pools.push(["盗贼工具"]);
  if (c.job === 6) pools.push(["草药工具"]);

  if (c.race === 10) pools.push(["修补工具"]);
  for (const tag of backgrounds[c.bg].tools.split("、").filter(Boolean)) {
    if (pools.some((p) => p.length === 1 && p[0] === tag))
      pools.push([
        ...crafts,
        ...music,
        ...games,
        "领航工具",
        "易容工具",
        "伪造工具",
        "草药工具",
        "盗贼工具",
        "毒药工具",
      ]);
    else pools.push(toolGroups[tag] || [tag]);
  }
  return pools;
}
export const fixedLanguages = (c: Build) => [
  ...new Set(
    [
      "通用语",
      races[c.race].language,
      c.job === 10 && c.branch === 0 ? "龙语" : "",
      c.job === 9 ? c.tongue : "",
      c.job === 6 ? "德鲁伊语" : "",
      c.job === 2 ? "盗贼黑话" : "",
    ].filter(Boolean),
  ),
];
export const extraLang = (c: Build) =>
  races[c.race].extra +
  backgrounds[c.bg].extra +
  (c.job === 3 && c.branch === 2 ? 2 : 0);
export function suggest(c: Build) {
  const j = jobs[c.job],
    locked = granted(c);
  const trained = j.pool.filter((i) => !locked.includes(i)).slice(0, j.count);
  const flex = all
    .filter((i) => !locked.includes(i) && !trained.includes(i))
    .slice(0, flexCount(c));
  const languages = langs
    .filter((l) => !fixedLanguages(c).includes(l))
    .slice(0, extraLang(c));
  const tools: string[] = [];
  for (const pool of toolPools(c))
    tools.push(pool.find((x) => !tools.includes(x))!);
  return {
    ...c,
    tools,
    trained,
    flex,
    languages,
    expert: c.job === 2 ? [trained[0], trained[1]] : [],
  };
}
export function sample(j = 0): Build {
  const race = [0, 3, 6, 1, 12, 11, 4, 0, 8, 4, 8, 13][j];
  return suggest({
    natureSpell: 0,
    tools: [],
    lineage: 5,
    terrain: 3,
    foe: 8,
    tongue: "巨人语",
    people: [5, 6],
    job: j,
    race,
    face: 0,
    layered: false,
    bg: [0, 10, 3, 1, 9, 4, 7, 7, 8, 9, 5, 2][j],
    name: "",
    branch: 0,
    style: 0,
    extra: [1, 2],
    base: recommend(j),
    method: 0,
    dice: [],
    trained: [],
    flex: [],
    expert: [],
    languages: [],
    alignment: 1,
    bio: "",
    dragon: 0,
    trick: 1,
    school: [4, 5],
    nature: 7,
    kit: 0,
  });
}
export const totalRoll = (r: number[]) =>
  r.reduce((a, b) => a + b, 0) - Math.min(...r);
const index = (v: number, n: number) => Number.isInteger(v) && v >= 0 && v < n;
const same = (a: number[], b: number[]) =>
  [...a].sort().join() === [...b].sort().join();
function need(value: unknown, text: string) {
  if (!value) throw Error(text);
}
export function validate(c: Build): Build {
  need(
    c &&
      index(c.race, races.length) &&
      index(c.job, jobs.length) &&
      index(c.bg, backgrounds.length) &&
      index(c.face, 12),
    "请选择 PHB 种族、职业和背景",
  );
  const j = jobs[c.job];
  need(
    index(c.branch, j.branches.length) &&
      index(c.alignment, 9) &&
      index(c.kit, 2) &&
      index(c.dragon, 10) &&
      index(c.trick, arcana.length) &&
      index(c.style, stylesFor(c.job).length || 1),
    "请检查职业选项",
  );
  need(
    typeof c.name === "string" &&
      c.name.trim() &&
      c.name.length <= 12 &&
      typeof c.bio === "string" &&
      c.bio.length <= 220,
    "请填写角色名，身世最多 220 字",
  );
  const list = (v: number[], length: number, allowed: number[]) =>
    Array.isArray(v) &&
    v.length === length &&
    new Set(v).size === length &&
    v.every((i) => allowed.includes(i));
  need(list(c.extra, 2, [0, 1, 2, 3, 4]), "半精灵须选择两项不同属性");
  need(
    list(c.school, 2, [4, 5, 7, 8]) && [9, 7, 13].includes(c.nature),
    "请选择领域技能",
  );
  need(
    index(c.natureSpell, natureMagic.length) &&
      index(c.lineage, 10) &&
      index(c.terrain, terrains.length) &&
      index(c.foe, favored.length) &&
      list(
        c.people,
        2,
        peoples.map((_, i) => i),
      ) &&
      (c.tongue === "" || langs.includes(c.tongue)),
    "请检查龙族先祖或宿敌选项",
  );
  const tools = toolPools(c);
  need(
    Array.isArray(c.tools) &&
      c.tools.length === tools.length &&
      new Set(c.tools).size === tools.length &&
      c.tools.every((v, i) => tools[i].includes(v)),
    "请检查工具熟练",
  );
  need(
    index(c.method, 3) &&
      Array.isArray(c.base) &&
      c.base.length === 6 &&
      c.base.every(Number.isInteger),
    "属性格式错误",
  );
  if (c.method === 0) need(same(c.base, array), "标准数组每个数值只能使用一次");
  if (c.method === 1)
    need(
      c.base.every((v) => v >= 8 && v <= 15) && cost(c.base) <= 27,
      "购点不能超过 27 点",
    );
  if (c.method === 2)
    need(
      Array.isArray(c.dice) &&
        c.dice.length === 6 &&
        c.dice.every(
          (r) =>
            Array.isArray(r) &&
            r.length === 4 &&
            r.every((d) => index(d - 1, 6) && typeof d === "number"),
        ) &&
        same(c.dice.map(totalRoll), c.base),
      "属性与掷骰记录不符",
    );
  need(
    list(c.trained, j.count, j.pool) &&
      list(c.flex, flexCount(c), all) &&
      new Set(known(c)).size === known(c).length,
    "请补齐熟练技能，不能重复",
  );
  need(
    list(c.expert, c.job === 2 ? 2 : 0, [...known(c), 18]),
    "请选择两项专精",
  );
  need(
    Array.isArray(c.languages) &&
      c.languages.length === extraLang(c) &&
      new Set(c.languages).size === c.languages.length &&
      c.languages.every(
        (l) => langs.includes(l) && !fixedLanguages(c).includes(l),
      ),
    "请检查额外语言",
  );
  return {
    ...Object.fromEntries(
      Object.keys(sample()).map((key) => [key, c[key as keyof Build]]),
    ),
    name: c.name.trim(),
    layered: c.layered === true,
    face: c.face < faceIds(c.race).length ? c.face : 0,
    dice: c.method === 2 ? c.dice : [],
  } as Build;
}
