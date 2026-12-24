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
const careNames = ['Füttern', 'Wasser', 'Bürsten', 'Hufe', 'Ausmisten', 'Gesundheit']
function horse(id) {
  return {
    id,
    name: profiles[id][0],
    care: [false, false, false, false, false],
    mud: 7,
    energy: 100,
    trust: id < 2 ? 30 : 15,
    skill: [20, 35, 40, 15, 25][id],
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
const capacity = (s) => (s.built.includes(2) ? 4 : 2)
const ready = (h) => h.care.every(Boolean)
const active = (h) => !h.sick && !h.recovery
const fee = (s) => 20 * s.herd.length
const earned = (s) => s.herd.some((h) => ready(h) && h.social && h.moved && !h.sick)
function log(s, msg) {
  s.logs.unshift('Tag ' + s.day + ' · ' + msg)
  s.logs.length = Math.min(s.logs.length, 60)
}
function groom(h, i) {
  if (h.care[i]) return
  h.care[i] = true
  h.trust = clamp(h.trust + 2)
}
function meadow(s) {
  for (const h of s.herd) {
    if (!h.social) h.trust = clamp(h.trust + (h.id === 4 ? 10 : 4))
    h.social = true
    if (active(h)) h.moved = true
  }
}
function nextDay(s) {
  const cost = Math.min(fee(s), s.money)
  s.money -= cost
  log(s, 'Versorgung −' + cost + ' HT' + (cost < fee(s) ? ' · Rest vom Hofverein' : ''))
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
  }
}
function buy(s, market, id) {
  const price = market ? profiles[id][4] : buildings[id][1]
  if (s.money < price) return false
  if (market) {
    if (id < 2 || s.herd.length >= capacity(s) || s.herd.some((h) => h.id === id)) return false
    s.idx = s.herd.push(horse(id)) - 1
    s.herd[s.idx].care[1] = s.built.includes(0)
  } else {
    if (s.built.includes(id)) return false
    s.built.push(id)
    if (id === 0) s.herd.forEach((h) => (h.care[1] = true))
  }
  s.money -= price
  log(s, (market ? profiles[id] : buildings[id])[0] + ' · −' + price + ' HT')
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
  if (race && h.raced) return 'Heute schon gestartet. Morgen geht es weiter.'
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
  if (!h.raced || h.paidDay === s.day) return
  h.paidDay = s.day
  h.best = Math.max(h.best, points)
  s.money += prize(points)
  log(s, h.name + ' · ' + points + ' Punkte · +' + prize(points) + ' HT')
}
