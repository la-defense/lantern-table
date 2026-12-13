import {type Game,type Unit,type Pos,profile,note,mod,requireThat as need,roll} from './game'
import {def,worn,activeBonus,light,power,bow,ammo,armorIssue,newGoods,trained} from './gear'
import {style,spellbook} from './hero'
import {dragons} from './phb'

export function quiet(g:Game,p:Pos){
  return g.units.some(t=>{
    const f=t.focus
    return f?.name==="沉默术"&&f.map===g.scene.map&&Math.hypot(p.x-f.x!,p.y-f.y!)<=4
  })
}
export const cannotCast=(g:Game,u:Unit)=>armorIssue(u)?armorIssue(u)+"，不能施法":quiet(g,u)?"身处沉默区域，无法使用言语成分":u.rage?"狂暴中无法施法":""
export const typeOf=(name:string)=>name==="火焰箭"?"火焰":name==="魔能爆"?"力场":
  ["巨锤","硬头锤","长棍","徒手打击"].includes(name)?"钝击":
  ["巨剑","巨斧","手斧","弯刀","长剑"].includes(name)?"挥砍":"穿刺"
export function mitigate(g:Game,u:Unit,n:number,type:string){
  const race=u.card?.race??-1
  const immune=type==="雷鸣"&&quiet(g,u)
  const half=(u.rage&&["挥砍","穿刺","钝击"].includes(type))||
    (race===8&&dragons[u.card!.dragon].endsWith(type))||(race===13&&type==="火焰")||
    ([1,2,7].includes(race)&&type==="毒素")||
    u.pack?.items.some(v=>!(u.armorOff&&def(v).ac)&&({避火:"火焰",守雷:"雷鸣",护体:"钝击"} as Record<string,string>)[power(v)||""]===type)
  if(immune||half)note(g,"combat",u.name+" · "+type+(immune?"免疫":"抗性，伤害减半"))
  return immune?0:half?Math.floor(n/2):n
}
export function damage(g:Game,u:Unit,t:Unit,kind:string,n:number,name:string,crit:boolean){
  const type=typeOf(name),i=worn(u,kind==="off"?"副手":"主手")
  let total=mitigate(g,t,Math.max(0,n),type)
  let label=total+" "+type
  const effect=i?.base===name?power(i):""
  if(effect==="余烬"||effect==="霜纹"){
    const elem=effect==="余烬"?"火焰":"寒冷"
    const extra=mitigate(g,t,roll(4)+(crit?roll(4):0),elem)
    total+=extra;label+=" + "+extra+" "+elem
  }
  note(g,"combat",name+" · "+label,u.name)
  return total
}
export function attackInfo(u:Unit,kind:string){
  const k=profile(u)
  if(kind==="bolt"){
    const b=spellbook(u,k.stats)
    const name=b?.cantrip.split(" ").find(s=>["火焰箭","魔能爆"].includes(s))
    need(name&&b,"没有这项戏法")
    return {...k,attack:name,range:120,die:10,hit:b.hit,plus:0}
  }
  if(kind!=="off")return k
  const i=worn(u,"副手")
  need(i&&light(i)&&light(worn(u,"主手")),"双持需要两把轻型近战武器")
  const m=def(i),v=mod(m.fine?Math.max(k.stats[0],k.stats[1]):k.stats[0])
  return {...k,attack:i.base,range:5,die:m.die!,hit:v+(trained(u,i.base)?2:0)+activeBonus(i),plus:(style(u)==="双武器战斗"?v:Math.min(0,v))+activeBonus(i)}
}
export function canOff(g:Game,u:Unit){
  return !g.round||(u.combo===g.turn&&g.current===u.id&&g.bonus)
}
export function consume(g:Game,u:Unit,name:string){
  if(bow(name)){
    const b=u.pack!
    need(ammo(u),"箭矢已用尽，换武器或在探索时回收")
    const v=b.items.find(i=>i.base==="箭矢"&&!i.unknown&&(!i.bind||i.bound))!
    if(--v.qty===0)b.items=b.items.filter(i=>i!==v)
    b.spent=(b.spent||0)+1
    note(g,"combat","箭矢余 "+ammo(u),u.name)
  }else if(name==="飞镖"){
    const i=worn(u,"主手")!
    if(!--i.qty)u.pack!.items=u.pack!.items.filter(t=>t!==i)
  }
}
export function recover(g:Game,u:Unit){
  const b=u.pack!,n=Math.floor((b.spent||0)/2)
  need(!g.round&&n,"探索时每射出两支可回收一支")
  b.spent=0
  const v=b.items.find(i=>i.base==="箭矢"&&!i.custom)
  if(v)v.qty+=n
  else b.items.push(newGoods("箭矢","箭矢",n))
  note(g,"system",u.name+" 花一分钟回收 "+n+" 支箭")
}
