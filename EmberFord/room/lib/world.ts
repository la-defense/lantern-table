import {passing,replenish} from "./forge"
import {mitigate} from './arsenal'
import {turnEnd,release} from './combat'
import {type Game,type Unit,type Cmd,type Pos,dist,profile,requireThat as need,note,roll,mod,checkDice} from './game'
import {type Goods,type Pack,newGoods,titleOf,unitWeight} from './gear'
import {contents} from './kits'
import {take,put} from './inventory'
import {clearLine,pass,solid,vision,type Item} from './scene'
import {has,heal,hurt,ac,sameSide,saving,flash,walk,getUp} from './combat'
import {restore,role} from './hero'
import {idx,pos,valid} from './grid'
import {handle} from './requests'

export type World={tick:number,food:boolean,water:boolean,cycle:boolean}
export type Zone=Pos & {id:string,kind:string,until?:number,ex?:number,ey?:number}
export const state=(g:Game)=>g.world??={tick:0,food:true,water:false,cycle:true}
const now=(g:Game)=>state(g).tick
const day=(g:Game)=>Math.floor(now(g)/14400)+1
const zones=(g:Game)=>g.scene.zones??=[]
const zone=(g:Game,p:Pos,k:string)=>zones(g).find(z=>!dist(z,p)&&z.kind===k)
const erase=(g:Game,z:Zone)=>{g.scene.zones=zones(g).filter(t=>t!==z)}
const create=(g:Game,p:Pos,kind:string,duration=0)=>{
  need(zones(g).length<250,'请先清理地面')
  const z:Zone={x:p.x,y:p.y,kind,id:crypto.randomUUID()}
  if(duration)z.until=now(g)+duration
  zones(g).push(z)
  return z
}
function timeLight(g:Game){
  const h=(8+now(g)/600)%24
  if(state(g).cycle&&g.scene.sky!=='rain')g.scene.sky=h>=6&&h<18?'day':'night'
}
export function advance(g:Game,beats:number,rest=false){
  if(!rest&&now(g)%14400+beats>=14400){
    for(const t of g.units.filter(t=>t.k<4&&t.hp)){
      const food=provision(g,t,"food"),water=provision(g,t,"water")
      t.hungry=[food==="缺少"?"缺粮":"",water==="缺少"?"缺水":""].filter(Boolean).join("、")
      note(g,"system",t.name+" 日结 · 口粮 "+food+" / 饮水 "+water)
    }
  }
  if(!g.round)for(const u of g.units){
    u.reacted=u.shield=false
    if(u.focus&&(u.focus.left-=beats)<=0)release(g,u)
    if(beats===1)turnEnd(g,u)
  }
  const old=Math.floor(now(g)/600)
  state(g).tick+=beats
  passing(g,now(g)-beats,now(g))
  if(old!==Math.floor(now(g)/600))timeLight(g)
  for(const s of [g.scene,g.vault?.scene])if(s?.zones)s.zones=s.zones.filter(z=>!z.until||z.until>now(g))
  for(const u of g.units)if(u.torch&&u.torch<=now(g)){
    delete u.torch
    note(g,'system',u.name+' 的火把燃尽了')
  }
}
export const names={food:'口粮（1 日）',water:'水袋（盛满）',empty:'空水袋',bed:'铺盖卷',rope:'麻绳（50 尺）',oil:'灯油（1 瓶）',ball:'滚珠袋（1,000 颗）',torch:'火把',tools:'盗贼工具',tinder:'火绒盒'}
export function tag(name:string){
  return Object.keys(names).find(k=>names[k as keyof typeof names]===name)||''
}
type Ref={b:Pack,v:Goods,i?:number}
function kind(r:Ref){
  if(r.i!==undefined)return tag(contents(r.v)?.[r.i]?.name||'')
  return tag(r.v.supply?.name||r.v.base)
}
function supply(b:Pack,k:string):Ref|undefined{
  for(const v of b.items){
    if(v.worn||v.bound||v.unknown||v.bind)continue
    if(kind({b,v})===k)return {b,v}
    const part=contents(v)?.find(p=>p.left&&tag(p.name)===k)
    if(part)return {b,v,i:part.index}
  }
}
function spend(r:Ref){
  const {b,v,i}=r
  const water=kind(r)==='water'
  if(i===undefined)take(b,v,1)
  else{
    const p=contents(v)?.[i]
    need(p&&p.left>0,'套组中该物品已用尽')
    if(v.qty>1){
      need(b.items.length<300,'行囊已满')
      b.items.push({...structuredClone(v),id:crypto.randomUUID(),qty:v.qty-1})
      v.qty=1
    }
    const count=((v.parts??={})[i]??={used:0,out:0})
    count.used++
  }
  if(water)put(b,newGoods(names.empty))
}
function provision(g:Game,u:Unit,k:'food'|'water'){
  if(!state(g)[k])return '免扣'
  if(u[k]===day(g))return '今日已用'
  const r=supply(u.pack!,k)||supply(g.store!,k)
  if(!r)return '缺少'
  const src=(r.b===g.store?'仓库':'随身')+(r.i===undefined?'':'·'+r.v.base.replace('套组',''))
  spend(r)
  u[k]=day(g)
  return src
}
export function camp(g:Game,commit=false){
  if(!commit)g=structuredClone(g)
  const rows=[]
  for(const u of g.units.filter(t=>t.k<4)){
    const ok=!!u.hp&&!u.death?.dead
    const food=ok?provision(g,u,'food'):'—'
    const water=ok?provision(g,u,'water'):'—'
    const bed=!!supply(u.pack!,'bed')
    const full=ok&&food!=='缺少'&&water!=='缺少'
    rows.push({id:u.id,name:u.name,food,water,bed,full,ok})
    if(commit&&ok){
      if(full){
        u.hp=profile(u).hp
        u.breathUsed=false
        restore(u)
        for(const v of u.pack!.items)if(v.max&&!v.magic)v.charges=v.max
        replenish(u,0);replenish(u,1)
        delete u.hungry
      }else{
        u.hungry=[food==='缺少'?'缺粮':'',water==='缺少'?'缺水':''].filter(Boolean).join('、')
        if(bed&&u.hp<profile(u).hp-1)heal(u,1)
      }
      note(g,'system',u.name+' · 口粮 '+food+' / 饮水 '+water+' · '+(full?'完全恢复':u.hungry+'，未完全恢复'))
    }
  }
  if(commit){
    need(rows.some(r=>r.ok),'没有可休息的冒险者')
    const before=day(g)
    advance(g,Math.max(4800,14400-now(g)%14400),true)
    note(g,'story','第 '+before+' 日扎营结束 · '+rows.filter(r=>r.full).length+' 人完全恢复，'+rows.filter(r=>r.ok&&!r.full).length+' 人缺补给')
  }
  return rows
}
export function shortBed(g:Game,u:Unit){
  if(u.hp&&u.bedDay!==day(g)&&supply(u.pack!,'bed')&&u.hp<profile(u).hp){
    u.bedDay=day(g)
    note(g,'system',u.name+' 使用铺盖卷短休 · 恢复 '+heal(u,2)+' HP')
  }
}
export function lightOil(g:Game,p:Pos){
  const oil=zone(g,p,'oil')
  if(!oil)return false
  erase(g,oil)
  const spill=zone(g,p,'potion')
  if(spill)erase(g,spill)
  const fire=zone(g,p,'fire')||create(g,p,'fire',3)
  fire.until=now(g)+3
  note(g,'combat','灯油燃起 · 持续 3 轮')
  for(const t of g.units)if(!dist(t,p))burn(g,t)
  return true
}
function burn(g:Game,u:Unit){
  if(u.burnAt===now(g))return
  const n=mitigate(g,u,roll(4),"火焰")
  u.burnAt=now(g)
  hurt(g,u,n)
  note(g,'combat',u.name+' 在火中受到 '+n+' 点伤害')
}
export function hazard(g:Game,u:Unit,p:Pos,enter=true){
  if(zone(g,p,'fire'))burn(g,u)
  if(!u.hp)return true
  if(enter&&zone(g,p,'ball')&&!has(g,u,'倒地')&&!saving(g,u,1,10,'地面滚珠')){
    ;(u.conditions??=[]).push('倒地')
    note(g,'combat',u.name+' 滑倒并停止移动')
    return true
  }
  return false
}
function scatter(g:Game,p:Pos,k:string){
  if(k==='oil'){
    if(!zone(g,p,'oil'))create(g,p,'oil',100)
    if(zone(g,p,'fire')||g.scene.items.some(o=>o.kind==='light'&&o.bright&&!dist(o,p)))lightOil(g,p)
  }else if(k==='ball'){
    for(const x of [p.x,p.x+1])for(const y of [p.y,p.y+1]){
      const t={x,y}
      if(pass(g.scene,t)&&!solid(g.scene,t)&&clearLine(g.scene,p,t)&&!zone(g,t,'ball'))create(g,t,'ball')
    }
  }else if(k==='potion'&&!zone(g,p,'fire'))create(g,p,k,10)
}
export function thrown(g:Game,u:Unit,v:Goods,p:Pos,c:Cmd){
  const t=g.units.find(a=>a!==u&&!dist(a,p)&&a.hp)
  const k=tag(v.supply?.name||v.base),glass=v.base==='治疗药水'||k==='oil'
  let result=''
  if(t){
    need(!sameSide(u,t)||c.confirm===t.id,'请确认投向同伴')
    const stats=profile(u).stats
    const die=checkDice(u,has(g,u,'中毒')||has(g,u,'失明')?-1:0).value
    const bonus=mod(stats[0]),hit=die===20||(die!==1&&die+bonus>=ac(g,t))
    const mass=unitWeight(v)*v.qty
    const soft=['food','rope','bed','empty'].includes(k)||['披风','纸张','毛毯','羊皮纸'].includes(v.supply?.name||v.base)
    const n=hit&&!soft&&mass>=.25?mitigate(g,t,glass?1:Math.max(1,roll(mass>=5?6:4)+(mass>=2?bonus:0)),"钝击"):0
    if(n)hurt(g,t,n)
    result=' · '+t.name+' '+(die+bonus)+' 对 AC '+ac(g,t)+(hit?' 命中，'+n+' 点冲击伤害':' 未命中')
  }
  const landed={x:p.x,y:p.y}
  if(glass){
    const potion=v.base==='治疗药水'
    scatter(g,p,potion?'potion':'oil')
    result+=potion?(zone(g,p,'potion')?' · 碎裂，药液需俯身饮用':' · 药液蒸发'):' · 瓶碎，灯油洒落'
  }else g.store!.drops.push({...landed,map:g.scene.map,goods:v,origin:{x:u.x,y:u.y},flight:crypto.randomUUID()})
  flash(g,[idx(p)],titleOf(v),'sun',u,p,'投掷')
  note(g,'combat',u.name+' 投出 '+titleOf(v)+result)
}
function action(g:Game,u:Unit,c:Cmd){
  need(u.hp&&!has(g,u,'麻痹'),'角色无法行动')
  if(g.round){
    need(g.current===u.id&&g.turn===c.turn,'请在自己的回合使用')
    need(g.action,'动作已用')
    g.action=false
  }
}
function by(g:Game,u:Unit,p:Pos,range=5){
  need(valid(p)&&dist(u,p)<=range&&clearLine(g.scene,u,p)&&!g.scene.hidden.includes(idx(p)),'请先靠近目标并保持视线')
}
function tie(g:Game,u:Unit,p:Pos,r:Ref,c:Cmd){
  if(c.name==='bind'){
    by(g,u,p)
    const other=g.units.find(t=>!dist(t,p))
    need(other&&!other.tied,'请选择未被捆绑的角色')
    need(!sameSide(u,other)||c.confirm===other.id,'请确认捆绑友军')
    if(other!==u&&other.hp&&!has(g,other,'麻痹')&&saving(g,other,1,12,'躲避捆绑'))return
    spend(r)
    other.tied=true
    return note(g,'combat',u.name+' 用麻绳捆住了 '+other.name)
  }
  by(g,u,p,50)
  need(pass(g.scene,p)&&!solid(g.scene,p)&&dist(u,p)>0,'需要两个可站立的绳端')
  const z=create(g,u,'rope')
  z.ex=p.x;z.ey=p.y
  spend(r)
  note(g,'system',u.name+' 架设绳索 · 点击任一绳端攀越或回收')
}
function locks(g:Game,u:Unit,p:Pos){
  by(g,u,p)
  const o=g.scene.items.find(t=>!dist(t,p)&&!t.used&&['chest','trap'].includes(t.kind))
  const proficient=u.card?.tools.includes('盗贼工具')||role(u)===2
  const score=checkDice(u,0).value+mod(profile(u).stats[1])+(proficient?2:0)
  if(!o)return note(g,'system','没有发现可操作的锁或机关')
  const dc=o.dc||12
  o.revealed=true
  if(score>=dc){
    if(o.kind==='trap')o.used=true
    else o.locked=false
    g.scene.undo=[]
  }
  note(g,'roll',u.name+(proficient?' · 工具熟练 +2':'')+' · '+(o.kind==='trap'?'解除陷阱':'开锁')+' '+score+' / DC '+dc+(score>=dc?' 成功':' 失败'),u.name,score)
}
export function perform(g:Game,u:Unit,r:Ref,c:Cmd){
  const k=kind(r)
  const p={x:c.x??u.x,y:c.y??u.y}
  const log=(s:string)=>note(g,'system',u.name+' · '+s)
  if(k==='tools')return locks(g,u,p)
  if(k==='rope')return tie(g,u,p,r,c)
  if(k==='bed')return log('铺盖卷随身携带，扎营时自动使用')
  if(k==='empty'){
    by(g,u,p)
    const tap=g.scene.items.find(o=>!dist(o,p)&&/水井|泉水|水桶|水源|水池/.test(o.name))
    need(tap,'请在水井、水源或水桶旁补充')
    spend(r);put(r.b,newGoods(names.water));return log('水袋已装满')
  }
  if(k==='tinder'||c.name==='ignite'){
    need(k==='tinder'||(u.torch??0)>now(g),'需要燃着的火把或火绒盒')
    by(g,u,p)
    need(lightOil(g,p),'此处没有可点燃的灯油')
    return
  }
  if(k==='water'&&c.name==='pour'){
    by(g,u,p)
    const fire=zone(g,p,'fire')
    if(fire)erase(g,fire)
    const light=g.scene.items.find(o=>o.kind==='light'&&!dist(o,p))
    if(light){light.bright=false;light.extinguished=true;g.scene.undo=[]}
    spend(r)
    return log(fire||light?'浇灭火焰，留下空水袋':'洒出清水，留下空水袋')
  }
  if(k==='torch'){
    need((u.torch??0)<=now(g),'已经举着点燃的火把')
    u.torch=now(g)+600
    spend(r)
    return log('点亮火把 · 可燃烧 60 分钟')
  }
  if(k==='oil'||k==='ball'){
    by(g,u,p)
    need(pass(g.scene,p)&&!solid(g.scene,p),'请选择地面')
    scatter(g,p,k);spend(r)
    return log(k==='oil'?'泼洒灯油':'铺开滚珠 · 10 尺方形区域')
  }
  if(k==='food'||k==='water'){
    u[k]=day(g)
    spend(r)
    return log(k==='food'?'吃下一日口粮':'喝水，留下空水袋')
  }
  throw Error('请选择其他用途并提交主持人')
}

export function field(g:Game,who:string,c:Cmd,u?:Unit){
  const w=state(g),name=c.name,dm=who==='DM'
  if(name==='clock'||name==='rule'){
    need(dm&&!g.round,'仅主持人在探索时可调整')
    if(name==='clock'){
      need([10,60,360].includes(c.value!),'请选择经过时间')
      advance(g,c.value!*10)
      return note(g,'system','时间过去 '+c.value+' 分钟')
    }
    need(c.text==='water'||c.text==='food'||c.text==='cycle','请选择生存规则')
    w[c.text]=!w[c.text]
    if(c.text==='cycle'&&w.cycle)timeLight(g)
    return note(g,'system','主持人已调整扎营规则')
  }
  need(u&&u.pack&&(dm||u.owner===who),'请选择自己的角色')
  const p={x:c.x!,y:c.y!}
  if(name==='other'){
    const v=u.pack.items.find(t=>t.id===c.order?.key)
    const o=g.scene.items.find(t=>t.id===c.target)
    const label=v?titleOf(v):o?.name
    need(label&&c.text?.trim()&&(dm||!o||(!o.concealed&&vision(g).includes(idx(o)))),'请描述具体用途')
    return handle(g,who,{op:'declare',id:u.id,text:'「'+label+'」'+c.text.trim()})
  }
  if(name==='stand'||name==='prone'){
    need(u.hp&&!has(g,u,'麻痹')&&(!g.round||(g.turn===c.turn&&g.current===u.id)),'当前无法改变姿态')
    if(name==='stand')return getUp(g,u)
    if(!has(g,u,'倒地'))(u.conditions??=[]).push('倒地')
    return note(g,'system',u.name+' 主动俯卧')
  }
  action(g,u,c)
  if(name==='untie'){
    const t=g.units.find(t=>t.id===c.target)
    need(t?.tied,'目标未被束缚')
    by(g,u,t)
    if(t===u&&!saving(g,u,profile(u).stats[0]>=profile(u).stats[1]?0:1,12,'挣脱绳索'))return
    delete t.tied
    put(u.pack,newGoods(names.rope))
    return note(g,'system',u.name+' 解开了绳索')
  }
  if(name==='ignite'&&!c.order?.key){
    by(g,u,p)
    need((u.torch??0)>now(g),'先点亮火把或使用火绒盒')
    need(lightOil(g,p),'此处没有灯油')
    return
  }
  if(name==='use'||name==='pour'||name==='bind'||name==='ignite'){
    const v=u.pack.items.find(t=>t.id===c.order?.key),i=c.order?.index
    need(v&&!v.unknown&&(!v.bind||v.bound),'找不到可用物品')
    if(i!==undefined)need(Number.isInteger(i)&&i>=0&&contents(v)?.[i]?.left,'套组中没有此物品')
    return perform(g,u,{v,b:u.pack,i},c)
  }
  if(['sip','cross','recover','sweep'].includes(name!)){
    const z=zones(g).find(t=>t.id===c.target)
    need(z,'地面状态已变化')
    if(name==='sip'){
      need(z.kind==='potion','不是药液')
      by(g,u,z)
      if(!has(g,u,'倒地'))(u.conditions??=[]).push('倒地')
      const restored=heal(u,roll(4)+roll(4)+2)
      erase(g,z)
      flash(g,[idx(u)],'饮下药液','heal',u,u,'治愈')
      return note(g,'combat',u.name+' 俯卧饮用药液 · 恢复 '+restored+' HP，仍处于倒地姿态')
    }
    if(name==='sweep'){
      by(g,u,z)
      need(z.kind==='ball','地上没有滚珠')
      erase(g,z)
      return note(g,'system',u.name+' 扫开一格滚珠')
    }
    need(z.kind==='rope','未找到绳索')
    const end={x:z.ex!,y:z.ey!}
    const nearSide=dist(u,z)<=dist(u,end)?z:end
    by(g,u,nearSide)
    if(name==='recover'){
      put(u.pack,newGoods(names.rope));erase(g,z)
      return note(g,'system',u.name+' 收回了麻绳')
    }
    const dest=nearSide===z?end:z
    need(!u.tied&&profile(u).speed>0&&!dist(u,nearSide),'请移动至绳端并解除束缚')
    need(pass(g.scene,dest)&&!solid(g.scene,dest)&&clearLine(g.scene,u,dest)&&!g.units.some(t=>!dist(t,dest)),'绳端被占用或路线被阻断')
    need(!g.round||g.move>=(has(g,u,'倒地')?10:5),'至少需要 5 尺移动')
    walk(g,u,{path:[idx(dest)],ignored:[]})
    return note(g,'system',u.name+' 尝试借绳攀越')
  }
  if(name==='search'){
    g.scene.undo=[]
    let n=0
    const score=checkDice(u,0).value+mod(profile(u).stats[4])
    for(const o of g.scene.items)if(((o.kind==='trap'&&!o.used&&!o.revealed)||o.concealed)&&dist(o,u)<=10&&clearLine(g.scene,u,o)&&score>=(o.dc||12)){
      o.revealed=true;delete o.concealed;n++
    }
    return note(g,'roll',u.name+' 近处搜索 '+score+' · 发现 '+n+' 处',u.name,score)
  }
  const o=g.scene.items.find(t=>t.id===c.target)
  need(o&&['chest','prop'].includes(o.kind)&&(dm||(!o.concealed&&vision(g).includes(idx(o)))),'请选可操作的容器或陈设')
  by(g,u,o)
  need(!o.device||name==="hide","这是固定机关，使用攻击或法术破坏，或交给主持人裁定")
  g.scene.undo=[]
  if(name==='push'){
    need(valid(p)&&pass(g.scene,p)&&dist(o,p)===5&&!solid(g.scene,p)&&clearLine(g.scene,o,p)&&!g.units.some(t=>!dist(t,p)),'请选物件相邻的空地')
    if(o.fixed&&profile(u).stats[0]<12)need(dm,'重物需要同伴帮助，可通过其他用途声明')
    o.fixed=false;Object.assign(o,p)
    return note(g,'system',u.name+' 搬动了 '+o.name)
  }
  if(name==='hide'){
    o.concealed=!o.concealed
    return note(g,'system',u.name+' 改变了陈设的藏匿状态')
  }
  if(name==='take'){
    need(o.kind==='prop','宝箱请使用搬动，或交给 DM 裁定')
    const v=newGoods('杂物',o.name)
    v.desc=o.text;v.custom=true;v.secret=o.secret
    put(u.pack,v)
    g.scene.items=g.scene.items.filter(x=>x!==o)
    return note(g,'system',u.name+' 收起了 '+o.name)
  }
  need(name==='break','未知互动')
  const score=checkDice(u,0).value+mod(profile(u).stats[0])
  if(score<(o.dc||12))return note(g,'roll',u.name+' 破坏检定 '+score+' 未通过')
  if(o.kind==='chest'){
    o.locked=false;o.name=o.name.replace(/^破损的/,'');o.name='破损的'+o.name
  }else g.scene.items=g.scene.items.filter(x=>x!==o)
  note(g,'system',u.name+' 破坏了 '+o.name)
}


