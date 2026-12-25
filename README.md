# Fantastic Ranch · Mein Hof am Sonnenbach

Deutschsprachige Pferdesimulation für Android und den Browser, Version **0.8.0**. Die App läuft offline im Hochformat. Sie braucht weder Konto noch Internetberechtigung. Es gibt keine Werbung, Käufe mit echtem Geld oder Zufallsgewinne.

| Dein erster Hof | Bewegliche Putzstellen | Springen |
|---|---|---|
| ![Start](docs/Hof-080.png) | ![Werkzeugwahl](docs/Putzen-080.png) | ![Parcours](docs/Turnier-080.png) |

**Update von 0.7.0** · Die APK ist mit demselben Testschlüssel signiert. Installiere sie über die ältere Version, ohne vorher zu deinstallieren. Im Browser dieselbe Adresse und denselben Port verwenden. „Weiterspielen“ öffnet den gespeicherten Hof. „Neues Spiel“ ersetzt ihn erst nach Bestätigung.

## Auf dem Handy spielen

1. Die [signierte Test-APK](builds/Fantastic-Ranch-0.8.0.apk) herunterladen. Voraussetzung sind Android 8 oder neuer und eine aktuelle Android System WebView. Die [Prüfsumme](builds/Fantastic-Ranch-0.8.0.apk.sha256) gehört zur ausgelieferten Datei.
2. Ein Erwachsener kann die APK auf dem Zielgerät öffnen und installieren. Android fragt gegebenenfalls nach der Erlaubnis für diese Installationsquelle. Diese Erlaubnis anschließend wieder entziehen.
3. **Fantastic Ranch** öffnen. Das Spiel speichert automatisch auf diesem Gerät. Beim Löschen der App-Daten oder Deinstallieren geht der Hof verloren. Die Zeit läuft bei geschlossener App nicht weiter. Ein gestarteter Wertungsritt bleibt bei einem Neustart als Start verbucht.

Der Build ist mit einem lokalen Android-Testschlüssel signiert. Der private Schlüssel ist kein Teil des Repositorys. Für Updates ohne Neuinstallation muss derselbe Schlüssel verwendet werden. Für eine Veröffentlichung von Beginn an einen eigenen, gesicherten Release-Schlüssel nutzen.

## Neu in 0.8.0 · Vom ersten Stall zum Hoffest

- **Hof** · Du beginnst mit 150 HT, zwei Boxen, einer Koppel, Maja und Fiete. Tippe auf einen Bauplatz für die Vorschau. Jedes der sechs Gebäude erscheint nach dem Kauf auf dem Hof.
- **Stall → Bürsten** · Wähle den Striegel für Schlamm, die Kardätsche für Staub und den Kamm für Heu. Wische mit Finger oder Maus über die Stelle am Pferd. Kopf und Schweif bewegen sich und das Pferd tritt vor und zurück. Mit mehr Vertrauen wird es ruhiger. Bereits gereinigte Stellen bleiben beim Schließen sauber. Mit der Tastatur per Tab zum passenden Werkzeug wechseln, mit Eingabe wählen und mit der Leertaste bürsten.
- **Stall → Beschlag** · Bei Maja ist der erste Termin an Tag 3, bei Fiete an Tag 5. Triff am Amboss dreimal die goldene Zone. Nach dem Erfolg bleibt 14 Spieltage Zeit bis zum nächsten Termin. Fällige Termine bleiben offen und stehen im Kalender. An allen anderen Tagen genügt die Hufkontrolle. Der Rhythmus ist eine Spielregel.
- **Turnier** · Wähle Springen, Dressur oder eine Kombination. Wische pro Spur einmal nach links oder rechts. Im grünen Feld zählt der Moment des Loslassens. Wische zum Springen nach oben und zum Halten nach unten. Tippe für Schritt oder halte für Trab mindestens 0,3 Sekunden. Mit der Maus gelten dieselben Bewegungen, auf der Tastatur die vier Pfeile sowie S und T. Die Lenkhilfe übernimmt auf Wunsch die Spurwahl.
- **Ausritt** · Im Tannenwald und am Bergsee entscheidet ihr gemeinsam, wie ihr ein scheues Pferd beruhigt oder den sicheren Weg findet.
- **Hof → Hoffest & Hofschmuck** · Mit Reitplatz und einem versorgten, gesunden Pferd kannst du täglich eine Vorführung geben. Halfterarbeit, Freiarbeit oder Seniorengruß bringen 100 HT und schalten eine Wimpelkette frei. Auch ein Hof mit ausschließlich älteren Pferden kann das Fest über Tagesaufträge erreichen.

| Ausgebauter Hof | Schmiede |
|---|---|
| ![Sechs Gebäude](docs/Ausbau-080.png) | ![Eisen formen](docs/Schmiede-080.png) |

## Seit 0.7.0 · Groß werden

Öffne **Hof → Zum Pferdemarkt**. Flora und Pip ziehen für zusammen **1.350 HT** ein. Halte zwei Boxen frei. Vom Starthof aus reicht dafür der erste Stallanbau, wenn bisher nur Maja und Fiete auf dem Hof leben. Den Fjordwallach Bruno kannst du für 480 HT aufnehmen. „Dafür spare ich“ rechnet den Platzbedarf, die künftigen Versorgungskosten und die geplanten Löhne ein.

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
- Füttere, gib Wasser, bürste die drei Flecken ab, kontrolliere die Hufe und miste aus. Unter **Ausritt** schickst du beide Pferde gemeinsam auf die Weide. Hole die 160 Hoftaler für den Hofauftrag ab.
- Die zwei Zeitfenster des Tages kannst du für Ausritte, Training oder Turniere nutzen. Auf dem Weg zum Bach kannst du führen oder reiten. Im Training merkst du dir eine Folge aus vier Hilfen.
- Mittwoch und Samstag sind **Turniertage**. Tippe auf den Wochentag für den Kalender. Im **Turnier** zeigen die Hinweise am unteren Rand die passende Geste. Üben ist kostenlos. Im Wertungsritt gibt es nur einen Start pro Pferd und Turniertag. Eine optionale Lenkhilfe lässt dir das Timing und die Wahl der richtigen Hilfe.
- Das Buch zeigt Fähigkeiten, Gesundheit und Erlebnisse. Der Mond öffnet die Tagesabrechnung. Versorge auch dein zweites Pferd, damit es gesund und zufrieden bleibt.
- Unter **Hof** findest du die Selbsttränke, den Reitplatz, das Futterlager und drei Stallausbauten für insgesamt acht Pferde. „Dafür spare ich“ markiert dein nächstes Ziel.
- Über **Hofteam & Weideplan** kannst du die Stallhilfe für bis zu vier Pferde (55 HT) und die Trainerin für bis zu zwei (80 HT) buchen. Wähle zwischen einem heutigen Einsatz und einem täglichen Plan ab morgen. Unter Ausritt können Gäste einmal am Tag für 90 HT mitreiten.
- Ab vier Pferden kannst du zwei Weidegruppen wählen. Auf der Weide ein Pferd antippen oder die Bewegung pausieren. Die Anzeige nennt Aktivität und Bedarf. Beobachten kostet keine Zeit. Die Routineversorgung bleibt im Stall möglich.
- Über den Hofauftrag kannst du zwischen Weide und Bach wählen. Gemeinsame Wege stärken Freundschaften. Nach der begleiteten Brückenüberquerung kann dein Pferd es allein versuchen.

### So entsteht das Ergebnis

| Anteil | Punkte |
| --- | ---: |
| 6 Tore mit je 4 für Spur, 3 für Hilfe und 3 für Timing | 60 |
| Fünf Pflegeaufgaben, Gesellschaft und Bewegung | 15 |
| Vertrauen | 10 |
| Ausbildung | 15 |

Bei weniger als 60 Punkten erhältst du 60 HT, ab 60 Punkten 120 HT, ab 75 Punkten 200 HT und ab 90 Punkten 300 HT. Die Höchstwertung erfordert Vorbereitung und einen präzisen Ritt. Die drei Strecken wechseln je Cup. Nach einem Fehler kannst du das schwächste Tor gezielt üben. Es gibt keine bezahlten Versuche.

## Entwicklung

Das [Konzept](KONZEPT.md) und die [Roadmap](ROADMAP.md) beschreiben auch spätere Ausbaustufen. Diese Version setzt die Spielschleife von 0.1.0 bis 0.8.0 als **illustrierte 2D-Simulation** um. Die Pferde sind gezeichnete Figuren. Der Ausritt ist eine interaktive Szene mit Entscheidungen. Die Weide nutzt bewegliche 2D-Figuren mit animierten Beinen. Die Pferde bewegen sich in 2D. Eine frei begehbare 3D-Welt ist nicht enthalten. Die Grafiken wurden für dieses Spiel per Bildgenerierung erstellt. Schriften und Icons liegen mit Lizenztexten in src.

- **src/** enthält HTML, CSS, JavaScript, Schriften und Grafiken. Die Spiellogik liegt in model.js, die Ansichten in game.js und das Echtzeitturnier in course.js. week.js enthält den Titel, den Kalender und die Teamansicht. pasture.js animiert die Pferde. care.js steuert die Pflege und die Schmiede. ranch.js enthält die Hofansicht, die beiden neuen Wege und das Fest. life.js zeigt Chronik, Geburtstage und altersgerechte Begegnungen.
- **android/** enthält die Android-Activity und das Manifest. Die WebView lädt ausschließlich mitgelieferte Dateien über eine interne HTTPS-Adresse.
- **builds/** enthält die APK, ein [Web-Archiv](builds/Fantastic-Ranch-0.8.0-web.zip) und SHA-256-Prüfsummen für beide Dateien.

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
adb install -r builds/Fantastic-Ranch-0.8.0.apk
```

Standardmäßig erzeugt das Skript bei Bedarf einen Debug-Schlüssel im lokalen Android-Verzeichnis. Für einen eigenen Schlüssel KEYSTORE auf eine Keystore-Datei mit einem Schlüsselpaar setzen und STOREPASS über die lokale Geheimnisverwaltung bereitstellen.

### Tests

`python3 tests/test_game.py` benötigt Python mit Playwright und Chromium. Für ein abweichendes Chromium-Binary die Variable CHROMIUM setzen. Der Test vergleicht den verpackten Code mit src, entpackt die APK temporär und spielt mit Touch-Eingaben im Browser. Für reproduzierbare Grenzfälle setzt er auch Spielzustände und die Turnieruhr direkt. Das ersetzt keine Bedienprobe auf dem Zielgerät.

Mit `node tests/economy.cjs` läuft eine Modellprüfung über 28 Spieltage. Sie prüft insbesondere, ob der vollständige Ausbau mit den regulären Einnahmen erreichbar ist.

Mit `python3 tests/upgrade.py` werden die Spieldateien beider APKs nacheinander unter derselben Browser-Adresse geladen. Der Test prüft die Spielstandübernahme, das gezielte Training und den bestätigten Neustart.

`node tests/life.cjs` prüft Pips Entwicklung bis zum 18. Geburtstag. `python3 tests/life_ui.py` testet die neuen Ansichten mit Touch-Eingaben und kontrolliert die Weide mit acht Pferden.


Mit `python3 tests/ranch_ui.py` werden die beweglichen Pflegeansichten, der Beschlag, die beiden neuen Wege, das Hoffest und der Disziplinwechsel geprüft.
