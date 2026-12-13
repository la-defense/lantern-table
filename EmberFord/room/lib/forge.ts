// Magic workshop. Only declarative recipes cross the network.
import {type Game,type Unit,type Pos,type Cmd,profile,roll,note,requireThat as need,dist} from "./game"
import {type Goods,type Order,catalog,def,worn,newGoods,switchGear} from "./gear"
import {idx,pos,valid} from "./grid"
import {clearLine,pass,solid,vision,step} from "./scene"
import {targetable,heal,hurt,flash,has,saving,sameSide} from "./combat"
import {advance,lightOil,hazard} from "./world"
import {mitigate} from "./arsenal"
import {slots} from "./hero"

export const effects=[
  {key:"viper",name:"灵蛇出匣",icon:"viper",tone:"venom",range:30,desc:"向 30 尺内的生物放出灵蛇，咬击造成 1d# 毒素伤害。体质豁免 DC 13，成功减半，失败中毒 3 轮，攻击与属性检定劣势。"},
  {key:"anchor",name:"时光锚",icon:"hour",tone:"gold",range:0,desc:"初次记住所在格与生命。10 轮内再用一次免费回到原格，生命至少恢复至记录值。物品与法术位不回溯。"},
  {key:"echo",name:"亡者耳语",icon:"echo",tone:"lilac",range:30,desc:"选择倒下的敌人或死者，听取遗言，揭开遗体周围 20 尺内的暗藏物、陷阱与隐形者。"},
  {key:"swap",name:"移形换影",icon:"mirror",tone:"sky",range:30,desc:"与目标交换位置。敌人可做魅力豁免 DC 13。双方都会触发落点的地面效果。"},
  {key:"rain",name:"逆流雨",icon:"rain",tone:"ice",range:30,radius:2,desc:"在半径 10 尺内浇灭火焰、冲走灯油，并为所有生物恢复 1d# 生命，敌人也能受益。"},
  {key:"blink",name:"折叠小径",icon:"portal",tone:"violet",range:30,desc:"瞬移至可见空地，不引发借机攻击。落点的机关与火焰仍会生效。"},
  {key:"flare",name:"落日碎片",icon:"nova",tone:"fire",range:40,radius:1,desc:"半径 5 尺内造成 2d# 火焰伤害，敏捷豁免 DC 13 成功减半。点燃命中区域的灯油。"},
  {key:"heal",name:"饮露",icon:"bloom",tone:"life",range:0,auto:true,desc:"自身恢复 1d# 生命。满血时保留充能。"},
  {key:"ward",name:"月壳",icon:"shell",tone:"ice",range:0,auto:true,desc:"获得 1d# + 2 点临时护盾，持续 10 轮，取较高值。受伤后触发时防护下一击。"},
  {key:"seek",name:"照见",icon:"eye",tone:"sun",range:0,auto:true,desc:"揭开自身周围 15 尺内的暗藏物、未触发陷阱与隐形者，不能穿墙。"},
  {key:"slot",name:"偷来的清晨",icon:"moon",tone:"lilac",range:0,auto:true,desc:"恢复一个已用的一环法术位。若没有空缺则保留充能。"},
  {key:"oath",name:"不坠之约",icon:"oath",tone:"rose",range:0,desc:"即将被伤害击倒时，改为保留 1 点生命。自动触发，不占动作。"},
  {key:"tale",name:"自由叙事",icon:"quill",tone:"gold",range:60,auto:true,desc:"在战报中写入自定义效果，具体结果由 DM 裁定。主动时可点选位置，被动时记录自身位置。"}
]
export const triggers=["主动 · 动作","主动 · 附赠","命中后","受伤后","施法后","回合开始","致命伤"]
export const prices=["无代价","失去 2 HP","支付 1 金币","午夜诅咒"]
export const cycles=["完整长休","短休或完整长休","黎明","仅 DM 补充"]
export const dice=[4,6,8,10,12]
export type Magic={effect:string,when:number,price:number,reset:number,die:number}
export type Mark=Pos & {map:string,hp:number,until:number,owner:string}
export type Blueprint={base:string,name:string,desc:string,secret:string,rarity:string,bonus:number,charges:number,bind:boolean,unknown:boolean,magic:Magic}
const recipe=(name:string,base:string,desc:string,effect:string,charges:number,when=0,price=0,reset=0,die=6,bind=true):Blueprint=>({
  name,base,desc,magic:{effect,when,price,reset,die},charges,bind,bonus:0,secret:"",rarity:"珍稀",unknown:false
})
export const designs=[
  recipe("回潮怀表","护符","表针只往回走。它记得你站在哪里，却记不住你花过的钱。","anchor",2,1,0,1),
  recipe("渡鸦遗嘱","戒指","它借你的耳朵听死者说话。午夜，死者借走你的一次心跳。","echo",3,0,3,2),
  recipe("偷影戏衣","披风","谢幕时，台上的人发现自己坐在观众席里。","swap",3,1,2,1,6,false),
  recipe("井底的天空","头盔","翻转这口井，一小块天空便落在你指的地方。","rain",2,0,0,2,6,false),
  recipe("折页旅靴","靴子","两页路书之间，夹着一条没有人走过的捷径。","blink",3,1,0,1,6,false),
  recipe("瓶中黄昏","奥术法器","拧开瓶塞，放出被偷走的最后一缕日光。","flare",3,0,1,2,8),
  recipe("饮露蔷薇","短剑","每次命中，剑柄上就会开一朵小花。","heal",4,2,0,0,4),
  recipe("第二层月亮","披风","第一击惊醒它，第二击才会遇到它。","ward",3,3,0,1),
  recipe("守夜人的第三眼","头盔","每当先攻轮到你，镜片就会眨眼。","seek",5,5,0,1,6,false),
  recipe("明日借据","戒指","每当你施法，账簿会向明天赊来一个一环法术位。","slot",2,4,2,2),
  recipe("最后一根火柴","护符","火柴燃尽的那一刻，死亡认错了人。","oath",1,6,0,3),
  recipe("未寄出的信","戒指","把一句话交给十年前的自己。由主持人描述现实中改变的一处小细节。","tale",1,0,0,3,6,false),
  recipe("碧鳞之吻","戒指","它盘在无名指上，闭眼时看起来只是一颗绿宝石。","viper",4,1,0,1,4)
]
export const forgeTable={effects,triggers,prices,cycles,dice,designs:[designs[12],...designs.slice(0,12)]}
const spec=(m:Magic)=>effects.find(e=>e.key===m.effect)!
const clock=(g:Game)=>g.world?.tick||0
export function validateMagic(base:string,charges:number,m:Magic):Magic{
  const e=m&&spec(m)
  need(catalog[base]?.slot&&base!=="飞镖"&&charges>=1&&charges<=12,"请选择可穿戴原型和 1–12 次充能")
  need(e&&[m.when,m.price,m.reset].every(Number.isInteger)&&triggers[m.when]&&prices[m.price]&&cycles[m.reset]&&dice.includes(m.die),"无效的魔法配方")
  need(e.key==="oath"?m.when===6&&m.price!==1:m.when<2||m.when<6&&e.auto,"效果与触发方式或代价不相容")
  return {effect:e.key,when:m.when,price:m.price,reset:m.reset,die:m.die}
}
export function craft(g:Game,v:Goods,o:Order,u?:Unit){
  if(!o.magic)return
  v.magic=validateMagic(v.base,v.max!,o.magic)
  need(v.magic.effect!=="tale"||!!v.desc,"自由叙事需要填写效果")
  if(o.archive){
    const shelf=g.patterns??=[]
    const item={base:v.base,name:v.name,desc:v.desc||"",secret:v.secret||"",bonus:v.bonus||0,rarity:v.rarity||"珍稀",bind:!!v.bind,unknown:!!v.unknown,charges:v.max!,magic:v.magic}
    if(!shelf.some(p=>JSON.stringify(p)===JSON.stringify(item))){
      need(shelf.length<40,"此房间已有 40 张图纸，取消留存即可继续发放")
      shelf.unshift(item)
    }
  }
  if(o.ready){
    need(!g.round&&u?.pack&&u.k<4&&o.where==="hero"&&!v.unknown,"探索时可将已鉴定的遗物直接装给冒险者")
    need(!v.bind||u.pack.items.filter(i=>i.bound).length<3,"同调已满，请先解除一件或只放入行囊")
    if(v.bind)v.bound=true
    switchGear(u.pack,v)
    if(def(v).ac)u.armorOff=false
    delete u.combo
  }
  note(g,"system","工坊 · "+(v.unknown?"一件未鉴定的"+v.base:"「"+v.name+"」")+(o.ready?" 已由 "+u!.name+" 佩戴":" 已铸成"))
}
export function preset(n:number){
  const d=structuredClone(designs[n])
  return {...newGoods(d.base),...d,custom:true,max:d.charges}
}
export function describeMagic(v:Goods){
  const m=v.magic!,e=spec(m)
  return triggers[m.when]+" · "+e.name+" · "+cycles[m.reset]+"补满\n"+e.desc.replaceAll("#",String(m.die))+
    (m.price?"\n代价 · "+(m.price===3?"午夜仍佩戴时失去 1d4 HP，至少保留 1 HP":prices[m.price]):"")
}
const equipped=(u:Unit,v:Goods)=>v.magic&&v.worn&&!v.unknown&&(!v.bind||v.bound)&&!(u.armorOff&&def(v).ac)
export function anchor(g:Game,u:Unit,v:Goods){
  const a=v.anchor
  return a&&a.owner===u.id&&a.map===g.scene.map&&a.until>clock(g)?a:null
}
function unavailable(g:Game,u:Unit,v:Goods){
  const m=v.magic!,a=anchor(g,u,v) 
  if(!equipped(u,v))return "需要佩戴、鉴定并满足同调要求"
  if(a)return ""
  if(!v.charges)return "充能耗尽 · "+cycles[m.reset]
  if(m.price===1&&u.hp<=2)return "生命不足以支付代价"
  if(m.price===2&&!u.pack!.gold)return "需要 1 金币"
  if(m.effect==="heal"&&u.hp>=profile(u).hp)return "生命已满"
  if(m.effect==="slot"&&u.slots>=slots(u)[0])return "没有可恢复的一环法术位"
  return ""
}
export function magicBar(g:Game,u:Unit){
  return (u.pack?.items||[]).filter(v=>equipped(u,v)&&v.magic!.when<2).map(v=>{
    const m=v.magic!,e=spec(m),a=anchor(g,u,v)
    const why=g.pending?"等待反应":!u.hp||has(g,u,"麻痹")?"当前无法行动":g.round&&u.id!==g.current?"等待回合":
      g.round&&!(m.when?g.bonus:g.action)?"本回合已用"+(m.when?"附赠":"动作"):unavailable(g,u,v)
    return {key:"forge-"+v.id,item:v.id,name:a?"回到锚点":v.name,mode:"invoke",icon:e.icon,tone:e.tone,cost:m.when?"附赠":"动作",
      ability:e.name,desc:(a?"余 "+(a.until-clock(g))+" 轮 · 记录生命 "+a.hp+" · 返程不再扣费\n":"")+describeMagic(v)+"\n"+v.desc,
      why,uses:v.charges,reach:e.range,effect:e.key,mark:a}
  })
}
function pay(g:Game,u:Unit,v:Goods){
  const m=v.magic!
  v.charges=v.charges!-1
  if(m.price===1)u.hp-=2
  if(m.price===2)u.pack!.gold--
  note(g,"combat",u.name+" · "+v.name+" · "+triggers[m.when]+" · 剩余 "+v.charges+"/"+v.max+([1,2].includes(m.price)?" · "+prices[m.price]:""))
}
function reveal(g:Game,p:Pos,range:number){
  const near=(q:Pos)=>dist(q,p)<=range&&clearLine(g.scene,p,q)&&!g.scene.hidden.includes(idx(q))
  const found:string[]=[]
  for(const o of g.scene.items)if(near(o)&&(o.concealed||o.kind==="trap"&&!o.used&&!o.revealed)){
    delete o.concealed;o.revealed=true;found.push(o.name)
  }
  for(const t of g.units)if(t.veiled&&near(t)){delete t.veiled;found.push(t.name)}
  if(found.length)g.scene.undo=[]
  return found.join("、")||"没有新的发现"
}
function self(g:Game,u:Unit,v:Goods,p:Pos=u){
  const m=v.magic!
  if(m.effect==="heal")return "恢复 "+heal(u,roll(m.die))+" HP"
  if(m.effect==="ward"){
    u.ward={hp:Math.max(u.ward?.hp||0,2+roll(m.die)),until:clock(g)+10}
    return "月壳 · 护盾 "+u.ward.hp
  }
  if(m.effect==="slot"){u.slots++;return "恢复一环法术位"}
  if(m.effect==="seek")return "照见 · "+reveal(g,u,15)
  return "("+p.x+", "+p.y+") · "+v.desc+" · 请主持人裁定"
}
export function pulse(g:Game,u:Unit,when:number){
  if(!u.hp)return
  for(const v of u.pack?.items||[]){
    if(v.magic?.when!==when||unavailable(g,u,v))continue
    pay(g,u,v)
    note(g,"combat",v.name+" · "+self(g,u,v),u.name)

  }
}
export function intercept(g:Game,u:Unit,n:number){
  if(u.ward&&u.ward.until>clock(g)){
    const absorbed=Math.min(u.ward.hp,n)
    n-=absorbed;u.ward.hp-=absorbed
    if(!u.ward.hp)delete u.ward
    note(g,"combat",u.name+" · 月壳吸收 "+absorbed+" 点伤害")
  }
  if(u.hp&&n>=u.hp){
    const v=u.pack?.items.find(i=>i.magic?.when===6&&!unavailable(g,u,i))
    if(v){
      pay(g,u,v)
      note(g,"combat",v.name+" 燃尽，"+u.name+" 保留 1 点生命")
      return u.hp-1
    }
  }
  return n
}
export function replenish(u:Unit,cycle:number){
  for(const v of u.pack?.items||[])if(v.magic&&v.magic.reset===cycle)v.charges=v.max
}
export function passing(g:Game,before:number,after:number){
  const crossed=(hour:number)=>Math.floor((before+(8-hour)*600)/14400)<Math.floor((after+(8-hour)*600)/14400)
  for(const u of g.units){
    if(u.venom&&u.venom<=after){ 
      delete u.venom
      note(g,"combat",u.name+" · 蛇毒消退")
    }
    if(u.ward&&u.ward.until<=after)delete u.ward
    if(crossed(0))for(const v of u.pack?.items||[])if(u.hp&&equipped(u,v)&&v.magic!.price===3){
      const drain=Math.min(u.hp-1,roll(4))
      u.hp-=drain
      note(g,"story","午夜 · "+v.name+" 收走 "+u.name+" 的 "+drain+" HP")
    }
    if(crossed(6))replenish(u,2)
    for(const v of u.pack?.items||[])if(v.anchor&&v.anchor.until<=after)delete v.anchor
  }
}

export function magicPreview(g:Game,u:Unit,v:Goods,p:Pos){
  const e=spec(v.magic!)
  need(valid(p)&&dist(u,p)<=e.range&&pass(g.scene,p)&&clearLine(g.scene,u,p),"请选择射程内视线畅通的地格")
  if(u.k<4&&g.scene.fog)need(vision(g).includes(idx(p)),"目的地不在队伍视野内")
  const cells:number[]=[],r=e.radius||0
  for(let dx=-r;dx<=r;dx++)for(let dy=-r;dy<=r;dy++){
    const q={x:p.x+dx,y:p.y+dy}
    if(pass(g.scene,q)&&Math.hypot(dx,dy)<=r+.49&&clearLine(g.scene,p,q))cells.push(idx(q))
  }
  const at=g.units.find(t=>!dist(t,p))
  if(e.key==="viper")need(at&&at.hp&&!at.veiled&&(!g.round||g.order.includes(at.id)),"请选择 30 尺内可见的清醒生物")
  if(e.key==="echo")need(at&&!at.hp&&(at.k>=4||at.death?.dead),"请选择一具敌方遗体或死亡角色")
  if(e.key==="blink")need(!at&&!solid(g.scene,p)&&!u.tied,"落点须为空地，且自身未受束缚")
  if(e.key==="swap")need(at&&at!==u&&at.hp&&!at.veiled&&!at.tied&&!u.tied&&!solid(g.scene,p)&&(!g.round||g.order.includes(at.id)),"请选择可见且未被捆绑的其他行动者")
  const targets=g.units.filter(t=>cells.includes(idx(t))&&(e.key==="echo"?t===at:targetable(t)&&(!g.round||g.order.includes(t.id))))
  const friends=targets.filter(t=>["flare","viper"].includes(e.key)?sameSide(u,t):e.key==="rain"?!sameSide(u,t):e.key==="swap"&&sameSide(u,t))
  const caution=!friends.length?"":e.key==="rain"?"雨水也会治疗敌方":e.key==="swap"?"交换同伴的位置":"可能伤及友方"
  return {cells,targets:targets.filter(t=>!t.veiled).map(t=>t.id),friends:friends.map(t=>t.id),caution,confirm:friends.map(t=>t.id).sort().join(",")}
}
function relocate(g:Game,u:Unit,p:Pos){
  u.x=p.x;u.y=p.y;u.trail=[idx(p)]
  if(!hazard(g,u,u))step(g,u,u)
}
export function invoke(g:Game,u:Unit,c:Cmd){
  const v=u.pack?.items.find(i=>i.id===c.order?.key)
  need(v&&v.magic&&v.magic.when<2,"找不到主动遗物")
  const m=v.magic,e=spec(m),a=anchor(g,u,v)
  const reason=unavailable(g,u,v)
  need(!reason,reason)
  need(!g.round||(m.when?g.bonus:g.action),"动作已经消耗")
  const from={x:u.x,y:u.y},p=e.range?{x:c.x!,y:c.y!}:from
  const preview=magicPreview(g,u,v,p)
  if(preview.confirm)need(c.confirm===preview.confirm,"请确认 · "+preview.caution)
  if(a)need(pass(g.scene,a)&&!solid(g.scene,a)&&!u.tied&&!g.units.some(t=>t!==u&&!dist(t,a)),"锚点已被占据或无法返回")
  if(g.round){if(m.when)g.bonus=false;else g.action=false}
  else advance(g,1)
  if(!a){
    const late=unavailable(g,u,v)
    need(!late,late)
    pay(g,u,v)
  }
  const t=g.units.find(t=>!dist(t,p))
  const targets=g.units.filter(t=>preview.cells.includes(idx(t))&&targetable(t)&&(!g.round||g.order.includes(t.id)))
  let result=""
  switch(e.key){
    case "viper":{
      const saved=saving(g,t!,2,13,"灵蛇咬击")
      const raw=roll(m.die)
      const n=mitigate(g,t!,saved?Math.floor(raw/2):raw,"毒素")
      hurt(g,t!,n)
      if(!saved&&t!.hp)t!.venom=clock(g)+3
      result="灵蛇咬击 · "+t!.name+" 受到 "+n+" 点毒素伤害"+(saved?" · 豁免成功":t!.hp?" · 中毒 3 轮":" · 倒下")
      break
    }
    case "anchor":
      if(a){
        delete v.anchor
        const n=heal(u,Math.max(0,a.hp-u.hp))
        relocate(g,u,a)
        result="时光回流 · 返回原格，恢复 "+n+" HP"
      }else{
        v.anchor={...from,map:g.scene.map,hp:u.hp,owner:u.id,until:clock(g)+10}
        result="已记录 "+u.hp+" HP · 10 轮内再次使用可返回"
      }
      break
    case "echo":{
      const words=t!.epitaph||"我只记得，最后一阵风穿过了我的身体。"
      result=t!.name+"「"+words+"」 · "+reveal(g,p,20)
      break
    }
    case "blink":relocate(g,u,p);result="折叠小径 · 抵达落点";break
    case "swap":
      if(!sameSide(u,t!)&&saving(g,t!,5,13,"抵抗换影"))result=t!.name+" 挣脱了影子"
      else{
        relocate(g,t!,from);relocate(g,u,p)
        result="与 "+t!.name+" 交换位置"
      }
      break
    case "rain":{
      let n=0
      g.scene.zones=(g.scene.zones||[]).filter(z=>{
        if(preview.cells.includes(idx(z))&&["fire","oil"].includes(z.kind)){n++;return false}
        return true
      })
      const hp=roll(m.die)
      let total=0
      for(const t of targets)total+=heal(t,hp)
      result="洗去 "+n+" 处火油 · 共恢复 "+total+" HP"
      break
    }
    case "flare":{
      const total=roll(m.die)+roll(m.die)
      for(const t of targets){
        const n=mitigate(g,t,saving(g,t,1,13,"落日碎片")?Math.floor(total/2):total,"火焰")
        if(n)delete t.veiled
        hurt(g,t,n)
        note(g,"combat",t.name+" · 火焰 "+n)
      }
      for(const i of preview.cells)lightOil(g,pos(i))
      result="落日碎片 · 波及 "+targets.length+" 人"
      break
    }
    default:result=self(g,u,v,p)
  }
  flash(g,a?[idx(a)]:preview.cells,e.name,e.tone==="fire"?"fire":e.tone==="life"?"heal":["sky","ice"].includes(e.tone)?"ice":"arcane",from,a||p,e.icon)
  note(g,"combat",result,u.name)
}
