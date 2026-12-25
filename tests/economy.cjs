const vm = require('node:vm')
const fs = require('node:fs')
const assert = require('node:assert/strict')
vm.runInNewContext(
  fs.readFileSync('src/model.js', 'utf8') +
    `
assert.deepEqual(Array.from({length:28},(_,i)=>i+1).filter(cup),[3,6,10,13,17,20,24,27])
for(const compete of [false,true]){
 const s=start(),h=s.herd[0],dates=[]
 for(let day=1;day<=28;day++){
  assert.equal(day,s.day)
  for(const x of s.herd) for(let j=0;j<5;j++)groom(x,j)
  plannedPasture(s)
  assert(earned(s));s.money+=160
  const trust=h.trust
  plannedPasture(s)
  assert.equal(h.trust,trust)
  if(h.skill<100){spend(s,h,true);h.skill=clamp(h.skill+(s.built.includes(1)?22:14))}
  assert.equal(!blocked(s,h,true),cup(day))
  if(compete&&cup(day)){
   const score=sum(prep(h))+60
   spend(s,h);h.raced=true;result(s,h,score)
   const balance=s.money
   result(s,h,score)
   assert.equal(s.money,balance)
  }
  if(day===1)assert.equal(s.money-fee(s),270)
  nextDay(s)
  if(dates.length<3&&buy(s,false,dates.length))dates.push(day)
 }
 assert.equal(dates.length,3)
 if(compete)assert.equal(h.best,100)
 console.log(compete?'8 cups':'no cups',dates,s.money)
}
const s=start()
s.money=10000
assert(!buy(s,false,4))
for(const i of [2,3,4])assert(buy(s,false,i))
for(const i of [2,3,4])assert(buy(s,true,i))
assert.equal(s.herd.length,capacity(s))
assert(!buy(s,true,4))
s.pair=[0,3]
s.helper=s.coach=s.autoPasture=true
s.helperFirst=4
plannedPasture(s)
const money=s.money
nextDay(s)
assert.equal(s.money,money-100-55-80)
assert(s.herd.every(x=>x.care[0]&&x.outside))
assert(s.herd[4].care[4]&&!s.herd[3].care[4])
assert.equal(s.herd.filter(x=>x.trained).length,2)
assert.equal(companion(s,s.herd[0]).id,3)
const balance=s.money
shift(s,'helper');shift(s,'coach')
assert.equal(balance,s.money)
assert(guide(s,s.herd[0])&&!guide(s,s.herd[1]))
s.money=0
nextDay(s)
assert.equal(s.money,0)
assert.equal(s.services.length,0)
s.herd.forEach(x=>{x.sick=true;for(let i=0;i<5;i++)groom(x,i)})
assert(earned(s))
console.log('5 horses, staffing, daily payroll, recovery and 0 Taler OK')
`,
  { assert, console },
)
