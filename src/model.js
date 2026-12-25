'use strict'
const profiles = [
  [
    'Maja',
    'Neugierig',
    'Fuchsstute',
    6,
    0,
    'Entdeckt gern Neues. Erste Bachquerung gibt extra Vertrauen.',
  ],
  [
    'Fiete',
    'Gelassen',
    'Schimmelwallach',
    14,
    0,
    'Gibt anderen Mut an der Brücke. Hat ein größeres Zeitfenster im Parcours.',
  ],
  [
    'Nox',
    'Sportlich',
    'Rappwallach',
    8,
    950,
    'Verbraucht bei Ausritten und Turnieren weniger Energie.',
  ],
  ['Honey', 'Lernfreudig', 'Palominostute', 5, 740, 'Lernt beim Training besonders schnell.'],
  ['Pünktchen', 'Gesellig', 'Scheckstute', 9, 620, 'Fasst auf der Weide schneller Vertrauen.'],
]
profiles.push(
  [
    'Flora',
    'Fürsorglich',
    'Braune Stute',
    8,
    1350,
    'Zieht zusammen mit ihrem Fohlen Pip ein. Bis zu Pips erstem Geburtstag bleiben beide auf dem Hof.',
  ],
  [
    'Pip',
    'Verspielt',
    'Appaloosa',
    0,
    0,
    'Ein kleiner Stern und ein weißer Fleckenteppich. Pip liebt es, neue Dinge zu beschnuppern.',
  ],
  [
    'Bruno',
    'Sanft',
    'Fjordwallach',
    19,
    480,
    'Ein gemütlicher Senior. Bruno begleitet unsichere Pferde gern an der Brücke.',
  ],
)
const buildings = [
  ['Selbsttränke', 250, 'Jeden Morgen frisches Wasser in allen Boxen.', 'droplets'],
  [
    'Reitplatz',
    600,
    'Effektiver trainieren und pro Tag eine zusätzliche Einheit zu Hause planen.',
    'flag',
  ],
  [
    'Stallanbau',
    1200,
    'Zwei weitere Boxen mit Auslauf. Platz für insgesamt vier Pferde.',
    'house-plus',
  ],
]
buildings.push(
  [
    'Futterlager',
    800,
    'Automatisches Frühstück für alle Pferde nach Tageswechsel. Im Hofteam einstellbar.',
    'leaf',
  ],
  ['Weidestall', 1500, 'Ein fünfter Platz mit eigenem Auslauf. Benötigt den Stallanbau.', 'house-plus'],
)
buildings.push([
  'Familienstall',
  1800,
  'Drei weitere Plätze mit geschütztem Fohlenbereich. Benötigt den Weidestall.',
  'house-plus',
])
const careNames = ['Füttern', 'Wasser', 'Bürsten', 'Hufe', 'Ausmisten', 'Gesundheit']
function horse(id, day = 1) {
  return {
    id,
    name: profiles[id][0],
    ageDays: profiles[id][3] * 28 + (id === 6 ? 21 : 0),
    history: [
      {
        day,
        kind: 'arrival',
        note: id === 6 ? 'Mit Mama Flora auf der Ranch angekommen.' : 'Auf der Ranch angekommen.',
      },
    ],
    care: [false, false, false, false, false],
    mud: 7,
    energy: 100,
    trust: id < 2 ? 30 : 15,
    skill: [20, 35, 40, 15, 25, 30, 0, 60][id],
    social: false,
    moved: false,
    sick: false,
    recovery: false,
    raced: false,
    crossed: false,
    best: 0,
  }
}
function start() {
  return {
    day: 1,
    money: 150,
    idx: 0,
    herd: [horse(0), horse(1)],
    built: [],
    slots: 2,
    lesson: false,
    job: false,
    logs: [],
    silence: false,
    assist: false,
  }
}
const clamp = (v) => Math.min(100, Math.max(0, v))
const capacity = (s) =>
  s.built.includes(5) ? 8 : s.built.includes(4) ? 5 : s.built.includes(2) ? 4 : 2
const ready = (h) => h.care.every(Boolean)
const active = (h) => !h.sick && !h.recovery
const fee = (s) => 20 * s.herd.length
const earned = (s) =>
  s.herd.some(
    (h) =>
      ready(h) &&
      (s.task === 2 ? h.lifeDone : s.task === 1 ? h.crossedToday : h.social && (h.moved || !active(h))),
  )
function log(s, msg) {
  s.logs.unshift('Tag ' + s.day + ' · ' + msg)
  s.logs.length = Math.min(s.logs.length, 60)
}
function groom(h, i) {
  if (h.care[i]) return
  h.care[i] = true
  h.trust = clamp(h.trust + 2)
}
function meadow(s, group = s.herd) {
  for (const h of group) {
    if (!h.outside) {
      const friend = group.find((x) => x !== h && active(x))
      if (friend && active(h)) bond(h, friend, s.day)
    }
    h.outside = true
    if (!h.social) h.trust = clamp(h.trust + (h.id === 4 ? 10 : 4))
    h.social = true
    if (active(h)) h.moved = true
  }
}
function nextDay(s) {
  const cost = Math.min(fee(s), s.money)
  s.money -= cost
  log(s, 'Versorgung −' + cost + ' Taler' + (cost < fee(s) ? ' · Rest vom Hofverein' : ''))
  s.day++
  s.job = s.lesson = false
  s.slots = 2
  for (const h of s.herd) {
    if (!h.care[3] && !h.moved) h.sick = true
    if (!ready(h) || !h.social) h.trust = clamp(h.trust - 4)
    h.energy = clamp(h.energy + (h.care[4] ? 75 : 45))
    h.recovery = h.moved = h.social = h.raced = false
    h.care = [false, s.built.includes(0), false, false, false]
    h.mud = 7
    h.lifeDone = false
    if (!s.agePaused) birthday(s, h)
    h.outside = h.crossedToday = h.trained = false
  }
  s.task = 0
  delete s.visit
  delete s.booking
  s.guided = false
  s.services = []
  if (s.built.includes(3) && s.breakfast !== false) for (const x of s.herd) groom(x, 0)
  if (s.autoPasture) plannedPasture(s)
  for (const kind of ['helper', 'coach']) if (s[kind]) shift(s, kind)
}
function buy(s, market, id) {
  if (market && id === 6) return false
  const price = market ? profiles[id][4] : buildings[id][1]
  if (s.money < price) return false
  if (market) {
    if (id < 2 || s.herd.length + places(id) > capacity(s) || s.herd.some((h) => h.id === id))
      return false
    for (const n of id === 5 ? [5, 6] : [id]) {
      const x = horse(n, s.day)
      x.care[1] = s.built.includes(0)
      s.idx = s.herd.push(x) - 1
    }
    if (id === 5) {
      const [mother, foal] = s.herd.slice(-2)
      mother.bonds = { 6: 5 }
      foal.bonds = { 5: 5 }
      remember(mother, s.day, 'family', 'Mit ihrem Fohlen Pip eingezogen.')
    }
    if (s.horseGoal === id) s.horseGoal = null
  } else {
    if (
      s.built.includes(id) ||
      (id === 5 && !s.built.includes(4)) ||
      (id === 4 && !s.built.includes(2))
    )
      return false
    s.built.push(id)
    if (id === 0) s.herd.forEach((h) => (h.care[1] = true))
  }
  s.money -= price
  log(s, (market ? profiles[id] : buildings[id])[0] + ' · −' + price + ' Taler')
  return true
}
function prep(h) {
  return [
    h.care.filter(Boolean).length * 2 + (h.social ? 3 : 0) + (h.moved ? 2 : 0),
    Math.round(h.trust / 10),
    Math.round(h.skill * 0.15),
  ]
}
const sum = (a) => a.reduce((x, y) => x + y, 0)
const prize = (score) => (score >= 90 ? 300 : score >= 75 ? 200 : score >= 60 ? 120 : 60)
function blocked(s, h, race = false, lesson = false) {
  if (h.sick) return 'Bitte ruf die Tierärztin unter Gesundheit.'
  if (h.recovery) return 'Heute ist Ruhetag nach der Behandlung.'
  if (sportIssue(s, h)) return sportIssue(s, h)
  if (race && !cup(s.day)) return cupHint(s.day) + ' · Üben kostet 0 Taler.'
  if (race && h.raced) return 'Heute schon gestartet. ' + cupHint(s.day, true)
  if (!h.care[0] || !h.care[1] || !h.care[3]) return 'Erst füttern, Wasser geben und Hufe prüfen.'
  if (h.energy < 35) return 'Zu müde. Zeit zum Ausruhen!'
  if (s.slots < 1 && !(lesson && s.built.includes(1) && !s.lesson))
    return 'Beide Zeitfenster sind belegt. Morgen geht es weiter.'
  return ''
}
function spend(s, h, lesson = false) {
  if (lesson && s.built.includes(1) && !s.lesson) s.lesson = true
  else s.slots--
  h.energy -= h.id === 2 ? 20 : 35
  h.moved = true
}
function result(s, h, points) {
  if (sportIssue(s, h) || !cup(s.day) || !h.raced || h.paidDay === s.day) return
  h.paidDay = s.day
  remember(h, s.day, 'cup', 'Erstes Turnier · ' + points + ' Punkte')
  if (points > h.best)
    remember(h, s.day, 'record' + points, 'Persönlicher Rekord · ' + points + ' Punkte')
  h.best = Math.max(h.best, points)
  s.money += prize(points)
  log(s, h.name + ' · ' + points + ' Punkte · +' + prize(points) + ' Taler')
}

const days = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag']
const weekday = (d) => days[(d - 1) % 7]
const cup = (d) => d % 7 === 3 || d % 7 === 6
function nextCup(day, after = false) {
  let d = day + Number(after)
  while (!cup(d)) d++
  return d
}
function cupHint(day, after = false) {
  const n = nextCup(day, after)
  return (
    ['Heute ist Turnier!', 'Morgen ist Turnier!'][n - day] ||
    'Cup am ' + weekday(n) + ' · in ' + (n - day) + ' Tagen'
  )
}
function bond(x, y, day) {
  x.bonds = x.bonds || {}
  x.bonds[y.id] = (x.bonds[y.id] || 0) + 1
  if (x.bonds[y.id] === 3) remember(x, day, 'friend' + y.id, 'Neue Freundschaft mit ' + y.name + '.')
}
function companion(s, x, trail = false) {
  return s.herd
    .filter((y) => y !== x && active(y) && (!trail || (!familyTime(s, y) && phase(y) !== 1)))
    .sort((a, b) => (x.bonds?.[b.id] || 0) - (x.bonds?.[a.id] || 0))[0]
}
// Profile ids are unique for the lifetime of a farm and survive renaming and reordering.
const places = (id) => (id === 5 ? 2 : 1)
const phaseNames = ['Fohlen', 'Jungpferd', 'Erwachsen', 'Senior']
const years = (x) => Math.floor(x.ageDays / 28)
const phase = (x) => (years(x) < 1 ? 0 : years(x) < 4 ? 1 : years(x) < 18 ? 2 : 3)
const familyTime = (s, x) =>
  (x.id === 6 && phase(x) === 0) || (x.id === 5 && s.herd.some((y) => y.id === 6 && phase(y) === 0))
function sportIssue(s, x) {
  if (familyTime(s, x))
    return 'Mutter und Fohlen bleiben bis zum ersten Geburtstag zusammen. Besuche die beiden auf der Weide.'
  return [
    'Heute ist Zeit zum Spielen.',
    'Noch zu jung für den Sattel. Übe das Führen am Boden.',
    '',
    'Im Ruhestand · Ein ruhiger Spaziergang passt heute besser.',
  ][phase(x)]
}
function remember(x, day, kind, note) {
  if (!x.history.some((e) => e.kind === kind)) x.history.push({ day, kind, note })
}
function migrate(s) {
  for (const x of s.herd) {
    if (x.history) continue
    x.ageDays = profiles[x.id][3] * 28
    x.history = [
      { day: s.day, kind: 'import', note: 'Chronik begonnen · ' + x.name + ' ist schon auf dem Hof.' },
    ]
    if (x.crossed) remember(x, s.day, 'bridge', 'Die Brücke ist bereits vertraut.')
    if (x.best) remember(x, s.day, 'cup', 'Bisheriger Turnierrekord · ' + x.best + ' Punkte')
    if (x.favorite) remember(x, s.day, 'favorite', 'Lieblingsstelle am Hals entdeckt.')
    for (const y of s.herd)
      if (x.bonds?.[y.id] >= 3)
        remember(x, s.day, 'friend' + y.id, 'Bereits mit ' + y.name + ' befreundet.')
  }
  return s
}
function birthday(s, x) {
  const before = phase(x)
  x.ageDays++
  if (x.ageDays % 28 !== 0) return
  const note =
    years(x) + '. Geburtstag' + (before === phase(x) ? '' : ' · Jetzt ' + phaseNames[phase(x)]) + '!'
  remember(x, s.day, 'birthday' + years(x), note)
  log(s, x.name + ' · ' + note)
}
function groups(s) {
  const ids = s.pair || []
  const first = s.herd.filter((x) => ids.includes(x.id))
  const splitFamily = first.filter((x) => familyTime(s, x)).length === 1
  return first.length === 2 && s.herd.length >= 4 && !splitFamily
    ? [first, s.herd.filter((x) => !first.includes(x))]
    : [s.herd]
}
// Pair the closest friends first. Prioritize a dependent foal over every other bond.
function pastureOrder(s, group) {
  const left = group.slice(),
    order = []
  while (left.length > 1) {
    let best = -1,
      pair
    for (const x of left)
      for (const y of left)
        if (y !== x) {
          const score =
            familyTime(s, x) && familyTime(s, y)
              ? Infinity
              : (x.bonds?.[y.id] || 0) + (y.bonds?.[x.id] || 0)
          if (score > best) {
            pair = [x, y]
            best = score
          }
        }
    for (const x of pair) {
      order.push(x)
      left.splice(left.indexOf(x), 1)
    }
  }
  return [...order, ...left]
}
function plannedPasture(s) {
  for (const herd of groups(s)) {
    const group = pastureOrder(s, herd)
    for (let i = 0; i < group.length; i += 2) {
      const pair = group.slice(i, i + 2)
      if (pair.length === 1) pair.push(group[0])
      meadow(s, pair)
    }
  }
}
const roles = { helper: { name: 'Stallhilfe', salary: 55 }, coach: { name: 'Trainerin', salary: 80 } }
function roster(s, kind) {
  const eligible = s.herd.filter((x) =>
    kind === 'helper'
      ? !x.care[0] || !x.care[4]
      : active(x) && !sportIssue(s, x) && x.skill < 100 && x.energy >= 35 && !x.trained,
  )
  return eligible
    .sort((a, b) => Number(b.id === s[kind + 'First']) - Number(a.id === s[kind + 'First']))
    .slice(0, kind === 'helper' ? 4 : 2)
}
function shift(s, kind) {
  const { name, salary } = roles[kind]
  if (!s.services) s.services = []
  if (s.services.includes(kind)) return 'Heute bereits im Einsatz.'
  const selected = roster(s, kind)
  if (!selected.length) return 'Heute keine passenden Aufgaben.'
  if (s.money < salary) return 'Zu wenige Taler für den Einsatz.'
  s.money -= salary
  for (const x of selected) {
    if (kind === 'helper') {
      groom(x, 0)
      groom(x, 4)
    } else {
      for (const i of [0, 1, 3]) groom(x, i)
      remember(x, s.day, 'lesson', 'Erste Trainingseinheit.')
      x.energy -= 25
      x.moved = x.trained = true
      x.skill = clamp(x.skill + 12)
    }
  }
  s.services.push(kind)
  const msg = name + ' · −' + salary + ' Taler · ' + selected.map((x) => x.name).join(', ')
  log(s, msg)
  return msg
}
function guide(s, h) {
  if (s.guided || blocked(s, h)) return false
  spend(s, h)
  s.money += 90
  s.guided = true
  log(s, h.name + ' · Gästeausritt +90 Taler')
  return true
}
