# Waldläufer

Fuchs-Laufspiel für den Unterricht. Spiel: https://eucidioarruda.github.io/waldlaeufer/

## Lehrkraft-Pause

Verwaltung: https://baue-dein-dorf.baue-dein-dorf.workers.dev/administracao/raposa

Die Verwaltung nutzt dasselbe geschützte Lehrkraftkonto wie das Stadtspiel. „Alle pausieren“ hält alle geöffneten, aktualisierten Waldläufer-Spiele an. „Weiterspielen“ setzt dieselbe Partie fort. Punkte, Leben, Hindernisse und Spezialeffekte werden während der Pause nicht verändert. Das Stadtspiel hat eine unabhängige Pauseneinstellung.

Der Browser prüft den zentralen Pausenstatus alle zwei Sekunden und beim Zurückkehren in den Tab. Bei einer Verbindungsstörung bleibt das Spiel bis zur erfolgreichen Prüfung gesperrt. Bereits vor der Veröffentlichung geöffnete Seiten müssen einmal neu geladen werden.

Die Pause bewahrt die laufende Partie im offenen Tab; sie speichert die Partie nicht geräteübergreifend und überlebt kein Neuladen. Bestehende Bestenlisten und die optionale Tabellenanbindung bleiben unverändert.

Tests: `node --test tests/*.test.cjs`
