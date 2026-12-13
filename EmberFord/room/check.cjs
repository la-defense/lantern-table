const assert=require('node:assert/strict')
const {run}=require('./host.cjs')
const tables=run({op:'tables'})
let sum=0,bad=[],errors=new Set()
for(let job=0;job<12;job++){
 const g=run({native:true,op:'create'})
 for(let race=0;race<tables.races.length;race++){
 try{let p=run({op:'join',code:g.code,native:true,build:{job,race,name:'角色'+race}})
 assert(!p.game.vault)
 assert.equal(p.game.units.find(u=>u.owner===p.who).card.job,job)
 sum++
 }catch(e){bad.push([job,race]);errors.add(e.message)}
 }
}
console.log('builds',sum,bad.length,bad.slice(0,12),[...errors].slice(0,6))
let g=run({native:true,op:'pack'})
let act=(cmd,selected='a')=>g=run({native:true,op:'act',version:g.version,token:g.token,code:g.code,cmd,selected})
const unit=()=>g.game.units.find(u=>u.id==='a')
let kit=unit().pack.items.find(i=>i.partsList.length)
const item=kit.partsList.find(i=>i.use)
act({op:'bag',id:'a',order:{do:'use',key:kit.id,index:item.index}})
assert.equal(unit().pack.items.find(i=>i.id===kit.id).partsList[item.index].used,1)
const thing=unit().pack.items.find(i=>!i.worn&&i.reach)
act({op:'bag',id:'a',x:15,y:14,order:{do:'throw',key:thing.id}})
console.log('throw',g.game.store.drops.length)
let p=run({op:'join',code:g.code,native:true,build:{job:1,name:'西风'}})
assert.throws(()=>run({op:'act',token:p.token,code:g.code,cmd:{op:'hp',id:'a',value:0}}))
assert.throws(()=>run({op:'act',token:p.token,code:g.code,cmd:{op:'move',id:'a',x:15,y:16}}))
assert.throws(()=>run({op:'act',token:p.token,code:g.code,cmd:{op:'brush',text:'erase',x:2,y:2,x2:4,y2:4}}))
console.log('PASS player ownership, DM commands, kit use and throw')