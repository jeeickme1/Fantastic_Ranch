'use strict'
function titleScreen() {
  page = 'Titel'
  overlay.hidden = true
  main.inert = false
  $('#toast').hidden = true
  const raw = readSlot(key),
    exists = !!decodeFarm(raw)
  main.innerHTML = `<div class="cover">
    ${btn(icon('rotate-ccw'), 'backups()', 'circle backupLink', false, 'Spielstände')}
    <h1><b>Fantastic</b>Ranch</h1>
    <img id="fiete" src="art/1.webp" alt="Fiete">
    <img id="maja" src="art/0.webp" alt="Maja">
    <div class="welcome"><h2>Mein Hof am Sonnenbach</h2>
    <p>${exists ? weekday(s.day) + ' · Tag ' + s.day + ' · ' + cupHint(s.day) : raw ? 'Speicherfehler · Öffne oben die Spielstände.' : 'Maja und Fiete warten auf dich!'}</p>
    ${exists ? btn('Weiterspielen', "go('Hof')", 'primary') : ''}
    ${btn('Neues Spiel', exists ? 'askNew()' : 'pickFirst()', exists ? 'soft' : 'primary')}
    ${btn('Spielhilfe', 'helpGame()', 'soft')}</div><small class="version">v1.0.0</small></div>`
}
function fresh(index = 0) {
  if (decodeFarm(readSlot(key)) && !checkpoint(2)) return
  discipline = 0
  s = start()
  s.firstHorse = s.idx = index
  h = s.herd[index]
  go('Hof')
}
function askNew() {
  modal(
    'Neuer Hof?',
    '<p>Dein Hof von Tag ' +
      s.day +
      ' mit ' +
      s.herd.length +
      ' Pferden wird als Kopie gesichert und ersetzt. Möchtest du wirklich neu anfangen?</p>' +
      btn('Hof behalten', 'closeSheet()', 'primary') +
      btn('Hof löschen und neu starten', 'pickFirst()', 'secondary'),
  )
}
function helpGame() {
  modal(
    'Deine erste Woche',
    `<h3>Montag · Ankommen</h3>
    <p>Wähle Maja oder Fiete. Taler verdienst du im Spiel. Hier kannst du kein echtes Geld ausgeben. Das Klemmbrett zeigt alle Aufträge und das Tagesereignis. Tippe auf das Ausrufezeichen am Stall, um zu sehen, wer dich braucht. Besucher auf dem Weg kannst du begrüßen. Öffne den Stall und erledige die fünf Pflegeaufgaben. Beim Bürsten wählst du zu jeder Stelle das passende Werkzeug. Steht dort „Beschlag“, wartet die Schmiedin auf dich. Unter Ausritt kannst du die Herde auf die Weide bringen und beobachten. Hol dir den Tageslohn über den Hofauftrag.</p>
    <h3>Dienstag · Üben</h3><p>Unter Ausritt bietet die Reitschule Rhythmusübungen und Ausbildung nach der Handyuhr an. Unter „Gangarten entdecken“ kannst du die Hufbewegungen in Zeitlupe sehen. Im Turnier kannst du die nächste Strecke für 0 Taler ausprobieren.</p>
    <h3>Mittwoch und Samstag · Cup</h3><p>Wische seitwärts zur richtigen Spur. Im grünen Feld wischst du zum Springen nach oben, zum Halten nach unten. Tippe für Schritt oder halte für Trab. Pflege, Vertrauen und Training zählen mit.</p>
    <h3>Groß werden</h3><p>Unter Hof → Pferdemarkt findest du Flora mit Pip und den Senior Bruno. Tippe im Stall auf das Alter für die Chronik. Ein Jahr dauert 28 Spieltage. Im Kalender kannst du das Älterwerden pausieren.</p>
    <h3>Dein Hof bleibt bei dir</h3><p>Öffne „Spielstände“ im Stallbuch oder über den Pfeil auf dem Titelbild. Wenn du das Handy wechselst, sichere vorher eine Datei. Unter „Datei öffnen“ kannst du sie auf dem neuen Gerät laden.</p>
    <h3>Dein Tempo</h3><p>Tippe auf den Tag für den Kalender und auf den Mond für den Abend. Im Stallbuch kannst du die Bewegung reduzieren. Du beendest den Hoftag selbst. Nur die Reitschule und das Tagesereignis um 00:01 Uhr richten sich nach der Handyuhr.</p>` +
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
  <p>Hufbeschlag · ${
    s.herd
      .filter((x) => phase(x) === 2)
      .map((x) => x.name + ' ' + (shoeDue(x) ? 'heute' : 'Tag ' + shoeDate(x)))
      .join(' · ') || 'keine Termine'
  }</p>
  <article><h3>${cupHint(s.day)}</h3>
  <p>${s.slots} von 2 Zeitfenstern frei. Üben geht jeden Tag. ${cup(s.day) ? 'Nächster Cup am ' + weekday(nextCup(s.day, true)) + ' (Tag ' + nextCup(s.day, true) + ').' : ''}</p>
  ${btn('Zum Parcours', "go('Turnier')", 'primary')}</article>${birthdayPlan()}` +
      btn('Hofauftrag', 'job()', 'secondary') +
      btn('Zum Tagesabschluss', 'night()', 'secondary'),
  )
}
function payroll() {
  return (s.helper ? roles.helper.salary : 0) + (s.coach ? roles.coach.salary : 0)
}
function buildIssue(i) {
  if (i === 4 && !s.built.includes(2)) return 'Baue zuerst den Stallanbau.'
  if (i === 5 && !s.built.includes(4)) return 'Baue zuerst den Weidestall.'
  return ''
}
function placeIssue(i) {
  return capacity(s) - s.herd.length < places(i)
    ? 'Kein Platz. Du brauchst ' + places(i) + (places(i) === 1 ? ' freie Box.' : ' freie Boxen.')
    : ''
}
function savings() {
  const market = s.horseGoal != null
  const id = market ? s.horseGoal : s.goal
  if (id == null) return ''
  const name = market ? offerName(id) : buildings[id][0]
  const price = market ? profiles[id][4] : buildings[id][1]
  const daily = fee(s) + payroll() + (market ? 20 * places(id) : 0)
  const available = Math.max(0, s.money - daily)
  const issue = market ? placeIssue(id) : buildIssue(id)
  return `<article><h3>${icon('target')} ${name}</h3>${progress(Math.min(100, (available / price) * 100))}
 <p>Mit ${daily} Taler Reserve für Versorgung und geplante Löhne fehlen noch ${Math.max(0, price + daily - s.money)} Taler.</p>
 ${market ? '<small>' + places(id) + ' von ' + (capacity(s) - s.herd.length) + ' freien Plätzen benötigt</small>' : ''}
 <p>${issue || (available >= price ? 'Ziel erreicht!' : '')}</p>
 ${btn('Vorschau', 'preview(' + Number(market) + ',' + id + ')', 'secondary')}</article>`
}
function setGoal(i, market = false) {
  const key = market ? 'horseGoal' : 'goal'
  s[key] = s[key] === i ? null : i
  s[market ? 'goal' : 'horseGoal'] = null
  closeSheet()
  toast(s[key] === null ? 'Sparziel entfernt' : 'Sparziel im Hof und am Abend sichtbar')
}
function offerName(i) {
  return i === 5 ? 'Flora & Pip' : profiles[i][0]
}
function offers() {
  return (
    [5, 7, 2, 3, 4]
      .filter((i) => !s.herd.some((x) => x.id === i))
      .map((i) =>
        btn(
          (i === 5 ? familyPic() : horsePic(horse(i))) +
            `<div><h3>${offerName(i)}</h3>${i === 5 ? 'Mutter und Fohlen' : profiles[i][1] + ' · ' + profiles[i][3] + ' Jahre'}<br>${cost(profiles[i][4])}</div>`,
          'preview(1,' + i + ')',
          'horseRow ' + (i === 5 ? 'duo' : ''),
        ),
      )
      .join('') || '<p>Alle Pferde haben ein Zuhause gefunden.</p>'
  )
}
function marketPreview(i) {
  const p = profiles[i],
    amount = p[4],
    free = capacity(s) - s.herd.length
  const issue =
    placeIssue(i) || (amount > s.money ? 'Dir fehlen ' + (amount - s.money) + ' Taler.' : '')
  modal(
    offerName(i),
    (i === 5 ? familyPic() : '<div class="portrait">' + horsePic(horse(i)) + '</div>') +
      `<h3>${p[2]} · ${p[3]} Jahre</h3><p>${p[5]} Training ${horse(i).skill}%.</p>
 ${i === 5 ? '<p>Pip · Appaloosa mit weißem Stern. In sieben Spieltagen ist Geburtstag, sofern die Alterung läuft.</p>' : ''}
 <article>Plätze · ${places(i)} benötigt, ${free} frei<br>Künftig · ${fee(s) + 20 * places(i)} Taler Versorgung pro Tag und bis zu ${payroll()} Taler Lohn<br>Nach dem Kauf · ${s.money - amount} Taler</article>` +
      (issue ? '<p class="warn">' + issue + '</p>' : '') +
      btn(
        s.horseGoal === i ? 'Sparziel entfernen' : 'Dafür spare ich',
        'setGoal(' + i + ',true)',
        'secondary',
      ) +
      btn('Kaufen · ' + cost(amount), 'purchase(1,' + i + ')', 'primary', !!issue),
  )
}
function team() {
  const plan = groups(s)
  modal(
    'Dein Hofteam',
    `<h3>${cost(s.money)} · Tag ${s.day}</h3>
  <p>Ein Einsatz gilt für heute. Der Tagesplan startet ab morgen automatisch, solange die Taler reichen. Die Stallhilfe beginnt zuerst.</p>
  ${Object.entries(roles)
    .map(([k, r]) => {
      const assigned = roster(s, k)
      const done = s.services?.includes(k)
      const open = s.herd.filter((x) => !x.care[0] || !x.care[4])
      return `<article><h3>${r.name} · ${r.salary} Taler</h3><p>${k === 'helper' ? 'Füttern und Ausmisten für bis zu vier Pferde.' : 'Bis zu zwei gesunde erwachsene Sportpferde, inklusive Futter, Wasser und Hufkontrolle. +12 Training, −25 Energie.'}</p>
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
    ${btn(done ? 'Heute erledigt' : 'Heute einsetzen · ' + r.salary + ' Taler', "hire('" + k + "')", 'primary', done || !assigned.length || s.money < r.salary)}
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
  if (s.herd.filter((x) => ids.includes(x.id) && familyTime(s, x)).length === 1)
    return toast('Flora und Pip bleiben zusammen.')
  s.pair = ids
  save()
  team()
}
