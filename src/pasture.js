'use strict'
const coats = [
  ['#c16232', '#873616', '#5d201a'],
  ['#e3ddd7', '#969399', '#77737a'],
  ['#48404b', '#211f29', '#171524'],
  ['#e6ab54', '#ab602d', '#fff3bd'],
  ['#8f4326', '#642914', '#45201c'],
  ['#a4492b', '#613224', '#2d1f24'],
  ['#d77b40', '#a04a21', '#a34321'],
  ['#e9c691', '#b8915e', '#584333'],
]
function friendNote(x) {
  const y = companion(s, x)
  return y && x.bonds?.[y.id]
    ? 'Vertraut mit ' + y.name + ' · ' + x.bonds[y.id] + ' gemeinsame Momente'
    : 'Lernt die Herde kennen'
}
function watch() {
  $('#toast').hidden = true
  const horses = groups(s)
    .flatMap((group) => pastureOrder(s, group))
    .filter((x) => x.outside)
  if (!horses.length) return
  modal(
    'Auf der Weide',
    `<div id="field">
  ${horses.map((x, i) => '<button class="walker" aria-label="' + x.name + '" onclick="inspectHorse(' + i + ')">' + figure(x.id) + '</button>').join('')}
  <button class="circle" id="freeze" aria-label="Bewegung anhalten">${icon('pause')}</button></div>
  <div id="notice"></div>
  ${earned(s) && !s.job ? btn('Hofauftrag · 160 Taler abholen', 'collect()', 'primary') : ''}
  ${btn('Zum Stall', "go('Stall')", 'secondary')}`,
    true,
  )
  const field = $('#field'),
    nodes = [...field.querySelectorAll('.walker')]
  const rows = Math.ceil(horses.length / 2)
  const size = rows === 4 ? 25 : rows === 3 ? 29 : rows === 2 ? 36 : 40
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches,
    time = 0,
    last = 0,
    selected = 0
  const states = []
  let frameId
  const freeze = $('#freeze')
  function pauseLabel() {
    field.classList.toggle('paused', paused)
    freeze.innerHTML = icon(paused ? 'play' : 'pause')
    freeze.setAttribute('aria-label', paused ? 'Weiter beobachten' : 'Bewegung anhalten')
  }
  freeze.onclick = () => {
    paused = !paused
    pauseLabel()
    if (paused) cancelAnimationFrame(frameId)
    else {
      last = 0
      draw(performance.now())
    }
  }
  pauseLabel()
  let previous = ''
  field.inspect = (i) => {
    selected = i
    describe()
  }
  function describe() {
    const x = horses[selected]
    const info =
      '<h3>' +
      x.name +
      ' · ' +
      states[selected] +
      '</h3><small>' +
      (!active(x)
        ? 'Heute braucht dein Pferd Ruhe.'
        : !x.care[1]
          ? 'Wasser im Stall auffüllen.'
          : !x.care[0]
            ? 'Heu im Stall nachlegen.'
            : friendNote(x)) +
      '</small>'
    if (info !== previous) {
      $('#notice').innerHTML = info
      previous = info
    }
  }
  function draw(now) {
    if (!field.isConnected || overlay.hidden) return
    if (last && now - last < 15) {
      frameId = requestAnimationFrame(draw)
      return
    }
    if (last && !paused) time += Math.min(0.12, (now - last) / 1000)
    last = now
    nodes.forEach((node, i) => {
      const x = horses[i],
        row = Math.floor(i / 2),
        right = i % 2
      const room = 48 - size,
        stride = ((room / size) * 200) / 36.667
      const travel = 1.65 * stride
      const mate = horses[i ^ 1]
      const rest = 4 + row * 0.35
      const calm = phase(x) === 3 || x.id === 1
      const sociable = !!x.bonds?.[mate?.id]
      const needWater = !x.care[1]
      const needGrass = !x.care[0]
      const half = travel + rest
      const cycle = (time + row * 2.7 + right * 0.21) / (2 * half)
      const t = (cycle % 1) * 2 * half
      const goal = [
        needWater ? 'trinkt' : needGrass ? 'grast' : calm ? 'döst' : 'grast',
        needGrass ? 'grast' : calm ? 'döst' : 'trinkt',
        'döst',
      ][Math.floor(cycle) % 3]
      const drink = goal === 'trinkt'
      const inward = t < half
      const local = t % half
      const moving = active(x) && local < travel
      const progress = active(x) ? smooth(local / travel) : 0
      const pos = !active(x) ? 0 : inward ? progress : 1 - progress
      const facingRight = active(x) ? (right ? !inward : inward) : !right
      const grass =
        active(x) && !inward
          ? Math.max(0, Math.min(1, (local - travel) * 2, (half - local - 1.6) * 2))
          : 0
      const bodySize = size * [0.7, 0.86, 1, 0.96][phase(x)]
      const side = 1 + room * pos + (size - bodySize) * pos
      node.style.width = bodySize + '%'
      node.style.left = (right ? 100 - side - bodySize : side) + '%'
      const lane = 67 / rows
      const depth = active(x) ? Math.min(14, lane - size * 0.52 - 2) * (1 - pos) : 0
      node.style.bottom = 2 + (rows - row - 1) * lane + depth + (rows === 1 ? 16 : 0) + '%'
      pose(node, time, {
        distance: ((48 - bodySize) * 200) / bodySize,
        progress,
        left: !facingRight,
        turn: active(x) ? smooth(1 - (half - local) / 1.6) : 0,
        grass: grass * (drink ? 0.72 : goal === 'döst' ? 0.29 : 1),
      })
      states[i] = !active(x)
        ? 'ruht am Rand'
        : moving
          ? 'im Schritt'
          : !inward
            ? goal
            : mate && sociable && active(mate)
              ? 'bei ' + mate.name
              : 'schaut zur Herde'
    })
    describe()
    if (!paused) frameId = requestAnimationFrame(draw)
  }

  draw(performance.now())
}
function inspectHorse(i) {
  $('#field').inspect(i)
}
