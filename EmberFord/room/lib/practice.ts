import {preset} from "./forge"
import {switchGear} from "./gear"
import { fresh, note, profile, unit } from "./game";
import { stock, newGoods } from "./gear";
import { sample } from "./phb";
import { startHero, restore } from "./hero";
export function packPractice() {
  const g = fresh(true);
  g.practice = true;
  g.scene.fog = false;
  g.log = [];
  const [a, b, c, d] = g.units;
  Object.assign(b, { x: 13, y: 15 });
  Object.assign(c, { x: 12, y: 16 });
  Object.assign(d, { x: 14, y: 17 });
  b.hp = 3;
  const fallen = unit(4, 16, 14, "practice-loot", "DM", "落败的斥候");
  fallen.hp = 0;
  g.units.push(fallen);
  const s = stock(g);
  fallen.pack!.items.push(newGoods("治疗药水", "治疗药水", 2));
  a.pack!.items.push(newGoods("巨剑"), newGoods("长弓"),newGoods("箭矢","箭矢",20), newGoods("板甲"));
  s.items.push({
    ...newGoods("戒指", "雾港的誓约"),
    custom: true,
    bonus: 1,
    unknown: true,
    bind: true,
    rarity: "稀有",
    desc: "护甲等级 +1。使用一次充能，可请 DM 揭示一条附近的线索。",
    secret: "内圈刻着失踪船长的名字。",
    max: 2,
    charges: 2,
  });
  s.gold = 40;
  a.pack!.items.unshift(newGoods("灯油（1 瓶）","灯油（1 瓶）",2),newGoods("火把"),newGoods("水袋（盛满）"),newGoods("盗贼工具"),newGoods("滚珠袋（1,000 颗）"),newGoods("麻绳（50 尺）"))
  const potion=a.pack!.items.find(v=>v.base==="治疗药水")
  if(potion){potion.qty=4;a.pack!.items.splice(a.pack!.items.indexOf(potion),1);a.pack!.items.unshift(potion)}
  a.hp=5
  s.items.push(newGoods("口粮（1 日）","口粮（1 日）",4),newGoods("水袋（盛满）","水袋（盛满）",4))
  const nearby=[["chest","锈锁木箱",16,15],["prop","井水桶",14,14],["trap","松动的桥板",17,17]] as const
  for(const [kind,name,x,y] of nearby)if(!g.scene.items.some(t=>t.x===x&&t.y===y)){
    g.scene.items.push({kind,name,x,y,id:"try-"+kind,locked:kind==="chest",revealed:true,dc:10,damage:2,used:false,unlock:false,secret:"",text:kind==="chest"?"治疗药水":name})
  }
  s.drops.push({ x: 16, y: 16, map: g.scene.map, goods: newGoods("治疗药水") });
  note(
    g,
    "story",
    "行囊演练 · 将药水投向右侧空地，再点击药液选择俯卧饮用。",
  );
  note(
    g,
    "system",
    "关掉背包，点击凯恩右上方落败的斥候。右键操作战利品，按 L 全部拾取。",
  );
  return g;
}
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
  archer.hp = Math.max(1, archer.hp - 4);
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
    "可以点选凯恩试试攻击友方。轮到阿玛拉时，用治愈真言救起蕾娜，或治疗受伤的敌方斥候。",
  );
  return g;
}



export function trial(){
  const g=fresh(true,"无声渡口")
  g.scene.fog=false
  g.practice=true
  g.log=[]
  const [a,b,c,d,h,w]=g.units
  g.units=[b,c,a,d,h,w]
  for(const t of [a,b,c,d]){t.level=3;t.hp=profile(t).hp;restore(t)}
  Object.assign(b,{x:15,y:15,prepared:["魔法飞弹","燃烧之手","护盾术","粉碎音波"]})
  Object.assign(d,{x:11,y:16,prepared:["沉默术","疗伤术","治愈真言"]})
  Object.assign(a,{x:14,y:13})
  Object.assign(c,{x:13,y:16})
  Object.assign(h,{x:17,y:15})
  Object.assign(w,{x:18,y:16})
  stock(g)
  for(const i of a.pack!.items)delete i.worn
  a.pack!.items.push({...newGoods("巨锤","裂岩锤"),worn:"主手",enchant:"霜纹",desc:"霜纹 · 命中生物附加 1d4 寒冷。"},newGoods("短剑"),newGoods("匕首"))
  c.pack!.items.push({...newGoods("短剑","余烬短剑"),enchant:"余烬"},newGoods("匕首"))
  b.pack!.items.unshift(newGoods("灯油（1 瓶）","灯油（1 瓶）",3))
  g.scene.zones=[{id:"oil1",x:17,y:15,kind:"oil",until:100},{id:"oil2",x:18,y:16,kind:"oil",until:100}]
  for(const [device,name,x,y,text] of [
    ["cord","悬石吊索",17,14,"射断绳索，巨石砸向正下方一格。"],
    ["wall","中空石墙",13,13,"钝击、力场、雷鸣造成双倍伤害。"],
    ["rune","咏唱符文",11,14,"踏入时触发。沉默区域内暂时失效。"]
  ] as const){
    g.scene.items=g.scene.items.filter(o=>o.x!==x||o.y!==y)
    g.scene.items.push({id:device,device,kind:device==="rune"?"trap":"prop",name,x,y,text,revealed:true,dc:13,damage:6,used:false,unlock:false,secret:""})
  }
  note(g,"story","无声渡口 · 桥面有油光。蕾娜可以射断吊索，凯恩能砸碎石墙，阿玛拉准备了沉默术。")
  return g
}


export function midnight(){
  const g=fresh(true,"午夜当铺")
  g.scene.fog=false;g.scene.sky="night"
  g.world={tick:9590,food:true,water:false,cycle:true}
  g.log=[]
  const [a,b,c,d,h,w]=g.units
  Object.assign(a,{x:15,y:15,hp:10})
  Object.assign(b,{x:13,y:14})
  Object.assign(c,{x:13,y:16})
  Object.assign(d,{x:15,y:13})
  Object.assign(h,{x:19,y:14})
  Object.assign(w,{x:19,y:16})
  const ghost=unit(4,17,15,"ferryman","DM","无名摆渡人")
  ghost.hp=0
  ghost.epitaph="桥南的箱子里，是我最后的船票。记得在钟响前回来。"
  g.units.push(ghost)
  stock(g)
  function fit(u:typeof a,ids:number[]){
    for(const n of ids){
      const v=preset(n)
      if(v.bind)v.bound=true
      switchGear(u.pack!,v)
      u.pack!.items.push(v)
    }
    u.pack!.gold=9
  }
  fit(a,[12,0,2,3])
  fit(b,[5,9])
  fit(c,[1,4,6,7])
  fit(d,[8,10,11])
  g.scene.items=g.scene.items.filter(i=>i.x!==17||i.y!==16)
  g.scene.items.push({id:"last-boat",kind:"chest",x:17,y:16,concealed:true,name:"摆渡人的船票匣",text:"箱底有一封未寄出的信。",used:false,dc:10,damage:0,unlock:false,secret:"听过遗言才能看到这只箱子。"})
  ;(g.store!.chests??={})["forest/last-boat"]={gold:7,items:[preset(11)]}
  g.scene.zones=[{id:"lantern-oil",kind:"oil",x:18,y:15,until:9690}]
  note(g,"story","午夜当铺 · 渡口没有船，只有摆渡人的遗体。选蕾娜，用渡鸦遗嘱听一听。")
  return g
}
