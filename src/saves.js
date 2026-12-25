'use strict'
const key = 'sonnenbach-05'
const slots = ['Meine Sicherung', 'Vor dem letzten Tageswechsel', 'Vor Neustart oder Wiederherstellung']
const slotKey = (i) => key + '-copy-' + i
const maxFileSize = 2 * 1024 * 1024
let storageError = false
function readSlot(name) {
  try {
    return localStorage.getItem(name)
  } catch {
    storageError = true
    return null
  }
}
function writeSlot(name, value) {
  try {
    localStorage.setItem(name, value)
    storageError = false
    return true
  } catch {
    storageError = true
    toast('Speicher voll oder gesperrt. Bitte sichere deinen Hof als Datei.')
    return false
  }
}
// Saves are also used to build menu markup. Check imported strings before any preview.
function decodeFarm(raw, external = false) {
  if (!raw) return null
  try {
    const data = JSON.parse(raw, (k, v) => {
      if (
        ['__proto__', 'prototype', 'constructor', 'toString', 'valueOf'].includes(k) ||
        (typeof v === 'string' && /[<>"'\u0000-\u001f]/.test(v))
      )
        throw Error()
      return v
    })
    if (external && data.format !== 'Fantastic Ranch 1') return null
    const farm = external ? data.farm : data
    const int = (n, max = 1000000000) => Number.isInteger(n) && n >= 0 && n <= max
    const list = (a, test, size) =>
      Array.isArray(a) && (size == null || a.length === size) && a.every((x) => test(x))
    const name = (v) => typeof v === 'string' && /^[a-zA-ZäöüÄÖÜßéÉàè -]{1,14}$/.test(v)
    const text = (v) => typeof v === 'string'
    const flag = (v) => typeof v === 'boolean'
    if (
      !int(farm.day) ||
      !farm.day ||
      !int(farm.money) ||
      !int(farm.slots, 2) ||
      !list(farm.logs, text) ||
      ![farm.job, farm.lesson, farm.silence, farm.assist].every(flag) ||
      (farm.eventPaid != null && !int(farm.eventPaid)) ||
      (farm.visit != null && !['accepted', 'done', 'declined'].includes(farm.visit)) ||
      (farm.calm != null && !flag(farm.calm)) ||
      !list(farm.built, (n) => int(n, 5)) ||
      !Array.isArray(farm.herd) ||
      farm.herd.length < 2 ||
      farm.herd.length > capacity(farm) ||
      !int(farm.idx, farm.herd.length - 1)
    )
      return null
    if (
      (farm.firstHorse != null && !int(farm.firstHorse, 1)) ||
      (farm.goal != null && !int(farm.goal, 5)) ||
      (farm.horseGoal != null && !int(farm.horseGoal, 7)) ||
      (farm.task != null && !int(farm.task, 2)) ||
      (farm.pair != null && !list(farm.pair, (n) => int(n, 7))) ||
      (farm.services != null && !list(farm.services, text))
    )
      return null
    const r = farm.rider
    if (
      r != null &&
      (!name(r.name) ||
        !int(r.hair, 2) ||
        !list(r.colors, (n) => int(n, 3), 4) ||
        !list(r.skills, (n) => int(n, 100), 3))
    )
      return null
    const ids = new Set()
    for (const x of farm.herd) {
      if (
        !int(x.id, 7) ||
        ids.has(x.id) ||
        !name(x.name) ||
        !list(x.care, flag, 5) ||
        !int(x.mud, 7) ||
        ![x.social, x.moved, x.sick, x.recovery, x.raced, x.crossed].every(flag) ||
        ![x.energy, x.skill, x.trust, x.best].every((v) => int(v, 100))
      )
        return null
      ids.add(x.id)
      if (
        (x.gear != null && !list(x.gear, (n) => int(n, 2), 3)) ||
        (x.owned != null && !list(x.owned, text)) ||
        (x.study != null && (!int(x.study.type, 2) || !int(x.study.end, 8640000000000000))) ||
        (x.bonds != null &&
          (typeof x.bonds !== 'object' || !Object.values(x.bonds).every((v) => int(v))))
      )
        return null
      if (
        (external || x.history != null) &&
        (!int(x.ageDays) ||
          !list(x.history, (e) => int(e.day) && text(e.kind) && text(e.note)) ||
          !x.history.length)
      )
        return null
    }
    if (!ids.has(0) || !ids.has(1) || ids.has(5) !== ids.has(6)) return null
    return migrate(farm)
  } catch {
    return null
  }
}
function snapshot(farm) {
  return JSON.stringify({ format: 'Fantastic Ranch 1', saved: new Date().toISOString(), farm })
}
function checkpoint(i) {
  return writeSlot(slotKey(i), snapshot(s))
}
function summaryOf(farm) {
  return `<article class="saveCard">${horsePic(farm.herd[farm.idx])}<div><h3>Tag ${farm.day} · ${farm.money} Taler</h3><small>${farm.herd.map((x) => x.name).join(' · ')}</small></div></article>`
}
function backups() {
  const present = page !== 'Titel' || !!decodeFarm(readSlot(key))
  modal(
    'Spielstände',
    (present
      ? summaryOf(s) +
        btn('Kopie auf diesem Gerät sichern', 'manualCopy()', 'primary') +
        btn('Als Datei speichern', 'exportFarm()', 'secondary')
      : '') +
      '<p>Eine Datei kannst du auf ein anderes Gerät mitnehmen. Lokale Kopien gehen beim Löschen der App verloren.</p>' +
      btn('Datei öffnen', "document.getElementById('saveFile').click()", 'secondary') +
      '<input hidden id="saveFile" type="file" accept=".json,application/json" onchange="readBackup(this)">' +
      slots
        .map((title, i) => {
          const farm = decodeFarm(readSlot(slotKey(i)), true)
          return farm
            ? btn(
                icon('rotate-ccw') +
                  `<span>${title}<small>Tag ${farm.day} · ${farm.money} Taler · ${farm.herd.length} Pferde</small></span>`,
                'previewFarm(readSlot(slotKey(' + i + ')))',
                'taskRow',
              )
            : ''
        })
        .join(''),
  )
}
function manualCopy(confirmed = false) {
  if (readSlot(slotKey(0)) && !confirmed)
    return modal(
      'Kopie ersetzen?',
      '<p>Die bisherige eigene Sicherung wird ersetzt.</p>' +
        btn('Zurück', 'backups()', 'secondary') +
        btn('Kopie ersetzen', 'manualCopy(true)', 'primary'),
    )
  if (checkpoint(0)) {
    backups()
    toast('Kopie gespeichert.')
  }
}
function exportFarm() {
  const raw = snapshot(s)
  if (window.RanchFiles) return window.RanchFiles.write(raw)
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([raw], { type: 'application/json' }))
  link.download = 'Sonnenbach-Tag-' + s.day + '.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
async function readBackup(input) {
  const file = input.files[0]
  if (!file) return
  input.value = ''
  try {
    const raw = file.size <= maxFileSize ? await file.text() : null
    if (input.isConnected) previewFarm(raw)
  } catch {
    toast('Die Datei ließ sich nicht öffnen.')
  }
}
function previewFarm(raw) {
  const farm = decodeFarm(raw, true)
  if (!farm) return toast('Keine gültige Sicherung. Dein Hof bleibt unverändert.')
  modal(
    'Hof wiederherstellen?',
    summaryOf(farm) +
      '<p>Dieser Spielstand ersetzt deinen aktuellen Hof. Vorher sichern wir den bisherigen Stand auf diesem Gerät.</p>' +
      btn('Zurück', 'backups()', 'secondary') +
      btn('Hof wiederherstellen', '', 'primary restore'),
  )
  $('.restore').onclick = () => {
    if ((page !== 'Titel' || decodeFarm(readSlot(key))) && !checkpoint(2)) return
    if (!writeSlot(key, JSON.stringify(farm))) return
    s = farm
    h = s.herd[s.idx]
    discipline = 0
    completeLessons(Date.now())
    go('Hof')
    toast('Willkommen zurück auf Sonnenbach!')
  }
}
