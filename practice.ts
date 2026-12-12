import { fresh, note, profile, unit } from "./game";
import { sample } from "./phb";
import { startHero, restore } from "./hero";
export function practice() {
  const g = fresh(true);
  g.practice = true;
  g.log = [];
  const [a, b, c, d, h, w] = g.units;
  const dragon = Object.assign(
    startHero({ ...sample(8), name: "艾登", dragon: 1 }),
    { id: "e", x: 13, y: 15 },
  );
  const archer = unit(4, 18, 15, "h", "DM", "斥候");
  g.units = [b, dragon, d, a, c, h, w, archer];
  for (const t of [b, d, dragon, a, c]) {
    t.level = 3;
    t.hp = profile(t).hp;
    restore(t);
  }
  Object.assign(b, {
    x: 14,
    y: 14,
    prepared: ["魔法飞弹", "燃烧之手", "护盾术", "粉碎音波", "人类定身术"],
  });
  Object.assign(a, { x: 17, y: 13 });
  Object.assign(c, {
    x: 11,
    y: 15,
    hp: 0,
    death: { good: 0, bad: 1 },
    conditions: ["倒地"],
  });
  Object.assign(d, { x: 12, y: 15 });
  Object.assign(h, { x: 15, y: 14 });
  Object.assign(w, { x: 17, y: 15 });
  g.scene.fog = false;
  g.round = 1;
  g.turn = 1;
  g.current = b.id;
  g.move = profile(b).speed;
  g.order = g.units.map((u, i) => {
    u.init = 20 - i;
    return u.id;
  });
  note(
    g,
    "story",
    "渡口演练 · 你可以操控双方。刷新即可重来，原来的冒险进度会保留。",
  );
  note(
    g,
    "system",
    "希尔薇先手。直接点下方「粉碎音波」，瞄准右侧灰狼，留意红色误伤格。向左移动会触发哥布林的借机攻击。",
  );
  note(
    g,
    "system",
    "接着轮到龙裔艾登与牧师阿玛拉。试试直线龙息，再用治愈真言救起蕾娜。",
  );
  return g;
}
