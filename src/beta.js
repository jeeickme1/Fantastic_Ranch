'use strict'
function pickFirst() {
  modal(
    'Mein erstes Pferd',
    `<p>Wer soll dein eigenes Pferd werden? Das andere bleibt als Hofpferd bei dir.</p><div class="starters">${[
      0, 1,
    ]
      .map((id) => {
        const [name, trait, breed, , , note] = profiles[id]
        return btn(
          `<img src="art/${id}.webp" alt=""><h3>${name}</h3><small>${breed} · ${trait}</small><span>${note}</span><b>${name} wählen</b>`,
          'fresh(' + id + ')',
          '',
          false,
          name + ' wählen',
        )
      })
      .join('')}</div>`,
  )
}
const palette = [
  ['Hautfarbe', '#ffdbb9', '#d99564', '#985e44', '#603926'],
  ['Haarfarbe', '#73351d', '#281f2b', '#e6ac50', '#b74725'],
  ['Helm', '#203854', '#bb3158', '#147363', '#65469d'],
  ['Reitjacke', '#117263', '#d23c62', '#364c84', '#a764aa'],
]
const baseRider = { name: 'Alex', colors: [0, 0, 0, 0], hair: 0, skills: [0, 0, 0] }
const rider = () => s.rider || baseRider
const colors = (r) => r.colors.map((n, i) => palette[i][1 + n])
function improve(i, n) {
  const skills = [...rider().skills]
  skills[i] = clamp(skills[i] + n)
  s.rider = { ...rider(), skills }
}
function portrait(r) {
  const [skin, hair, helmet, shirt] = colors(r)
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
 <circle cx="60" cy="60" r="59" fill="#ffdfa1"/>
 <path fill="${hair}" d="M29 52Q27 29 60 24T91 52L91 ${[84, 60, 101][r.hair]}H29Z"/>
 <path fill="${shirt}" d="M13 100Q18 78 60 78T107 100Q62 138 13 100"/>
 <path fill="white" d="M43 79L60 100L77 79"/>
 <path fill="${skin}" d="M51 70V82Q60 92 69 82V70"/>
 <ellipse cx="60" cy="52" rx="28" ry="29" fill="${skin}"/>
 <path fill="${hair}" d="M29 58Q23 19 57 21T91 61L72 37Q64 48 48 48L54 40Q45 50 29 58"/>
 ${[47, 73].map((x) => `<ellipse cx="${x}" cy="56" rx="3.7" ry="5" fill="#352232"/><circle cx="${x + 1}" cy="54" r="1.5" fill="white"/><ellipse cx="${x}" cy="65" rx="6" ry="3" fill="#ee5866" opacity=".36"/>`).join('')}
 <path stroke="#953837" stroke-width="2.4" d="M54 68Q60 74 66 68" fill="none" stroke-linecap="round"/>
 <path fill="${helmet}" d="M24 42Q28 5 60 5T96 42Q59 32 24 42"/>
 <path fill="#ffffff38" d="M33 31Q39 9 61 10Q46 16 45 29"/>
 <path d="M21 43Q60 27 99 43" stroke="#382333" stroke-width="6" fill="none" stroke-linecap="round"/>
 ${r.hair === 0 ? `<path fill="${hair}" d="M84 55Q108 63 94 82T111 98Q79 110 84 80Z"/>` : ''}
 </svg>`
}
function hub() {
  return `<div class="hub">${btn(portrait(rider()) + 'Reitprofil', 'profile()') + btn(icon('ribbon') + 'Sattelkammer', 'tack()')}</div>
 ${btn(icon('sun') + '<span class="dailyTitle">' + dailyTitle() + '</span>', 'daily()', 'board')}
 <small class="countdowns">${clocks()}</small>`
}
let draft
function profile() {
  const r = rider()
  modal(
    'Mein Reitprofil',
    `<div class="profile">${portrait(r)}<div><h2>${r.name}</h2><p>${s.firstHorse == null ? 'Sonnenbach' : 'Mein Pferd · ' + s.herd[s.firstHorse].name}</p></div></div>` +
      btn('Aussehen & Name', 'customize()', 'secondary') +
      ['Taktgefühl', 'Balance', 'Einfühlungsvermögen']
        .map(
          (name, i) =>
            `<article><b>${name} · ${r.skills[i]} %</b>${progress(r.skills[i])}<small>${['Im Takt tippen · bis zu +6', 'Wertungsritt mit drei richtigen Spuren · +5', 'Fellpflege abschließen · +3'][i]}</small></article>`,
        )
        .join('') +
      btn('Im Takt üben', 'rhythm()', 'primary'),
  )
}
function customize() {
  draft = JSON.parse(JSON.stringify(rider()))
  modal(
    'Deine Reitfigur',
    `<div class="profile"><div id="facePreview">${portrait(draft)}</div><label>Rufname<input maxlength="14" value="${draft.name}"></label></div>
 <label class="row">Frisur<select onchange="draft.hair=this.selectedIndex;showDraft()">${['Pferdeschwanz', 'Kurz', 'Lang'].map((x, i) => `<option ${i === draft.hair ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
 ${palette.map(([name, ...list], i) => `<div class="row swatches">${name}<div>${list.map((c, j) => btn(`<i style="background:${c}"></i>`, 'draft.colors[' + i + ']=' + j + ';showDraft()', '', false, name + ' ' + (j + 1))).join('')}</div></div>`).join('')}
 ${btn('Speichern', 'saveDraft()', 'primary')}`,
  )
  showDraft()
}
function showDraft() {
  $('#facePreview').innerHTML = portrait(draft)
  sheet
    .querySelectorAll('.swatches')
    .forEach((row, i) =>
      row
        .querySelectorAll('button')
        .forEach((b, j) => b.setAttribute('aria-pressed', j === draft.colors[i])),
    )
}
function saveDraft() {
  const name = sheet.querySelector('input').value.trim()
  if (!/^[a-zA-ZäöüÄÖÜßéÉàè -]{1,14}$/.test(name)) return toast('Bitte Buchstaben verwenden.')
  s.rider = { ...draft, name }
  save()
  render()
  profile()
}
const outfits = [
  ['Sattel', ['Kastanie', 0, '#854320'], ['Nacht', 75, '#302939'], ['Cognac', 90, '#cd743a']],
  ['Schabracke', ['Salbei', 0, '#168a78'], ['Beere', 45, '#ca3056'], ['Himmel', 45, '#4289cf']],
  ['Schmuck', ['Ohne', 0, 'none'], ['Gold', 30, '#ffb800'], ['Rose', 30, '#f35283']],
]
function textiles(gear = [0, 0, 0]) {
  return gear.map((n, i) => outfits[i][1 + n][2])
}
function ribbon(x, y, n) {
  return `<g transform="translate(${x} ${y})" fill="${outfits[2][1 + n][2]}" stroke="#fff4cc" stroke-width=".7"><path d="M0 0L-5 12L0 9L5 12Z"/><circle r="5"/><circle r="2" fill="#ffefb0"/></g>`
}
function saddle(gear) {
  const [leather, pad] = textiles(gear)
  return `<path fill="${pad}" stroke="#fff0b0" stroke-width="1.5" d="M72 39Q97 44 117 39L120 62Q97 68 70 61Z"/>
 <path fill="${leather}" stroke="#45211c" d="M74 34Q90 45 112 35Q120 44 111 50L109 62Q98 67 96 50Q74 50 74 34Z"/>
 <path stroke="#fdd679" fill="none" d="M103 46L101 66L98 72H106L101 66"/>`
}
let outfit
function changeModel(step) {
  switchHorse(step)
  tack()
}
function tack() {
  outfit = [...(h.gear || [0, 0, 0])]
  modal(
    'Sattelkammer',
    `<div class="row">${circle('chevron-left', 'changeModel(-1)', 'Vorheriges Pferd')}<h3>${h.name} · ${cost(s.money)} HT</h3>${circle('chevron-right', 'changeModel(1)', 'Nächstes Pferd')}</div><div id="dress"></div><div id="choices"></div>`,
  )
  dress()
}
function outfitPrice() {
  return outfit.reduce(
    (sum, n, i) => sum + (h.owned?.includes(i + '-' + n) ? 0 : outfits[i][n + 1][1]),
    0,
  )
}
function dress() {
  $('#dress').innerHTML = figure(h.id, 'dress', outfit)
  pose($('#dress'), 0)
  const total = outfitPrice()
  $('#choices').innerHTML =
    outfits
      .map(
        ([name, ...items], i) =>
          `<b>${name}</b><div class="events">${items.map(([label, price], j) => btn(label + (price && !h.owned?.includes(i + '-' + j) ? ' · ' + price : ''), 'outfit[' + i + ']=' + j + ';dress()', outfit[i] === j ? 'selected' : '')).join('')}</div>`,
      )
      .join('') +
    btn('Anlegen · ' + total + ' HT', 'equip()', 'primary', total > s.money) +
    '<small>Festpreise pro Pferd · Im Turnier sichtbar. Keine Zusatzpunkte.</small>'
}
function equip() {
  const amount = outfitPrice()
  if (amount > s.money) return
  s.money -= amount
  h.gear = [...outfit]
  h.owned = [...new Set([...(h.owned || []), ...outfit.map((n, i) => i + '-' + n)])]
  if (amount) log(s, h.name + ' · Sattelkammer −' + amount + ' HT')
  closeSheet()
  toast('Gespeichert für ' + h.name)
}
function racingTeam() {
  const r = rider(),
    [skin, hair, helmet, shirt] = colors(r)
  const [coat, shade, tail] = coats[h.id],
    [leather, pad] = textiles(h.gear)
  return `<svg viewBox="0 0 100 200" preserveAspectRatio="xMidYMax meet" aria-label="${r.name} auf ${h.name}">
 <defs><radialGradient id="rump" cx=".35" cy=".35" r=".65"><stop stop-color="${coat}"/><stop offset="1" stop-color="${shade}"/></radialGradient></defs>
 ${[1, -1]
   .map(
     (dir, i) => `<g transform="translate(50 0) scale(${dir} 1)">
 <g class="canter foot${i}"><path fill="${shade}" stroke="#45291e" d="M7 120Q28 104 27 131L17 159L21 187H12L10 159Z"/><path d="M12 181h9l2 12H11Z" fill="#36252a"/></g>
 <path fill="${coat}" d="M18 61L26 32L29 53L21 72"/>
 </g>`,
   )
   .join('')}
 <path fill="${shirt}" stroke="#342733" stroke-width="2" d="M23 45Q50 32 77 45L85 82L73 91L65 67L71 98H29L35 67L27 91L15 82Z"/>
 <path fill="#ffffff49" d="M27 48Q50 39 73 48L69 56Q50 49 31 56"/>
 <circle cx="50" cy="27" r="18" fill="${skin}"/>
 <path fill="${hair}" d="M32 22H68Q71 46 50 46Q28 45 32 22"/>
 <path fill="${helmet}" stroke="#332331" stroke-width="2" d="M30 27C25 -7 75 -7 70 27Z"/>
 <path d="M33 20Q35 6 50 6L43 19Z" fill="white" opacity=".32"/>
 <path fill="${hair}" d="${['M44 35Q62 37 58 47Q47 67 62 81Q40 77 43 58Z', 'M37 33H63L59 44L40 42Z', 'M36 31H64L70 68Q49 76 31 68Z'][r.hair]}"/>
 <path fill="#f3dcc3" stroke="#43291e" d="M31 85L69 85Q89 92 88 122L70 127L50 99L30 127L12 122Q11 92 31 85Z"/>
 <path fill="#322539" d="M13 111L27 115L20 146H4ZM87 111L73 115L80 146H96Z"/>
 <path fill="${pad}" stroke="#fff1be" stroke-width="3" d="M25 92H75L84 127H16Z"/>
 <path fill="${leather}" stroke="#43291e" stroke-width="2" d="M20 88Q50 100 80 88L78 111H22Z"/>
 <ellipse cx="50" cy="126" rx="31" ry="27" fill="url(#rump)" stroke="${shade}" stroke-width="2"/>
 ${h.id === 6 || h.id === 4 ? '<path fill="ivory" d="M21 123Q33 97 55 102T78 131L60 126L54 134L31 120Z"/>' : ''}
 <path d="M27 118Q32 109 46 108M61 108Q66 109 72 117" stroke="#fff" opacity=".33" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path class="strand" fill="${tail}" d="M41 122Q55 112 61 131C70 151 37 175 61 185Q34 185 40 158T41 122"/>
 ${h.gear?.[2] ? ribbon(50, 125, h.gear[2]) : ''}</svg>`
}
const coursesReal = [
  ['Stangenarbeit', 15, 4],
  ['Gangwechsel', 30, 7],
  ['Parcourskunde', 60, 12],
]
function clocks() {
  return s.herd
    .filter((x) => x.study)
    .map((x) => {
      const sec = Math.max(0, Math.ceil((x.study.end - Date.now()) / 1000))
      return (
        x.name +
        ' · ' +
        coursesReal[x.study.type][0] +
        ' · ' +
        Math.floor(sec / 60) +
        ' min ' +
        (sec % 60) +
        ' s · bis ' +
        new Date(x.study.end).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
      )
    })
    .join(' / ')
}
function lessonCard() {
  return `<article><h3>${icon('clock-3')} Reitschule</h3>
 <small class="countdowns">${clocks()}</small>
 ${btn('Im Takt üben', 'rhythm()', 'secondary')}
 ${!sportIssue(s, h) ? btn('Ausbildung · ' + h.name, 'studyMenu()', 'primary', !active(h)) : ''}</article>`
}
function studyMenu() {
  modal(
    'Ausbildung',
    `<h3>${h.name} · ${h.skill} %</h3><p>Eine Lektion pro Pferd gleichzeitig. Die Uhr läuft auch bei geschlossener App weiter. Du kannst währenddessen weiterspielen.</p>
 <p class="countdowns">${clocks()}</p>${h.diploma ? '<small>Zuletzt geschafft · ' + h.diploma + '</small>' : ''}` +
      coursesReal
        .map(([name, time, gain], i) =>
          btn(
            name + ' · ' + time + ' min · +' + Math.min(100 - h.skill, gain),
            'study(' + i + ')',
            'secondary study',
            !!h.study || h.skill >= 100,
          ),
        )
        .join(''),
  )
}
function study(i) {
  if (h.study || !active(h) || sportIssue(s, h) || h.skill >= 100) return
  h.study = { type: i, end: Date.now() + coursesReal[i][1] * 60000 }
  save()
  studyMenu()
}
function completeLessons(now) {
  let changed = false
  for (const x of s.herd) {
    if (!x.study || now < x.study.end) continue
    const [name, , gain] = coursesReal[x.study.type],
      before = x.skill
    x.skill = clamp(x.skill + gain)
    x.diploma = name + ' · +' + (x.skill - before) + ' Training'
    delete x.study
    log(s, x.name + ' · ' + name + ' abgeschlossen · +' + (x.skill - before))
    changed = true
  }
  if (changed) save()
  return changed
}
const events = [
  [
    'Blumenritt',
    'Am Wegrand blüht eine unbekannte Pflanze.',
    'Probieren lassen',
    'Auf dem Weg bleiben',
    1,
  ],
  [
    'Ein warmer Tag',
    'Wie erholt sich die Herde bei Hitze?',
    'Schatten und Wasser',
    'Galopp in der Mittagssonne',
    0,
  ],
  [
    'Sturm am See',
    'Am Steg donnert es.',
    'Ruhig zum Stall zurück',
    'Unter dem höchsten Baum warten',
    0,
  ],
  [
    'Besuch im Stall',
    'Ein Kind möchte dein Pferd begrüßen.',
    'Von hinten heranschleichen',
    'Seitlich nähern und ansprechen',
    1,
  ],
  ['Nasser Waldweg', 'Im Wald liegen glatte Wurzeln.', 'Im Schritt führen', 'Anlauf nehmen', 0],
  [
    'Das neue Pony',
    'Ein Gastpferd kommt zur Herde.',
    'Direkt in die Gruppe lassen',
    'Erst am Zaun kennenlernen',
    1,
  ],
  [
    'Ausflug ins Tal',
    'Was gehört vor dem Ritt dazu?',
    'Helm und Sattel prüfen',
    'Nur die Mähne schmücken',
    0,
  ],
]
// Local calendar arithmetic keeps the 00:01 boundary stable across DST.
function eventDay(now = new Date()) {
  return (
    Date.UTC(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - (now.getHours() === 0 && now.getMinutes() === 0 ? 1 : 0),
    ) / 86400000
  )
}
function dailyTitle() {
  const day = eventDay()
  return 'Heute · ' + events[day % 7][0] + (s.eventPaid >= day ? ' ✓' : ' · 40 HT')
}
function daily() {
  const day = eventDay(),
    [name, question, a, b] = events[day % 7]
  modal(
    name,
    `<div id="daily" data-day="${day}"><img class="vista" alt="" src="art/${['bach', 'wiese', 'event1', 'stall', 'event0', 'wiese', 'ranch'][day % 7]}.webp">
 <small>Tagesereignis · Wechsel um 00:01 Uhr Handyzeit</small>
 ${s.eventPaid >= day ? '<p>Für heute geschafft!</p>' : '<p>' + question + '</p>' + [a, b].map((answer, i) => btn(answer, 'answerEvent(' + day + ',' + i + ')', 'secondary')).join('') + '<small>Belohnung · 40 HT</small>'}</div>`,
  )
}
function answerEvent(day, i) {
  if (day !== eventDay() || s.eventPaid >= day) return daily()
  if (events[day % 7][4] !== i) return toast('Was ist für euch beide sicherer?')
  s.eventPaid = day
  s.money += 40
  log(s, events[day % 7][0] + ' · +40 HT')
  closeSheet()
  toast('Gut aufgepasst! +40 HT')
}
function refreshTime() {
  if (!s.herd.some((x) => x.study) && !$('.dailyTitle') && !$('#daily')) return
  const done = completeLessons(Date.now())
  if (done && !run && page !== 'Titel') {
    if (!overlay.hidden && $('.study')) studyMenu()
    else if (overlay.hidden) {
      if (page === 'Ausritt' || page === 'Turnier') {
        const scroll = $('.scroll').scrollTop
        render()
        $('.scroll').scrollTop = scroll
      }
      toast('Ausbildung abgeschlossen · Details im Stallbuch')
    }
  }
  for (const el of document.querySelectorAll('.countdowns')) el.textContent = clocks()
  if ($('.dailyTitle') && $('.dailyTitle').textContent !== dailyTitle())
    $('.dailyTitle').textContent = dailyTitle()
  if ($('#daily') && Number($('#daily').dataset.day) !== eventDay()) daily()
}
setInterval(refreshTime, 1000)
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshTime()
})
refreshTime()
function rhythm(slow = false) {
  modal(
    'Im Takt',
    `<p>Tippe sechsmal im Takt der Hufe, sobald sich die beiden Kreise treffen. Mit Maus oder Leertaste geht es auch.</p>
 <button class="beat" aria-label="Takt treffen"><i></i><b>Bereit?</b></button>
 <p class="center" id="beatStatus">Sechs Schläge · Kostenlos</p>
 ${btn(slow ? 'Normaltempo' : 'Langsam üben', 'rhythm(' + !slow + ')', 'secondary')}${btn('Start', 'playBeat(' + slow + ')', 'primary startBeat')}`,
  )
}
function playBeat(slow) {
  const target = $('.beat'),
    label = $('.beat b'),
    ring = $('.beat i'),
    period = slow ? 2150 : 1450
  $('.startBeat').disabled = true
  const start = performance.now()
  let beat = 0,
    tapped = false,
    hits = 0,
    sounded = false
  const status = $('#beatStatus')
  function tap() {
    if (tapped || beat >= 6 || document.hidden) return
    tapped = true
    const delta = performance.now() - start - (beat + 0.72) * period
    if (Math.abs(delta) <= period * 0.125) {
      hits++
      label.textContent = 'Im Takt!'
      tone(790)
    } else label.textContent = delta < 0 ? 'Zu früh' : 'Zu spät'
  }
  target.onpointerdown = tap
  target.focus({ preventScroll: true })
  target.onkeydown = (e) => {
    if ([' ', 'Enter'].includes(e.key)) {
      e.preventDefault()
      if (!e.repeat) tap()
    }
  }
  function tick(now) {
    if (!target.isConnected) return
    if (document.hidden) return rhythm(slow)
    const t = Math.max(0, now - start) / period
    if (t >= 6) {
      beat = 6
      improve(0, hits)
      save()
      modal(
        'Im Takt · ' + hits + '/6',
        '<h3>Taktgefühl · ' +
          rider().skills[0] +
          ' %</h3><p>' +
          (hits === 6 ? 'Perfekt getroffen!' : 'Achte auf den goldenen Ring.') +
          '</p>' +
          btn('Nochmal', 'rhythm(' + slow + ')', 'secondary') +
          btn('Fertig', 'closeSheet()', 'primary'),
      )
      return
    }
    if (Math.floor(t) !== beat) {
      beat = Math.floor(t)
      tapped = sounded = false
    }
    const part = t - beat
    if (!sounded && part >= 0.72) {
      sounded = true
      hooves()
    }
    if (!tapped) label.textContent = part > 0.85 ? 'Verpasst' : beat + 1 + '/6'
    ring.style.transform = 'scale(' + (1.72 - part) + ')'
    target.classList.toggle('on', Math.abs(part - 0.72) <= 0.125)
    status.textContent = hits + ' Treffer · Schlag ' + (beat + 1) + ' von 6'
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
