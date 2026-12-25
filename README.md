# Fantastic Ranch · Mein Hof am Sonnenbach

Deutschsprachige Pferdesimulation für Android und den Browser, Version **1.0.0**. Die App läuft offline im Hochformat. Sie braucht weder Konto noch Internetberechtigung. Es gibt keine Werbung, Käufe mit echtem Geld oder Zufallsgewinne.

| Titelbild | Maja | Fiete |
|---|---|---|
| ![Titelbild mit Versionsnummer](docs/Titel-100.png) | ![Maja auf dem Stroh](docs/Maja-100.png) | ![Fiete mit Apfelung](docs/Fiete-100.png) |

**Update von 0.10.0** · Die APK ist mit demselben Testschlüssel signiert. Installiere sie über die ältere Version, ohne vorher zu deinstallieren. Im Browser dieselbe Adresse und denselben Port verwenden. „Weiterspielen“ öffnet den gespeicherten Hof. „Neues Spiel“ ersetzt ihn erst nach Bestätigung.

## Auf dem Handy spielen

1. Die [signierte Test-APK](builds/Fantastic-Ranch-1.0.0.apk) herunterladen. Voraussetzung sind Android 8 oder neuer und eine aktuelle Android System WebView. Die [Prüfsumme](builds/Fantastic-Ranch-1.0.0.apk.sha256) gehört zur ausgelieferten Datei.
2. Ein Erwachsener kann die APK auf dem Zielgerät öffnen und installieren. Android fragt gegebenenfalls nach der Erlaubnis für diese Installationsquelle. Diese Erlaubnis anschließend wieder entziehen.
3. **Fantastic Ranch** öffnen. Das Spiel speichert automatisch auf diesem Gerät. Beim Löschen der App-Daten oder Deinstallieren geht der Hof verloren. Der Hoftag pausiert bei geschlossener App. Nur die Ausbildung und das Tagesereignis richten sich nach der Handyuhr. Ein gestarteter Wertungsritt bleibt bei einem Neustart als Start verbucht.

Der Build ist mit einem lokalen Android-Testschlüssel signiert. Der private Schlüssel ist kein Teil des Repositorys. Für Updates ohne Neuinstallation muss derselbe Schlüssel verwendet werden. Für eine Veröffentlichung von Beginn an einen eigenen, gesicherten Release-Schlüssel nutzen.

## Neu in 1.0.0 · Pferde in Bewegung

Majas gewellte Mähne und Fietes helle Apfelung helfen dir, die beiden auch aus der Ferne zu erkennen. Die Körperformen ändern sich mit dem Alter. Beim Putzen bewegen sich die Stellen mit dem Pferd. Wische mit dem passenden Werkzeug darüber, sobald das Pferd dir die Seite zeigt.

Unter **Ausritt → Reitschule → Gangarten entdecken** kannst du Schritt, Trab und Galopp in Zeitlupe vergleichen und jederzeit anhalten. Beobachte im Trab, welche zwei Hufe gleichzeitig abheben. Im Stallbuch kannst du mit „Bewegung reduzieren“ die Ansichten beruhigen.

| Gangarten | Sprung | Spielstände |
|---|---|---|
| ![Gangarten in der Reitschule](docs/Gangarten-100.png) | ![Sprung im Parcours](docs/Sprung-100.png) | ![Sicherungen im Spiel](docs/Sicherung-100.png) |

### Den Hof sichern und auf ein anderes Gerät mitnehmen

Öffne **Spielstände** im Stallbuch oder über den runden Pfeil oben rechts auf dem Titelbild.

- „Kopie auf diesem Gerät sichern“ legt eine eigene Sicherung an. Das Spiel hält zusätzlich den Stand vor dem letzten Tageswechsel und den Stand vor dem letzten Neustart oder Wiederherstellen fest.
- Vor einer Deinstallation oder einem Gerätewechsel „Als Datei speichern“ wählen. Bewahre die JSON-Datei außerhalb der App auf. Sie enthält auch die gewählten Namen. Die lokalen Kopien werden mit den App-Daten gelöscht.
- Auf dem Zielgerät „Datei öffnen“ wählen. Prüfe Tag, Taler und Pferdenamen in der Vorschau. „Hof wiederherstellen“ ersetzt den bisherigen Hof. Die beiden Höfe werden dabei nicht zusammengeführt.

Die [Roadmap](ROADMAP.md) führt die noch offenen Prüfungen auf Android-Geräten sowie den Familien- und Fachtest auf.

## Seit 0.10.0 · Besuch am Sonnenbach

| Besuch am Stall | Aufgabenbuch | Ausritt mit Lina |
|---|---|---|
| ![Lina am Hof](docs/Besuch-0100.png) | ![Taler verdienen](docs/Aufgaben-0100.png) | ![Pferd und Strecke wählen](docs/Planung-0100.png) |

Das **Klemmbrett** neben den Talern zeigt alle Aufgaben für heute. Ein Häkchen bedeutet, dass du den Hoflohn abholen kannst. Das **Ausrufezeichen am Stall** führt zur offenen Pflege für jedes Pferd. Taler verdienst du im Spiel. Hier kannst du kein echtes Geld ausgeben. Auch mit 0 Talern kannst du die Tierärztin rufen, die Herde auf die Weide schicken und für den Cup üben.

**Tippe auf Gäste auf dem Zufahrtsweg.** Am ersten Hoftag kommt Lina, am dritten Jona. Mira bittet am fünften Tag um eine Erfrischung für 25 Taler, Emil am siebten um eine Stallführung für 35 Taler. Danach beginnt die Reihenfolge von vorn. Die kleinen Hofaufgaben kosten kein Zeitfenster. Du kannst absagen oder angenommene Aufgaben am selben Hoftag im Klemmbrett wieder öffnen.

**Plane einen Ausritt.** Wähle ein Pferd auf der Bildleiste. Bei einer großen Herde kannst du die Leiste seitlich verschieben. Wähle Wald, See oder Bach und reite allein oder mit einem Gast. Eine abgeschlossene Gästetour bringt einmal pro Hoftag 90 Taler. Du brauchst ein Zeitfenster. Ein Picknick bringt bis zu vier Punkte Vertrauen. Für den abenteuerlichen Halt brauchst du mindestens 45 Energie und verbrauchst 10 Energie zusätzlich für bis zu vier Trainingspunkte. Möchte Lina lieber am Ufer bleiben, kannst du den Halt wechseln oder auslassen. Erst am Ziel werden Zeit, Energie und Belohnungen verbucht.

| Maja nach der Pflege | Reitfigur | Ein anderer Halt für Lina |
|---|---|---|
| ![Maja auf dem Stroh](docs/Maja-0100.png) | ![Reitfigur](docs/Reitfigur-0100.png) | ![Zwischenstopp](docs/Halt-0100.png) |

## Seit 0.9.0 · Dein Team

Wähle zu Beginn Maja oder Fiete. Das zweite Pferd bleibt als Hofpferd bei dir. Wer einen früheren Spielstand lädt, behält die ganze Herde und kann die neuen Funktionen direkt nutzen. Die Versionsnummer steht unten rechts im Titelbild.

**Im Stall** stehen die Hufe auf dem Stroh. Die Pferde gehen vorwärts und wenden mit Zwischenschritten. Augen, Fell, Abzeichen, Mähne und Schweif wurden überarbeitet. Warte beim Putzen kurz, bis dein Pferd nach der Wendung wieder die Seite zeigt.

**Unter Hof → Reitprofil** kannst du Rufname, Haare, Hautfarbe, Helm und Jacke verändern. Mit sechs Schlägen in der Rhythmusübung sammelst du bis zu sechs Punkte Taktgefühl. Tippe, sobald der goldene Ring den weißen trifft. Ein Wertungsritt mit mindestens drei richtigen Spuren bringt fünf Punkte Balance. Eine vollständige Fellpflege gibt drei Punkte Einfühlungsvermögen. Diese Werte zeigen deinen Fortschritt unabhängig vom Pferd.

**Unter Hof → Sattelkammer** wechselst du mit den Pfeilen das Pferd. Wähle Sattel, Schabracke und Schmuck aus. Erst „Anlegen“ zieht den angezeigten Gesamtbetrag ab. Bereits bezahlte Stücke legst du demselben Pferd für 0 Taler wieder an. Im Turnier siehst du die Kombination von hinten. Sie verändert die Wertung nicht.

| Titel | Maja im Parcours |
|---|---|
| ![Version](docs/Titel-0100.png) | ![Turnier](docs/Ritt-0100.png) |

### Was richtet sich nach der Handyuhr?

- **Klemmbrett → Heute** bietet jeden Tag ab 00:01 Uhr Ortszeit eine von sieben Aufgaben. Die richtige Entscheidung bringt einmalig 40 Taler. Du kannst es erneut versuchen. Wer einen Tag auslässt, verliert nichts.
- **Ausritt → Reitschule → Ausbildung** startet für ein gesundes Reitpferd eine Lektion für 0 Taler. Stangenarbeit dauert 15 Minuten und bringt 4 Trainingspunkte, Gangwechsel 30 Minuten und 7 Punkte, Parcourskunde 60 Minuten und 12 Punkte. Bei 100 endet der Fortschritt. Pro Pferd läuft höchstens eine Lektion.
- Hof und Reitschule zeigen Restzeit und Enduhrzeit. Beim erneuten Öffnen gleicht das Spiel die gespeicherte Endzeit mit der Geräteuhr ab. Eine manuelle Uhränderung kann daher die Restzeit verändern. Der Spieltag wechselt weiterhin nur über den Mond.

## Seit 0.8.0 · Vom ersten Stall zum Hoffest

- **Hof** · Du beginnst mit 150 Taler, zwei Boxen, einer Koppel, Maja und Fiete. Tippe auf einen Bauplatz für die Vorschau. Jedes der sechs Gebäude erscheint nach dem Kauf auf dem Hof.
- **Stall → Bürsten** · Wähle den Striegel für Schlamm, die Kardätsche für Staub und den Kamm für Heu. Wische mit Finger oder Maus über die Stelle am Pferd. Kopf und Schweif bewegen sich und das Pferd geht einige Schritte und wendet. Mit mehr Vertrauen wird es ruhiger. Bereits gereinigte Stellen bleiben beim Schließen sauber. Mit der Tastatur per Tab zum passenden Werkzeug wechseln, mit Eingabe wählen und mit der Leertaste bürsten.
- **Stall → Beschlag** · Bei Maja ist der erste Termin an Tag 3, bei Fiete an Tag 5. Triff am Amboss dreimal die goldene Zone. Nach dem Erfolg bleibt 14 Spieltage Zeit bis zum nächsten Termin. Fällige Termine bleiben offen und stehen im Kalender. An allen anderen Tagen genügt die Hufkontrolle. Der Rhythmus ist eine Spielregel.
- **Turnier** · Wähle Springen, Dressur oder eine Kombination. Wische pro Spur einmal nach links oder rechts. Im grünen Feld zählt der Moment des Loslassens. Wische zum Springen nach oben und zum Halten nach unten. Tippe für Schritt oder halte für Trab mindestens 0,3 Sekunden. Mit der Maus gelten dieselben Bewegungen, auf der Tastatur die vier Pfeile sowie S und T. Die Lenkhilfe übernimmt auf Wunsch die Spurwahl.
- **Ausritt** · Im Tannenwald und am Bergsee entscheidet ihr gemeinsam, wie ihr ein scheues Pferd beruhigt oder den sicheren Weg findet.
- **Hof → Hoffest & Hofschmuck** · Mit Reitplatz und einem versorgten, gesunden Pferd kannst du täglich eine Vorführung geben. Halfterarbeit, Freiarbeit oder Seniorengruß bringen 100 Taler und schalten eine Wimpelkette frei. Auch ein Hof mit ausschließlich älteren Pferden kann das Fest über Tagesaufträge erreichen.

| Ausgebauter Hof | Schmiede |
|---|---|
| ![Sechs Gebäude](docs/Ausbau-080.png) | ![Eisen formen](docs/Schmiede-080.png) |

## Seit 0.7.0 · Groß werden

Öffne **Hof → Zum Pferdemarkt**. Flora und Pip ziehen für zusammen **1.350 Taler** ein. Halte zwei Boxen frei. Vom Starthof aus reicht dafür der erste Stallanbau, wenn bisher nur Maja und Fiete auf dem Hof leben. Den Fjordwallach Bruno kannst du für 480 Taler aufnehmen. „Dafür spare ich“ rechnet den Platzbedarf, die künftigen Versorgungskosten und die geplanten Löhne ein.

| Alter | Was du zusammen mit deinem Pferd machen kannst |
|---|---|
| Unter 1 Jahr | Pip bei Flora beobachten und beim Fohlenspiel vorsichtig Kontakt aufnehmen. Die beiden bleiben bis zum ersten Geburtstag zusammen. |
| 1 bis 3 Jahre | Am Halfter führen, anhalten und Vertrauen aufbauen. |
| 4 bis 17 Jahre | Trainieren, reiten, Gäste begleiten und in Turnieren starten. |
| Ab 18 Jahren | Spazieren gehen, unsichere Pferde an der Brücke begleiten und einen Gruß fürs Hoffest üben. Senioren bleiben auf dem Hof. |

Tippe im Stall auf das Alter oder im Stallbuch auf ein Pferd. Die persönliche Chronik bewahrt Geburtstage, Freundschaften und Erfolge. Pips Album zeigt beim Heranwachsen vier verschiedene Porträts. Für ein altersgerechtes Abenteuer zuerst alle fünf Pflegeaufgaben erledigen. Dann unter **Ausritt** die Aufgabe als Hofauftrag wählen und die Begegnung durchspielen.

Ein Hofjahr hat 28 Spieltage. Pip kommt mit 21 Alterstagen an. Nach sieben weiteren Tagen ist der erste Geburtstag. Unter **Wochentag → Alterung pausieren** friert das Alter aller Pferde ein. Turniere und Hofalltag laufen weiter. Das Pausieren vor dem Ruhestand ist sinnvoll, wenn du noch länger mit einem bestimmten Pferd antreten möchtest. Für ältere Spielstände beginnt die Zeitrechnung beim Import mit dem bisher angezeigten Alter. Frühere Ereignisse werden nur übernommen, soweit sie gespeichert waren.

## Der erste Tag

- Öffne den Stall. Tippe auf das Pferd für die Nahansicht und auf den Stift für den Namen. Mit den Pfeilen wechselst du zwischen Maja und Fiete.
- Füttere, gib Wasser, bürste die drei Flecken ab, kontrolliere die Hufe und miste aus. Unter **Ausritt** schickst du beide Pferde gemeinsam auf die Weide. Hole die 160 Taler für den Hofauftrag ab.
- Die zwei Zeitfenster des Tages kannst du für Ausritte, Training oder Turniere nutzen. Auf dem Weg zum Bach kannst du führen oder reiten. Im Training merkst du dir eine Folge aus vier Hilfen.
- Mittwoch und Samstag sind **Turniertage**. Tippe auf den Wochentag für den Kalender. Im **Turnier** zeigen die Hinweise am unteren Rand die passende Geste. Üben kostet 0 Taler. Im Wertungsritt gibt es nur einen Start pro Pferd und Turniertag. Eine optionale Lenkhilfe lässt dir das Timing und die Wahl der richtigen Hilfe.
- Das Buch zeigt Fähigkeiten, Gesundheit und Erlebnisse. Der Mond öffnet die Tagesabrechnung. Versorge auch dein zweites Pferd, damit es gesund und zufrieden bleibt.
- Unter **Hof** findest du die Selbsttränke, den Reitplatz, das Futterlager und drei Stallausbauten für insgesamt acht Pferde. „Dafür spare ich“ markiert dein nächstes Ziel.
- Über **Hofteam & Weideplan** kannst du die Stallhilfe für bis zu vier Pferde (55 Taler) und die Trainerin für bis zu zwei (80 Taler) buchen. Wähle zwischen einem heutigen Einsatz und einem täglichen Plan ab morgen. Unter Ausritt können Gäste einmal am Tag für 90 Taler mitreiten.
- Ab vier Pferden kannst du zwei Weidegruppen wählen. Auf der Weide ein Pferd antippen oder die Bewegung pausieren. Die Anzeige nennt Aktivität und Bedarf. Beobachten kostet keine Zeit. Die Routineversorgung bleibt im Stall möglich.
- Über den Hofauftrag kannst du zwischen Weide und Bach wählen. Gemeinsame Wege stärken Freundschaften. Nach der begleiteten Brückenüberquerung kann dein Pferd es allein versuchen.

### So entsteht das Ergebnis

| Anteil | Punkte |
| --- | ---: |
| 6 Tore mit je 4 für Spur, 3 für Hilfe und 3 für Timing | 60 |
| Fünf Pflegeaufgaben, Gesellschaft und Bewegung | 15 |
| Vertrauen | 10 |
| Ausbildung | 15 |

Bei weniger als 60 Punkten erhältst du 60 Taler, ab 60 Punkten 120 Taler, ab 75 Punkten 200 Taler und ab 90 Punkten 300 Taler. Die Höchstwertung erfordert Vorbereitung und einen präzisen Ritt. Die drei Strecken wechseln je Cup. Nach einem Fehler kannst du das schwächste Tor gezielt üben. Es gibt keine bezahlten Versuche.

## Entwicklung

Das [Konzept](KONZEPT.md) beschreibt die Spielregeln. In der [Roadmap](ROADMAP.md) stehen die Prüfergebnisse und die offenen Freigabepunkte. Diese Version setzt die Spielschleife von 0.1.0 bis 1.0.0 als **illustrierte 2D-Simulation** um. Bei Ausritten entscheidet die Spielerin an den Haltepunkten, wie es weitergeht. Illustrierte Hintergründe und Pferdeporträts werden mit animierten SVG-Figuren kombiniert. Schriften und Icons liegen mit Lizenztexten in src.

- **src/** enthält HTML, CSS, JavaScript, Schriften und Grafiken. Die Spiellogik liegt in model.js, die Ansichten in game.js und das Echtzeitturnier in course.js. week.js enthält den Titel, den Kalender und die Teamansicht. horse.js zeichnet und bewegt die Pferde, pasture.js steuert die Weide. beta.js enthält Reitprofil, Ausrüstung, Rhythmus und Echtzeitfunktionen. care.js steuert die Pflege und die Schmiede. ranch.js enthält die Hofansicht, Wald, See und Fest. visits.js verbindet das Aufgabenbuch mit Hofbesuchen, Buchungen und der Routenplanung. life.js zeigt Chronik, Geburtstage und altersgerechte Begegnungen. saves.js prüft die Spielstände und verwaltet lokale Kopien und Dateien.
- **android/** enthält die Android-Activity und das Manifest. Die WebView lädt ausschließlich mitgelieferte Dateien über eine interne HTTPS-Adresse.
- **builds/** enthält die APK, ein [Web-Archiv](builds/Fantastic-Ranch-1.0.0-web.zip) und SHA-256-Prüfsummen für beide Dateien.

### Lokal starten und bauen

Vom Repository-Stamm aus mit Python 3 starten. Alternativ das Web-Archiv entpacken und im entpackten Ordner denselben Befehl ohne die Option für das Verzeichnis ausführen.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory src
```

Im Browser Port 8080 auf dem eigenen Rechner öffnen. Der Web-Spielstand gehört zur jeweiligen Browser-Adresse. Das Web-Archiv wird mit `./build-web.sh` neu erstellt.

Für die APK werden ein JDK 17 oder 21, Android SDK Platform 35, Android Build Tools 35.0.0, Bash, zip und sha256sum benötigt. ANDROID_HOME muss auf das SDK zeigen. Alternativ unterstützt das Skript ECJ 3.39.0 über die Variable ECJ mit dem Pfad zur JAR-Datei. ANDROID_JAR und BUILD_TOOLS können die SDK-Pfade überschreiben.

```sh
./build.sh
sha256sum -c builds/*.sha256
adb install -r builds/Fantastic-Ranch-1.0.0.apk
```

Standardmäßig erzeugt das Skript bei Bedarf einen Debug-Schlüssel im lokalen Android-Verzeichnis. Für einen eigenen Schlüssel KEYSTORE auf eine Keystore-Datei mit einem Schlüsselpaar setzen und STOREPASS über die lokale Geheimnisverwaltung bereitstellen.

### Tests

`python3 tests/test_game.py` benötigt Python mit Playwright und Chromium. Für ein abweichendes Chromium-Binary die Variable CHROMIUM setzen. Der Test vergleicht den verpackten Code mit src, entpackt die APK temporär und spielt mit Touch-Eingaben im Browser. Für reproduzierbare Grenzfälle setzt er auch Spielzustände und die Turnieruhr direkt. Das ersetzt keine Bedienprobe auf dem Zielgerät.

Mit `node tests/economy.cjs` läuft eine Modellprüfung über 28 Spieltage. Sie prüft insbesondere, ob der vollständige Ausbau mit den regulären Einnahmen erreichbar ist.

Mit `python3 tests/upgrade.py` werden die Spieldateien beider APKs nacheinander unter derselben Browser-Adresse geladen. Der Test prüft die Spielstandübernahme, das gezielte Training und den bestätigten Neustart.

`node tests/life.cjs` prüft Pips Entwicklung bis zum 18. Geburtstag. `python3 tests/life_ui.py` testet die neuen Ansichten mit Touch-Eingaben und kontrolliert die Weide mit acht Pferden.


Mit `python3 tests/ranch_ui.py` werden die beweglichen Pflegeansichten, der Beschlag, die beiden neuen Wege, das Hoffest und der Disziplinwechsel geprüft.

`python3 tests/beta_ui.py` prüft die Bedienung mit Touch und Tastatur, die Bodenposition bei vier Hochkantgrößen, zwei Wendungen, die Ausbildung mit simuliertem Ablauf und die Zeitgrenze um 00:01 Uhr einschließlich Sommerzeitwechsel.

`python3 tests/visits_ui.py` prüft die Pflegehinweise, das Aufgabenbuch, beide Gäste am Bach, die Hofbesuche und das Laden zwischen Annahme und Abschluss. Mit `RANCH_PHOTOS=1` speichert der Test die aktuellen Hochkantbilder unter `docs/`.

`python3 tests/release_ui.py` prüft die Sicherungen mit acht Pferden, Dateiübertragung, Wiederherstellung, beschädigte Daten, reduzierte Bewegung, Zeitlupe und Sprung. Mit `RANCH_PHOTOS=1` entstehen die sechs Bilder für 1.0.0. `node tests/gaits.cjs` kontrolliert Hufkontakt, diagonale Beinpaare im Trab und Schwebephasen in den vier Altersstufen.
