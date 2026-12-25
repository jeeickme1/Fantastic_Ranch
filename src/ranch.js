'use strict'
function yard() {
  const paddock = s.herd.slice(0, 2)
  return `<div class="yard">
    ${yardExtras()}<div class="paddock">${paddock.map((x) => `<span class="resident">${figure(x.id, 'yard')}</span>`).join('')}</div>
    ${btn('Zum Stall', "go('Stall')", 'sign stableLink')}
    ${btn('Koppel', "go('Ausritt')", 'sign fieldLink')}
    <div class="plots">${buildings
      .map(([name, , , symbol], i) =>
        btn(
          (s.built.includes(i)
            ? `<img draggable="false" alt="" src="art/bld${i}.webp">`
            : `<span>${icon(symbol)} +</span>`) + `<small>${name}</small>`,
          'preview(0,' + i + ')',
          'plot',
          false,
          name,
        ),
      )
      .join('')}</div>
    ${s.bunting ? '<div class="bunting"></div>' : ''}
    </div>`
}
function animateYard() {
  const nodes = Array.from(document.querySelectorAll('.resident'))
  const start = performance.now()
  function update(now) {
    if (!nodes[0]?.isConnected) return
    if (!overlay.hidden) return requestAnimationFrame(update)
    const t = (now - start) / 1000
    nodes.forEach((node, i) => {
      const cycle = (t + i * 5) % 16,
        left = cycle >= 8,
        step = cycle % 8
      const moving = active(s.herd[i]) && !reduceMotion()
      const x = moving ? smooth(step / 2) : 0
      node.style.left = 1 + i * 51 + (moving ? 14 * (left ? 1 - x : x) : 0) + '%'
      pose(node, t, {
        distance: (14 * 200) / (i ? 33 : 37),
        progress: x,
        left: moving ? left : i === 1,
        turn: moving ? smooth((step - 6) / 2) : 0,
        grass: Math.min(1, Math.max(0, Math.min(step - 2, 6 - step))),
      })
    })
    if (!reduceMotion()) requestAnimationFrame(update)
  }
  update(start)
}
const excursions = [
  [
    'Im Tannenwald',
    'Ein Eichhörnchen raschelt im Laub. Die Ohren spitzen sich.',
    'Anhalten und schnuppern lassen',
    'Schnell vorbeitraben',
    'Dein Pferd schaut dem Eichhörnchen ruhig nach.',
  ],
  [
    'Am Bergsee',
    'Eine Ente schwimmt auf euch zu. Am Steg ist es rutschig.',
    'Über den nassen Steg reiten',
    'Am festen Ufer entlangführen',
    'Ihr entdeckt Entenküken im Schilf.',
  ],
]
function explore(i, choice) {
  if (!trip || blocked(s, h)) return
  const [name, question, a, b, note] = excursions[i]
  const scene = `<img class="vista" alt="" src="art/event${i}.webp">`
  if (choice == null)
    return modal(
      name,
      scene +
        tripTeam() +
        '<p>' +
        question +
        '</p>' +
        [a, b].map((x, k) => btn(x, 'explore(' + i + ',' + k + ')', 'secondary')).join(''),
    )
  if (i !== choice) return toast(i ? 'Bleib auf sicherem Boden.' : 'Gib deinem Pferd Zeit.')
  const reward = finishTrip()
  const gain = Math.min(100 - h.trust, i ? 7 : 13),
    training = Math.min(100 - h.skill, i ? 10 : 4)
  h.trust += gain
  h.skill += training
  remember(h, s.day, 'path' + i, note)
  log(s, h.name + ' · ' + name)
  save()
  modal(
    name,
    scene +
      '<p>' +
      note +
      reward +
      '</p><h3>Vertrauen +' +
      gain +
      ' · Training +' +
      training +
      '</h3>' +
      btn('Zum Hof', "go('Hof')", 'primary'),
  )
}
function festivalIssue(h) {
  const age = phase(h)
  return !s.built.includes(1)
    ? 'Baue einen Reitplatz für das Publikum.'
    : !age || familyTime(s, h)
      ? 'Flora und ihr Fohlen schauen zusammen zu.'
      : s.showDay === s.day
        ? 'Morgen gibt es wieder eine Vorstellung.'
        : !active(h) || !ready(h)
          ? 'Ein gesundes, rundum versorgtes Pferd kann mitmachen.'
          : !s.slots || h.energy < 15
            ? 'Du brauchst ein Zeitfenster und 15 Energie.'
            : ''
}
function festival(step = 0, choice) {
  const age = phase(h),
    issue = festivalIssue(h)
  const title = ['', 'Am Halfter', 'Freiarbeit', 'Seniorengruß'][age]
  const show = `<div class="festival">${horsePic(h)}</div>`
  if (!step)
    return modal(
      'Sonnenbach-Hoffest',
      show +
        `<p>${h.name} · ${issue || title + ' auf dem Reitplatz. Für eure Vorstellung gibt es einen Wimpel und 100 Taler.'}</p>` +
        btn('Auftreten · 1 Zeitfenster', 'festival(1)', 'primary', !!issue) +
        btn('Pferd wechseln', "go('Stall')", 'secondary') +
        (s.fest
          ? btn('Wimpel am Zaun · ' + (s.bunting ? 'An' : 'Aus'), 'decorate()', 'secondary')
          : ''),
    )
  if (issue) return
  const act = [
    ['Das Publikum klatscht. Dein Pferd spitzt die Ohren.', 'Ruhig begrüßen', 'Sofort loslaufen', 0],
    [
      age === 3
        ? 'Ihr habt den Gruß geübt. Was schont die Gelenke?'
        : age === 1
          ? 'Das Halfter ist locker. Wie führt ihr die Runde?'
          : 'Wie folgt dir dein Pferd frei durch den Ring?',
      'Schnell im Kreis rennen',
      age === 3
        ? 'Im Stand grüßen'
        : age === 1
          ? 'Zusammen im Schritt'
          : 'Einladen und langsam vorausgehen',
      1,
    ],
    ['Die Musik verklingt.', 'Anhalten und loben', 'Noch einmal antreiben', 0],
  ]
  if (choice != null) {
    if (choice !== act[step - 1][3]) return toast('Ganz ruhig. Versuch es noch einmal.')
    step++
    tone()
  }
  if (step <= act.length) {
    const [q, a, b] = act[step - 1]
    return modal(
      title + ' · ' + step + '/3',
      show +
        '<p>' +
        q +
        '</p>' +
        [a, b].map((x, i) => btn(x, 'festival(' + step + ',' + i + ')', 'secondary')).join(''),
    )
  }
  s.slots--
  h.energy -= 15
  h.moved = true
  s.money += 100
  s.showDay = s.day
  const first = !s.fest
  s.fest = s.bunting = true
  remember(h, s.day, 'festival' + age, 'Hoffest · ' + title)
  log(s, h.name + ' beim Hoffest · +100 Taler')
  go('Hof')
  modal(
    'Applaus für ' + h.name + '!',
    show +
      (first
        ? `<article class="award">${icon('medal')}<h3>Euer erstes Hoffest</h3><b>${rider().name} und ${h.name} · Tag ${s.day}</b><p>Die Wimpel am Zaun erinnern an eure Vorstellung. Im freien Spiel kannst du den Hof weiter ausbauen, neue Pferde kennenlernen und wieder auftreten.</p></article>`
        : '') +
      '<p>+100 Taler für eure Vorstellung!</p>' +
      btn('Zum Hof', 'closeSheet()', 'primary'),
  )
}
function decorate() {
  s.bunting = !s.bunting
  closeSheet()
}
