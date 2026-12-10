# Waldläufer

Fuchs-Laufspiel für den Unterricht. Spiel: https://eucidioarruda.github.io/waldlaeufer/

## Lehrkraft-Pause

Verwaltung: https://baue-dein-dorf.baue-dein-dorf.workers.dev/administracao/raposa

Die Verwaltung nutzt dasselbe geschützte Lehrkraftkonto wie das Stadtspiel. „Alle pausieren“ hält alle geöffneten, aktualisierten Waldläufer-Spiele an. „Weiterspielen“ setzt dieselbe Partie fort. Punkte, Leben, Hindernisse und Spezialeffekte werden während der Pause nicht verändert. Das Stadtspiel hat eine unabhängige Pauseneinstellung.

Ab 19:00 Uhr deutscher Zeit (Europe/Berlin, einschließlich Sommerzeit) gilt täglich eine feste Spielsperre bis zum nächsten Kalendertag. Diese Sperre kann durch „Weiterspielen“ nicht umgangen werden. Die Uhrzeit kommt vom eigenen Cloudflare-Dienst, nicht von der Geräteuhr.

Der Browser prüft den zentralen Pausenstatus alle zwei Sekunden und beim Zurückkehren in den Tab. Bei einer Verbindungsstörung bleibt das Spiel bis zur erfolgreichen Prüfung gesperrt. Bereits vor der Veröffentlichung geöffnete Seiten müssen einmal neu geladen werden.

Die Pause bewahrt die laufende Partie im offenen Tab; sie speichert die Partie nicht geräteübergreifend und überlebt kein Neuladen. Bestehende Bestenlisten und die optionale Tabellenanbindung bleiben unverändert.

Tests: `node --test tests/*.test.cjs`


## Lauftier auswählen — 10.12.2026

Vor dem Start und nach einer beendeten Runde kann zwischen Fuchs, Pinguin, Bär, Rabe und Drache gewählt werden. Die Vorschau und die laufende Figur verwenden dieselben Canvas-Zeichnungen. Der ursprüngliche Fuchs wurde mit unveränderter Geometrie in characters.js ausgelagert; die neuen Tiere folgen seinem runden, farbigen Illustrationsstil mit klaren Silhouetten und glänzenden Augen. Flügel, Flossen, Beine und Schwänze bewegen sich mit derselben Laufanimation.

Alle Tiere verwenden weiterhin dieselbe Sprungphysik, denselben Doppelsprung, dieselben Kollisionsregeln, Geschwindigkeit und fünf Leben. Eine neue Auswahl nach Spielende gilt erst für die nächste Runde. Lebensporträts und die Figur beim Beenden folgen dem aktuellen Lauftier; das Symbol der Bestenliste wird zu Beginn der Runde passend vorbelegt. Alte Bestenlisten und die bestehende Tabellenanbindung werden nicht überschrieben.

Die Auswahl wird als reine lokale Geräteeinstellung unter einem eigenen Schlüssel gemerkt; ein Gerät ohne verfügbaren lokalen Speicher kann weiterhin alle Tiere auswählen. Die Bedienung unterstützt Tippen, Maus und Pfeiltasten sowie Pos1/Ende. Unbekannte gespeicherte Werte fallen auf Fuchs zurück. Lehrkraft-Pause, Tageszeiten, Serverprüfung und das Verhalten bei Verbindungsverlust bleiben unverändert. Der Cloudflare-Kontrolldienst muss dafür nicht neu veröffentlicht werden.

Verifikation: zehn Tests bestanden, einschließlich aller Zeichner auf dem Boden/in der Luft, unterschiedlicher Geometrie, ausgeglichener Canvas-Zustände, unverändertem Posenobjekt, Speicherung ohne Veränderung bestehender Punkte sowie der vorhandenen Pausen- und Uhrzeitregeln. Alle eingebetteten Skripte wurden auf Syntax geprüft. Im Browser wurden die fünf bebilderten Optionen, die Wahl per Maus/Tastatur, die gespeicherte Auswahl nach Neuladen und Läufe mit Pinguin und Drache einschließlich passender Lebensporträts geprüft. Die lokale Vorschau verwendete einen simulierten Kontrollstatus; der veröffentlichte Kontrollstatus wurde nicht verändert. Keine Klassenbestenliste wurde gelesen oder beschrieben. Physisches iPad nicht getestet. Lokale Bilder: evidence/personagens-wald.jpg, evidence/pinguim-corrida.jpg, evidence/dragao-corrida.jpg.
