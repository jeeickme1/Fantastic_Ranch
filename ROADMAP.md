# Fantastic Ranch · Roadmap

Grundlage ist das [Spielkonzept](KONZEPT.md). Version **1.0.0** liegt als [Android-APK](builds/Fantastic-Ranch-1.0.0.apk) und [Web-Archiv](builds/Fantastic-Ranch-1.0.0-web.zip) zum Testen vor. Die Pferdeüberarbeitung aus der Planung für 0.11.0 ist direkt eingeflossen. Der letzte separate Beta-Build ist 0.10.0. Die Hochkantansicht auf dem Handy hat Vorrang.

## Nach 1.0.0 · Bugfixes und neue Funktionen

Alle folgenden Versionen sind geplant. Die Rückmeldungen zu den Pferden und zum Galopp öffnen die Sichtprüfung aus 1.0.0 erneut. Die Titelillustrationen bleiben die künstlerische Vorlage.

| Reihenfolge | Version | Was sich beim Spielen ändert |
|---|---|---|
| 1 | **1.0.1 · Bugfix** | Nach dem Auftrag verschwindet das Ausrufezeichen. Offene Pflege zeigt den Namen des Pferdes. |
| 2 | **1.0.2 · Bugfix** | Die Handyuhr, der Hoftag und die laufende Ausbildung sind klar zu unterscheiden. Die Anzeige aktualisiert sich beim Zurückkehren. |
| 3 | **1.1.0 · Pferdegrafik** | Dieselben Pferde wie auf dem Titelbild bewegen sich im Stall und auf der Koppel. |
| 4 | **1.2.0 · Galopp** | Ein erkennbarer Dreitakt mit Schwebephase verbindet Reitschule, freie Bewegung und Turnier. |
| 5 | **1.3.0 · Echtzeitkalender** | Auf Wunsch fallen Hoftage und Turniere auf die echten Wochentage. |

### 1.0.1 · Auftrag abgeschlossen, wer braucht noch Pflege?

**In 1.0.0 nachgestellt** · Maja ist vollständig versorgt, beide Pferde waren auf der Koppel. Der Kontostand steigt nach dem Abholen von 150 auf 310 Taler. Bei Fiete sind noch fünf Pflegepunkte offen. Für den Hofauftrag genügt ein Pferd, das die Bedingungen erfüllt (`earned()`). Das Ausrufezeichen am Stall bleibt dagegen sichtbar, solange irgendein Pferd Pflege braucht (`needs()`).

- [ ] Das **!** ausschließlich für noch offene, angenommene Aufträge verwenden. Es verschwindet beim Erfüllen der letzten Bedingung. Bis zur Auszahlung zeigt das Klemmbrett **✓** und das Aufgabenbuch **160 Taler abholen**. Danach steht dort **Erledigt · 160 Taler erhalten**. Automatisch ausgezahlte Gästeaufträge wechseln direkt zu „Erledigt“.
- [ ] Das bisherige **!** am Stall durch ein Bürstensymbol mit der Zahl der betroffenen Pferde ersetzen. Antippen zeigt nur offene Einträge, etwa „Fiete · Wasser“. Medizinische Hinweise bleiben am betroffenen Pferd sichtbar. Ist alles erledigt, verschwindet das Pflegesymbol.
- [ ] **Abnahme** · Den Fall mit Maja und Fiete in `tests/visits_ui.py` ergänzen. Nach der Auszahlung für Maja bleibt bei einem Hof ohne weitere Aufträge nur Fietes Pflegehinweis. Nach seiner Versorgung, auch durch Personal, verschwindet er sofort. Hof erneut öffnen, Spielstand laden und mehrfach auf Abholen tippen. Die 160 Taler werden genau einmal gutgeschrieben. Am nächsten Hoftag zählen nur neue Aufgaben.

### 1.0.2 · Handyuhr und Ausbildungszeiten prüfen

**Stand 1.0.0** · Die Ausbildung speichert eine Endzeit nach der Handyuhr. Das Tagesereignis wechselt um 00:01 Uhr Ortszeit. Der angezeigte Montag ist am Anfang immer der erste Hoftag. Erst „Tag beenden“ rückt den Spielkalender vor. Ob auf Android zusätzlich ein Timer stehen bleibt, ist noch offen.

- [ ] In der Hofansicht die aktuelle lokale Uhrzeit und den Hoftag getrennt anzeigen. Im Kalender beide erklären, etwa „Handy · Fr 16:20 Uhr“ und „Hof · Mo, Tag 1“. Beim nächsten Cup ausdrücklich „Mittwoch im Spiel“ angeben.
- [ ] Ausbildung mit Pferdename, Restzeit und Enduhrzeit anzeigen. Beim Öffnen, nach Displaysperre und nach Rückkehr aus dem Hintergrund direkt mit der Gerätezeit abgleichen. Auch ein bereits geöffnetes Aufgabenbuch muss um 00:01 Uhr den neuen Eintrag zeigen.
- [ ] **Abnahme** · Um 16:20 Uhr 15 Minuten Stangenarbeit beginnen. Um 16:30 Uhr müssen rund fünf Minuten übrig sein. Nach Neustart um 16:36 Uhr hat Maja einmal vier Trainingspunkte erhalten. „Tag beenden“ verkürzt die Lektion nicht. Im Flugmodus bei offener und geschlossener App 00:00 und 00:01 Uhr, Sommerzeitwechsel und zurückgestellte Uhr prüfen. Keine doppelte Gutschrift.

### 1.1.0 · Vom Titelbild in den Stall und auf die Koppel

**Bildvergleich für die Überarbeitung** · [Titelbild](docs/Titel-100.png) · [Maja im Stall](docs/Maja-100.png) · [Fiete im Stall](docs/Fiete-100.png). Titel und Vorschau verwenden gemalte Bilder. Die bewegten Figuren entstehen separat in `src/horse.js`. Im Stall fallen die kräftigen Konturen, großen Glanzflächen, kurzen Beine und abweichenden Köpfe auf.

- [ ] **Zuerst Maja und Fiete.** Für jedes Pferd Titelmotiv, Vorschau, Seitenansicht und Dreiviertelansicht nebeneinanderstellen. Kopfform, Augen, Maul, Hals, Rücken, Beinlänge und Hufe angleichen. Majas schmale Blesse und türkisfarbenes Band sowie Fietes feine Apfelung und silbergraue Mähne in allen Ansichten erhalten.
- [ ] **In Bewegung prüfen.** Für die Animation passende Ansichten mit beweglichen Gelenken, weichen Fellschatten und einzeln schwingenden Strähnen zeichnen. Erst Stehen, Grasen, Putzen und Wenden im Stall und auf der Koppel vergleichen. Hufe und Schatten berühren den Boden. Die Pferde wenden vor dem Richtungswechsel.
- [ ] **Auf die Herde übertragen.** Nach dem Vergleich der beiden ersten Pferde alle acht Pferde und vier Altersstufen berücksichtigen. Hof, Sattelkammer, Ausritt und Turnier einbeziehen. Putzstellen, Sattel und Schmuck folgen auch in der Wendung dem richtigen Körperteil.
- [ ] **Abnahme** · Auf dem Handy Maja und Fiete ohne Namensschild den Vorschauen zuordnen lassen. Zusätzlich fragen, ob die bewegten Pferde wie dieselben Zeichnungen wirken. Vorher und nachher in gleicher Größe festhalten. Hochkant ab 320 × 568 prüfen und mit acht Pferden auf der Koppel mindestens 30 angezeigte Bilder pro Sekunde auf den Referenzgeräten messen.

### 1.2.0 · Galopp mit erkennbarem Dreitakt

In 1.0.0 nutzt die Reitschule für alle Gangarten dieselbe Grundbewegung mit unterschiedlichen Zeiten und Hubhöhen. Im Turnier bewegen sich die sichtbaren Hinterbeine abwechselnd. Auf der Koppel gibt es bisher Schritt und Trab.

- [ ] **Eigene Galoppposen zeichnen.** Im Rechtsgalopp setzt zuerst das linke Hinterbein auf, dann das rechte Hinterbein zusammen mit dem linken Vorderbein, dann das rechte Vorderbein. Es folgt eine kurze Schwebephase. Für den Linksgalopp die Seiten tauschen.
- [ ] Den Schub aus der Hinterhand, das Vorschwingen der Schulter und die Gewichtsverlagerung über Rücken und Hals zeigen. Mähne, Schweif und Reitfigur folgen zeitversetzt. Im Turnier den letzten Galoppsprung vor dem Hindernis, Absprung, Landung und erneuten Galopp verbinden.
- [ ] **Neue Koppelbewegung** · Gesunde erwachsene Pferde dürfen bei freier Strecke kurz aus dem Trab angaloppieren. Vor Zaun oder Wendung wieder durchparieren. Im Stall bleibt es beim Schritt.
- [ ] **Abnahme** · Je einen vollständigen Zyklus von beiden Seiten in Einzelbildern prüfen. In `tests/gaits.cjs` die Reihenfolge der Bodenkontakte ergänzen. Im Familientest Schritt, Trab und Galopp in zufälliger Reihenfolge ohne Beschriftung bei Normaltempo erkennen lassen. In Zeitlupe auf rutschende Hufe und unnatürliche Gelenkwinkel achten.

### 1.3.0 · Wahlweise nach dem echten Kalender spielen

**Vorschlag** · Unter „Stallbuch → Zeit“ zwischen „Eigenes Tempo“ und „Handyzeit“ wählen. Vorhandene Höfe behalten zunächst ihr bisheriges Tempo. Die Auswahl erklärt vorab, wann der nächste Hoftag und der nächste Cup beginnen.

- [ ] Bei **Handyzeit** bestimmen das lokale Datum und der echte Wochentag den Kalender. Der Hof beginnt den neuen Tag um 00:01 Uhr. Die Cups liegen am echten Mittwoch und Samstag. Der Mond öffnet die Tagesübersicht mit der Zeit bis zum Wechsel. Im eigenen Tempo bleibt „Tag beenden“ erhalten.
- [ ] Eine laufende Pflege, einen Ausritt oder ein Turnier zuerst abschließen, dann den Tageswechsel einmal verbuchen. Nach längerer Pause direkt zum aktuellen Datum springen. Für ausgelassene Tage fallen weder Kosten noch Pflegeabzüge oder verpasste Pflichtaufgaben an.
- [ ] **Abnahme** · Am echten Dienstag starten, am Mittwoch um 00:01 Uhr den Cup sehen und nach mehreren Tagen Pause am Samstag wieder einsteigen. Moduswechsel, Zeitumstellung, Neustart und Laden einer Sicherung dürfen Tageslohn, Turnierstart und Ausbildungsfortschritt nicht zurücksetzen oder verdoppeln.

## Bisherige Entwicklung · 0.1.0 bis 1.0.0

**Versionsschema**  
0.x.0 bezeichnet ein Minor-Release mit neuer Spielfunktion. 0.x.1 und weitere Patch-Releases beheben bei Bedarf Fehler und verbessern Bedienung oder Balance. 1.0.0 ist das erste Major-Release. Jeder Stand baut auf den vorherigen auf.

## Phase 1 · Würde ich morgen wieder nach Maja sehen?

| Minor-Release | Spielbarer Inhalt | Abnahmetest |
|---|---|---|
| **0.1.0 · Hallo Maja** | Ein detailliertes Pferd, eine Stallgasse, Licht, Geräusche und Nahkamera. Füttern, Wasser geben und Bürsten mit sichtbarer Reaktion. | Eine neue Spielerin findet ohne mündliche Anleitung die Bürste. Schmutz verschwindet an der berührten Stelle. Maja reagiert erkennbar auf ihre Lieblingsstelle. |
| **0.2.0 · Ein ganzer Hoftag** | Fiete, erste Koppel, Hufpflege, Stallhygiene, Bewegung, Ruhe, Sozialkontakt und Gesundheit. Tageswechsel, Stallbuch und lokales Speichern. | Die Spielerin erkennt zwei unterschiedliche Bedürfnisse, führt die Pferde zusammen und ruft bei Lahmheit die Tierärztin. Nach Neustart bleiben alle Zustände erhalten. Eine reale Spielpause verändert keinen Wert. |
| **0.3.0 · Der Weg zum Bach** | Reiten und Führen, Brücke, individuelle Reaktionen, Vertrauen, erste Hofaufträge und Geldkonto. Geführter Einstieg mit frei wählbaren Namen. | Die Brücke lässt sich allein mit Geduld oder mit Fiete bewältigen. Nach dem ersten Auftrag und der Versorgung stehen gemäß Beispielrechnung 270 Taler auf dem Konto. |

**Entscheidung nach 0.3.0**  
Mit Einwilligung der Eltern die Zielgruppe eine kurze Runde spielen lassen. Kann die Spielerin erklären, worin sich beide Pferde unterscheiden und was sie als Nächstes mit ihnen machen möchte? Falls die Reaktionen unklar bleiben, zuerst Animationen und Hinweise verbessern.

## Phase 2 · Vom ersten Preisgeld zur eigenen Ranch

| Minor-Release | Spielbarer Inhalt | Abnahmetest |
|---|---|---|
| **0.4.0 · Mein erstes Turnier** | Übungsplatz, Geschicklichkeitsparcours, Lenkhilfe, feste Wertung und Preisgeld. | 74 Punkte geben 120 Taler, 75 Punkte geben 200 Taler. Dieselbe Leistung mit Lenkhilfe erhält denselben Betrag. Erneutes Öffnen des Ergebnisses zahlt kein zweites Mal aus. Ein krankes Pferd darf pausieren und kann nicht starten. |
| **0.5.0 · Wir bauen aus** | Bauvorschau, Selbsttränke, Reitplatz, Stallanbau, weitere Pferde mit sichtbaren Eigenschaften zum Festpreis. | Vom ersten Auftrag oder Turnier bis zum Bau funktioniert alles in einem Spielstand. Die Tränke spart am nächsten Morgen das Nachfüllen. Ohne freien Platz ist kein Pferdekauf möglich. |
| **0.6.0 · Eine Woche auf Sonnenbach** | Titelbildschirm, Wochenplan, feste Turniertage und frei beobachtbare Weide. Darauf bauen Stallhilfe, Trainerin, Futterlager, Weidepläne, Löhne und geführte Ausritte auf. | Eine Spielwoche vom Titel bis zum zweiten Turnier durchspielen. Auch ohne Preisgeld bleibt der Hof finanzierbar. Die einzelnen Prüfungen stehen unten. |

## 0.6.0 im Detail · Was habe ich diese Woche mit meinen Pferden vor?

[Titel](docs/Titel-060.png) · [Spielwoche am Mittwoch](docs/Woche-060.png) · [Weide](docs/Weide-060.png) · [Hofteam](docs/Team-060.png)

Die Schritte gehören zum selben Minor-Release. Jeder Schritt lässt sich separat mit einem Spielstand aus 0.5.0 prüfen.

| Reihenfolge | Was die Spielerin erlebt | Abnahmetest |
|---|---|---|
| **1 · Auf den Hof kommen** | Maja und Fiete begrüßen die Spielerin auf dem Titelbildschirm. „Neues Spiel“, „Weiterspielen“ und „Spielhilfe“ sind mit dem Daumen erreichbar. Beim Fortsetzen sind der gespeicherte Tag und der nächste Termin sichtbar. | Beim ersten Start ist „Neues Spiel“ die Hauptaktion. Mit Spielstand ist es „Weiterspielen“. Ein abgebrochener Neustart lässt Pferde, Geld, Bauten und Tag unangetastet. Auf 320 × 568 Pixeln bleibt alles bedienbar. |
| **2 · Die Woche planen** | In Stall, Hof, Ausritt und Turnier steht etwa „Mi · Tag 3“. Ein Tipp öffnet sieben Tage mit markiertem Heute, Turniersymbolen und dem nächsten Termin. Der Mond öffnet weiterhin die Tagesabrechnung. | Tag 1 ist Montag, Tag 7 Sonntag und Tag 8 wieder Montag. Laden übernimmt die bisherige Tagesnummer. Nur „Tag beenden“ rückt den Kalender vor. |
| **3 · Für den Cup üben** | Mittwochs und samstags gibt es gewertete Starts. Dazwischen zeigt der Platz die nächste Strecke zum Üben für 0 Taler. | An den Tagen 3, 6, 10 und 13 sind Wertungsritte möglich. An Tag 4 gibt es ausschließlich Übungen. Ein zweiter Start desselben Pferdes bleibt auch nach dem Laden gesperrt. Eine verpasste Teilnahme hat keine Strafe. |
| **4 · Die Herde beobachten** | Über „Weide ansehen“ jederzeit zur Koppel zurückkehren. Pferde laufen selbstständig zwischen Gras, Wasser, Schatten und Artgenossen. Antippen zeigt Name, Tätigkeit und ein beobachtbares Bedürfnis. | Maja und Fiete wechseln in einer einminütigen Testszene selbstständig Ort und Tätigkeit. Beim Gehen setzen die Hufe passend auf. Vier Pferde durchqueren weder Zaun noch einander. Erneutes Öffnen gibt keine weiteren Pflegepunkte. Ein ruhendes Pferd bleibt geschont. |
| **5 · Arbeit abgeben** | Weidegruppen, Futter und Betreuung planen. Eine weitere Stallausbaustufe schafft Platz für die größere Herde. Die Spielerin kann die Weide auch bei automatischer Betreuung besuchen. | Bei fünf Pferden versorgt eine Stallhilfe genau vier. Die fünfte Aufgabe bleibt sichtbar. Ein manuell erledigter Auftrag läuft nicht doppelt. Bei 0 Taler bleiben Futter, Wasser, Behandlung und ein neuer Verdienst erreichbar. |

**Spieltest für die erste Woche**

Am Dienstag soll die Spielerin ohne Erklärung herausfinden, wann das nächste Turnier stattfindet und mit welchem Pferd sie antreten möchte. Am Mittwoch lässt sie den Start bewusst aus. Kann sie am Donnerstag erklären, wie sie bis Samstag trainieren und dabei weiter Geld verdienen kann? Wenn sie nur „Tag beenden“ drückt, zuerst die Aufgaben zwischen den Turnieren verbessern.

### Fünf Spielideen und ihre nächsten Schritte

| Spielidee | In 0.6.0 spielbar | Nächster Ausbau und Abnahme |
|---|---|---|
| Pferdefreundschaften | Gemeinsame Weidezeit und Brückenüberquerungen stärken die Verbindung. Das Stallbuch nennt den vertrautesten verfügbaren Begleiter. | **0.7.0** · Die Herde wählt auch außerhalb der festen Gruppen selbstständig die Nähe vertrauter Pferde. Nach einem Alterswechsel bleibt die Bindung erhalten. |
| Gezieltes Training | Nach einem Fehler lässt sich das schwächste Tor langsam oder im Turniertempo üben. | **0.8.0** · Auch bei Dressur und Springen kann die Spielerin die schwächste Aufgabe wiederholen. Keine doppelte Auszahlung. |
| Abwechslungsreiche Hofaufträge | Die Spielerin wählt zwischen Weidepflege und einem Ausflug zum Bach. Beide bringen einmal täglich 160 Taler. | **0.7.0** · Altersgerechte Aufträge wie Halftergewöhnung und Seniorenspaziergang ergänzen die Auswahl. Ein erfüllbarer Auftrag bleibt auch bei einer kranken Herde verfügbar. |
| Persönliche Sparziele | In der Bauvorschau ein Ziel wählen. Der Hof und die Abendabrechnung zeigen den fehlenden Betrag nach der Versorgung. | **0.7.0** · Auch Pferdekäufe lassen sich vormerken. Die Vorschau berücksichtigt den benötigten Platz, Löhne und die künftigen Futterkosten. |
| Individuelle Geschichten | Das Pferd erinnert sich an die Begleitung auf der Brücke. Der erste spätere Alleingang erscheint im Stallbuch. | **0.7.0** · Eine dauerhafte Chronik pro Pferd bewahrt erste Erfolge, Freundschaften und Geburtstage über den begrenzten Tagesbericht hinaus. |

**Prüfung der Spielwirtschaft**

Im Modelltest über 28 Spieltage mit zwei Pferden und täglichem Hofauftrag werden Selbsttränke, Reitplatz und Stallanbau in dieser Reihenfolge gekauft. Ohne Turniere reichen die Mittel an den Abenden 1, 6 und 16. Mit einem fehlerfreien Ritt an jedem der acht Turniertage sind es die Abende 1, 4 und 10. Das sind Vergleichswerte ohne Personal und Gästeausritte. Bei Änderungen der Preise und Löhne erneut messen.

**Erste vollständige Spielschleife ab 0.5.0**  
Pflegen → trainieren → antreten → Geld verdienen → bauen → Zeit gewinnen. In 0.6.0 denselben Morgen mit vier Pferden einmal mit und einmal ohne Team spielen. Ziel ist mindestens die Hälfte weniger notwendige Eingaben bei gleich guter Versorgung. Die Spielerin kann weiterhin jedes Pferd selbst betreuen.

## Phase 3 · Eine Herde mit Geschichte

### 0.7.0 · Groß werden

- **Familien auf dem Hof.** Flora und Pip benötigen zwei freie Boxen. Nach dem Weidestall kostet der Familienstall 1.800 Taler und erweitert die Kapazität von fünf auf acht Pferde. Tiere einer Familie bleiben während der Fohlenzeit zusammen. Auf der Weide bevorzugen die Pferde innerhalb ihrer Gruppe vertraute Partner.
- **Vier Lebensphasen.** Pip erreicht nach sieben Spieltagen das Jungpferdealter, nach insgesamt 91 Tagen das Erwachsenenalter und nach 483 Tagen den Ruhestand. Pausierte Tage zählen dabei nicht mit. Die Turnierwoche bleibt unabhängig davon.
- **Eine eigene Geschichte.** Die feste Kennung jedes Pferdes bleibt bei einer Umbenennung erhalten. Die Chronik überdauert das auf 60 Einträge begrenzte Hofprotokoll. Pips Album zeigt den weißen Stern und die Flecken in vier Lebensphasen.
- **Aufträge und Altersgrenzen.** Die neuen Aufgaben reichen vom Fohlenspiel bis zum Seniorenspaziergang. Aufträge zur Weidepflege bleiben bei kranken Tieren möglich. Trainerin und Turniere berücksichtigen Alter und Gesundheit.

**Noch im Spieltest mit der Zielgruppe zu prüfen** · Findet die Spielerin Pips nächsten Geburtstag? Kann sie erklären, warum Bruno keine Turniere bestreitet und welchen Gruß er für das Hoffest übt?

### 0.8.0 · Vom ersten Stall zum Sonnenbach-Hoffest

- Der erste Spielbildschirm zeigt die zwei Pferde auf der Koppel, den einfachen Stall und sechs freie Bauplätze. Die Hofansicht bildet den Ausbau ab.
- Die Pferde bewegen Kopf, Schweif und Beine in der Pflege. Beim Putzen wechseln die Stellen je Pferd und Tag. Striegel, Kardätsche und Kamm haben jeweils einen eigenen Zweck.
- Erwachsene Pferde bekommen in größeren Abständen einen Schmiedetermin. Die tägliche Hufkontrolle bleibt erhalten. Der Beschlag erfordert drei Treffer am Amboss.
- Springen, Dressur und Kombination nutzen Wischgesten, Tippen und Halten. Die Wertung berücksichtigt weiterhin Pflege, Vertrauen, Ausbildung und das Timing der Spielerin.
- Wald und See bieten weitere Entscheidungen. Das Hoffest ist über Tagesaufträge erreichbar. Auch Jungpferde und Senioren können vor Publikum zeigen, was sie gelernt haben.

### 0.9.0 · Dein Team · Beta

#### Korrekturen der Pferdedarstellung

- [x] **Bodenkontakt im Stall und beim Putzen.** In 0.8.0 schweben Majas Hufe vor dem Regal. Die neue Ansicht verankert den Schatten und die Hufe auf dem Stroh. Beim Gehen bleiben belastete Hufe bis zum Abheben fest am Boden.
- [x] **Pferdeoptik überarbeiten.** Neue Pferdezeichnungen mit modelliertem Fell, beweglichen Strähnen, detaillierteren Augen, Gelenken und Hufen. Die individuellen Abzeichen orientieren sich am Porträt.
- [x] **Wenden statt Rückwärtslaufen.** Im Stall, beim Putzen, auf dem Hof und auf der Weide bremsen die Pferde vor dem Richtungswechsel ab, drehen sich mit sichtbaren Schritten und gehen vorwärts weiter. Die Putzstellen bleiben dabei am richtigen Körperteil.

**Abnahme für 0.9.0** · Majas Stallansicht im Hochformat mit dem gemeldeten Screenshot vergleichen. Auf kleinen und großen Handybildschirmen alle Altersstufen im Stand und über zwei vollständige Richtungswechsel prüfen. Auf schwebende oder rutschende Hufe, abruptes Spiegeln und verdeckte Beine achten.

#### Neue Funktionen

Die [Spielregeln](KONZEPT.md#spielregeln-für-version-100) ergänzen den Stand von 0.8.0.

| Etappe | Geplante Funktionen | Woran wir den Erfolg erkennen |
|---|---|---|
| 1 · Mein erstes Team | Erstes Pferd auswählen, eigene Reiterin oder eigenen Reiter gestalten. Persönliche Fertigkeiten im Profil anzeigen. Sattel, Schabracke und Schmuck pro Pferd auswählen. | Nach einem Neustart sind Figur und Ausstattung im Turnier sichtbar. Beim Pferdewechsel bleiben die eigenen Fertigkeiten erhalten. Alte Spielstände behalten ihre Pferde. |
| 2 · Im Takt | Eine Rhythmusübung mit zeitgenauem Tippen oder Klicken ergänzen. | Die Rückmeldung unterscheidet zu früh, im Takt und zu spät. Wischgesten beim Springen funktionieren weiterhin. |
| 3 · Die Uhr am Hof | Tägliches Ereignis ab 00:01 Uhr Ortszeit und Pferdeausbildung mit Echtzeit-Countdown nach der Handyuhr. | Wechsel um 00:01 bei offener und geschlossener App prüfen. Neustart, Zeitumstellung und Zurückstellen der Uhr führen zu keiner doppelten Belohnung. Ein Spieltagwechsel überspringt keine Ausbildungszeit. |

**Versionsnummer auf dem Titelbildschirm** · Ab v0.9.0 zeigt der Titelbildschirm unten rechts die aktuelle Version an. Die kleine, kontrastreiche Anzeige muss in der APK und im Browser mit der jeweiligen Release-Version übereinstimmen und auf kleinen Hochkantbildschirmen ohne Scrollen mit und ohne Spielstand lesbar sein.

#### Prüfergebnisse der Beta

- Der Touchtest der APK-Spieldateien prüft die Lage des Bodenschattens bei vier Altersstufen von 320 × 568 bis 412 × 915 Pixeln. Für Maja prüft er zusätzlich zwei Richtungswechsel beim Putzen. Der Vergleich mit dem gemeldeten Bild ist [hier möglich](docs/Maja-090.png).
- Bei acht Pferden auf der Weide erfasste `python3 tests/pasture_fps.py` in Chromium 156.0.8078.79 über jeweils fünf Sekunden **59,8 Aktualisierungen pro Sekunde** bei 1280 × 800 und **58,0** bei 768 × 1024. Der Test zählt die Aktualisierungen der animierten Pferdefigur im Cloud-Browser. Die tatsächliche Bildrate auf dem Handy und den Referenzgeräten bleibt zu messen.
- Die Übernahme eines Spielstands aus 0.8.0, der Tageswechsel um 00:01 Uhr, die Zeitumstellung und die einmalige Gutschrift der Ausbildung wurden mit simulierten Zuständen geprüft.

### Spieltests für 0.9.0

Die Beta ist gebaut. Offen bleiben die Abnahme auf physischen Geräten, die fachliche Prüfung der Pferdebewegung und der Spieltest mit der Zielgruppe. Vor 1.0.0 folgen außerdem die Sicherung und Wiederherstellung des Spielstands.

Zuerst auf einem echten Android-Handy prüfen, wie sicher die Spielerin den bewegten Fleck mit dem richtigen Werkzeug erreicht. Danach bei sechs Hindernissen beobachten, ob sie den Spurwechsel und das Loslassen im grünen Bereich versteht. Je nach Ergebnis die Trefferflächen, Bewegungsgeschwindigkeit und Hilfen anpassen. Mit der Zielgruppe auch die Häufigkeit der Schmiedetermine bei acht Pferden prüfen.

| Minor-Release | Spielbarer Inhalt | Abnahmetest |
|---|---|---|
| **0.7.0 · Groß werden** | Fohlen mit Mutter, Jungpferde, Erwachsene und Senioren. Geburtstage und Alterswechsel im bestehenden Wochenplan, Alterungspause, Körperformen, Fellvarianten, bleibende Abzeichen und Chronik. | Über mehrere simulierte Hofjahre bleiben Abzeichen, Freundschaften und Namen erhalten. Altersgerechte Aufgaben wechseln korrekt. Pausiertes Altern verhindert den Alterswechsel. Die Turnierwoche läuft weiter. |
| **0.8.0 · Das Sonnenbach-Hoffest** | Dressur, Springen, Wald- und Seeweg, Hofgestaltung, Hoffest mit Bodenarbeit und Vorführungen. Vollständige Maus-, Tastatur- und Touch-Steuerung. | Ein Spielstand erreicht das Fest über Turniere, ein zweiter ausschließlich über sichere Hofeinnahmen. Ein Senior und ein Jungpferd können teilnehmen. Nach dem Fest geht es auf beiden Zielgeräten weiter. |
| **0.9.0 · Öffentliche Spielreife prüfen** | Erste spielbare Beta. Lesbarkeit, Kamerakomfort, Hilfen, Wirtschaft, Ladezeiten, Leistung und Spielstandübernahme verbessern. | Vom leeren Speicherplatz bis zum Hoffest durchspielen. 28 Hoftage mit acht Pferden simulieren. Speichern und Laden an Tageswechsel, Kauf und Turnier prüfen. Auf festgelegtem Referenz-PC und Tablet bei voller Herde mindestens 30 Bilder pro Sekunde anstreben und Messergebnisse festhalten. |

Für die Beta werden Testgeräte und Grafikstufen dokumentiert. Bei begleiteten Spieltests mit Einwilligung der Eltern prüfen, ob die Spielerinnen den ersten Pflegetag, eine Turnierwertung und die Übergabe an eine Stallhilfe ohne Erklärung verstehen. Keine Aufzeichnung persönlicher Daten im Spiel erforderlich.

## Beta 0.10.0 · Änderungen nach dem Familientest

Die Arbeitspakete 0.9.1 und 0.9.2 sind in der gemeinsamen Version 0.10.0 enthalten. [Hof](docs/Besuch-0100.png) · [Aufgabenbuch](docs/Aufgaben-0100.png) · [Stall](docs/Maja-0100.png) · [Ausritt](docs/Planung-0100.png)

Die Spielregeln für Besuche wiederholen sich alle acht Hoftage. Lina und Jona fragen nach einem Ausritt, Mira nach einem Getränk und Emil nach einer Führung. Auch an Tagen ohne Besuch auf dem Weg lässt sich unter Ausritt eine Gästetour buchen. Vor 1.0.0 im Familientest prüfen, ob der Aufgabenhinweis, die seitlich verschiebbare Pferdeauswahl und die Wünsche der Gäste ohne Erklärung verständlich sind.

### 0.9.1 · Taler, Aufgaben und Pferdepflege

**Eindeutige Preise.** Die Spielwährung heißt überall **Taler**. „Üben · 0 Taler“, „Tierärztin rufen · 0 Taler“ und „Weide · 0 Taler“ ersetzen „kostenlos“. Das gilt auch für Hinweise, Hilfe, Kontostand, Preise und Abrechnungen. Beim ersten Blick aufs Konto erklärt ein Satz „Taler verdienst du im Spiel. Hier kannst du kein echtes Geld ausgeben.“ Bestehende Guthaben und Preise bleiben zahlenmäßig gleich.

**Aufgaben über ein Symbol öffnen.** Ein Klemmbrett oben neben dem Kontostand ersetzt die mittige Textfläche für Tagesaufgaben und Belohnungen. Die Hof- und Stallansicht bleiben frei. Ein Häkchen am Klemmbrett meldet abholbare Taler. Ein Tipp öffnet „Wie verdiene ich Taler?“ mit den aktuell möglichen Aktivitäten, ihren Voraussetzungen, dem Fortschritt und der Auszahlung. Von dort geht es direkt zur Aufgabe oder zum Abholen. Bereits ausgezahlte Beträge sind als erledigt markiert.

| Eintrag im Aufgabenbuch | Was die Spielerin erfährt |
|---|---|
| Hofauftrag · 160 Taler | Welche Pflege oder welcher Ausflug noch fehlt. Ein Auftrag pro Spieltag zahlt aus. |
| Tagesereignis · 40 Taler | Welche Entscheidung heute ansteht. Der Wechsel erfolgt um 00:01 Uhr nach der Handyuhr. |
| Gästeausritt · 90 Taler und Hoffest · 100 Taler | Welches Pferd bereit ist und ob Zeit oder Reitplatz fehlen. |
| Erfrischung · 25 Taler und Stallführung · 35 Taler | Wer gerade zu Besuch ist und was sich der Gast wünscht. |
| Turnier · 60 bis 300 Taler | Wann der nächste Cup stattfindet und wie die Punktzahl das Preisgeld bestimmt. |

**Handlungsbedarf auf dem Hof.** Kleine Ausrufezeichen am Pferd oder Stall zeigen offene Pflege an. Ein Tipp auf das Zeichen öffnet die betroffene Aufgabe, etwa „Fiete braucht Wasser“. Bei mehreren Pferden zeigt der Stall eine Liste mit Porträts. Der Hinweis verschwindet, sobald die Spielerin oder das Team die Aufgabe erledigt. Freiwillige Angebote erhalten kein Warnzeichen.

**Abnahme** · Ein Kind erkennt bei 0 Talern, dass es die Tierärztin rufen darf. Es findet eine offene Pflegeaufgabe und die passende Belohnung über die Symbole. Auch nach einem Neustart wird jede Belohnung nur einmal gutgeschrieben.

### 0.9.2 · Pferde und Reitfiguren aus einem Guss

- **Pferde wie auf dem Titelbild.** Maja und Fiete dienen als direkte Vorlage für Proportionen, ausdrucksvolle Augen, Felllicht, Abzeichen und einzelne Haarsträhnen. Stall, Pflege, Hof, Weide, Sattelkammer und Ausritt übernehmen diesen Zeichenstil. Bodenkontakt, Wendungen und mitbewegte Putzstellen bleiben erhalten.
- **Gezeichnete Reiterinnen und Reiter.** Eigene Figuren im warmen Zeichentrickstil einer Pferdeabenteuer-Serie, mit „Bibi und Tina“ als Stilreferenz. Natürliche Körperproportionen, lebendige Mimik, bewegliche Haare und eine lockere Haltung im Sattel ersetzen die starre Spielzeugoptik. Frisur, Helm, Kleidung und Farben bleiben vom Profil bis zum Turnier wiedererkennbar.

**Abnahme** · Titelbild und bewegte Stallansicht nebeneinander vergleichen. Dasselbe Team bei einem Ausritt und einem Sprung im Hochformat prüfen. Sattel, Hände und Füße folgen der Bewegung des Pferdes.

### 0.10.0 · Besuch auf der Ranch und Ausritte mit Zwischenstopps

1. **Besuch kommt an.** Hin und wieder laufen Gäste sichtbar über den Zufahrtsweg zum Hof. Ein Tipp öffnet eine kleine Begegnung. Gäste möchten beispielsweise ein Getränk, eine Stallführung oder einen geführten Ausritt. Angenommene Aufträge erscheinen mit Aufwand und Verdienst im Aufgabenbuch. Eine ausgeschlagene Anfrage hat keine Strafe.
2. **Pferd und Weg über Bilder wählen.** Unter „Ausritt“ zeigen antippbare Pferdeporträts Name, Energie und Eignung. Bildkarten für Wald, See und Bach zeigen mit Symbolen und kurzen Beschriftungen Dauer, Schwierigkeit und mögliche Haltepunkte. Dieselbe Auswahl funktioniert allein und mit Gästen.
3. **Wünsche vor der Buchung sehen.** Ein Gast möchte Ruhe, ein anderer sucht Abenteuer. Vor dem Aufbruch zeigen die Gäste ihre Vorlieben. Die Spielerin plant passende Zwischenstopps ein. Ein zu aufregender Halt kann abgelehnt werden. Dann lässt sich die Route ändern oder der Halt auslassen.
4. **Unterwegs entscheiden.** Am Bach möchte ein mutiger Gast durch die Furt reiten. Ein vorsichtiger Gast bevorzugt den Uferweg mit Picknickpause. Beide Varianten ermöglichen einen gelungenen Ausflug. Auch Kondition und Ruhebedarf der Pferde zählen bei der Planung.

**Abnahme** · Zwei Gäste mit unterschiedlichen Wünschen auf derselben Grundstrecke begleiten. Prüfen, ob ein abgelehnter Halt durch eine ruhige Alternative ersetzt werden kann, der Auftrag korrekt auszahlt und ein Ausritt ohne Gäste weiterhin möglich ist.

## In 1.0.0 enthalten · Pferdegrafik und Animationen aus dem Plan für 0.11.0

**Ziel** · Die Spielerin erkennt Maja und Fiete vom [Titelbild](docs/Titel-100.png) im bewegten Stall sofort wieder. Die [Stallansicht aus 0.10.0](docs/Maja-0100.png) dient zum Vorher-Nachher-Vergleich.

1. **Maja und Fiete im Stall ausarbeiten.** Kopf, Hals, Rücken und Beine natürlich proportionieren. Schulter, Knie und Sprunggelenk beim Gehen sichtbar mitarbeiten lassen. Weiche Fellschatten, Lichtreflexe und individuelle Abzeichen an die Titelillustrationen anpassen.
2. **Ausdruck und Bewegung verbinden.** Augen blinzeln, Ohren folgen Geräuschen und die Nüstern bewegen sich beim Atmen. Einzelne Strähnen von Mähne und Schweif schwingen beim Anlaufen, Wenden und Anhalten zeitversetzt nach.
3. **Gangarten verfeinern.** Gewichtsverlagerung und Hufabfolge in Schritt, Trab und Galopp sowie bei Absprung und Landung ausarbeiten. Beim Richtungswechsel dreht das Pferd mit kleinen Schritten um. Belastete Hufe bleiben am Boden, ohne zu rutschen.
4. **Zeichenstil auf die ganze Herde übertragen.** Alle acht Pferde und vier Altersstufen in Hof, Weide, Stall, Pflege, Sattelkammer, Ausritt und Turnier prüfen. Fellzeichnung, Gesicht und Silhouette bleiben über die Ansichten hinweg wiedererkennbar.

**Zum Ausprobieren** · [Maja](docs/Maja-100.png) und [Fiete](docs/Fiete-100.png) im Stall vergleichen. Unter „Ausritt → Reitschule → Gangarten entdecken“ die [Zeitlupe](docs/Gangarten-100.png) einschalten und die Hufabfolge beobachten. Im Stallbuch lässt sich die Bewegung reduzieren.

**Offene Sichtprüfung und Messung auf Geräten**

- [ ] Im Familientest Maja und Fiete ohne Namensanzeige den Titelillustrationen zuordnen lassen. Die Spielerin erkennt beide auch in Bewegung.
- [ ] Im Hochformat zwei vollständige Wendungen und einen Sprung in Zeitlupe prüfen. Kein Schweben, Rückwärtslaufen oder Knicken der Beine. Sattel, Hände und Füße folgen der Bewegung.
- [ ] Beim Putzen bleiben alle drei Stellen am richtigen Körperteil und mit dem passenden Werkzeug erreichbar. Schmuck und Sattel sitzen auch nach einer Wendung richtig.
- [ ] Mit acht Pferden auf der Weide die Bildrate auf den Referenzgeräten messen und dokumentieren. Ziel sind mindestens 30 Bilder pro Sekunde.

## 1.0.0 · Major-Release – Willkommen auf Fantastic Ranch

Die Vollversion umfasst Titelbildschirm, Wochenplan mit festen Turniertagen, beobachtbare Weideherden, die Wahl des ersten Pferdes, ein persönliches Reitprofil, Pferdeschmuck, Rhythmusübungen, Tagesereignisse und Echtzeitausbildung, eine Ranch für mindestens acht Pferde, vier Lebensphasen, drei Turnierarten, Personal, Ausbauten, das Aufgabenbuch, Hofbesuche, planbare Ausritte, das Hoffest und anschließendes freies Spiel.

**Spielstand und Gerätewechsel** · Der Hof bleibt beim Update erhalten. Im Stallbuch und am Titelbild gibt es [Spielstände](docs/Sicherung-100.png) mit eigener Kopie, Sicherung vor dem Tageswechsel und Rückkehr zum Stand vor Neustart oder Wiederherstellung. Eine JSON-Datei ermöglicht den Wechsel zwischen Geräten. Vor dem Ersetzen zeigt das Spiel den gewählten Hof an.

### Prüfergebnisse zum Build 1.0.0

| Prüfung | Ergebnis |
|---|---|
| Pakete | Alle 62 Dateien aus `src` stimmen in APK und Web-Archiv überein. Das Android-Zertifikat entspricht 0.10.0. Die APK fordert keine Berechtigungen an. |
| Übernahme und Sicherung | In Chromium die Spieldateien aus 0.10.0 und 1.0.0 unter derselben Adresse geladen. Hof übernommen, acht Pferde mit Profil und Ausbildung exportiert und wiederhergestellt, beschädigte Sicherung abgewiesen. |
| Bedienung und Bewegung | Vier Hochkantgrößen von 320 × 568 bis 412 × 915 geprüft. Die Modelltests kontrollieren den Hufkontakt, den Trab und die Schwebephasen für alle vier Altersstufen in beiden Richtungen. |
| Weide mit acht Pferden | `python3 tests/pasture_fps.py` zählte in Chromium 156 ohne Bildschirm über jeweils fünf Sekunden 55,6 SVG-Aktualisierungen/s bei 1280 × 800 und 58,8 bei 768 × 1024. Die tatsächlich angezeigte Bildrate auf Referenzgeräten bleibt zu messen. |

### Noch offen für die Freigabe

Auf dem Android-Handy zuerst 0.10.0 mit einem Testhof öffnen und 1.0.0 darüber installieren. Den Hof im Flugmodus weiterspielen, als Datei sichern, die Android-Dateiauswahl einmal abbrechen und dann die Datei auf einem zweiten Gerät öffnen. Namen, Tag, Taler und Ausbildungsstand vergleichen. Im Familientest die Zuordnung der Pferde und die Verständlichkeit der Aufgaben prüfen. Eine pferdefachkundige Person sollte Pflege, Altersgrenzen und Bewegungen beurteilen.

- [ ] Die Abnahmetests von 0.1.0 bis 0.11.0 bestehen auf den unterstützten Geräten. Die Beta-Spielstände lassen sich übernehmen.
- [ ] Ein vollständiger Durchlauf funktioniert offline. Spielpausen, leere Kasse und ein verpasstes Turnier gefährden weder die Pferde noch den Spielfortschritt.
- [ ] Keine bekannten Fehler blockieren den Fortschritt, beschädigen Spielstände oder führen zu doppelten Abbuchungen. Eine Sicherung lässt sich wiederherstellen.
- [ ] Pferdebewegung, Sattelposition, Übergänge der Gangarten und Hufkontakt stimmen bei allen vorgesehenen Körperformen. Pflege und Altersgrenzen sind fachlich geprüft.
- [ ] Schrift, Symbole, Lenkhilfe und reduzierte Kamerabewegung sind auf beiden Geräteklassen nutzbar. Die dokumentierten Referenzgeräte halten das Leistungsziel der Beta.
- [ ] Sämtliche Preise und Belohnungen sind vorab nachvollziehbar. Es gibt keine Echtgeldkäufe, Beutekisten, Wetten, zufälligen Auszahlungen oder Anmeldepflichten.

**Umfang schützen**  
Online-Mehrspieler, ein eigener Zuchtmodus und eine offene Welt außerhalb der Hofumgebung gehören nicht zum geplanten Umfang von 1.0.0. Bei Zeitdruck zuerst zusätzliche Dekorationen und Streckenvarianten verschieben. Pferdeverhalten, Fürsorge und verlässliche Spielstände haben Vorrang.
