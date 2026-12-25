'use strict'
// Gate number, lane (0..2) and requested cue are deterministic.
const courses = [
  [
    [0, 1],
    [2, 0],
    [1, 1],
    [0, 0],
    [2, 1],
    [1, 2],
  ],
  [
    [2, 0],
    [1, 1],
    [2, 0],
    [0, 1],
    [1, 0],
    [0, 2],
  ],
  [
    [1, 1],
    [0, 0],
    [2, 1],
    [1, 0],
    [0, 1],
    [2, 2],
  ],
]
let gates = courses[0]
const cues = ['Schritt', 'Trab', 'Halt', 'Sprung']
const gestures = ['Tippen', 'Kurz halten und loslassen', '↓ Nach unten wischen', '↑ Nach oben wischen']
const disciplines = ['Springen', 'Dressur', 'Kombination']
let discipline = 0
function tournament() {
  if (sportIssue(s, h))
    return (
      '<article><h3>' +
      phaseNames[phase(h)] +
      '</h3><p>' +
      sportIssue(s, h) +
      '</p>' +
      btn(activityNames[phase(h)] + ' ansehen', "go('Ausritt')", 'primary') +
      '</article><p>' +
      cupHint(s.day) +
      ' · Wechsle für den Cup zu einem erwachsenen Reitpferd.</p>'
    )
  const issue = blocked(s, h, true),
    values = prep(h)
  return `<article><h3>${icon('trophy')} Sonnenbach-Cup</h3>
  <p>${cupHint(s.day)} · Sechs Tore · 60 Punkte im Parcours und 40 für eure Vorbereitung. Ein gewerteter Ritt pro Pferd am Tag.</p>
  ${['Pflege', 'Vertrauen', 'Training'].map((t, i) => `<div class="stat">${t}${progress((values[i] / [15, 10, 15][i]) * 100)}${values[i]}/${[15, 10, 15][i]}</div>`).join('')}
  <p>Heute erreichbar · ${60 + sum(values)} Punkte</p>
  ${issue ? '<p class="warn">' + issue + '</p>' : ''}
  ${btn('Zum Start · 1 Zeitfenster', 'brief(false)', 'primary', !!issue)}
  ${btn('Üben · 0 Taler', 'brief(true)', 'secondary', !active(h) || !!sportIssue(s, h))}
  </article>
  <article><h3>Preisgeld</h3><p>Unter 60 Punkten · 60 Taler<br>Ab 60 · 120 Taler<br>Ab 75 · 200 Taler<br>Ab 90 · 300 Taler</p>
  <p>Beste Leistung von ${h.name} · ${h.best} Punkte</p></article>`
}
function brief(practice) {
  modal(
    practice ? 'Übungsritt' : 'Wertungsritt',
    `<div class="events">${disciplines.map((name, i) => btn(name, 'discipline=' + i + ';brief(' + practice + ')', discipline === i ? 'selected' : '')).join('')}</div>
  <p>Wische pro Spur einmal nach links oder rechts.</p>
  <p>Im grünen Feld zählt der Moment, in dem du loslässt.</p>
  <article>${discipline !== 1 ? '↑ Nach oben wischen · Springen<br>' : ''}${discipline !== 0 ? 'Tippen · Schritt<br>Halten (0,3 s) · Trab<br>↓ Nach unten wischen · Halt' : ''}</article>
  <details><summary>Punkte & Tastatur</summary>
  <p>4 Punkte für die Spur, 3 für die Hilfe und bis zu 3 für den Zeitpunkt der richtigen Hilfe.</p>
  <p>Pfeiltasten zum Lenken, Springen und Halten. S für Schritt, T für Trab.</p></details>
  <p>${practice ? 'Ohne Preisgeld und Zeitverbrauch.' : 'Ein Abbruch zählt als Start ohne Gewinn.'}</p>
  ${btn('Lenkhilfe · ' + (s.assist ? 'An' : 'Aus'), 'assist(' + practice + ')', 'secondary')}
  ${btn('Losreiten', 'begin(' + practice + ')', 'primary')}`,
  )
}
function assist(p) {
  s.assist = !s.assist
  save()
  brief(p)
}
function begin(practice, drill = null, slow = false) {
  if (!active(h) || !!sportIssue(s, h) || (!practice && blocked(s, h, true))) return
  overlay.hidden = true
  main.inert = false
  const date = nextCup(s.day)
  gates = courses[(Math.floor((date - 1) / 7) * 2 + (date % 7 === 6 ? 1 : 0)) % courses.length]
  gates = gates.map(([lane, type], i) => [
    lane,
    discipline === 0 || (discipline === 2 && i % 2 === 0) ? 3 : type,
  ])
  run = {
    practice,
    index: drill ?? 0,
    drill,
    slow,
    weakest: 0,
    min: 11,
    lane: 1,
    elapsed: 0,
    speed: 1.55,
    stride: 0,
    last: 0,
    paused: false,
    feedback: false,
    points: [0, 0, 0],
    base: prep(h),
    width: 0.094 + h.skill * 0.00042 + (h.id === 1 ? 0.035 : 0),
  }
  if (!practice) {
    // Reserve the start before play, including on an app restart.
    spend(s, h)
    h.raced = true
    log(s, h.name + ' startet beim Sonnenbach-Cup.')
    save()
  }
  main.innerHTML = `<div class="course">
  <div class="row"><h3 id="count"></h3>${circle('pause', 'pauseRun()', 'Pausieren')}</div>
  <div class="track">
    <div id="shadow"></div>
    <strong id="cue"></strong>
    <div id="gate"><b></b><b></b></div>
    <div id="rider">${racingTeam()}</div>
  </div>
  <div class="pad"><div id="timing"><span></span><i></i></div>
  <p id="instruction"></p>
  <div class="hint">${s.assist ? 'Lenkhilfe aktiv' : '← Seitwärts wischen zum Lenken →'}</div>
  </div></div>`
  bindGestures($('.course'))
  newGate()
  scheduleFrame()
}
function newGate() {
  const r = run
  r.elapsed = 0
  r.feedback = false
  const [lane, type] = gates[r.index]
  $('#count').textContent =
    (r.practice ? 'Übung' : 'Tor') + ' ' + (r.index + 1) + '/6 · ' + sum(r.points) + ' Punkte'
  $('#cue').textContent = ['Links', 'Mitte', 'Rechts'][lane] + ' · ' + cues[type]
  $('#instruction').textContent = gestures[type] + ' · im grünen Feld'
  $('#gate').classList.toggle('jump', type === 3)
  $('#rider').style.bottom = '12%'
  $('.seat').removeAttribute('transform')
  $('#shadow').style.transform = 'translateX(-50%)'
  r.jump = false
  $('#timing span').style.left = (0.73 - r.width) * 100 + '%'
  $('#timing span').style.width = r.width * 200 + '%'
  hooves()
  steer(s.assist ? lane : r.lane)
  drawGate(0)
}
function steer(i) {
  if (!run || run.feedback || run.paused) return
  run.lane = s.assist ? gates[run.index][0] : i
  $('#rider').style.left = 17 + run.lane * 33 + '%'
  $('#shadow').style.left = $('#rider').style.left
}
function bindGestures(surface) {
  // Some WebViews suppress the click immediately after a swipe.
  const pause = surface.querySelector('button')
  pause.onpointerup = (e) => {
    if (e.isPrimary && e.button === 0) pauseRun()
  }
  let start
  surface.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0 || run.paused || run.feedback || e.target.closest('button'))
      return
    surface.setPointerCapture(e.pointerId)
    start = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp, index: run.index }
  }
  surface.onpointercancel = () => (start = null)
  surface.onpointerup = (e) => {
    if (!start || start.id !== e.pointerId) return
    const down = start
    start = null
    if (!run || down.index !== run.index || run.paused || run.feedback) return
    const dx = e.clientX - down.x,
      dy = e.clientY - down.y
    if (Math.abs(dx) >= 24 && Math.abs(dx) > Math.abs(dy))
      return steer(Math.max(0, Math.min(2, run.lane + Math.sign(dx))))
    if (Math.abs(dy) >= 24) return cue(dy < 0 ? 3 : 2)
    cue(e.timeStamp - down.time >= 300 ? 1 : 0)
  }
}
document.addEventListener('keydown', (e) => {
  if (!run || run.paused || e.repeat) return
  const actions = {
    ArrowLeft: () => steer(Math.max(0, run.lane - 1)),
    ArrowRight: () => steer(Math.min(2, run.lane + 1)),
    ArrowUp: () => cue(3),
    ArrowDown: () => cue(2),
    s: () => cue(0),
    t: () => cue(1),
  }
  if (Object.hasOwn(actions, e.key)) {
    e.preventDefault()
    actions[e.key]()
  }
})
function drawGate(t) {
  const lane = gates[run.index][0],
    z = 0.18 + t * t
  $('#gate').style.cssText =
    'left:' +
    (50 + (lane - 1) * Math.min(33, z * 46)) +
    '%;top:' +
    (36 + 62 * z) +
    '%;width:' +
    z * 35 +
    '%;height:' +
    z * 27 +
    '%'
  if (run.jump && t > 0.88) $('#gate').style.zIndex = '1'
  if (!run.feedback) $('#timing i').style.left = Math.min(t, 1) * 100 + '%'
}
function duration() {
  return (run.slow ? 2500 : 0) + 4200 - run.index * 250 + (s.assist ? 800 : 0)
}
// Only one clock may advance the run, including after a quick retry.
let pendingFrame
function scheduleFrame() {
  cancelAnimationFrame(pendingFrame)
  pendingFrame = requestAnimationFrame(frame)
}
// The same clock drives stride, takeoff, suspension and landing. No independent
// CSS cycle can move a leg while the rider is paused above an obstacle.
function ridePose(r, dt) {
  const speed = [1.55, 2.1, 1.3, 2.75][gates[r.index][1]]
  const rest = r.feedback && !r.jump && gates[r.index][1] === 2
  r.speed += ((rest ? 0 : speed) - r.speed) * Math.min(1, dt / 260)
  r.stride += r.speed * dt * 0.001
  const stride = r.stride * Math.PI * 2
  const flight = r.jump ? unit(r.elapsed / 840) : 0
  const height = 4 * flight * (1 - flight)
  const landing = r.jump ? Math.sin(Math.PI * unit((r.elapsed - 840) / 120)) : 0
  const reduced = reduceMotion()
  const beat = reduced ? 0 : Math.min(1, r.speed) * (1 - height)
  const bob = beat * Math.sin(stride) * 2 + landing * 3
  const lean = height * (reduced ? 0.05 : 0.18)
  $('.seat').setAttribute('transform', `translate(0 ${lean * 86 + bob}) scale(1 ${1 - lean})`)
  for (let i = 0; i < 2; i++) {
    const up = unit(Math.sin(stride + Math.PI * i)) * beat
    const tuck = up * 13 + height * 24
    const ankle = 17 + 4 * up + height * 3
    const knee = 159 - tuck * 0.58
    const foot = 186 - tuck
    const leg = $('.foot' + i)
    leg.children[0].setAttribute(
      'd',
      `M7 120Q28 104 27 131L23 ${knee - 6}Q24 ${knee} 21 ${knee + 4}L${ankle + 4} ${foot}h-9L14 ${knee + 4}Q11 ${knee} 13 ${knee - 6}Z`,
    )
    leg.children[1].setAttribute('transform', `translate(${ankle - 17} ${-tuck})`)
  }
  if (r.jump) {
    $('#rider').style.bottom = 12 + height * (reduced ? 8 : 24) + '%'
    $('#shadow').style.transform = 'translateX(-50%) scale(' + (1 - 0.46 * height) + ')'
    drawGate(r.takeoff + (1.28 - r.takeoff) * flight)
  }
}
function frame(now) {
  const r = run
  if (!r) return
  const dt = !r.paused && r.last ? Math.max(0, Math.min(100, now - r.last)) : 0
  r.elapsed += dt
  r.last = now
  if (!r.paused) {
    ridePose(r, dt)
    if (r.feedback) {
      if (r.elapsed > 960) {
        r.index++
        if (r.drill != null || r.index === 6) return finish()
        newGate()
      }
    } else {
      const t = r.elapsed / duration()
      drawGate(t)
      if (t >= 1) cue(-1)
    }
  }
  scheduleFrame()
}
function scoreGate(lane, correct, delta, width) {
  return [
    lane ? 4 : 0,
    correct ? 3 : 0,
    !correct ? 0 : delta <= width * 0.53 ? 3 : delta <= width ? 2 : 0,
  ]
}
function cue(i) {
  const r = run
  if (!r || r.paused || r.feedback) return
  const [lane, type] = gates[r.index]
  const delta = r.elapsed / duration() - 0.73
  const pts = scoreGate(lane === r.lane, i === type, Math.abs(delta), r.width)
  if (sum(pts) < r.min) {
    r.min = sum(pts)
    r.weakest = r.index
  }
  r.points = r.points.map((v, k) => v + pts[k])
  $('#cue').textContent = '+' + sum(pts) + ' / 10'
  $('#instruction').textContent = !pts[0]
    ? 'Falsche Spur'
    : !pts[1]
      ? 'Gefragt war ' + cues[type]
      : pts[2] === 3
        ? 'Perfektes Timing!'
        : delta < 0
          ? 'Etwas zu früh'
          : 'Etwas zu spät'
  tone(sum(pts) === 10 ? 900 : 320)
  r.takeoff = r.elapsed / duration()
  r.jump = i === 3
  r.feedback = true
  r.elapsed = 0
}
function pauseRun() {
  if (!run || run.paused) return
  run.paused = true
  modal(
    'Pause',
    btn('Weiterreiten', 'resumeRun()', 'primary') + btn('Ritt abbrechen', 'abortRun()', 'secondary'),
  )
  $('header button').onclick = resumeRun
}
function resumeRun() {
  overlay.hidden = true
  main.inert = false
  run.paused = false
  run.last = 0
}
function abortRun() {
  cancelAnimationFrame(pendingFrame)
  run = null
  go('Turnier')
}
function finish() {
  const r = run
  cancelAnimationFrame(pendingFrame)
  run = null
  const total = sum(r.base) + sum(r.points)
  if (!r.practice && r.points[0] >= 12) improve(1, 5)
  if (!r.practice) result(s, h, total)
  go('Turnier')
  const gate = r.drill ?? r.weakest
  const retry =
    btn('Tor ' + (gate + 1) + ' langsam üben', 'begin(true,' + gate + ',true)', 'secondary') +
    btn('Tor ' + (gate + 1) + ' im Turniertempo', 'begin(true,' + gate + ')', 'secondary')
  if (r.drill != null)
    return modal(
      'Tor ' + (gate + 1) + ' · ' + sum(r.points) + '/10',
      '<p>Spur ' +
        r.points[0] +
        '/4 · Hilfen ' +
        r.points[1] +
        '/3 · Timing ' +
        r.points[2] +
        '/3</p>' +
        retry +
        btn('Weiter', 'closeSheet()', 'primary'),
    )
  modal(
    r.practice ? 'Übung beendet' : 'Zieleinlauf!',
    `<div class="center award">${icon('medal')}<h2>${total} / 100 Punkte</h2>
  <h3>${r.practice ? 'Übungsritt ohne Preisgeld' : '+' + cost(prize(total))}</h3></div>
  <p>Spur ${r.points[0]}/24 · Hilfen ${r.points[1]}/18 · Timing ${r.points[2]}/18</p>
  <p>Pflege ${r.base[0]}/15 · Vertrauen ${r.base[1]}/10 · Training ${r.base[2]}/15</p>
  <p>${r.points[0] < 24 ? 'Versuche die Lenkhilfe.' : r.points[1] < 18 ? 'Achte auf die Hilfe über dem Tor.' : r.points[2] < 18 ? 'Triff die Mitte des grünen Felds.' : sum(r.base) < 40 ? 'Perfekter Ritt! Mit Pflege und Training holst du noch mehr heraus.' : 'Ein traumhaftes Team!'}</p>` +
      (r.min < 10 ? retry : '') +
      btn('Weiter', 'closeSheet()', 'primary'),
  )
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && run) pauseRun()
})
titleScreen()

document.addEventListener('visibilitychange', () => {
  if (document.hidden && run) pauseRun()
})
