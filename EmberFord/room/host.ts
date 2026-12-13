import {state,camp,tag} from './lib/world'
import http from 'node:http'
import {readFileSync,existsSync,mkdirSync,writeFileSync,renameSync,statSync,createReadStream} from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {randomBytes,randomUUID} from 'node:crypto'
import {fresh,apply,recruit,add,profile,paths,abilities} from './lib/game'
import {swapTo,light,trained,armorIssue,ammo} from "./lib/gear"
import {catalog,stock,weight,def,unitWeight,titleOf} from './lib/gear'
import {playerView,upgrade,remember} from './lib/scene'
import {magicBar,magicPreview,forgeTable,describeMagic} from "./lib/forge"
import {midnight,trial,practice,packPractice} from './lib/practice'
import {jobs,races,backgrounds,sample,suggest,skills,alignments,langs,dragons,arcana,natureMagic,terrains,favored,peoples,stylesFor,spellSets,faceNames,faceIds,toolPools,fixedLanguages,granted,validate,stats as totals} from './lib/phb'
import {level,slots,role,skillBonus,saveBonus,spellbook} from './lib/hero'
import {ac,stateText,conditions,prepared} from './lib/combat'
import {barChoices,legalTarget} from './lib/hotbar'
import {library,rangePreview} from './lib/spells'
import {contents} from './lib/kits'
import {tossRange} from './lib/toss'
import {district} from './lib/terrain'
const port=Number(process.argv[2]||8776)
const dir=path.resolve(process.argv[3]||path.join(os.homedir(),'EmberFord-rooms'))
const www=path.resolve(process.argv[4]||path.join(__dirname,'..'))
const host='127.0.0.1'
const esc=(v,msg)=>{if(!v)throw Error(msg)}
const memo=new Map()
function load(code){
 esc(typeof code==='string'&&/^[A-Z2-9]{8}$/.test(code),'请输入 8 位房间码')
 if(memo.has(code))return memo.get(code)
 let f=path.join(dir,code+'.json')
 esc(existsSync(f),'这个服务中没有该房间')
 let row=JSON.parse(readFileSync(f,'utf8'))
 memo.set(code,row)
 return row
}
function save(r){
 const p=path.join(dir,r.code+'.json')
 mkdirSync(dir,{recursive:true})
 writeFileSync(p+'.tmp',JSON.stringify(r),{mode:0o600})
 renameSync(p+'.tmp',p)
 memo.set(r.code,r)
}
function unitData(g,u,who){
 let p=profile(u),allowed=who==='DM'||who===u.owner
 let toolbar=allowed?[...magicBar(g,u),...barChoices(g,u,who)]:[]
 let spells=library(u)
 let book=spellbook(u,p.stats)
 for(const ch of toolbar){
   const spell=spells.find(s=>s.name===ch.key)
   if(spell){ch.shape=spell.shape;ch.range=spell.range;ch.base=spell.base}
   if(ch.mode&&ch.mode!=="invoke")ch.legal=Object.fromEntries(g.units.map(t=>[t.id,legalTarget(g,u,t,ch.mode)]))
 }
 return {p,swap:allowed?swapTo(u)?.id:undefined,armor:armorIssue(u),ammo:allowed?ammo(u):undefined,ac:ac(g,u),lv:level(u),job:role(u),zone:district(g.scene.map,u),allowed,
  toolbar,book,spellList:spells,known:prepared(u),maximum:slots(u),state:stateText(g,u),
  skills:skills.map((_,i)=>skillBonus(u,i,p.stats)),saves:abilities.map((_,i)=>saveBonus(u,i,p.stats))}
}
function card(d){
 let c=sample(d.job)
 c={...c,...d}
 
 return suggest(c)
}
const tables={schema:7,forge:forgeTable,catalog,langs,dragons,arcana,natureMagic,terrains,favored,peoples,styles:jobs.map((_,i)=>stylesFor(i)),spellSets,faces:races.map((_,i)=>faceIds(i).map(k=>faceNames[k])),jobs,races,backgrounds,skills,abilities,conditions,alignments,templates:jobs.map((_,j)=>sample(j))}
function enrich(game,who,selected){
 let g=structuredClone(game)
 state(g)
 if(who==="DM"&&!g.round)g.camp=camp(g)
 const stats={}
 for(const u of g.units)stats[u.id]=unitData(g,u,who)
 const current=g.units.find(u=>u.id===g.current)
 const mine=g.units.find(u=>u.owner===who&&u.k<4)
 const active=g.units.find(u=>u.id===selected) || (who==='DM'?current:null)||mine||g.units[0]
 let dist={},prev={}
 if(active){
  const tree=new Map()
  if(stats[active.id].allowed){
   dist=Object.fromEntries(paths(g,active,tree))
   prev=Object.fromEntries(tree)
  }
  for(const b of [g.store,...g.units.map(u=>u.pack)]){
   if(!b?.items)continue
   b.load=weight(b)
   for(const v of b.items)Object.assign(v,{ability:v.magic?describeMagic(v):"",label:titleOf(v),light:light(v),proficient:!def(v).die||trained(active,v.base),tag:tag(v.supply?.name||v.base),partsList:(contents(v)||[]).map(p=>({...p,tag:tag(p.name)})),lbs:unitWeight(v),reach:tossRange(active,v,1),slot:def(v).slot||''})
  }
 }
 if(g.scene.undo)g.scene.undo=[]
 delete g.vault
 return {game:g,stats,active:active?.id||'',dist,prev}
}
function run(d){
 let {op,token,cmd}=d
 if(op==='tables')return tables
 if(op==='build'){
   const c=card(d.build)
   return {card:c,fixed:fixedLanguages(c),locked:granted(c),pools:toolPools(c),total:totals(c)}
 }
 if(op==='validate')return {card:validate(d.card)}
 const creating=["midnight",'trial','create','practice','pack','demo'].includes(op)
 let row,who
 if(creating){
  let code=Array.from(randomBytes(8),b=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b%32]).join('')
  token=randomUUID();who='DM'
  const game=op==="midnight"?midnight():op==='trial'?trial():op==='practice'?practice():op==='pack'?packPractice():fresh(op==='demo',d.title)
  stock(game)
  delete game.practice
  row={game,code,version:0,keys:{[token]:who}}
 }else{
  const original=load(d.code)
  who=Object.hasOwn(original.keys,token)?original.keys[token]:''
  if(op==='join'){who=randomUUID();token=randomUUID()}
  esc(who,'房间身份已失效')
  if(op==='sync'&&d.version===original.version)return {version:original.version}
  if(op==='preview'){
   const g=who==='DM'?original.game:playerView(original.game,who)
   const u=g.units.find(u=>u.id===d.id)
   esc(u&&(who==='DM'||u.owner===who),'未选择自己的角色')
   if(d.item){
     const v=u.pack.items.find(i=>i.id===d.item)
     esc(v?.magic&&magicBar(g,u).some(c=>c.item===d.item&&!c.why),"遗物目前不可用")
     return magicPreview(g,u,v,d)
   }
   const s=library(u).find(s=>s.name===d.name)
   esc(s,'未找到该法术')
   let {cells,targets,error,friends,caution,confirm}=rangePreview(g,u,s,d)
   return {cells,targets:targets.map(t=>t.id),friends:friends.map(t=>t.id),error,caution,confirm}
  }
  row=structuredClone(original)
  upgrade(row.game);stock(row.game)
  if(op==='join'){
   if(d.build||d.card)recruit(row.game,d.build?card(d.build):d.card,who)
   else add(row.game,d.k,d.name,who)
   row.keys[token]=who
  }else if(op==='act'){
   if(d.native&&d.version!==row.version)throw Error('房间已有新动作，请同步后重试')
   if(cmd.op==='recruit'&&cmd.build)cmd.card=card(cmd.build)
   apply(row.game,who,cmd)
  }else esc(op==='sync','未知房间请求')
 }
 if(op!=='sync'){
  stock(row.game);remember(row.game)
  row.version++
  save(row)
 }
 const game=who==='DM'?row.game:playerView(row.game,who)
 return {code:row.code,version:row.version,who,token,...(d.native?enrich(game,who,d.selected):{game})}
}

const mime={wasm:'application/wasm',html:'text/html; charset=utf-8',js:'text/javascript',webp:'image/webp',png:'image/png',svg:'image/svg+xml',css:'text/css'}
function serve(req,res){
 const reply=(obj,status=200)=>{res.writeHead(status,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify(obj))}
 try{
  const url=new URL(req.url,'http://127.0.0.1')
  const key=url.pathname
  const h=req.headers.host
  esc(h===host+':'+port||h==='localhost:'+port,'仅允许本机访问')
  if(req.headers.origin)esc(req.headers.origin==='http://'+h,'仅允许同源请求')
  if(req.method==='POST'&&key==='/api/room'){
   esc(req.headers['content-type']?.startsWith('application/json'),'请使用 JSON')
   let data=''
   req.setEncoding('utf8')
   req.on('data',s=>{data+=s;if(data.length>24576)req.destroy()})
   req.on('end',()=>{
    try{
     const d=JSON.parse(data)
     reply(run(d))
    }catch(e){reply({error:e.message},400)}
   })
   return
  }
  if(key==='/ready')return reply({ember:7})
  let f
  if(key==='/'||/^\/index[.][a-z.\-]+$/.test(key))f=path.join(www,key==='/'?'index.html':key.slice(1))
  if(!f||!existsSync(f))return reply({error:'未找到资源'},404)
  res.writeHead(200,{'Content-Type':mime[f.split('.').pop()]||'application/octet-stream','Content-Length':statSync(f).size,'Cache-Control':'no-cache'})
  createReadStream(f).pipe(res)
 }catch(e){reply({error:e.message},400)}
}
if(require.main===module){
 const server=http.createServer(serve)
 server.on('error',e=>{if(e.code!=='EADDRINUSE')console.error(e.message);process.exit(1)})
 server.listen(port,host,()=>console.log('Ember Ford v0.7 on http://'+host+':'+port+'/'))
 if(process.argv[5])setInterval(()=>{try{process.kill(Number(process.argv[5]),0)}catch{process.exit(0)}},4000).unref()
}
export {run}




