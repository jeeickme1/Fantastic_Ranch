// Exercise a campaign using only regular earnings, without a seeded balance.
const vm = require('node:vm')
const fs = require('node:fs')
const assert = require('node:assert/strict')
vm.runInNewContext(
  fs.readFileSync('src/model.js', 'utf8') +
    `
const s=start(), h=s.herd[0]
for(let day=1;day<=28;day++){
  assert.equal(s.day,day)
  for(const x of s.herd){
    for(let i=0;i<5;i++)groom(x,i)
    assert.equal(x.care.every(Boolean),true)
  }
  meadow(s)
  assert(earned(s))
  s.money+=160
  if(day===1){
    nextDay(s)
    assert.equal(s.money,270)
    assert(buy(s,false,0))
    assert.equal(s.money,20)
    continue
  }
  assert(!blocked(s,h,false,true))
  spend(s,h,true)
  h.skill=clamp(h.skill+(s.built.includes(1)?22:14))
  assert(!blocked(s,h,true))
  const points=sum(prep(h))+60
  spend(s,h)
  h.raced=true
  result(s,h,points)
  assert(blocked(s,h,true))
  if(!s.built.includes(1)){if(s.money>=fee(s)+600)buy(s,false,1)}
  else if(!s.built.includes(2)){if(s.money>=fee(s)+1200)buy(s,false,2)}
  else if(s.herd.length<4 && s.money>=fee(s)+20+profiles[s.herd.length][4])buy(s,true,s.herd.length)
  assert(s.money>=fee(s))
  for(const x of s.herd){assert(x.care[1]);for(let i=0;i<5;i++)groom(x,i)}
  meadow(s)
  nextDay(s)
  assert(s.herd.every(x=>x.care[1]&&!x.sick))
}
assert.equal(s.herd.length,4)
assert.equal(h.best,100)
assert(!buy(s,true,4))
assert.deepEqual(s.built,[0,1,2])
`,
  { assert },
)
console.log('28 days, full expansion, four horses, high score and capacity limit OK')
