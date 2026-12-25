'use strict'
const $ = (q) => document.querySelector(q),
  main = $('main'),
  overlay = $('#overlay'),
  sheet = $('section')
let s = decodeFarm(readSlot(key)) || start()
let h = s.herd[s.idx],
  page = 'Stall',
  timer,
  sound,
  run = null,
  trip = null,
  brushing = false
const reduceMotion = () => s.calm ?? matchMedia('(prefers-reduced-motion: reduce)').matches
function toggleMotion() {
  s.calm = !reduceMotion()
  render()
  book()
}
function save() {
  return writeSlot(key, JSON.stringify(s))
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
  if (page === 'Stall' && !reduceMotion())
    $('.pony .ears')?.animate(
      [{ transform: 'rotate(0)' }, { transform: 'rotate(-22deg)' }, { transform: 'rotate(0)' }],
      460,
    )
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
  main.inert = true
  sheet.className = wide ? 'wide' : ''
  sheet.innerHTML =
    `<header><h2>${title}</h2>${circle('x', 'closeSheet()', 'Schließen')}</header>` + body
  sheet.scrollTop = 0
}
function closeSheet() {
  if (run) return resumeRun()
  trip = null
  brushing = false
  overlay.hidden = true
  main.inert = false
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
  if (page === 'Titel') return false
  if (page !== 'Hof') {
    go('Hof')
    return true
  }
  titleScreen()
  return true
}
overlay.onclick = (e) => {
  if (!run && e.target === overlay) closeSheet()
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') backGame()
})
function go(p) {
  $('#toast').hidden = true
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
  return '<b class="coin">★</b> ' + n + ' Taler'
}
function horsePic(x) {
  return `<img draggable="false" alt="${x.name}" src="art/${x.id === 6 ? pipPictures[phase(x)] : x.id}.webp">`
}
function render() {
  if (page === 'Titel') return titleScreen()
  save()
  $('#app').classList.toggle('calm', reduceMotion())
  const tabs = [
    ['house', 'Hof'],
    ['fence', 'Stall'],
    ['trees', 'Ausritt'],
    ['trophy', 'Turnier'],
  ]
  main.innerHTML = `<div class="top">
    ${btn(weekday(s.day).slice(0, 2) + ' · Tag ' + s.day + (cup(s.day) ? ' ★' : ''), 'calendar()', 'pill day')}
    ${btn('<b class="coin">★</b><span>' + s.money + '<small>Taler</small></span>', 'tasks()', 'pill wallet')}
    ${btn(icon('clipboard-list') + (!s.job && earned(s) ? '<em>✓</em>' : ''), 'tasks()', 'circle jobs', false, 'Aufgabenbuch')}
    <span class="push"></span>${circle('book-open', 'book()', 'Stallbuch')}${circle('moon', 'night()', 'Tag beenden')}
  </div>
  ${
    page === 'Stall'
      ? stable()
      : `<div class="scroll">${page === 'Hof' ? yard() : `<div class="banner ${page}"><h1>${page}</h1>${page === 'Ausritt' ? btn(portrait(rider()), 'profile()', 'rideFace', false, 'Reitprofil') : ''}</div>`}
    <div class="content">${page === 'Hof' ? farm() : page === 'Ausritt' ? outing() : picker() + tournament()}</div></div>`
  }
  <nav>${tabs.map(([i, t]) => btn(icon(i) + t, "go('" + t + "')", page === t ? 'active' : '')).join('')}</nav>`
  if (page === 'Ausritt' && s.idx > 0) {
    const list = $('.mounts')
    list.scrollLeft = $('.chosen').offsetLeft - list.offsetLeft
  }
  if (page === 'Hof') animateYard()
  if (page === 'Stall') showHorse($('.pony'), false)
}
function picker() {
  return `<div class="row pick">${circle('chevron-left', 'switchHorse(-1)', 'Vorheriges Pferd')}
  <div><h2>${h.name}</h2><small>${profiles[h.id][1]} · Energie ${h.energy}%</small></div>
  ${circle('chevron-right', 'switchHorse(1)', 'Nächstes Pferd')}</div>`
}
function stable() {
  return `<div class="view">
    <div class="stage ${s.slots === 0 ? 'evening' : ''}">
    ${btn(icon('book-open') + phaseNames[phase(h)] + ' · ' + ageText(h), 'diary(' + h.id + ')', 'badgeAge')}
    <div class="pony phase${phase(h)}" role="button" aria-label="Streicheln" onclick="closeUp()" tabindex="0" onkeydown="if(event.key==='Enter')closeUp()"></div>
    ${circle('chevron-left', 'switchHorse(-1)', 'Vorheriges Pferd')}
    ${circle('chevron-right', 'switchHorse(1)', 'Nächstes Pferd')}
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
            `<img alt="" src="art/item${i}.webp">${i === 3 && shoeDue(h) ? 'Beschlag' : name}` +
              (i === 3 && shoeDue(h)
                ? '<em aria-hidden="true" class="red">!</em>'
                : h.care[i]
                  ? '<em aria-hidden="true">✓</em>'
                  : i === 5 && h.sick
                    ? '<em aria-hidden="true" class="red">!</em>'
                    : ''),
            'care(' + i + ')',
            h.care[i] && !(i === 3 && shoeDue(h)) ? 'done' : '',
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
  if (name !== h.name)
    h.history.push({ day: s.day, kind: 'name', note: h.name + ' heißt jetzt ' + name + '.' })
  h.name = name
  closeSheet()
}
function care(i) {
  if (i === 5) return health()
  if (i === 3 && shoeDue(h)) return smith()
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
function clean(spot) {
  if (!spot) return
  h.mud &= ~(1 << Number(spot.dataset.i))
  spot.remove()
  tone(430)
  rustle(0.23, 2100)
  if (!h.mud) {
    groom(h, 2)
    improve(2, 3)
    if (!h.favorite) {
      h.favorite = true
      remember(h, s.day, 'favorite', 'Lieblingsstelle am Hals entdeckt.')
      log(s, h.name + ' liebt es, am Hals gebürstet zu werden.')
    }
    closeSheet()
    pet()
    toast('Fell und Mähne glänzen!')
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
        ? btn('Tierärztin rufen · 0 Taler', 'vet()', 'primary')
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
  modal(
    'Hofauftrag',
    s.job
      ? '<p>Heute sind die 160 Taler schon im Geldbeutel. Morgen gibt es wieder Arbeit!</p>'
      : `<p>Versorge ein Pferd vollständig. Wähle eine Aufgabe für 160 Taler. Der Hofverein bezahlt einen Auftrag pro Tag.</p>
    ${btn((!s.task ? '✓ ' : '') + 'Weide · Gesellschaft und Auslauf, bei Krankheit nur Gesellschaft', 'task(0)', 'secondary')}
    ${btn((s.task === 1 ? '✓ ' : '') + 'Bach · Ausflug zur Brücke oder Furt', 'task(1)', 'secondary')}
    ${s.herd.some((x) => sportIssue(s, x)) ? btn((s.task === 2 ? '✓ ' : '') + 'Zeit zu zweit · Fohlen, Jungpferd oder Senior', 'task(2)', 'secondary') : ''}
    <p>${s.task === 2 ? 'Wähle unter Ausritt ein Pferd für Fohlenspiel, Halftergewöhnung, Familienzeit oder Seniorenspaziergang.' : s.task === 1 ? 'Gehe unter Ausritt zum Sonnenbach.' : 'Bringe die Herde unter Ausritt auf die Weide.'}</p>
    <h3>${h.name}</h3>${[...careNames.slice(0, 5), ...(s.task === 2 ? ['Zeit zu zweit'] : s.task === 1 ? ['Bach besucht'] : ['Gesellschaft', active(h) ? 'Bewegung' : 'Schonung'])].map((n, i) => '<p>' + ([...h.care, s.task === 2 ? h.lifeDone : s.task === 1 ? h.crossedToday : h.social, h.moved || !active(h)][i] ? '✓ ' : '○ ') + n + '</p>').join('')}` +
          (earned(s)
            ? btn('160 Taler abholen', 'collect()', 'primary')
            : btn(
                s.task === 2 ? 'Zum Ausritt' : s.task === 1 ? 'Zum Bach' : 'Zur Weide',
                "go('Ausritt')",
                'primary',
              )),
  )
}
function task(i) {
  s.task = i
  save()
  render()
  job()
}
function collect() {
  if (s.job || !earned(s)) return
  s.job = true
  s.money += 160
  log(s, 'Hofauftrag +160 Taler')
  tone(900)
  closeSheet()
  toast('+160 Taler · Prima versorgt!')
}
function night() {
  const pending = s.herd.filter((x) => !x.moved && !x.care[3])
  modal(
    'Feierabend?',
    `${savings()}<p>${weekday(s.day)} · Tag ${s.day} · Noch ${s.slots} von 2 Zeitfenstern frei.</p>
    <p>Futter und Einstreu für ${s.herd.length} Pferde kosten ${fee(s)} Taler. Morgen hast du ${Math.max(0, s.money - fee(s))} Taler. Bei Bedarf hilft der Hofverein. Geplante Einsätze morgen kosten zusätzlich bis zu ${(s.helper ? 55 : 0) + (s.coach ? 80 : 0)} Taler.</p>
    ${
      !s.agePaused && s.herd.some((x) => x.ageDays === 18 * 28 - 1)
        ? '<p class="warn">' +
          s.herd
            .filter((x) => x.ageDays === 18 * 28 - 1)
            .map((x) => x.name)
            .join(', ') +
          ' · Ab morgen im Ruhestand. Turnierstarts sind dann nicht mehr möglich. Im Kalender kannst du die Alterung pausieren.</p>'
        : ''
    }
    ${pending.length ? '<p class="warn">Ohne Hufpflege und Bewegung drohen Hufprobleme bei ' + pending.map((x) => x.name).join(', ') + '.</p>' : ''}
    <p>Unvollständige Pflege oder fehlende Gesellschaft kosten 4 Vertrauen. Über Nacht erholen sich alle Pferde.</p>` +
      (!s.job
        ? btn(earned(s) ? 'Erst 160 Taler abholen' : 'Zum offenen Hofauftrag', 'job()', 'secondary')
        : '') +
      btn('Tag beenden', 'sleep()', 'primary'),
  )
}
function sleep() {
  if (!checkpoint(1)) return
  nextDay(s)
  go('Hof')
  if (birthdays().length) birthdayParty()
  else toast(weekday(s.day) + ' · ' + cupHint(s.day))
}
function book() {
  modal(
    'Stallbuch',
    `<p>Fantastic Ranch · 1.0.0 · ${storageError ? 'Speicher prüfen' : 'Automatisch gespeichert'}</p>
  ${btn(icon('rotate-ccw') + ' Spielstände', 'backups()', 'secondary')}
  ${s.herd
    .map((x, i) =>
      btn(
        horsePic(x) +
          `<div><h3>${x.name} · ${ageText(x)}</h3>
  <small>Training ${x.skill}% · Vertrauen ${x.trust}%<br>Pflege ${x.care.filter(Boolean).length}/5 · Rekord ${x.best}<br>${friendNote(x)}<br>${x.sick ? 'Tierärztin nötig' : x.recovery ? 'Erholung' : x.social ? 'Herde getroffen' : 'Weidezeit fehlt'}</small></div>`,
        'diary(' + x.id + ')',
        'horseRow',
      ),
    )
    .join('')}
  <p>${h.name} · ${profiles[h.id][5]}</p>
  ${h.brave ? '<p>Erinnerung · Ganz allein über die Brücke!</p>' : h.bridgeFriend != null ? '<p>Die Brücke kennen wir schon mit Begleitung. Wollen wir es allein versuchen?</p>' : ''}
  ${btn(icon(s.silence ? 'volume-x' : 'volume-2') + (s.silence ? ' Ton einschalten' : ' Ton ausschalten'), 'mute()', 'secondary')}
  ${btn(icon('wind') + ' Bewegung reduzieren · ' + (reduceMotion() ? 'An' : 'Aus'), 'toggleMotion()', 'secondary')}
  ${btn('Zum Titelbildschirm', 'titleScreen()', 'secondary')}
  <h3>Deine Erinnerungen</h3>${s.logs.map((l) => '<p>' + l.replace(/\bHT\b/g, 'Taler') + '</p>').join('') || '<p>Tippe auf die Morgenpflege und hol dir deinen ersten Auftrag.</p>'}`,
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
  ${s.herd.some((x) => !x.outside) ? btn(icon('leaf') + 'Alle auf die Weide · 0 Taler', 'pasture()', 'primary') : ''}
  ${s.herd.some((x) => x.outside) ? btn(icon('trees') + 'Weide ansehen', 'watch()', 'secondary') : ''}
  ${planner(issue)}${lessonCard()}
  ${
    sportIssue(s, h)
      ? lifeCard() + '<p>' + sportIssue(s, h) + '</p>'
      : `<article><h3>${icon('graduation-cap')} Training · ${h.skill}%</h3>${progress(h.skill)}
  <p>Übe Tempowechsel. ${s.built.includes(1) ? 'Auf deinem Reitplatz lernst du schneller.' : 'Mit eigenem Reitplatz gibt es täglich eine Extra-Einheit.'}</p>
  ${btn('Trainieren · ' + (s.built.includes(1) && !s.lesson ? 'Extra-Einheit' : '1 Zeitfenster'), 'train()', 'secondary', !!lesson || h.skill >= 100)}</article>
  `
  }`
}
function pasture() {
  plannedPasture(s)
  render()
  tone()
  watch()
}
let steps = 0,
  riding = false
function ride() {
  modal(
    'Am Waldrand',
    tripTeam() +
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
    `<div class="trail"></div>${tripTeam()}<p id="route">Der Pfad steigt an. Wähle die passende Hilfe.</p><div id="options"></div>`,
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
    const buddy = companion(s, h, true)
    $('#route').textContent =
      h.name +
      (h.bridgeFriend != null && !h.brave
        ? ' erinnert sich an die Begleitung. Probiert ihr es heute allein?'
        : h.crossed
          ? ' erkennt die Brücke wieder.'
          : ' zögert vor der knarrenden Brücke.')
    $('#options').innerHTML =
      btn('Warten und Mut machen', 'cross(0)', 'primary') +
      (trip?.guest && !trip.guest.bold
        ? btn('Über den Uferweg', 'cross(3)', 'secondary')
        : btn('Durch die flache Furt', 'cross(1)', 'secondary')) +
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
  if (!trip || blocked(s, h)) return
  const reward = finishTrip()
  const trust = Math.min(
    100 - h.trust,
    [12, 5, 12, 10][i] + (!riding ? 4 : 0) + (!h.crossed && h.id === 0 && (i === 0 || i === 2) ? 5 : 0),
  )
  const skill = Math.min(100 - h.skill, (riding ? 7 : 3) + (i === 1 ? 4 : 0))

  h.trust = clamp(h.trust + trust)
  h.skill = clamp(h.skill + skill)
  h.crossedToday = true
  if (i === 0 && h.bridgeFriend != null && !h.brave) {
    h.brave = true
    remember(h, s.day, 'brave', 'Nach der Begleitung allein über die Brücke gegangen!')
    log(s, h.name + ' traut sich zum ersten Mal nach dem begleiteten Ritt allein über die Brücke!')
  }
  if (i === 0 || i === 2) {
    h.crossed = true
    remember(h, s.day, 'bridge', 'Die erste Brückenquerung!')
  }
  if (i === 2) {
    const friend = companion(s, h, true)
    h.bridgeFriend = friend.id
    bond(h, friend, s.day)
    bond(friend, h, s.day)
    friend.social = friend.moved = h.social = true
  }
  const msg =
    h.name +
    (i === 3
      ? ' folgt dem ruhigen Uferweg.'
      : i === 1
        ? ' planscht durch den Bach.'
        : i === 2
          ? ' überquert die Brücke mit Begleitung.'
          : ' geht mutig über die Brücke.')
  log(s, msg)
  closeSheet()
  tone()
  modal(
    i === 3 ? 'Am Uferweg' : 'Am anderen Ufer',
    '<div class="trail"></div><p>' +
      msg +
      reward +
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
    h.trained = true
    remember(h, s.day, 'lesson', 'Erste Trainingseinheit.')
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
  return `<div class="row"><h2>Sonnenbach</h2><small>Ausbau ${s.built.length}/6</small></div>
  ${hub()}
  ${btn(icon('fence') + ' Zu ' + h.name, "go('Stall')", 'primary')}
  <p>${s.herd.length} von ${capacity(s)} Boxen belegt · Versorgung ${fee(s)} Taler pro Tag</p>
  ${btn(icon('users') + 'Hofteam & Weideplan', 'team()', 'primary')}${savings()}
  ${s.herd.length < 8 ? btn(icon('shopping-bag') + 'Zum Pferdemarkt', "document.getElementById('market').scrollIntoView()", 'secondary') : ''}
  ${btn('Hoffest & Hofschmuck', 'festival()', 'secondary')}
  <h2>Deine Bauplätze</h2>
  ${buildings
    .map(
      ([name, price, info, ico], i) => `<article><h3>${icon(ico)} ${name}</h3><p>${info}</p>
  ${btn(s.built.includes(i) ? '✓ Gebaut' : 'Vorschau · ' + cost(price), 'preview(0,' + i + ')', 'secondary', s.built.includes(i))}</article>`,
    )
    .join('')}
  <h2 id="market">Pferdemarkt</h2><p>Festpreise inklusive Kennenlernen. Pro Pferd kommen 20 Taler Tageskosten hinzu.</p>
  ${offers()}`
}
function preview(m, i) {
  if (m) return marketPreview(i)
  if (s.built.includes(i)) return toast(buildings[i][0] + ' ist bereits gebaut.')
  const [name, price, info, ico] = buildings[i]
  const issue = buildIssue(i) || (price > s.money ? 'Dir fehlen ' + (price - s.money) + ' Taler.' : '')
  modal(
    name,
    `<img class="building" alt="" src="art/bld${i}.webp"><p>${info}</p>
 <p>Nach dem Bau · ${s.money - price} Taler<br>Tageskosten · ${fee(s)} Taler plus bis zu ${payroll()} Taler Lohn</p>` +
      (issue ? '<p class="warn">' + issue + '</p>' : '') +
      btn(s.goal === i ? 'Sparziel entfernen' : 'Dafür spare ich', 'setGoal(' + i + ')', 'secondary') +
      btn('Bauen · ' + cost(price), 'purchase(0,' + i + ')', 'primary', !!issue),
  )
}
function purchase(m, i) {
  if (!buy(s, m, i)) return
  if (!m && s.goal === i) s.goal = null
  h = s.herd[s.idx]
  go(m ? 'Stall' : 'Hof')
  if (m && i === 5) {
    diary(6)
    return
  }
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
  ${btn(icon('hand-heart') + ' Streicheln', 'strokeNeck()', 'secondary')}${gaitLink()}`,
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
