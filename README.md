# TippQuelle 2.2 - Neon PostgreSQL Edition

## Einmaliger GitHub-Upload
1. ZIP herunterladen und **entpacken**.
2. GitHub-Repository `TippQuelle` öffnen: **Add file > Upload files**.
3. Alle sechs Dateien **gleichzeitig** aus dem entpackten Ordner auswählen: `index.html`, `style.css`, `app.js`, `server.js`, `package.json`, `README.md`.
4. **Commit changes**. Die gleichnamigen Dateien werden ersetzt.
5. Render führt bei aktiviertem Auto-Deploy ein neues Deployment aus. Sonst **Manual Deploy > Deploy latest commit**.
6. In Render **Build Command `npm install`**, **Start Command `npm start`**, Root Directory leer.
7. In Render > Environment muss die geheime `DATABASE_URL` bereits korrekt gespeichert sein. **Nicht auf GitHub hochladen und niemandem zeigen.**
8. Render-Logs prüfen: `Neon PostgreSQL aktiviert`. Wenn `Datenbankfehler` erscheint, den Connection String in Render überprüfen.
9. Zum Prüfen `/api/health` an die Render-Adresse anhängen. Bei erfolgreicher Neon-Verbindung steht `"storage":"postgres"`.

## Was dauerhaft gespeichert wird
Registrierung, Passwort-Hash, XP, Level (aus XP), abgeschlossene Lektionen, Trainingshistorie, Siege, Rangpunkte, Münzen, gekaufte Designs und Freundesliste. Daten liegen in der automatisch angelegten PostgreSQL-Tabelle `tippquelle_users`.

## Was nicht dauerhaft gespeichert wird
Aktuelle Logins, laufende Duelle, Matchmaking-Warteschlange und Lobby-Chat bleiben im Arbeitsspeicher. Bei Serverneustart erneut anmelden und neue Räume erstellen.

## Wichtig zu alten Konten
**Alte Konten und Fortschritte aus `users.json` werden nicht automatisch übernommen.** Die neue Datenbank beginnt leer. Wenn dein altes Konto noch im alten Server existiert, musst du vor dem Deployment eine Sicherung/Migration durchführen; dieses Paket enthält keine Migration. Nach einem Neustart verlorene alte Fortschritte lassen sich nicht automatisch wiederherstellen.

## Lokal starten
Node.js 18+ installieren. `npm install` und `npm start`. Ohne `DATABASE_URL` wird ausschließlich zum Test `users-local.json` verwendet. Auf Render ist diese Datei nicht dauerhaft. Für PostgreSQL wird `pg` automatisch durch `npm install` installiert.

## Grenzen
Dies ist ein Hobby-Prototyp. Noch nicht für eine große öffentliche Plattform gehärtet: Passwort-Reset, E-Mail-Verifizierung, umfassende Rate-Limits, Manipulationsschutz für Tippwerte, Session-Speicherung und automatische Migration fehlen. Die PostgreSQL-Verbindung kann nur nach einem echten Deployment mit deiner Neon-Datenbank geprüft werden.
