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
  const outline = '#472330'
  const eyes = [49, 73]
    .map(
      (x, i) => `<g transform="translate(${x} 54) scale(${i ? -1 : 1} 1)">
 <path d="M-9 -6Q-3 -12 6 -7Q-2 -10 -9 -6" fill="${hair}"/>
 <path d="M-8 -1Q-1 -8 6 1Q1 8 -6 4Z" fill="#fffdf3"/>
 <ellipse rx="4.8" ry="5.6" fill="#382135"/>
 <path d="M-4 0Q0 6 4 0Q3 9 -3 4Z" fill="#a26235"/>
 <circle r="2" cx="${i ? 2 : -2}" cy="-2" fill="white"/><circle r=".9" cy="3" cx="2" fill="#ffdd89"/>
 <path d="M-12 -4Q-9 -2 -5 -5Q2 -9 7 2Q0 -7 -8 0Z" fill="${outline}"/>
 <ellipse cy="9" rx="8" ry="3.6" fill="#ee5254" opacity=".29"/>
 <path d="M-5 8h1m2 2h1m1-3h1" stroke="#a74932" opacity=".6" stroke-linecap="round"/>
 </g>`,
    )
    .join('')
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
 <circle cx="60" cy="60" r="59" fill="#ffde9e"/>
 <g transform="rotate(-5 60 60)" stroke-linejoin="round">
 <path class="locks" fill="${hair}" stroke="${outline}" d="${
   [
     'M43 40C7 27 25 72 7 71Q14 74 22 68Q22 85 12 86Q41 90 38 60L53 42',
     'M34 38L29 69L38 64L39 72L55 52L83 67L91 61L86 35Z',
     'M35 32C19 50 38 66 13 83Q24 82 26 79L19 93Q59 88 60 65Q74 99 108 88Q90 76 94 59Q96 33 73 24Z',
   ][r.hair]
 }"/>
 <path d="M17 99Q19 88 43 84L51 78L68 78L78 84Q99 86 103 99Q61 139 17 99" fill="${shirt}" stroke="${outline}"/>
 <path d="M51 71L50 84L62 99L71 84L69 70" fill="${skin}"/>
 <path d="M51 75L69 73L70 79L53 84Z" fill="#84232c" opacity=".27"/>
 <path d="M43 83L62 99L75 81L81 85L69 102L62 99L55 104L38 86" fill="ivory"/>
 <path d="M62 99V118M23 95Q25 89 36 88" stroke="#fff" opacity=".7" stroke-width="2" fill="none"/>
 <path d="M34 50C21 40 27 65 36 62Q44 77 61 80Q75 79 85 62C95 62 96 44 87 49Q86 21 59 22Q34 25 34 50" fill="${skin}" stroke="#703932" stroke-width="1.3"/>
 <path fill="#8d3526" opacity=".2" d="M36 58Q34 42 39 34H86L84 47L71 39L52 46L55 41L42 46Z"/>
 ${eyes}
 <path d="M61 56l-1 6 3 .3" stroke="#9e5341" fill="none" stroke-linecap="round"/>
 <path d="M53 67Q61 70 70 66Q62 79 53 67" fill="#923236"/><path d="M55 68Q61 70 68 67Q62 73 55 68" fill="white"/>
 <path d="M33 53L29 36Q59 3 92 37L85 59L81 43L68 34Q66 40 47 44L54 37Q36 43 37 58" fill="${hair}" stroke="${outline}" stroke-width="1.1"/>
 <path d="M38 40L50 34L43 40M54 41L64 32L59 39M74 34L84 39L82 42" fill="#ffdb85" opacity=".55"/>
 <path fill="${helmet}" stroke="${outline}" stroke-width="1.6" d="M26 41C24 -6 96 -9 94 41Q59 29 26 41"/>
 <path fill="#fff" opacity=".33" d="M34 29Q39 9 60 10Q46 15 44 27"/>
 <path d="M60 7Q63 20 62 30M29 36Q62 22 91 35" fill="none" stroke="#ffd679" stroke-width="2"/>
 <path fill="#342739" d="M24 42Q59 19 100 41Q81 36 61 36Q39 38 24 42"/>
 <path fill="#ffe090" d="M62 13L64 19L70 21L64 23L62 29L60 23L54 21L60 19Z"/>
 </g></svg>`
}
function hub() {
  return `<div class="hub">${btn(portrait(rider()) + 'Reitprofil', 'profile()') + btn(icon('ribbon') + 'Sattelkammer', 'tack()')}</div>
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
    `<div class="row">${circle('chevron-left', 'changeModel(-1)', 'Vorheriges Pferd')}<h3>${h.name} · ${cost(s.money)}</h3>${circle('chevron-right', 'changeModel(1)', 'Nächstes Pferd')}</div><div id="dress"></div><div id="choices"></div>`,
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
          `<b>${name}</b><div class="events">${items.map(([label, price], j) => btn(label + (price && !h.owned?.includes(i + '-' + j) ? ' · ' + price + ' Taler' : ''), 'outfit[' + i + ']=' + j + ';dress()', outfit[i] === j ? 'selected' : '')).join('')}</div>`,
      )
      .join('') +
    btn('Anlegen · ' + total + ' Taler', 'equip()', 'primary', total > s.money) +
    '<small>Festpreise pro Pferd · Im Turnier sichtbar. Keine Zusatzpunkte.</small>'
}
function equip() {
  const amount = outfitPrice()
  if (amount > s.money) return
  s.money -= amount
  h.gear = [...outfit]
  h.owned = [...new Set([...(h.owned || []), ...outfit.map((n, i) => i + '-' + n)])]
  if (amount) log(s, h.name + ' · Sattelkammer −' + amount + ' Taler')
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
 <g class="foot${i}"><path fill="${shade}" stroke="#45291e" d="M7 120Q28 104 27 131L17 159L21 187H12L10 159Z"/><g><path fill="${[0, 3, 4, 6].includes(h.id) ? '#fff1d2' : shade}" d="M13 176H20L21 185L12 184Z"/><path d="M12 182h9l2 11Q16 195 11 193Z" fill="#36252a"/></g></g>
 <path fill="${coat}" d="M18 61L26 32L29 53L21 72"/>
 </g>`,
   )
   .join('')}
 <g class="seat">
 <path d="M36 39Q50 34 64 39C77 39 81 49 83 63L86 77L78 86L68 60L65 73L73 93Q52 106 26 93L35 73L31 60L23 86L14 76L18 57Q21 39 36 39" fill="${shirt}" stroke="#402633" stroke-width="1.6"/>
 <path d="M18 72Q23 50 29 46L24 69L30 71L24 80M75 48L78 69L83 72Q81 57 75 48M34 76L47 79L35 80L64 86L30 86" fill="white" opacity=".27"/>
 <path d="M31 58L40 74L28 92L30 81L35 73M68 57L60 75L72 93L65 74M39 64L58 76L40 70" opacity=".32" fill="#281231"/>
 <path fill="#ffdb9a" d="M22 48Q50 54 78 48L79 51Q50 58 21 51M30 85Q50 90 70 85V88Q50 93 30 88"/>
 <g fill="#382633"><path d="M14 74L24 77L21 88Q12 90 14 74M86 74L76 77L79 88Q88 90 86 74"/></g>
 <path d="M17 81Q15 54 26 46M83 81Q85 54 74 46" fill="none" stroke="${leather}" stroke-width="2"/>
 <path fill="#fff6da" d="M36 36H64L62 43Q50 49 38 43"/>
 <path fill="${skin}" d="M41 30H59L58 42H42Z"/>
 <path fill="${hair}" stroke="#392335" d="M34 19H66Q68 43 49 39Q31 39 34 19"/>
 <path fill="${helmet}" stroke="#332331" stroke-width="1.5" d="M32 24C30 -5 70 -5 68 24Q49 30 32 24"/>
 <path fill="#ffffff75" d="M35 19Q39 3 52 5Q42 8 41 18"/>
 <path d="M33 21Q50 28 67 21" fill="none" stroke="#ffd67a" stroke-width="2"/>
 <g class="locks">
 <path fill="${hair}" stroke="#452231" d="${['M44 34C19 57 57 61 32 78Q41 78 45 70Q47 75 43 80C69 59 45 55 55 35Z', 'M36 30L39 40L42 37L50 42L60 37L62 39L65 30', 'M35 27C27 53 43 48 24 68Q30 69 36 65L34 73Q62 81 74 65Q63 62 65 27Z'][r.hair]}"/>
 ${r.hair !== 1 ? '<path d="M44 41Q37 45 45 55T42 71M49 42Q43 51 51 62" fill="none" stroke="#ffd897" opacity=".42" stroke-width="2"/>' : ''}
 </g>
 ${!r.hair ? '<path d="M43 34L56 35" stroke="#ffd583" stroke-width="4"/>' : ''}</g>
 <path fill="#f3dcc3" stroke="#43291e" d="M31 85L69 85Q89 92 88 122L70 127L50 99L30 127L12 122Q11 92 31 85Z"/>
 <path fill="#322539" d="M13 111L27 115L20 146H4ZM87 111L73 115L80 146H96Z"/>
 <path fill="${pad}" stroke="#fff1be" stroke-width="3" d="M25 92H75L84 127H16Z"/>
 <path fill="${leather}" stroke="#43291e" stroke-width="2" d="M20 88Q50 100 80 88L78 111H22Z"/>
 <ellipse cx="50" cy="126" rx="31" ry="27" fill="url(#rump)" stroke="${shade}" stroke-width="2"/>
 ${h.id === 6 || h.id === 4 ? '<path fill="ivory" d="M21 123Q33 97 55 102T78 131L60 126L54 134L31 120Z"/>' : ''}
 <path d="M27 118Q32 109 46 108M61 108Q66 109 72 117" stroke="#fff" opacity=".33" stroke-width="4" fill="none" stroke-linecap="round"/>
 ${h.id === 1 ? '<path d="M26 126l1 2m4 -9l2 2m2 8l2 2m22 -12l2 2m6 11l1 1m5 -12l1 1" stroke="#fff9ee" stroke-width="4" opacity=".8" stroke-linecap="round"/>' : ''}
 <g class="strand"><path fill="${tail}" d="M41 122Q55 112 61 131C70 151 37 175 61 185Q34 185 40 158T41 122"/>
 <path fill="none" stroke="${coat}" opacity=".72" stroke-width="1.7" d="M45 124C58 127 32 173 52 182M50 123C72 141 31 164 51 178M55 126C70 144 41 163 55 179"/></g>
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
 ${gaitLink()}${!sportIssue(s, h) ? btn('Ausbildung · ' + h.name, 'studyMenu()', 'primary', !active(h)) : ''}</article>`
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
  return 'Heute · ' + events[day % 7][0] + (s.eventPaid >= day ? ' · 40 Taler ✓' : ' · 40 Taler')
}
function daily() {
  const day = eventDay(),
    [name, question, a, b] = events[day % 7]
  modal(
    name,
    `<div id="daily" data-day="${day}"><img class="vista" alt="" src="art/${['bach', 'wiese', 'event1', 'stall', 'event0', 'wiese', 'ranch'][day % 7]}.webp">
 <small>Tagesereignis · Wechsel um 00:01 Uhr Handyzeit</small>
 ${s.eventPaid >= day ? '<p>Für heute geschafft!</p>' : '<p>' + question + '</p>' + [a, b].map((answer, i) => btn(answer, 'answerEvent(' + day + ',' + i + ')', 'secondary')).join('') + '<small>Belohnung · 40 Taler</small>'}</div>`,
  )
}
function answerEvent(day, i) {
  if (day !== eventDay() || s.eventPaid >= day) return daily()
  if (events[day % 7][4] !== i) return toast('Was ist für euch beide sicherer?')
  s.eventPaid = day
  s.money += 40
  log(s, events[day % 7][0] + ' · +40 Taler')
  closeSheet()
  toast('Gut aufgepasst! +40 Taler')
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
 <p class="center" id="beatStatus">Sechs Schläge · 0 Taler</p>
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
