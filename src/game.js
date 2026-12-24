'use strict'
const $ = (q) => document.querySelector(q),
  main = $('main'),
  overlay = $('#overlay'),
  sheet = $('section')
const key = 'sonnenbach-05'
let s = JSON.parse(localStorage.getItem(key)) || start()
let h = s.herd[s.idx],
  page = 'Stall',
  timer,
  sound,
  run = null,
  brushing = false
function save() {
  localStorage.setItem(key, JSON.stringify(s))
}
function icon(n) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`
}
function btn(label, action, cls = '', disabled = false, title = '') {
  return `<button class="${cls}" onclick="${action}" ${disabled ? 'disabled' : ''} ${title ? 'aria-label="' + title + '"' : ''}>${label}</button>`
}
function circle(i, a, title) {
  return btn(icon(i), a, 'circle', false, title)
}
function tone(freq = 580, duration = 0.16) {
  if (s.silence || !window.AudioContext) return
  sound = sound || new AudioContext()
  if (sound.state === 'suspended') sound.resume()
  let o = sound.createOscillator(),
    g = sound.createGain()
  o.connect(g)
  g.connect(sound.destination)
  o.frequency.value = freq
  g.gain.setValueAtTime(0.055, sound.currentTime)
  g.gain.exponentialRampToValueAtTime(0.0001, sound.currentTime + duration)
  o.start()
  o.stop(sound.currentTime + duration)
}
function toast(msg) {
  clearTimeout(timer)
  $('#toast').textContent = msg
  $('#toast').hidden = false
  timer = setTimeout(() => ($('#toast').hidden = true), 2400)
}
function modal(title, body, wide = false) {
  overlay.hidden = false
  sheet.className = wide ? 'wide' : ''
  sheet.innerHTML =
    `<header><h2>${title}</h2>${circle('x', 'closeSheet()', 'Schließen')}</header>` + body
  sheet.scrollTop = 0
}
function closeSheet() {
  if (run) return resumeRun()
  brushing = false
  overlay.hidden = true
  sheet.innerHTML = ''
  render()
}
function backGame() {
  if (run) {
    pauseRun()
    return true
  }
  if (!overlay.hidden) {
    closeSheet()
    return true
  }
  if (page !== 'Stall') {
    go('Stall')
    return true
  }
  return false
}
overlay.onclick = (e) => {
  if (e.target === overlay) closeSheet()
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') backGame()
})
function go(p) {
  page = p
  closeSheet()
  tone(420)
}
function switchHorse(d) {
  s.idx = (s.idx + d + s.herd.length) % s.herd.length
  h = s.herd[s.idx]
  render()
  tone()
}
function progress(val) {
  return `<span class="meter"><i style="width:${val}%"></i></span>`
}
function cost(n) {
  return '<b class="coin">★</b> ' + n
}
function horsePic(x) {
  return `<img draggable="false" alt="${x.name}" src="art/${x.id}.webp">`
}
function dirt() {
  return [
    [35, 48],
    [55, 42],
    [69, 49],
  ]
    .map(([x, y], i) =>
      h.mud & (1 << i) ? `<span class="mud" data-i="${i}" style="left:${x}%;top:${y}%"></span>` : '',
    )
    .join('')
}
function quest() {
  if (h.sick) return 'Ruf die Tierärztin'
  if (s.job) return 'Hofauftrag erledigt'
  if (earned(s)) return 'Belohnung abholen · 160 HT'
  if (h.recovery) return 'Ruhetag · Hofauftrag'
  if (ready(h)) return 'Gemeinsam auf die Weide'
  return 'Morgenpflege · ' + h.care.filter(Boolean).length + '/5'
}
function render() {
  save()
  const tabs = [
    ['fence', 'Stall'],
    ['trees', 'Ausritt'],
    ['trophy', 'Turnier'],
    ['house', 'Hof'],
  ]
  main.innerHTML = `<div class="top">
    ${btn(icon(s.slots ? 'sun' : 'moon') + ' Tag ' + s.day, 'night()', 'pill day')}
    ${btn(cost(s.money), "go('Hof')", 'pill')}
    <span class="push"></span>${circle('book-open', 'book()', 'Stallbuch')}${circle('moon', 'night()', 'Tag beenden')}
  </div>
  ${
    page === 'Stall'
      ? stable()
      : `<div class="scroll"><div class="banner ${page}"><h1>${page === 'Hof' ? 'Sonnenbach' : page}</h1></div>
    <div class="content">${page === 'Hof' ? farm() : picker() + (page === 'Ausritt' ? outing() : tournament())}</div></div>`
  }
  <nav>${tabs.map(([i, t]) => btn(icon(i) + t, "go('" + t + "')", page === t ? 'active' : '')).join('')}</nav>`
}
function picker() {
  return `<div class="row pick">${circle('chevron-left', 'switchHorse(-1)', 'Vorheriges Pferd')}
  <div><h2>${h.name}</h2><small>${profiles[h.id][1]} · Energie ${h.energy}%</small></div>
  ${circle('chevron-right', 'switchHorse(1)', 'Nächstes Pferd')}</div>`
}
function stable() {
  return `<div class="view">
    <div class="stage ${s.slots === 0 ? 'evening' : ''}">
    <div class="pony" role="button" aria-label="Streicheln" onclick="closeUp()" tabindex="0" onkeydown="if(event.key==='Enter')closeUp()">${horsePic(h)}${dirt()}</div>
    ${circle('chevron-left', 'switchHorse(-1)', 'Vorheriges Pferd')}
    ${circle('chevron-right', 'switchHorse(1)', 'Nächstes Pferd')}
    ${btn(icon(s.job ? 'circle-check' : 'clipboard-list') + quest() + icon('chevron-right'), 'job()', 'quest')}
    </div>
    <div class="panel">
      <div class="row">
        <div><button class="name" onclick="rename()">${h.name} ${icon('pencil')}</button>
        <small>${profiles[h.id][2]} · ${profiles[h.id][1]}</small></div>
        <button class="trust" onclick="book()">${icon('heart')} Vertrauen ${h.trust}% ${progress(h.trust)}</button>
      </div>
      <div class="care">${careNames
        .map((name, i) =>
          btn(
            `<img alt="" src="art/item${i}.webp">${name}` +
              (h.care[i]
                ? '<em aria-hidden="true">✓</em>'
                : i === 5 && h.sick
                  ? '<em aria-hidden="true" class="red">!</em>'
                  : ''),
            'care(' + i + ')',
            h.care[i] ? 'done' : '',
          ),
        )
        .join('')}</div>
    </div></div>`
}
function pet() {
  tone(790)
  let heart = document.createElement('span')
  heart.className = 'float'
  heart.textContent = '♥'
  $('.pony').append(heart)
  setTimeout(() => heart.remove(), 1000)
  toast(h.sick ? 'Der Gang wirkt lahm. Sieh unter Gesundheit nach.' : h.name + ' schnaubt zufrieden.')
}
function rename() {
  modal(
    'Dein Pferd',
    `<label>Name <input maxlength="14" value="${h.name}"></label>` +
      btn('Übernehmen', 'setName()', 'primary'),
  )
}
function setName() {
  let name = $('input').value.trim()
  if (!/^[a-zA-ZäöüÄÖÜßéÉàè -]{1,14}$/.test(name)) return toast('Bitte Buchstaben verwenden.')
  h.name = name
  closeSheet()
}
function care(i) {
  if (i === 5) return health()
  if (h.care[i]) return toast('Schon erledigt. ' + h.name + ' freut sich!')
  if (i === 2) return brush()
  const feedback = [
    'Das Heu duftet. ' + h.name + ' kaut zufrieden.',
    'Frisches Wasser! Ein langer Schluck.',
    'Das Fell glänzt!',
    'Alle vier Hufe sind sauber.',
    'Die Box ist frisch eingestreut.',
  ]
  const before = h.trust
  groom(h, i)
  closeSheet()
  tone(680)
  rustle(0.42, i === 1 ? 1500 : 840)
  const bubble = document.createElement('span')
  bubble.className = 'reaction'
  bubble.innerHTML = '<img alt="" src="art/item' + i + '.webp"> ♥'
  $('.pony').append(bubble)
  setTimeout(() => bubble.remove(), 1350)
  toast(feedback[i] + (before === 100 ? '' : ' ♥ +' + (h.trust - before)))
}
function brush() {
  brushing = true
  modal(
    'Fellpflege',
    `<p>Streiche über die drei Schlammflecken oder tippe sie an.</p>
    <div class="brush">${horsePic(h)}${dirt()}</div>` +
      btn('Nächste Stelle bürsten', 'cleanNext()', 'primary'),
  )
  const wipe = (e) => {
    if (!brushing || (!e.buttons && e.type === 'pointermove')) return
    const spot = document.elementFromPoint(e.clientX, e.clientY)
    if (spot && spot.classList.contains('mud')) clean(spot)
  }
  $('.brush').onpointerdown = wipe
  $('.brush').onpointermove = wipe
}
function cleanNext() {
  clean($('.brush .mud'))
}
function clean(spot) {
  if (!spot) return
  h.mud &= ~(1 << Number(spot.dataset.i))
  spot.remove()
  tone(430)
  rustle(0.23, 2100)
  if (!h.mud) {
    groom(h, 2)
    if (!h.favorite) {
      h.favorite = true
      log(s, h.name + ' liebt es, am Hals gebürstet zu werden.')
    }
    closeSheet()
    pet()
    toast('Lieblingsstelle am Hals gefunden! ♥ +2')
  }
  save()
}
function health() {
  modal(
    'Gesundheit',
    `<h3>${h.name} · ${h.energy}% Energie</h3>
    <p>${h.sick ? 'Der Gang ist unregelmäßig. Bitte lass das Pferd untersuchen.' : h.recovery ? 'Heute erholt sich dein Pferd nach der Behandlung.' : 'Dein Pferd ist gesund. Kontrolliere täglich die Hufe und sorge für Bewegung.'}</p>
    <p>Gesellschaft · ${h.social ? 'Herde getroffen' : 'Weidezeit fehlt'}<br>Bewegung · ${h.moved ? 'erledigt' : 'noch offen'}</p>` +
      (h.sick
        ? btn('Tierärztin rufen · kostenlos', 'vet()', 'primary')
        : btn('Ausruhen · +30 Energie', 'rest()', 'primary', h.energy === 100)),
  )
}
function vet() {
  h.sick = false
  h.recovery = true
  log(s, h.name + ' · Huf behandelt. Heute schonen.')
  closeSheet()
  toast('Huf behandelt. Morgen wieder reiten!')
}
function rest() {
  h.energy = clamp(h.energy + 30)
  closeSheet()
  toast('Eine kleine Pause im Schatten.')
}
function job() {
  if (h.sick) return health()
  modal(
    'Hofauftrag',
    s.job
      ? '<p>Heute sind die 160 HT schon im Geldbeutel. Morgen gibt es wieder Arbeit!</p>'
      : `<p>Versorge ein Pferd vollständig und lass es mit der Herde auf die Weide. Der Hofverein zahlt dir dafür jeden Tag 160 HT.</p>
    <h3>${h.name}</h3>${[...careNames.slice(0, 5), 'Gesellschaft', 'Bewegung'].map((n, i) => '<p>' + ([...h.care, h.social, h.moved][i] ? '✓ ' : '○ ') + n + '</p>').join('')}` +
          (earned(s)
            ? btn('160 HT abholen', 'collect()', 'primary')
            : btn('Zur Weide', "go('Ausritt')", 'primary')),
  )
}
function collect() {
  if (!s.job && earned(s)) {
    s.job = true
    s.money += 160
    log(s, 'Hofauftrag +160 HT')
    tone(900)
  }
  closeSheet()
  toast('+160 HT · Prima versorgt!')
}
function night() {
  const pending = s.herd.filter((x) => !x.moved && !x.care[3])
  modal(
    'Feierabend?',
    `<p>Tag ${s.day} · Noch ${s.slots} von 2 Zeitfenstern frei.</p>
    <p>Futter und Einstreu für ${s.herd.length} Pferde kosten ${fee(s)} HT. Morgen hast du ${Math.max(0, s.money - fee(s))} HT. Bei Bedarf hilft der Hofverein.</p>
    ${pending.length ? '<p class="warn">Ohne Hufpflege und Bewegung drohen Hufprobleme bei ' + pending.map((x) => x.name).join(', ') + '.</p>' : ''}
    <p>Unvollständige Pflege oder fehlende Gesellschaft kosten 4 Vertrauen. Über Nacht erholen sich alle Pferde.</p>` +
      (!s.job
        ? btn(earned(s) ? 'Erst 160 HT abholen' : 'Zum offenen Hofauftrag', 'job()', 'secondary')
        : '') +
      btn('Tag beenden', 'sleep()', 'primary'),
  )
}
function sleep() {
  nextDay(s)
  go('Stall')
  toast('Guten Morgen! Tag ' + s.day)
}
function book() {
  modal(
    'Stallbuch',
    `<p>Fantastic Ranch · 0.5.0 · Automatisch gespeichert</p>
  ${s.herd
    .map((x, i) =>
      btn(
        horsePic(x) +
          `<div><h3>${x.name} · ${profiles[x.id][3]} Jahre</h3>
  <small>Training ${x.skill}% · Vertrauen ${x.trust}%<br>Pflege ${x.care.filter(Boolean).length}/5 · Rekord ${x.best}<br>${x.sick ? 'Tierärztin nötig' : x.recovery ? 'Erholung' : x.social ? 'Herde getroffen' : 'Weidezeit fehlt'}</small></div>`,
        'choose(' + i + ')',
        'horseRow',
      ),
    )
    .join('')}
  <p>${h.name} · ${profiles[h.id][5]}</p>
  ${btn(icon(s.silence ? 'volume-x' : 'volume-2') + (s.silence ? ' Ton einschalten' : ' Ton ausschalten'), 'mute()', 'secondary')}
  <h3>Deine Erinnerungen</h3>${s.logs.map((l) => '<p>' + l + '</p>').join('') || '<p>Tippe auf die Morgenpflege und hol dir deinen ersten Auftrag.</p>'}`,
  )
}
function mute() {
  s.silence = !s.silence
  save()
  book()
  tone()
}
function choose(i) {
  s.idx = i
  h = s.herd[i]
  go('Stall')
}
function outing() {
  const issue = blocked(s, h),
    lesson = blocked(s, h, false, true)
  return `<p class="center">Tag ${s.day} · ${s.slots}/2 Zeitfenster frei</p>
  ${btn(icon('leaf') + (h.social ? 'Herde war auf der Weide' : 'Alle auf die Weide · kostenlos'), 'pasture()', 'secondary', h.social)}
  <p>Gemeinsamer Auslauf gibt Bewegung und Vertrauen. Kranke Pferde bleiben am Zaun bei der Herde.</p>
  <article><h3>${icon('route')} Zum Sonnenbach</h3>
  <p>Führe dein Pferd oder reite zur Holzbrücke. Welche Entscheidung stärkt euer Vertrauen?</p>
  ${btn('Los geht’s · 1 Zeitfenster', 'ride()', 'primary', !!issue)}</article>
  <article><h3>${icon('graduation-cap')} Training · ${h.skill}%</h3>${progress(h.skill)}
  <p>Übe Tempowechsel. ${s.built.includes(1) ? 'Auf deinem Reitplatz lernst du schneller.' : 'Mit eigenem Reitplatz gibt es täglich eine Extra-Einheit.'}</p>
  ${btn('Trainieren · ' + (s.built.includes(1) && !s.lesson ? 'Extra-Einheit' : '1 Zeitfenster'), 'train()', 'secondary', !!lesson || h.skill >= 100)}</article>
  ${issue ? '<p class="warn">' + issue + '</p>' : ''}`
}
function pasture() {
  meadow(s)
  render()
  tone()
  modal(
    'Auf der Weide',
    `<div class="herd">${s.herd.map(horsePic).join('')}</div>
    <p>Die Herde begrüßt sich Nase an Nase. Alle genießen die Gesellschaft.</p>` +
      (earned(s) && !s.job
        ? btn('Hofauftrag · 160 HT abholen', 'collect()', 'primary')
        : btn('Zurück zum Stall', "go('Stall')", 'primary')),
  )
}
let steps = 0,
  riding = false
function ride() {
  modal(
    'Am Waldrand',
    '<p>Am Ende des Weges wartet die Holzbrücke. Zu Fuß gewinnt ihr Vertrauen. Im Sattel trainiert ihr mehr.</p>' +
      btn('Am Halfter führen', 'trail(false)', 'secondary') +
      btn('Aufsteigen', 'trail(true)', 'primary'),
  )
}
function trail(mode) {
  riding = mode
  steps = 0
  modal(
    'Zum Sonnenbach',
    `<div class="trail"></div><p id="route">Der Pfad steigt an. Wähle die passende Hilfe.</p><div id="options"></div>`,
  )
  updateTrail()
}
function updateTrail() {
  const scenes = riding
    ? [
        ['Der Weg ist breit und frei. Trab zum Bach!', 'Trab', 'Schritt'],
        ['Der Boden wird steinig. Werde langsamer.', 'Trab', 'Schritt'],
      ]
    : [
        ['Dein Pferd schnuppert an einer Blume. Warte kurz.', 'Halt', 'Weiter'],
        ['Die Ohren zeigen zum Bach. Geht gemeinsam los.', 'Halt', 'Weiter'],
      ]
  if (steps < 2) {
    $('#route').textContent = scenes[steps][0]
    $('#options').innerHTML = scenes[steps]
      .slice(1)
      .map((t, i) => btn(t, 'stride(' + i + ')', 'secondary'))
      .join('')
  } else {
    const buddy = s.herd.find((x) => x !== h && active(x))
    $('#route').textContent =
      h.name + (h.crossed ? ' erkennt die Brücke wieder.' : ' zögert vor der knarrenden Brücke.')
    $('#options').innerHTML =
      btn('Warten und Mut machen', 'cross(0)', 'primary') +
      btn('Durch die flache Furt', 'cross(1)', 'secondary') +
      (buddy ? btn('Mit ' + buddy.name + ' voraus', 'cross(2)', 'secondary') : '')
  }
}
function stride(i) {
  if (i !== steps) return toast('Achte auf den Weg. Versuch es noch einmal.')
  steps++
  hooves()
  $('.trail').style.backgroundSize = 100 + steps * 16 + '%'
  updateTrail()
}
function cross(i) {
  if (blocked(s, h)) return
  const trust = Math.min(
    100 - h.trust,
    [12, 5, 12][i] + (!riding ? 4 : 0) + (!h.crossed && h.id === 0 && i !== 1 ? 5 : 0),
  )
  const skill = Math.min(100 - h.skill, (riding ? 7 : 3) + (i === 1 ? 4 : 0))
  spend(s, h)
  h.trust = clamp(h.trust + trust)
  h.skill = clamp(h.skill + skill)
  if (i !== 1) h.crossed = true
  if (i === 2) {
    const friend = s.herd.find((x) => x !== h && active(x))
    friend.social = friend.moved = h.social = true
  }
  const msg =
    h.name +
    (i === 1
      ? ' planscht durch den Bach.'
      : i === 2
        ? ' überquert die Brücke mit Begleitung.'
        : ' geht mutig über die Brücke.')
  log(s, msg)
  closeSheet()
  tone()
  modal(
    'Am anderen Ufer',
    '<div class="trail"></div><p>' +
      msg +
      '</p><h3>Vertrauen +' +
      trust +
      ' · Training +' +
      skill +
      '</h3>' +
      btn('Zurück zum Stall', "go('Stall')", 'primary'),
  )
}
let sequence = [],
  hits = 0
function train() {
  if (blocked(s, h, false, true)) return
  sequence = Array.from(
    { length: 4 },
    (_, i) => (s.day + h.id + i * i + i * 2 + Math.floor(h.skill / 5) * i) % 3,
  )
  hits = 0
  modal(
    'Tempowechsel',
    '<p>Merke dir die Reihenfolge. Gib danach die vier Hilfen aus dem Gedächtnis.</p><h3>' +
      sequence.map((i) => ['Schritt', 'Trab', 'Halt'][i]).join(' → ') +
      '</h3>' +
      btn('Los!', 'trainStep()', 'primary'),
  )
}
function trainStep(i) {
  if (i !== undefined) {
    if (i !== sequence[hits]) {
      tone(200)
      toast('Fast! Merke dir die Folge noch einmal.')
      return train()
    }
    hits++
    tone(400 + hits * 100)
  }
  if (hits === 4) {
    spend(s, h, true)
    const plus = Math.min(100 - h.skill, (s.built.includes(1) ? 22 : 14) + (h.id === 3 ? 5 : 0))
    h.skill += plus
    h.trust = clamp(h.trust + 3)
    log(s, h.name + ' · Training +' + plus)
    closeSheet()
    toast('Geschafft! Training +' + plus)
    return
  }
  modal(
    'Hilfe ' + (hits + 1) + ' von 4',
    '<p>Welche Hilfe kommt jetzt?</p>' +
      ['Schritt', 'Trab', 'Halt'].map((t, j) => btn(t, 'trainStep(' + j + ')', 'secondary')).join(''),
  )
}
function farm() {
  return `<h2>Deine Ranch</h2><p>${s.herd.length} von ${capacity(s)} Boxen belegt · Versorgung ${fee(s)} HT pro Tag</p>
  <div class="map">${buildings.map(([name, , info, ico], i) => btn(icon(ico) + (s.built.includes(i) ? '✓' : '+'), 'preview(0,' + i + ')', s.built.includes(i) ? 'built' : '', false, name)).join('')}</div>
  ${buildings
    .map(
      ([name, price, info, ico], i) => `<article><h3>${icon(ico)} ${name}</h3><p>${info}</p>
  ${btn(s.built.includes(i) ? '✓ Gebaut' : 'Vorschau · ' + cost(price), 'preview(0,' + i + ')', 'secondary', s.built.includes(i))}</article>`,
    )
    .join('')}
  <h2>Pferdemarkt</h2><p>Festpreise inklusive Kennenlernen. Pro Pferd kommen 20 HT Tageskosten hinzu.</p>
  ${profiles.map(([name, trait, type, age, price], i) => (s.herd.some((x) => x.id === i) ? '' : btn(horsePic(horse(i)) + `<div><h3>${name}</h3>${trait} · ${age} Jahre<br>${cost(price)}</div>`, 'preview(1,' + i + ')', 'horseRow'))).join('')}`
}
function preview(m, i) {
  const [name, price, info, ico] = buildings[m ? 0 : i],
    p = profiles[i],
    amount = m ? p[4] : price
  const issue =
    m && s.herd.length >= capacity(s)
      ? 'Kein Platz. Baue zuerst den Stall aus.'
      : amount > s.money
        ? 'Dir fehlen ' + (amount - s.money) + ' HT.'
        : ''
  if (!m && s.built.includes(i)) return toast(name + ' ist bereits gebaut.')
  modal(
    m ? p[0] : name,
    (m
      ? `<div class="portrait">${horsePic(horse(i))}</div><h3>${p[2]} · ${p[1]}</h3><p>${p[5]} Training ${horse(i).skill}%.</p>`
      : `<div class="map"><span class="built slot${i}">${icon(ico)}</span></div><p>${info}</p>`) +
      `<p>Nach dem Kauf · ${s.money - amount} HT<br>Tageskosten · ${fee(s) + m * 20} HT</p>` +
      (issue ? '<p class="warn">' + issue + '</p>' : '') +
      btn(
        (m ? 'Kaufen' : 'Bauen') + ' · ' + cost(amount),
        'purchase(' + m + ',' + i + ')',
        'primary',
        !!issue,
      ),
  )
}
function purchase(m, i) {
  if (!buy(s, m, i)) return
  h = s.herd[s.idx]
  go(m ? 'Stall' : 'Hof')
  toast(m ? 'Willkommen, ' + h.name + '!' : 'Fertig gebaut!')
}

// Layer short hoof beats and breaths over the interface cues. No audio downloads.
function rustle(length, frequency) {
  if (s.silence || !sound) return
  const buffer = sound.createBuffer(1, Math.floor(sound.sampleRate * length), sound.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++)
    data[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / data.length) * 0.18
  const source = sound.createBufferSource(),
    filter = sound.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = frequency
  source.buffer = buffer
  source.connect(filter)
  filter.connect(sound.destination)
  source.start()
}
function hooves() {
  tone(155, 0.105)
  rustle(0.12, 1150)
  setTimeout(() => {
    tone(112, 0.12)
    rustle(0.08, 900)
  }, 145)
}
function closeUp() {
  pet()
  rustle(0.6, 820)
  modal(
    h.name,
    `<div class="face">${horsePic(h)}</div>
  <p>${profiles[h.id][5]}</p>
  <p>${h.sick ? 'Der Gang ist unregelmäßig. Bitte sieh unter Gesundheit nach.' : h.favorite ? 'Am liebsten mag ich es, wenn du meinen Hals bürstest.' : 'Finde beim Bürsten meine Lieblingsstelle!'}</p>
  ${btn(icon('hand-heart') + ' Streicheln', 'strokeNeck()', 'secondary')}`,
  )
}
function strokeNeck() {
  tone(640)
  rustle(0.55, 680)
  const heart = document.createElement('span')
  heart.textContent = '♥'
  heart.className = 'float'
  $('.face').append(heart)
  setTimeout(() => heart.remove(), 1000)
}
