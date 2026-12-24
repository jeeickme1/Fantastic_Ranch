const vm = require('node:vm')
const fs = require('node:fs')
const assert = require('node:assert/strict')
vm.runInNewContext(
  fs.readFileSync('src/model.js', 'utf8') +
    `
let s=start()
s.money=10000
assert(!buy(s,true,5))
assert(buy(s,false,2)&&buy(s,true,7))
const initial = JSON.stringify(s)
assert(!buy(s,true,5)&&!buy(s,true,6))
assert.equal(JSON.stringify(s),initial)
assert(buy(s,false,4))
const cash=s.money
assert(buy(s,true,5))
assert.equal(cash-s.money,1350)
assert(!buy(s,true,5))
assert(buy(s,false,5))
for(const i of [2,3,4])assert(buy(s,true,i))
assert.equal(s.herd.length,8)
assert.equal(capacity(s),8)
assert.equal(new Set(s.herd.map(x=>x.id)).size,8)
let pip=s.herd.find(x=>x.id===6)
const mother=s.herd.find(x=>x.id===5)
assert(familyTime(s,mother)&&familyTime(s,pip))
s.pair=[0,5]
assert.equal(groups(s).length,1)
s.pair=[]
assert.deepEqual(pastureOrder(s,s.herd).slice(0,2).map(x=>x.id),[5,6])
pip.name='Komet'
s.coachFirst=6
s.agePaused=true
s.autoPasture=true
function advance(){
 for(const x of s.herd)for(let i=0;i<5;i++)groom(x,i)
 plannedPasture(s);nextDay(s)
}
for(let i=0;i<28;i++)advance()
assert.equal(s.day,29)
assert.equal(pip.ageDays,21)
assert.equal(nextCup(s.day),31)
s.agePaused=false
let stages=[]
for(let i=0;i<=483;i++){
 if(i===7||i===91||i===483){
   s=migrate(JSON.parse(JSON.stringify(s)))
   pip=s.herd.find(x=>x.id===6)
   stages.push(phase(pip))
   assert.equal(pip.name,'Komet')
   assert(pip.bonds[5]>=5)
 }
 assert.equal(phase(pip),i<7?0:i<91?1:i<483?2:3)
 assert.equal(roster(s,'coach').includes(pip),phase(pip)===2)
 if(phase(pip)!==2){
   const balance=s.money
   assert(!guide(s,pip))
   assert.equal(s.money,balance)
   pip.lifeDone=true;s.task=2
   for(let j=0;j<5;j++)groom(pip,j)
   assert(earned(s))
 }
 if(i!==483)advance()
}
assert.deepEqual(stages,[1,2,3])
assert.equal(pip.history.filter(e=>e.kind.startsWith('birthday')).length,18)
assert.equal(s.logs.length,60)
assert.equal(pip.history[0].kind,'arrival')
assert(pip.history.some(e=>e.kind==='birthday1'))
assert(s.herd.every(x=>phase(x)===3))
s.herd.forEach(x=>{x.sick=true;for(let i=0;i<5;i++)groom(x,i)})
s.task=0
assert(earned(s))
const friends=start()
friends.herd.push(horse(2),horse(3))
friends.herd[0].bonds={3:6}
assert.deepEqual(pastureOrder(friends,friends.herd).map(x=>x.id),[0,3,1,2])
console.log('Eight slots, family purchase, 28 paused days, all stages, bonds, eligibility and permanent history OK')
`,
  { assert, console },
)
