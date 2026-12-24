'use strict'
function titleScreen() {
  page = 'Titel'
  overlay.hidden = true
  $('#toast').hidden = true
  const exists = !!localStorage.getItem(key)
  main.innerHTML = `<div class="cover">
    <h1><b>Fantastic</b>Ranch</h1>
    <img id="fiete" src="art/1.webp" alt="Fiete">
    <img id="maja" src="art/0.webp" alt="Maja">
    <div class="welcome"><h2>Mein Hof am Sonnenbach</h2>
    <p>${exists ? weekday(s.day) + ' · Tag ' + s.day + ' · ' + cupHint(s.day) : 'Maja und Fiete warten auf dich!'}</p>
    ${exists ? btn('Weiterspielen', "go('Stall')", 'primary') : ''}
    ${btn('Neues Spiel', exists ? 'askNew()' : 'fresh()', exists ? 'soft' : 'primary')}
    ${btn('Spielhilfe', 'helpGame()', 'soft')}</div></div>`
}
function fresh() {
  s = start()
  h = s.herd[0]
  go('Stall')
  toast('Tippe auf die Morgenpflege für deinen ersten Auftrag.')
}
function askNew() {
  modal(
    'Neuer Hof?',
    '<p>Dein Hof von Tag ' +
      s.day +
      ' mit ' +
      s.herd.length +
      ' Pferden wird endgültig ersetzt. Möchtest du wirklich neu anfangen?</p>' +
      btn('Hof behalten', 'closeSheet()', 'primary') +
      btn('Hof löschen und neu starten', 'fresh()', 'secondary'),
  )
}
function helpGame() {
  modal(
    'Deine erste Woche',
    `<h3>Montag · Ankommen</h3>
    <p>Erledige die fünf Pflegeaufgaben. Unter Ausritt kannst du die Herde auf die Weide bringen und beobachten. Hol dir den Tageslohn über den Hofauftrag.</p>
    <h3>Dienstag · Üben</h3><p>Trainiere Tempowechsel oder erkunde den Bach. Im Turnier kannst du die nächste Strecke kostenlos ausprobieren.</p>
    <h3>Mittwoch und Samstag · Cup</h3><p>Lenke auf die richtige Spur und gib im grünen Feld die angezeigte Hilfe. Pflege, Vertrauen und Training zählen mit.</p>
    <h3>Dein Tempo</h3><p>Tippe auf den Tag für den Kalender und auf den Mond für den Abend. Unter Hof findest du dein Team. Nur du lässt die Zeit weiterlaufen.</p>` +
      btn('Verstanden', 'closeSheet()', 'primary'),
  )
}
function calendar() {
  const startDay = s.day - ((s.day - 1) % 7)
  modal(
    'Deine Woche',
    `<h3>${weekday(s.day)} · Tag ${s.day}</h3>
  <div id="week">${days
    .map((name, i) => {
      const d = startDay + i
      return (
        '<span class="' +
        (cup(d) ? 'event ' : '') +
        (d === s.day ? 'today' : '') +
        '">' +
        name.slice(0, 2) +
        '<br>' +
        d +
        (cup(d) ? '★' : '') +
        '</span>'
      )
    })
    .join('')}</div>
  <p>★ Sonnenbach-Cup · Mittwoch und Samstag</p>
  <article><h3>${cupHint(s.day)}</h3>
  <p>${s.slots} von 2 Zeitfenstern frei. Üben geht jeden Tag. ${cup(s.day) ? 'Nächster Cup am ' + weekday(nextCup(s.day, true)) + ' (Tag ' + nextCup(s.day, true) + ').' : ''}</p>
  ${btn('Zum Parcours', "go('Turnier')", 'primary')}</article>` +
      btn('Hofauftrag', 'job()', 'secondary') +
      btn('Zum Tagesabschluss', 'night()', 'secondary'),
  )
}
function savings() {
  if (s.goal == null || s.built.includes(s.goal)) return ''
  const [name, price] = buildings[s.goal]
  const available = Math.max(0, s.money - fee(s))
  return `<article><h3>${icon('target')} ${name}</h3>${progress(Math.min(100, (available / price) * 100))}
    <p>Nach der Versorgung · ${available} von ${price} HT. ${available >= price ? (s.goal === 4 && !s.built.includes(2) ? 'Zuerst den Stallanbau bauen.' : 'Du kannst bauen!') : 'Noch ' + (price - available) + ' HT.'}</p></article>`
}
function setGoal(i) {
  s.goal = s.goal === i ? null : i
  closeSheet()
  toast(s.goal === null ? 'Sparziel entfernt' : 'Sparziel im Hof und am Abend sichtbar')
}
function team() {
  const plan = groups(s)
  modal(
    'Dein Hofteam',
    `<h3>${cost(s.money)} HT · Tag ${s.day}</h3>
  <p>Ein Einsatz gilt für heute. Der Tagesplan startet ab morgen automatisch, solange das Geld reicht. Die Stallhilfe beginnt zuerst.</p>
  ${Object.entries(roles)
    .map(([k, r]) => {
      const assigned = roster(s, k)
      const done = s.services?.includes(k)
      const open = s.herd.filter((x) => !x.care[0] || !x.care[4])
      return `<article><h3>${r.name} · ${r.salary} HT</h3><p>${k === 'helper' ? 'Füttern und Ausmisten für bis zu vier Pferde.' : 'Bis zu zwei gesunde Pferde, inklusive Futter, Wasser und Hufkontrolle. +12 Training, −25 Energie.'}</p>
    <label>Vorrang <select onchange="priority('${k}',this.value)">${s.herd.map((x) => '<option value="' + x.id + '" ' + (x.id === s[k + 'First'] ? 'selected' : '') + '>' + x.name + '</option>').join('')}</select></label>
    <p>${done ? 'Heute erledigt.' : assigned.length ? 'Heute für ' + assigned.map((x) => x.name).join(', ') : 'Keine offenen Aufgaben.'}</p>
    ${
      k === 'helper' && open.length
        ? '<small>Noch selbst zu versorgen · ' +
          (open
            .filter((x) => done || s.money < r.salary || !assigned.includes(x))
            .map((x) => x.name)
            .join(', ') || 'niemand nach dem Einsatz') +
          '</small>'
        : ''
    }
    ${btn(done ? 'Heute erledigt' : 'Heute einsetzen · ' + r.salary + ' HT', "hire('" + k + "')", 'primary', done || !assigned.length || s.money < r.salary)}
    ${togglePlan(k, 'Täglich buchen')}</article>`
    })
    .join('')}
  <h3>Weideplan</h3>
  <p>${plan.map((g) => g.map((x) => x.name).join(' & ')).join(' · ')}</p>
  ${s.herd.length >= 4 ? btn('Gruppe wählen', 'choosePair()', 'secondary') : '<p>Ab vier Pferden sind zwei Gruppen möglich.</p>'}
  ${togglePlan('autoPasture', 'Morgens auf die Weide')}
  ${s.built.includes(3) ? togglePlan('breakfast', 'Frühstück aus dem Lager') : '<p>Baue ein Futterlager für automatisches Frühstück.</p>'}
  ${btn('Fertig', 'closeSheet()', 'primary')}`,
  )
}
function togglePlan(k, label) {
  return btn(
    label + ' · ' + ((s[k] ?? k === 'breakfast') ? 'An' : 'Aus'),
    "flipPlan('" + k + "')",
    'secondary',
  )
}
function priority(k, v) {
  s[k + 'First'] = Number(v)
  updateTeam()
}
function updateTeam() {
  const y = sheet.scrollTop
  save()
  render()
  team()
  sheet.scrollTop = y
}
function flipPlan(k) {
  s[k] = !(s[k] ?? k === 'breakfast')
  updateTeam()
}
function hire(k) {
  toast(shift(s, k))
  updateTeam()
}
function choosePair(first) {
  modal(
    'Weidegruppen',
    '<p>' +
      (first == null
        ? 'Wähle das erste Pferd.'
        : 'Wer soll mit auf die erste Koppel? Die übrigen Pferde bilden die zweite Gruppe.') +
      '</p>' +
      s.herd
        .filter((x) => x.id !== first)
        .map((x) =>
          btn(
            x.name,
            first == null ? 'choosePair(' + x.id + ')' : 'setPair(' + first + ',' + x.id + ')',
            'secondary',
          ),
        )
        .join('') +
      btn('Alle zusammen', 'setPair()', 'primary'),
  )
}
function setPair(...ids) {
  s.pair = ids
  save()
  team()
}
function tour() {
  if (guide(s, h)) {
    go('Ausritt')
    toast('Gäste begeistert · +90 HT')
  }
}
