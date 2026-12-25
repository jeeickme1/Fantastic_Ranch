const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const { pose, gaits } = vm.runInNewContext(
  fs.readFileSync(require.resolve('../src/horse.js'), 'utf8') + '\n;({pose, gaits})',
)

function part() {
  return {
    setAttribute(key, value) {
      assert.doesNotMatch(String(value), /NaN|Infinity|undefined/)
      this[key] = value
    },
  }
}
function model(age) {
  const svg = {
    dataset: { age: String(age) },
    parts: Object.fromEntries(
      'poll tail barrel quarters back front shade'.split(' ').map((k) => [k, part()]),
    ),
    feet: Array.from({ length: 4 }, () => ({ children: [part(), part(), part()] })),
  }
  return { querySelector: () => svg, feet: svg.feet }
}

// A supporting hoof stays fixed in world coordinates as the horse travels past it.
function checkStride(age, left, gait, loop) {
  const horse = model(age)
  const distance = gaits[gait].length * (loop ? 1 : 2.15)
  const previous = []
  const contacts = [0, 0, 0, 0]
  let suspension = false
  for (let frame = 0; frame <= 240; frame++) {
    const progress = frame / 240
    pose(horse, progress, { progress, distance, gait, left, loop })
    const planted = horse.feet.map((leg, i) => {
      const [, x, y] = leg.children[1].transform.match(/^translate\((\S+) (\S+)\) /)
      const ground = i < 2 ? 117 : 120
      assert.ok(+y <= ground + 1e-8)
      const down = Math.abs(+y - ground) < 1e-8
      const world = +x + (left ? -1 : 1) * progress * distance
      if (down && previous[i] != null) {
        assert.ok(Math.abs(world - previous[i]) < 1e-8, 'sliding hoof')
        contacts[i]++
      }
      previous[i] = down ? world : null
      return down
    })
    if (!planted.some(Boolean)) suspension = true
    if (gait === 1) {
      assert.equal(planted[0], planted[3])
      assert.equal(planted[1], planted[2])
    }
  }
  assert.ok(contacts.every((n) => n > 10 && n < 240))
  if (loop) assert.equal(suspension, gait !== 0)
}
for (const age of [0, 1, 2, 3]) {
  const horse = model(age)
  for (const left of [false, true]) {
    for (let step = 0; step <= 120; step++) pose(horse, step / 120, { left, turn: step / 120 })
    for (const gait of [0, 1, 2]) {
      checkStride(age, left, gait, true)
      checkStride(age, left, gait, false)
    }
  }
}
console.log('Hoof contact, trot diagonals, suspension and finite turn geometry OK')
