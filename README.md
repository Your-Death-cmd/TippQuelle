# TippQuelle 3.0 KI Arena
Eigenständige, vereinfachte Version mit 6 spielbaren, deutlich als Bots gekennzeichneten KI-Gegnern (65–75 WPM), +25 Rating bei Sieg, −18 bei Niederlage und 13 kaufbaren Designs.

## Installation
Alle sechs Dateien in GitHub hochladen. Auf Render `npm install` als Build Command und `npm start` als Start Command verwenden. `DATABASE_URL` unverändert für bestehende Neon-Datenbank setzen. `/api/health` zeigt den Status.

## Achtung
Diese 3.0 ist eine vereinfachte Neuimplementierung und enthält **nicht** alle Funktionen der alten 2.9 (z. B. keinen Mensch-gegen-Mensch-Multiplayer oder Freunde-Chat). Bestehende Konten in der Tabelle `tippquelle_users` werden gelesen. Vor dem Austausch eine Sicherung der bisherigen Version machen.

Der Code ist ein Hobby-Prototyp, nicht gegen manipulierte Clients und automatisierte Angriffe abgesichert.

## 3.1 Multiplayer
Private Raumcodes, zwei menschliche Spieler und Live-Chat über Server-Sent Events ergänzt. Private Duelle sind nicht gewertet. Öffentliche Matchmaking-Warteschlange und Freundesliste sind noch nicht enthalten.

## 3.2
Öffentliche Gegnersuche, gewertete Mensch-gegen-Mensch-Duelle, Freundesanfragen und Textlänge Kurz/Mittel/Lang. Matchmaking nur innerhalb eines laufenden Serverprozesses. Keine Ratingpunkte bei Menschenduellen mit Automatik.
