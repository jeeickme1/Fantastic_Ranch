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
// A jointed side view in local coordinates. The ground is at y=119.
function figure(id, view = 'pasture') {
  const [coat, shade, hair] = coats[id]
  const legs = [0, 1, 2, 3].map(
    (i) =>
      `<g class="limb" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="${i < 2 ? '#492c2a' : shade}" stroke-width="10"/><path stroke="${i < 2 ? shade : coat}" stroke-width="7"/><path stroke="${id === 0 || id === 4 ? '#fff5df' : shade}" stroke-width="7"/><path stroke="#392831" stroke-width="8"/></g>`,
  )
  return `<svg viewBox="0 0 200 130" aria-hidden="true">
 <defs><linearGradient id="fur${view}${id}" x2="0" y2="1"><stop stop-color="${coat}"/><stop offset="1" stop-color="${shade}"/></linearGradient></defs>
 <ellipse cx="97" cy="120" rx="72" ry="7" fill="#324219" opacity=".32"/>
 <g class="tail"><path d="M56 46 C33 38 25 51 24 72 Q24 95 5 103 Q17 106 26 98 L20 105 Q39 100 41 73 Q42 55 56 58" fill="${hair}"/><path d="M48 49 Q34 49 32 77 Q28 97 14 100M39 52 Q31 52 28 72M39 71 Q36 91 29 95" fill="none" stroke="#fff1cd" opacity=".32" stroke-width="1.8"/></g>
 ${legs[0] + legs[1]}
 <path d="M42 59 C42 35 65 34 80 40 Q97 46 122 39 C153 32 156 78 132 82 Q104 93 73 79 Q43 90 42 59" fill="url(#fur${view}${id})" stroke="${shade}" stroke-width="2"/>
 <g class="poll">
 <path fill="${hair}" d="M100 44 Q110 36 122 19 Q131 6 153 13 L130 52 Q107 64 92 55 L106 47Z"/>
 <path d="M114 40 Q130 13 148 15 L154 29 Q139 38 143 64 Q116 85 109 62" fill="${coat}"/>
 <path d="M145 18 L140 2 Q150 6 151 15 L159 3 L158 20" fill="${shade}"/>
 <path d="M139 19 Q152 5 163 22 L179 40 Q185 51 171 51 L154 40 Q137 39 139 19" fill="${coat}" stroke="${shade}" stroke-width="1.5"/>
 ${id === 0 || id === 2 || id === 5 || id === 6 ? '<path d="M157 18 L163 23 L' + (id === 2 || id === 6 ? '161 29' : '175 43') + ' L156 25Z" fill="ivory"/>' : ''}
 <path d="M135 18 Q146 6 166 19 L150 18 L143 26Z" fill="${hair}"/>
<path fill="${hair}" d="M146 15C125 10 126 36 96 41Q111 42 117 37L111 44Q133 40 136 24L135 31Z"/>
 <path d="M143 14Q134 11 124 25T106 40 M126 33Q133 27 133 21 M145 17Q154 13 160 17" fill="none" stroke="#fff2d6" stroke-width="1.1" opacity=".45"/>
 <path d="M150 22Q153 19 157 22" fill="none" stroke="${shade}" stroke-width="1.4"/>
 <g class="eye"><path d="M148 24Q160 20 159 29Q151 34 148 24" fill="#281927"/><ellipse cx="154" cy="28" rx="3" ry="2.3" fill="#a44f22"/><circle cx="155" cy="26" r="3" fill="#1d1120"/><circle cx="156" cy="25" r="1.2" fill="white"/></g>
 <ellipse cx="174" cy="45" rx="9" ry="7" fill="${shade}"/><circle cx="177" cy="43" r="2" fill="#2f2023"/>
 <path d="M172 47Q177 50 182 46" fill="none" stroke="#412731" stroke-width="1.4" stroke-linecap="round"/>
 </g>
 ${legs[2] + legs[3]}
 <path d="M46 51 Q55 37 72 49 Q83 63 69 75 L62 82 Q42 80 46 51 M117 54 Q131 42 139 55 Q145 71 132 81 Q116 73 117 54" fill="${coat}"/>
 ${id === 6 ? '<path fill="ivory" d="M47 48 Q58 33 83 44 L72 70 Q52 72 47 48"/><path fill="#a04a21" d="M55 49a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M66 60a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M70 49a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>' : ''}
 ${id === 4 ? '<path d="M64 39 Q77 55 72 61 T87 84 L109 85 Q84 69 98 57 L93 43Z" fill="ivory"/>' : ''}
 ${id === 1 ? '<path d="M53 54l2 2m4-8l2 2m5 7l2 2m-13 6l1 1m16-13l1 1m16 2l1 1m6 11l1 1m5-12l1 1m5 8l2 1m13-5l1 1" stroke="#fff9ee" stroke-width="4" opacity=".53" stroke-linecap="round"/>' : ''}
 <path d="M67 52 Q80 58 68 71Q76 59 67 52 M117 60 Q116 72 125 76Q114 76 117 60" fill="${shade}" opacity=".57"/>
 <path d="M50 47 Q61 38 76 45 M99 48 L115 44" fill="none" stroke="white" opacity=".32" stroke-width="4" stroke-linecap="round"/>
 </svg>`
}
function pose(node, seconds, walk, grazing, backwards = false, reach = 11) {
  const phase = seconds * 2 * Math.PI
  node
    .querySelector('.poll')
    .setAttribute('transform', 'rotate(' + (grazing * 96 + 2 * Math.sin(phase / 2)) + ' 121 56)')
  node
    .querySelector('.tail')
    .setAttribute('transform', 'rotate(' + Math.sin(phase * 0.34) * 7 + ' 53 50)')
  node.querySelectorAll('.limb').forEach((leg, i) => {
    const fore = i % 2,
      x = fore ? 130 : 58
    const t = ((backwards ? 1 - (seconds % 1) : seconds) + [0.5, 0.25, 0, 0.75][i]) % 1
    // Stance lasts 60% of a stride. The hoof travels back at ground speed.
    const swing = Math.max(0, (t - 0.6) / 0.4)
    const lift = walk ? Math.sin(swing * Math.PI) : 0
    const fx =
      x + (walk ? (t < 0.6 ? reach * (1 - (2 * t) / 0.6) : reach * (2 * swing - 1)) : i < 2 ? -6 : 6)
    const fy = 115 - 13 * lift
    const knee = (x + fx) / 2 + (fore ? 2 + 8 * lift : -8 - 6 * lift)
    const d = 'M' + x + ' 70 L' + knee + ' ' + (91 - 6 * lift) + ' L' + fx + ' ' + fy
    const paths = leg.children
    paths[0].setAttribute('d', d)
    paths[1].setAttribute('d', d)
    paths[2].setAttribute('d', 'M' + fx + ' ' + fy + ' l' + (knee - fx) * 0.35 + ' -8')
    paths[3].setAttribute('d', 'M' + fx + ' ' + fy + ' h4')
  })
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
  ${earned(s) && !s.job ? btn('Hofauftrag · 160 HT abholen', 'collect()', 'primary') : ''}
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
    if (last && now - last < 40) {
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
      const progress = Math.min(1, local / travel)
      const pos = !active(x) ? 0 : inward ? progress : 1 - progress
      const facingRight = right ? !inward : inward
      const grass =
        active(x) && !inward ? Math.max(0, Math.min(1, (local - travel) * 2, (half - local) * 2)) : 0
      const bodySize = size * [0.7, 0.86, 1, 0.96][phase(x)]
      const side = 1 + room * pos + (size - bodySize) * pos
      node.style.width = bodySize + '%'
      node.style.left = (right ? 100 - side - bodySize : side) + '%'
      const lane = 67 / rows
      const depth = active(x) ? Math.min(14, lane - size * 0.52 - 2) * (1 - pos) : 0
      node.style.bottom = 2 + (rows - row - 1) * lane + depth + (rows === 1 ? 16 : 0) + '%'
      node.style.transform = facingRight ? 'none' : 'scaleX(-1)'
      pose(
        node,
        moving ? local / 1.65 : time / 3,
        moving,
        grass * (drink ? 0.72 : goal === 'döst' ? 0.29 : 1),
      )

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
