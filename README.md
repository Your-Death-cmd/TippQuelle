# TippQuelle 3.2.1 - Komplettpaket

## Start
`npm install` und `npm start`, dann http://localhost:3000 öffnen.
Auf Render: Node Web Service, Build `npm install`, Start `npm start`.

## Daten
Ohne DATABASE_URL wird `data.json` lokal geschrieben. Bei Render ist das lokale Dateisystem nicht dauerhaft. Für dauerhafte Speicherung eine PostgreSQL-Datenbank anschließen und `DATABASE_URL` setzen. Die Tabelle `tq321_data` wird automatisch erstellt. Dieses Paket verwendet eine neue Datenstruktur und importiert alte TippQuelle-Konten **nicht automatisch**. Vorherige Daten unbedingt sichern.

## Funktionen
Seitenmenü, 200 Lektionen, Profile, Shop mit 13 kostenpflichtigen Designs plus Gratisstandard, 17 Ränge, sechs benannte KI-Bots und zehn Schwierigkeitsbots, öffentliche Suche, private Duelle, Live-Chat, Freundesanfragen, Textlänge, Zeichenfehler, Fortschrittsbalken, Rangaufstieg, 1-400-WPM-Automatik für someone und shadowslayerx, Tagesgewinn der benannten KI-Bots. Ein benannter Bot bekommt genau 18 Rating, wenn ein Spieler gegen ihn 18 Rating verliert. Ohne Niederlagen erhält er 0 Tagespunkte.

Gewertete Menschenduelle mit aktivierter Automatik sind für das Rating beider Spieler ungewertet. Bot-Duelle zählen weiterhin.

Hinweis: Live-Matches und Sitzungen laufen im Speicher eines einzelnen Node-Prozesses. Für mehrere Serverinstanzen wären gemeinsame Zustandsverwaltung und weitere Tests nötig. Sicherheits- und Lasttests stehen aus.
