'use strict'
// Coordinates are local to the moving body, neck and tail.
const utensils = [
  [
    'Striegel',
    'Schlamm',
    '#894022',
    '<path fill="#71371c" d="M-9-3Q-7-10 0-5T9-2Q12 6 3 6T-9-3"/><circle cx="-8" cy="6" r="2" fill="#61341e"/><path d="M-5-3l3-1" stroke="#cf8553" stroke-width="2"/>',
  ],
  [
    'Kardätsche',
    'Staub',
    '#2979a9',
    '<g fill="#e1c39b" stroke="#ae8859"><circle r="6"/><circle cx="6" cy="2" r="4"/><circle cx="-5" cy="2" r="4"/></g><path stroke="#fff" stroke-width="2" stroke-linecap="round" d="M-9-5h5m-2-3h4M5 8h4"/>',
  ],
  [
    'Kamm',
    'Heu',
    '#bc770e',
    '<path d="M-7 6L5-7M-2 7L7-3M-7-6L4 6" fill="none" stroke="#ffd03e" stroke-width="2.8" stroke-linecap="round"/>',
  ],
]
function showHorse(node, interactive) {
  node.innerHTML = figure(h.id, interactive ? 'brush' : 'stall')
  const svg = node.querySelector('svg')
  const seed = s.day + 5 * h.id
  const body = [
    [59, 57],
    [91, 66],
    [126, 62],
  ]
  const mud = seed % 3,
    dust = (mud + 1 + (seed % 2)) % 3
  const hair = seed % 2 ? ['.poll', 123, 29] : ['.tail', 32, 75]
  const spots = [[null, ...body[mud]], [null, ...body[dust]], hair]
  spots.forEach(([part, x, y], i) => {
    if (!(h.mud & (1 << i))) return
    const parent = part ? node.querySelector(part) : node.querySelector('.back')
    const [, , color, path] = utensils[i]
    parent.insertAdjacentHTML(
      'beforeend',
      `<g class="stain" data-i="${i}" transform="translate(${x} ${y})">
    ${interactive ? `<circle r="13" fill="${color}" stroke="#fff9db" stroke-width="2"/><circle r="11" fill="white" opacity=".8"/>` : ''}
    ${path}</g>`,
    )
  })
  const start = performance.now()
  const canStep = active(h) && !reduceMotion()
  const speed = (interactive ? 1.15 : 0.68) * (h.id === 1 ? 0.76 : 1) * (1 - h.trust * 0.003)
  function animate(now) {
    if (!node.isConnected) return
    if (overlay.hidden || interactive) {
      const t = (now - start) * 0.001 * speed
      const half = interactive ? 5 : 6.5
      const step = t % half,
        left = t % (half * 2) >= half
      const progress = canStep ? smooth(step / 1.35) : 0
      const turn = canStep ? smooth((step - half + 1.6) / 1.6) : 0
      if (canStep)
        svg.style.transform = 'translateX(' + (left ? 0.5 - progress : progress - 0.5) * 11 + '%)'
      node.dataset.turning = Math.abs(Math.cos(Math.PI * turn)) <= 0.43 ? 'yes' : 'no'
      pose(node, t, {
        distance: 22,
        progress,
        left: canStep && left,
        turn,
        grass: (interactive ? 0.21 : 0.11) * (0.5 + 0.5 * Math.sin(t * 3)) ** 2,
      })
    }
    if (!reduceMotion()) requestAnimationFrame(animate)
  }
  animate(start)
}
const brushHeads = [
  '<path d="M7 17v-6Q7 1 19 1h9q12 0 12 10v6" stroke="#984823" stroke-width="5" fill="none"/><rect x="1" y="12" width="46" height="13" rx="6" fill="#e67653"/><path d="M6 22h36" stroke="#793726" stroke-width="6" stroke-dasharray="3 2"/>',
  '<path d="M4 13h40l-3 15H7Z" fill="#cb8a42"/><path d="M9 15h30" stroke="#fae8a4" stroke-width="22" stroke-dasharray="3 2"/><rect x="1" y="3" width="46" height="13" rx="6" fill="#3281a7"/><path d="M8 7h30" stroke="#83cae6" stroke-width="3"/>',
  '<path d="M3 9h42" stroke="#a2511f" stroke-width="8" stroke-linecap="round"/><path d="M4 17h42" stroke="#dc972e" stroke-width="20" stroke-dasharray="3 3"/><path d="M3 8h42" stroke="#f8c56d" stroke-width="4"/>',
]
function brush() {
  brushing = true
  modal(
    'Fellpflege',
    `<div class="brush"></div>
    <div class="kit">${utensils.map(([name, dirt, color], i) => btn(`<svg viewBox="-4 -3 56 34" aria-hidden="true">${brushHeads[i]}</svg><b style="background:${color}">${dirt}</b>${name}`, '', 'tool', false, name)).join('')}</div>
    <p id="tip" role="status"></p>`,
  )
  const field = $('.brush'),
    tools = Array.from(sheet.querySelectorAll('.tool'))
  showHorse(field, true)
  let current, drag
  function selectTool(i) {
    current = i
    tools.forEach((tool, k) => {
      tool.disabled = !(h.mud & (1 << k))
      tool.setAttribute('aria-pressed', k === i)
    })
    if (i == null) {
      $('#tip').textContent = 'Wähle ein Werkzeug und wische über die passende Stelle.'
      return
    }
    $('#tip').textContent =
      utensils[i][0] +
      ' · Wische über ' +
      (i === 2 ? 'das Heu' : i === 1 ? 'den Staub' : 'den Schlamm') +
      '.'
  }
  tools.forEach((el, i) => {
    el.onclick = () => selectTool(i)
    el.onkeydown = (e) => {
      if (e.key === ' ' && current === i && !e.repeat) {
        e.preventDefault()
        clean(field.querySelector('[data-i="' + i + '"]'))
        if (brushing) {
          selectTool(null)
          tools.find((el) => !el.disabled).focus()
        }
      }
    }
  })
  selectTool(null)
  field.onpointerdown = (e) => {
    if (!e.isPrimary) return
    field.setPointerCapture(e.pointerId)
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId, distance: 0 }
  }
  field.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    drag.x = e.clientX
    drag.y = e.clientY
    if (field.dataset.turning === 'yes') return
    // Nearby events can be coalesced on slower phones. Check the whole segment.
    const length2 = dx * dx + dy * dy
    if (!length2) return
    const nearest = Array.from(field.querySelectorAll('.stain'), (spot) => {
      const b = spot.getBoundingClientRect()
      const x = drag.x - b.x - b.width / 2,
        y = drag.y - b.y - b.height / 2
      const t = unit((x * dx + y * dy) / length2)
      return { spot, d: Math.hypot(x - t * dx, y - t * dy) }
    }).sort((a, b) => a.d - b.d)[0]
    if (!nearest || nearest.d > Math.max(25, field.clientWidth * 0.086)) return
    const i = Number(nearest.spot.dataset.i)
    if (i !== current) {
      $('#tip').textContent =
        utensils[i][1] + ' · Nimm ' + (i === 1 ? 'die ' : 'den ') + utensils[i][0] + '.'
      return
    }
    drag.distance += Math.min(16, Math.hypot(dx, dy))
    if (drag.distance >= 16) {
      drag = null
      clean(nearest.spot)
      if (brushing) selectTool(null)
    }
  }
  field.onpointercancel = () => (drag = null)
  field.onpointerup = (e) => {
    field.onpointermove(e)
    drag = null
  }
}
// The daily hoof check is independent of the longer shoeing cycle.
function shoeDate(x) {
  const adultDay = x.history.find((e) => e.kind === 'birthday4')?.day
  return x.nextShoe ?? (adultDay != null ? adultDay + 2 : x.history[0].day + 2 + x.id * 2)
}
function shoeDue(x) {
  return phase(x) === 2 && s.day >= shoeDate(x)
}
function smith() {
  if (!shoeDue(h)) return
  modal(
    'Bei der Schmiedin',
    `<img class="vista" alt="" src="art/event3.webp">
    <p>Forme das Eisen auf dem Amboss. Triff dreimal das goldene Feld. Die Schmiedin passt das Eisen am Huf an.</p>
    <div class="heat"><span></span><i></i></div>
    ${btn(icon('hammer') + ' Auf den Amboss · 0/3', '', 'primary hammer')}
    <small id="forge" role="status">Du kannst es so oft versuchen, wie du magst.</small>`,
  )
  const hammer = $('.hammer'),
    pointer = $('.heat i'),
    zone = $('.heat span')
  const targets = [0.5, 0.72, 0.34]
  let score = 0,
    position = 0,
    last = -Infinity
  const start = performance.now()
  function tick(now) {
    if (!hammer.isConnected) return
    position = 0.5 - 0.48 * Math.cos((now - start) / 445)
    pointer.style.left = position * 100 + '%'
    zone.style.left = (targets[score] - 0.15) * 100 + '%'
    requestAnimationFrame(tick)
  }
  tick(start)
  hammer.onclick = () => {
    if (!shoeDue(h) || performance.now() - last < 260) return
    last = performance.now()
    const hit = Math.abs(position - targets[score]) <= 0.15
    tone(hit ? 1020 : 230)
    if (!hit) {
      $('#forge').textContent = 'Fast! Warte auf das goldene Feld.'
      return
    }
    if (++score < 3) {
      hammer.innerHTML = icon('hammer') + ' Auf den Amboss · ' + score + '/3'
      $('#forge').textContent = 'Treffer! Das Eisen nimmt Form an.'
      zone.style.left = (targets[score] - 0.15) * 100 + '%'
      return
    }
    groom(h, 3)
    h.nextShoe = s.day + 14
    remember(h, s.day, 'shoe', 'Erstes Eisen mit der Schmiedin geformt.')
    log(s, h.name + ' · Hufe frisch beschlagen.')
    closeSheet()
    toast('Geschafft! Nächster Beschlag an Tag ' + h.nextShoe + '.')
  }
}
