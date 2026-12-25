'use strict'
// Visiting riders also take bookings on days without a walk-in visitor.
const riders = [
  {
    name: 'Lina',
    colors: [1, 1, 1, 1],
    hair: 2,
    wish: 'Ich mag es ruhig. Lieber ein Picknick als ein Abenteuer!',
  },
  {
    name: 'Jona',
    colors: [0, 3, 2, 2],
    hair: 1,
    bold: true,
    wish: 'Ich liebe Abenteuer! Am Bach würde ich gern durch die Furt.',
  },
]
const errands = [
  {
    name: 'Mira',
    colors: [2, 1, 3, 3],
    hair: 0,
    title: 'Erfrischung',
    pay: 25,
    wish: 'Nach dem langen Weg hätte ich gern etwas Kühles ohne Zucker.',
    options: ['Frisches Wasser', 'Heiße Schokolade'],
    answer: 0,
    reply: 'Ah, das tut gut. Danke für das Wasser!',
  },
  {
    name: 'Emil',
    colors: [0, 2, 0, 0],
    hair: 1,
    title: 'Stallführung',
    pay: 35,
    wish: 'Zeigst du mir, wo die Pferde schlafen? Und wie begrüße ich sie?',
    options: ['Auf die Koppel', 'Zum Stall'],
    answer: 1,
    reply: 'Jetzt weiß ich, wie ich mich den Pferden nähern darf!',
  },
]
const visitor = () =>
  [riders[0], null, riders[1], null, errands[0], null, errands[1], null][(s.day - 1) % 8]
const client = () => (riders.includes(visitor()) ? visitor() : riders[Math.floor(s.day / 2) % 2])
const canBook = () => !s.guided && !(visitor() && !visitor().pay && s.visit === 'declined')
function needs(x) {
  const list = []
  if (x.sick) list.push([5, 'Tierärztin'])
  x.care.forEach((done, i) => {
    if (i === 3 && shoeDue(x)) list.push([3, 'Beschlag'])
    else if (!done) list.push([i, careNames[i]])
  })
  if (!x.social || (active(x) && !x.moved)) list.push([6, 'Weidezeit'])
  return list
}
function yardExtras() {
  const guest = visitor()
  const alert = s.herd.some((x) => needs(x).length)
  return (
    (alert ? btn('<b>!</b>', 'toDo()', 'alertCare', false, 'Offene Pflege') : '') +
    (guest && !s.visit && (guest.pay || !s.guided)
      ? btn(
          `<span class="walkerBody" style="--coat:${colors(guest)[3]};--skin:${colors(guest)[0]}"><i></i><i></i>${portrait(guest)}</span><b>${guest.name}</b>`,
          'welcomeGuest()',
          'arrival',
          false,
          guest.name + ' begrüßen',
        )
      : '')
  )
}
function toDo() {
  modal(
    'Wer braucht dich?',
    s.herd
      .map((x, i) => {
        const list = needs(x)
        return list.length
          ? `<article class="chores">${horsePic(x)}<div><h3>${x.name}</h3>${list.map(([k, label]) => btn(label, 'doCare(' + i + ',' + k + ')')).join('')}</div></article>`
          : ''
      })
      .join(''),
  )
}
function doCare(i, k) {
  if (k === 6) return go('Ausritt')
  choose(i)
  care(k)
}
function tasks() {
  const guest = visitor(),
    clientToday = client()
  const rideHorse = s.herd.find((x) => !blocked(s, x)),
    showHorse = s.herd.find((x) => !festivalIssue(x))
  const raceHorse = s.herd.find((x) => !blocked(s, x, true))
  const paid = s.herd.filter((x) => x.paidDay === s.day)
  const row = (ic, title, text, action, done = false) =>
    btn(
      icon(done ? 'circle-check' : ic) +
        `<span>${title}<small>${done ? 'Erledigt · ' : ''}${text}</small></span>` +
        icon('chevron-right'),
      action,
      'taskRow' + (done ? ' complete' : ''),
    )
  const collectable = earned(s) && !s.job
  const missing = h.care.map((done, i) => (done ? '' : careNames[i])).filter(Boolean)
  const goal = ['Weidezeit', 'Sonnenbach', 'Zeit zu zweit'][s.task || 0]
  const goalDone =
    s.task === 2 ? h.lifeDone : s.task === 1 ? h.crossedToday : h.social && (h.moved || !active(h))
  const progress = s.job
    ? 'Ausgezahlt'
    : collectable
      ? 'Jetzt abholen'
      : h.name +
        ' · ' +
        h.care.filter(Boolean).length +
        '/5 · ' +
        [...missing, goalDone ? '✓ ' + goal : goal].join(', ')
  modal(
    'Wie verdiene ich Taler?',
    `<p>Taler verdienst du im Spiel. Hier kannst du kein echtes Geld ausgeben.</p>
 <h3>Hoftag ${s.day} · ${s.slots}/2 Zeitfenster frei</h3>` +
      row('fence', 'Hofauftrag · 160 Taler', progress, collectable ? 'collect()' : 'job()', s.job) +
      (guest?.pay && s.visit !== 'declined'
        ? row(
            'users',
            guest.title + ' · ' + guest.pay + ' Taler',
            guest.name + ' · ' + (s.visit === 'accepted' ? 'Angenommen · ' : '') + 'kein Zeitfenster',
            'welcomeGuest()',
            s.visit === 'done',
          )
        : '') +
      (canBook() || s.guided
        ? row(
            'route',
            'Gästeausritt · 90 Taler',
            s.guided
              ? 'Ausgezahlt'
              : clientToday.name +
                  ' · ' +
                  (s.booking ? 'Gebucht · ' : '') +
                  '1 Zeitfenster · ' +
                  (rideHorse ? rideHorse.name + ' ist bereit' : blocked(s, h)),
            s.guided ? "go('Ausritt')" : 'welcomeGuest(true)',
            s.guided,
          )
        : '') +
      row(
        'flag',
        'Hoffest · 100 Taler',
        s.showDay === s.day
          ? 'Ausgezahlt'
          : showHorse
            ? showHorse.name + ' · Reitplatz · 1 Zeitfenster'
            : festivalIssue(h),
        'showFestival()',
        s.showDay === s.day,
      ) +
      row(
        'trophy',
        'Cup · 60 bis 300 Taler',
        (paid.length ? 'Ausgezahlt für ' + paid.map((x) => x.name).join(', ') + '. ' : '') +
          (raceHorse ? raceHorse.name + ' kann starten' : cupHint(s.day, !!paid.length)) +
          ' · Ab 60/75/90 Punkten gibt es 120/200/300 Taler.',
        "go('Turnier')",
        !!paid.length && !raceHorse,
      ) +
      '<h3>Handyzeit</h3>' +
      row(
        'sun',
        '<span class="dailyTitle">' + dailyTitle() + '</span>',
        'Tagesereignis · Wechsel um 00:01 Uhr',
        'daily()',
      ),
  )
}
function showFestival() {
  if (festivalIssue(h)) {
    const i = s.herd.findIndex((x) => !festivalIssue(x))
    if (i >= 0) switchHorse(i - s.idx)
  }
  festival()
}
function greeting(g) {
  return `<div class="greeting">${portrait(g)}<div><h3>${g.name}</h3>„${g.wish}“</div></div>`
}
function welcomeGuest(rideOnly = false) {
  const g = rideOnly ? client() : visitor()
  if (!g) return
  if (!g.pay) {
    if (!canBook()) return
    return modal(
      'Gästeausritt',
      greeting(g) +
        '<p>1 Zeitfenster · 90 Taler für die fertige Tour. Wähle Pferd, Weg und Halt beim Ausritt.</p>' +
        btn(s.booking ? 'Weiterplanen' : 'Buchung annehmen', 'bookRide(true)', 'primary') +
        (visitor() === g ? btn('Heute absagen', 'declineVisit()', 'secondary') : ''),
    )
  }
  if (s.visit === 'done')
    return modal(g.title, greeting(g) + '<p>' + g.reply + ' Du hast ' + g.pay + ' Taler erhalten.</p>')
  if (s.visit === 'declined') return
  modal(
    g.title,
    greeting(g) +
      '<p>Kein Zeitfenster nötig · ' +
      g.pay +
      ' Taler</p>' +
      (s.visit === 'accepted'
        ? g.options.map((t, i) => btn(t, 'serveGuest(' + i + ')', 'secondary')).join('')
        : btn('Auftrag annehmen', 'acceptVisit()', 'primary')) +
      btn('Heute absagen', 'declineVisit()', 'soft'),
  )
}
function acceptVisit() {
  if (!visitor()?.pay || s.visit) return
  s.visit = 'accepted'
  save()
  welcomeGuest()
}
function declineVisit() {
  if (!visitor() || s.visit === 'done') return
  if (!visitor().pay) delete s.booking
  s.visit = 'declined'
  closeSheet()
  toast('Bis zum nächsten Mal!')
}
function serveGuest(choice, inside = false) {
  const g = visitor()
  if (!g?.pay || s.visit !== 'accepted') return
  if (choice !== (inside ? 0 : g.answer))
    return toast('Lies noch einmal, was sich ' + g.name + ' wünscht.')
  if (g === errands[1] && !inside)
    return modal(
      'Im Stall',
      '<img class="vista" alt="" src="art/hof.webp"><p>Wie begrüßen wir ' +
        h.name +
        '?</p>' +
        btn('Von vorne ruhig ansprechen', 'serveGuest(0,true)', 'secondary') +
        btn('Von hinten überraschen', 'serveGuest(1,true)', 'secondary'),
    )
  s.visit = 'done'
  s.money += g.pay
  log(s, g.title + ' mit ' + g.name + ' · +' + g.pay + ' Taler')
  closeSheet()
  toast(g.reply + ' +' + g.pay + ' Taler')
}
function bookRide(withGuest) {
  if (withGuest && !canBook()) return
  s.booking = withGuest
  if (visitor() === client()) {
    if (withGuest) s.visit = 'accepted'
    else delete s.visit
  }
  go('Ausritt')
}
const paths = [
  [
    'Tannenwald',
    'trees',
    'event0',
    'Leicht',
    'Spurensuche',
    'Hinter den Bäumen knackt es. Ihr entdeckt Rehspuren.',
    'Leise vom Weg aus schauen',
    'Den Spuren hinterherreiten',
    0,
  ],
  [
    'Bergsee',
    'mountain',
    'event1',
    'Mittel',
    'Aussicht',
    'Ein schmaler Hang führt zum Aussichtspunkt.',
    'Nebeneinander galoppieren',
    'Im Schritt hintereinander gehen',
    1,
  ],
  [
    'Sonnenbach',
    'droplets',
    'bach',
    'Mittel',
    'Furt',
    'Das Wasser glitzert. Wie findet ihr die flache Stelle?',
    'Dem markierten Weg folgen',
    'Am steilen Ufer hinunterreiten',
    0,
  ],
]
function planner(issue) {
  const g = client()
  return `<div class="row"><h3>Dein Pferd</h3><small>${icon('zap')} Energie</small></div>
 <div class="mounts${s.herd.length > 2 ? ' many' : ''}">${s.herd.map((x, i) => btn(horsePic(x) + '<b>' + x.name + ' · ' + x.energy + '%</b><small>' + (!active(x) ? 'Ruhe nötig' : sportIssue(s, x) ? 'Nur Bodenarbeit' : !s.slots ? 'Keine Zeit' : x.energy < 35 ? 'Zu müde' : blocked(s, x) ? 'Pflege fehlt' : 'Bereit') + '</small>', 'switchHorse(' + (i - s.idx) + ')', x === h ? 'chosen' : '', false, x.name + ' wählen')).join('')}</div>
 ${issue ? btn(h.name + ' · ' + issue + icon('chevron-right'), "go('Stall')", 'notice') : ''}
 ${canBook() ? btn(portrait(g) + '<span><b>' + (s.booking ? 'Unterwegs mit ' : 'Mit ') + g.name + (s.booking ? ' · 90 Taler' : ' reiten?') + '</b><small>' + (s.booking ? g.wish : g.bold ? 'Mag Abenteuer · 90 Taler' : 'Mag ruhige Wege · 90 Taler') + '</small></span>' + icon('chevron-right'), 'welcomeGuest(true)', 'taskRow booking') + (s.booking ? btn('Allein planen', 'bookRide(false)', 'soft') : '') : s.guided ? '<small>✓ Gästeausritt erledigt · 90 Taler</small>' : ''}
 <div class="row"><h3>Dein Weg</h3><small>Je 1 Zeitfenster</small></div><div class="routes">${paths
   .map(([name, ic, pic, level, stop], i) =>
     btn(
       `<img src="art/${pic}.webp" alt=""><b>${icon(ic)} ${name}</b><small>${level}</small><span>Picknick oder ${stop}</span>`,
       'plan(' + i + ')',
       '',
       !!issue,
       name,
     ),
   )
   .join('')}</div>`
}
function tripTeam() {
  const guest = trip?.guest
  return `<div class="tripTeam">${portrait(rider())}${horsePic(h)}${guest ? portrait(guest) : ''}<span>${rider().name} und ${h.name}${guest ? ' mit ' + guest.name : ''}</span></div>`
}
function plan(i, reason = '') {
  if (blocked(s, h)) return
  const [name, , pic, , stop] = paths[i]
  trip = { i, guest: s.booking ? client() : null, stop: 0 }
  modal(
    name,
    `<img class="vista" alt="" src="art/${pic}.webp">
 <h3>${h.name} · ${h.energy}% Energie</h3><small>1 Zeitfenster · ${h.id === 2 ? 20 : 35} Energie${trip.guest ? ' · 90 Taler' : ''}</small>` +
      (reason
        ? '<p class="warn">' + reason + '</p>'
        : trip.guest
          ? greeting(trip.guest)
          : '<p>Welchen Halt möchtet ihr unterwegs machen?</p>') +
      btn(icon('leaf') + 'Picknick · +4 Vertrauen', 'stopOver(1)', 'secondary') +
      btn(icon('zap') + stop + ' · +4 Training · 10 Energie extra', 'stopOver(2)', 'secondary') +
      btn('Ohne Halt losreiten', 'stopOver(0)', 'primary'),
  )
}
function stopOver(stop) {
  if (!trip || blocked(s, h)) return
  const { i, guest } = trip
  if (stop === 2 && guest && !guest.bold)
    return plan(
      i,
      guest.name +
        ' sagt „Das ist mir zu aufregend! Können wir ein Picknick machen oder direkt weiterreiten?“',
    )
  if (stop === 2 && h.energy < 45)
    return plan(
      i,
      h.name + ' braucht für dieses Abenteuer mindestens 45 Energie. Wähle eine ruhige Strecke.',
    )
  trip.stop = stop
  if (!stop) return continueTrip()
  const [, , pic, , place, question, a, b] = paths[i]
  const quiet = stop === 1
  const options = quiet
    ? ['Am Wegrand die Zügel loslassen', 'An der Wiese halten und Wasser anbieten']
    : [a, b]
  modal(
    quiet ? 'Picknickpause' : place,
    `<img class="vista" alt="" src="art/${quiet ? 'wiese' : pic}.webp"><p>${quiet ? h.name + ' schnaubt. Wo macht ihr eine sichere Pause?' : question}</p>` +
      options.map((o, k) => btn(o, 'continueTrip(' + k + ')', 'secondary')).join('') +
      btn('Halt ändern', 'plan(' + i + ')', 'soft'),
  )
}
function continueTrip(answer) {
  if (!trip) return
  const { i, stop } = trip
  if (stop && answer !== (stop === 1 ? 1 : paths[i][8]))
    return toast('Achte auf einen sicheren Platz für euch beide.')
  if (i === 2) ride()
  else explore(i)
}
// No time, bonuses or payment until the final decision of the outing.
function finishTrip() {
  const { guest, stop } = trip
  let note = ''
  if (guest) {
    if (!guide(s, h)) return ''
    s.booking = false
    if (guest === visitor()) s.visit = 'done'
    note =
      ' ' +
      guest.name +
      (stop === 1
        ? ' genießt die Pause im Grünen.'
        : stop === 2
          ? ' jubelt über euer Abenteuer!'
          : ' bedankt sich für den Ausritt.') +
      ' +90 Taler'
  } else spend(s, h)
  if (stop) {
    const key = stop === 1 ? 'trust' : 'skill'
    const gain = Math.min(4, 100 - h[key])
    h[key] += gain
    if (stop === 2) h.energy -= 10
    note +=
      ' · ' + (stop === 1 ? 'Picknick · Vertrauen' : paths[trip.i][4] + ' · Training') + ' +' + gain
  }
  trip = null
  return note
}
