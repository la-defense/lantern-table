import {pulse} from "./forge"
import {type Game,type Unit,type Cmd,type Pos,requireThat as need,mod,checkDice,dist,roll,note} from './game'
import {clearLine,pass,type Item} from './scene'
import {idx,valid,pos} from './grid'
import {flash,hurt,saving,targetable,strike,sameSide,has} from './combat'
import {typeOf,attackInfo,consume,mitigate,cannotCast,canOff} from './arsenal'
import {light,worn,armorIssue} from './gear'
import {advance,lightOil} from './world'

function breakable(o:Item){return ["prop","chest","light","trap"].includes(o.kind)&&!(o.kind==="trap"&&o.used)}
export function scenery(g:Game,p:Pos,type:string,amount:number){
  if(type==="火焰")lightOil(g,p)
  const o=g.scene.items.find(o=>idx(o)===idx(p)&&breakable(o))
  if(!o)return false
  const cord=o.device==="cord",wall=o.device==="wall"
  if(o.concealed){delete o.concealed;o.revealed=true}
  g.scene.undo=[]
  const weak=wall&&["钝击","力场","雷鸣"].includes(type)||cord&&["火焰","挥砍"].includes(type)
  const n=weak?amount*2:wall&&type==="穿刺"?Math.floor(amount/2):amount
  o.integrity=Math.max(0,(o.integrity??(wall?12:cord?2:6))-n)
  note(g,"combat",o.name+" · "+type+(weak?"弱点 ×2":"")+" · "+n+" 伤害 · 耐久 "+o.integrity)
  if(o.integrity)return true
  if(o.kind==="chest"){
    o.locked=false
    if(!o.name.startsWith("破损的"))o.name="破损的"+o.name
    return true
  }
  if(o.kind==="trap"){o.used=o.revealed=true;return true}
  g.scene.items=g.scene.items.filter(t=>t!==o)
  if(o.unlock)g.scene.hidden=[]
  if(cord){
    const drop={x:p.x,y:p.y+1}
    note(g,"combat","悬索断裂 · 巨石坠向南侧一格")
    for(const t of g.units)if(targetable(t)&&!dist(t,drop)){
      const n=roll(6)+roll(6)
      const hit=mitigate(g,t,saving(g,t,1,o.dc||12,"躲避落石")?Math.floor(n/2):n,"钝击")
      hurt(g,t,hit);note(g,"combat",t.name+" 受到 "+hit+" 点落石伤害")
    }
    if(valid(drop))flash(g,[idx(p),idx(drop)],"落石","fire",p,drop,"落石")
  }else note(g,"combat",o.name+" 被击碎"+(wall?" · 道路已打开":""))
  return true
}
export function falling(g:Game,u:Unit,cells:number[]){
  return g.units.filter(t=>sameSide(u,t)&&targetable(t)&&g.scene.items.some(i=>i.device==="cord"&&cells.includes(idx(i))&&idx(t)===idx(i)+48))
}
export function shoot(g:Game,u:Unit,c:Cmd){
  const kind=c.op,k=attackInfo(u,kind)
  const target=c.target?g.units.find(t=>t.id===c.target):undefined
  const p=c.x==null&&target?{x:target.x,y:target.y}:{x:c.x!,y:c.y!}
  need(valid(p)&&!g.scene.hidden.includes(idx(p))&&clearLine(g.scene,u,p),"射线受阻或位置无效")
  const t=g.units.find(t=>!dist(t,p)&&targetable(t))
  if(c.target)need(t===target&&!!target,"目标位置已改变")
  need(t!==u,"请瞄准其他格子")
  need(!t||!g.round||g.order.includes(t.id),"目标未加入先攻")
  need(dist(u,p)<=(k.range===80?320:k.range===150?600:k.range),"目标超出攻击范围")
  if(t&&sameSide(u,t))need(c.confirm===t.id,"请确认攻击友方")
  if(!t)for(const friend of falling(g,u,[idx(p)]))need(c.confirm===friend.id,"落石可能波及友方，请确认")
  if(["火焰箭","魔能爆"].includes(k.attack))need(!cannotCast(g,u),cannotCast(g,u))
  if(kind==="off")need(canOff(g,u),"需要本回合用轻型主手攻击并保留附赠动作")
  else need(!g.round||g.action,"本回合动作已用")
  if(!g.round){advance(g,1);delete g.sneak}
  else if(kind==="off"){g.bonus=false;delete u.combo}
  else {
    g.action=false
    if(kind==="attack"&&light(worn(u,"主手")))u.combo=g.turn
  }
  consume(g,u,k.attack)
  if(["火焰箭","魔能爆"].includes(k.attack))pulse(g,u,4)
  delete u.veiled
  if(t){
    strike(g,u,t,kind)
    if(k.attack==="火焰箭"&&g.fx?.label!=="未命中"&&!g.pending)lightOil(g,p)
    return
  }
  const o=g.scene.items.find(i=>idx(i)===idx(p)&&breakable(i))
  const type=typeOf(k.attack)
  const ac=o?.device==="cord"?11:o?.device==="wall"?10:10
  const r=checkDice(u,armorIssue(u)||has(g,u,"中毒")||has(g,u,"失明")||has(g,u,"倒地")||dist(u,p)>k.range?-1:0).value
  const hit=r===20||r!==1&&r+k.hit>=ac
  const label=o?(hit?"命中":"未命中"):"打空"
  flash(g,[idx(p)],label,o&&hit?"fire":"miss",u,p,k.attack)
  note(g,"combat",k.attack+" → "+(o?.name||"空地")+" · "+(o?(r+k.hit)+" / AC "+ac+" · ":"")+label,u.name)
  if(hit||!o){
    let n=k.plus
    if(k.die)for(let i=0;i<(["巨锤","巨剑"].includes(k.attack)?2:1)*(r===20?2:1);i++)n+=roll(k.die)
    scenery(g,p,type,Math.max(0,n))
  }
}

