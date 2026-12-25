'use strict'
const pipPictures = ['foal', 'young', 6, 'elder']
function album(x) {
  return (
    '<div class="album">' +
    pipPictures
      .map(
        (file, i) =>
          '<div class="' +
          (i === phase(x) ? 'current' : '') +
          '">' +
          (i <= phase(x) ? '<img alt="" src="art/' + file + '.webp">' : icon('heart')) +
          '<small>' +
          ['Fohlen', 'Jung', 'Reitpferd', 'Senior'][i] +
          '</small></div>',
      )
      .join('') +
    '</div>'
  )
}
const activityNames = ['Fohlenspiel', 'Halftergewöhnung', 'Familienzeit', 'Seniorenspaziergang']
const ageText = (x) =>
  years(x) === 0 ? 'Unter 1 Jahr' : years(x) === 1 ? '1 Jahr' : years(x) + ' Jahre'
const familyPic = () => '<img class="family" src="art/family.webp" alt="Flora begrüßt Pip">'
const nextStage = (x) => [1, 4, 18][phase(x)]
const birthdays = () =>
  s.herd.filter((x) => x.history.some((e) => e.day === s.day && e.kind.startsWith('birthday')))
function birthdayPlan() {
  const items = [...s.herd].sort((a, b) => (b.ageDays % 28) - (a.ageDays % 28))
  return `<article><h3>${icon('sparkles')} Geburtstage</h3>
  <p>Ein Hofjahr dauert 28 Spieltage. Die Pause gilt nur fürs Älterwerden. Der Cup findet weiter statt.</p>
  ${btn(s.agePaused ? 'Alterung fortsetzen' : 'Alterung pausieren', 'toggleAge()', 'secondary')}
  ${items
    .map((x) => {
      const d = s.day + 28 - (x.ageDays % 28)
      const n = nextStage(x)
      return btn(
        '<div>' +
          x.name +
          ' · ' +
          (years(x) + 1) +
          '. Geburtstag<small>' +
          (s.agePaused ? 'Pausiert' : weekday(d) + ' · Tag ' + d) +
          (n
            ? ' · ' +
              phaseNames[phase(x) + 1] +
              (s.agePaused ? ' ab ' + n + ' Jahren' : ' ab Tag ' + (s.day + n * 28 - x.ageDays))
            : '') +
          '</small></div>' +
          icon('chevron-right'),
        'diary(' + x.id + ')',
        'birthdayLine',
      )
    })
    .join('')}</article>`
}
function toggleAge() {
  s.agePaused = !s.agePaused
  save()
  calendar()
}
function birthdayParty() {
  const list = birthdays()
  if (!list.length) return
  modal(
    'Alles Gute!',
    (list.some((x) => x.id === 6 && years(x) === 1) ? familyPic() : '') +
      list
        .map((x) =>
          btn(
            horsePic(x) +
              '<div><h3>' +
              x.name +
              '</h3>' +
              x.history.find((e) => e.day === s.day && e.kind.startsWith('birthday')).note +
              '</div>',
            'diary(' + x.id + ')',
            'horseRow',
          ),
        )
        .join('') +
      btn('Zum Stall', 'closeSheet()', 'primary'),
  )
}
function diary(id) {
  const x = s.herd.find((y) => y.id === id)
  const n = nextStage(x)
  const details = [
    'Bei Mama bleiben und die ersten Berührungen kennenlernen.',
    'Am Halfter gehen und ruhig anhalten. Reiten ab dem vierten Geburtstag.',
    'Ausreiten, trainieren und an den Cups teilnehmen.',
    'Spazieren und anderen Pferden Mut machen. Für das Hoffest kannst du einen ruhigen Gruß einüben.',
  ]
  modal(
    'Meine Chronik',
    `<div class="lifeCard"><div class="portrait">${horsePic(x)}</div>
 <div><h2>${x.name}</h2><p>${phaseNames[phase(x)]} · ${ageText(x)}</p>
 <small>${profiles[id][2]} · ${profiles[id][1]}</small></div></div>
 ${x.id === 6 ? album(x) : ''}
 <p>${familyTime(s, x) ? 'Mutter und Fohlen bleiben bis zum ersten Geburtstag zusammen.' : details[phase(x)]}</p>
 ${n ? '<small>' + phaseNames[phase(x) + 1] + (s.agePaused ? ' ab Alter ' + n + ' · Alterung pausiert' : ' ab Tag ' + (s.day + n * 28 - x.ageDays)) + '</small>' : ''}
 ${btn('Zu ' + x.name, 'choose(' + s.herd.indexOf(x) + ')', 'primary')}
 <article><h3>${icon('heart')} Freundschaften</h3>
 ${
   s.herd
     .filter((y) => x.bonds?.[y.id])
     .sort((a, b) => x.bonds[b.id] - x.bonds[a.id])
     .map((y) => '<p>' + y.name + ' · ' + x.bonds[y.id] + ' gemeinsame Momente</p>')
     .join('') || '<p>Schick die Herde zusammen auf die Weide.</p>'
 }</article>
 <h3>Unsere Geschichte</h3>
 <div class="history">${[...x.history]
   .reverse()
   .map((e) => '<p><small>Tag ' + e.day + '</small>' + e.note + '</p>')
   .join('')}</div>
 ${btn('Stallbuch', 'book()', 'secondary')}`,
  )
}
const encounters = [
  [
    [
      'Das Fohlen schaut hinter seiner Mutter hervor. Wie begrüßt du es?',
      'Seitlich ruhig warten',
      'Direkt darauf zugehen',
      0,
      'Lass das Fohlen selbst entscheiden, wann es näherkommt.',
    ],
    [
      'Eine kleine Nase stupst dich an. Was jetzt?',
      'Gleich das Halfter holen',
      'Die Hand beschnuppern lassen',
      1,
      'Ein erster Kontakt genügt schon.',
    ],
    [
      'Die Ohren drehen sich zu Mama.',
      'Weiter festhalten',
      'Zur Mutter gehen lassen',
      1,
      'Kurze Begegnungen reichen aus.',
    ],
  ],
  [
    [
      'Das Halfter ist neu. Dein Jungpferd hebt den Kopf.',
      'Gleich anlegen',
      'Erst beschnuppern lassen',
      1,
      'Gib ihm Zeit, den Gegenstand zu erkunden.',
    ],
    [
      'Es nimmt die Nase freiwillig durch die Öffnung.',
      'Loben und kurz warten',
      'Am Strick ziehen',
      0,
      'Lass den Strick locker.',
    ],
    [
      'Nach drei Schritten bleibt es bei dir stehen.',
      'Loben und beenden',
      'Noch zehn Runden',
      0,
      'Ein gelungener Halt ist ein schöner Abschluss.',
    ],
  ],
  [
    [
      'Mutter und Fohlen ruhen im Schatten.',
      'In Ruhe beobachten',
      'Zum Tor rufen',
      0,
      'Die beiden brauchen gerade Ruhe.',
    ],
    [
      'Die Stute kommt zum Tor. Ihr Fohlen bleibt hinter ihr.',
      'Das Tor allein öffnen',
      'Beide zusammen begrüßen',
      1,
      'Die beiden bleiben beieinander.',
    ],
  ],
  [
    [
      'Vor dir liegen zwei Wege. Welcher passt heute?',
      'Der ebene Wiesenweg',
      'Der steile Hügel',
      0,
      'Schone die Gelenke.',
    ],
    [
      'Der Schritt wird kürzer.',
      'Zum Trab auffordern',
      'Im Schatten pausieren',
      1,
      'Lass dem Pferd Zeit zum Verschnaufen.',
    ],
    [
      'Zurück am Hof probiert ihr euren Gruß fürs Hoffest.',
      'Ruhig halten und loben',
      'Schnell um die Ecke',
      0,
      'Ein ruhiger Halt ist euer gemeinsamer Gruß.',
    ],
  ],
]
function lifeIssue(x) {
  if (!active(x)) return 'Heute ist Ruhe wichtig. Der Weideauftrag bleibt möglich.'
  if (x.lifeDone) return 'Für heute geschafft!'
  if (!ready(x)) return 'Erledige zuerst die fünf Pflegeaufgaben im Stall.'
  if (s.slots < 1) return 'Morgen hast du wieder Zeit.'
  if (x.energy < 15) return 'Erst ausruhen.'
  return ''
}
function lifeCard() {
  const issue = lifeIssue(h)
  return `<article>${familyTime(s, h) ? familyPic() : ''}<h3>${activityNames[phase(h)]}</h3>
 <p>${issue || 'Beobachte dein Pferd und wähle passende Hilfen. Deine Entscheidungen stärken das Vertrauen.'}</p>
 ${btn('Gemeinsam los · 1 Zeitfenster', 'encounter(0)', 'primary', !!issue)}
 ${!s.job ? btn(s.task === 2 && earned(s) ? '160 Taler abholen' : 'Als Hofauftrag wählen', s.task === 2 && earned(s) ? 'collect()' : 'task(2)', 'secondary') : ''}</article>`
}
function encounter(step, choice) {
  if (!sportIssue(s, h) || lifeIssue(h)) return
  const index = phase(h),
    name = activityNames[index],
    questions = encounters[index]
  if (choice != null) {
    if (choice !== questions[step][3]) return toast(questions[step][4])
    step++
    tone()
  }
  if (step === questions.length) {
    s.slots--
    h.energy -= 15
    h.trust = clamp(h.trust + 6)
    h.lifeDone = h.moved = true
    if (index === 1) h.skill = Math.min(40, h.skill + 5)
    remember(h, s.day, 'life' + index, name + ' zum ersten Mal gemeistert.')
    log(s, h.name + ' · ' + name)
    closeSheet()
    modal(
      'Gut gemacht!',
      '<h3>' +
        name +
        '</h3><p>' +
        [
          'Dein Fohlen hat sich von selbst genähert.',
          'Gemeinsam ein paar Schritte und ein ruhiger Halt!',
          'Beide kommen dir am Tor entgegen.',
          'Euer Gruß fürs Hoffest sitzt!',
        ][index] +
        '</p>' +
        (!s.job && s.task === 2 ? btn('160 Taler abholen', 'collect()', 'primary') : '') +
        btn('Chronik öffnen', 'diary(' + h.id + ')', 'secondary'),
    )
    return
  }
  const q = questions[step]
  modal(
    name,
    (familyTime(s, h) ? familyPic() : '<div class="portrait">' + horsePic(h) + '</div>') +
      '<small>Schritt ' +
      (step + 1) +
      ' von ' +
      questions.length +
      '</small><p>' +
      q[0] +
      '</p>' +
      [0, 1].map((i) => btn(q[i + 1], 'encounter(' + step + ',' + i + ')', 'secondary')).join(''),
  )
}
