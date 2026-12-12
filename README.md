# TippQuelle 2.0 - 10-Finger-Arena

## Enthalten
- Modernes, responsives Dashboard und virtuelle Tastatur
- **200 Übungen** in 20 Themen mit je 10 Stufen (teilweise automatisch generierte Texte)
- Passwort-Registrierung und Login (scrypt-Hash mit Salt), Passwortwechsel und Logout
- XP, Level, Münzen, persönliche Trainingsstatistiken und acht Erfolge
- Live-1v1 mit privatem Raumcode, gemeinsamem Text, Countdown, Fortschrittsanzeige und Lobby-Chat
- Schnellspiel-Warteschlange für zwei Spieler, einfache Rangpunkte und globales Leaderboard
- Freundschaftsanfragen und Freundesliste
- Shop für fünf virtuelle Profil-Designs ohne Echtgeld
- Optionale **dauerhafte PostgreSQL-Datenbank** über `DATABASE_URL`

## Lokal starten
1. ZIP entpacken und den enthaltenen Ordnerinhalt in VS Code öffnen.
2. Node.js 20+ installieren.
3. Terminal: `npm install` (benötigt für PostgreSQL die Abhängigkeit `pg`).
4. Terminal: `npm start`.
5. Browser: `http://localhost:3000`.
6. Zwei verschiedene Benutzerkonten in zwei Browsern erstellen, ein Duell öffnen, Raumcode teilen.

## Auf Render veröffentlichen
1. **Alle Dateien und den Ordner `public`** in das GitHub-Repository hochladen. Achte darauf, dass `server.js`, `store.js` und `package.json` im Repository-Hauptordner liegen.
2. Render Web Service mit dem Repository verbinden (oder bestehenden Dienst aktualisieren).
3. **Build Command:** `npm install`.
4. **Start Command:** `npm start`.
5. **Plan:** Free (wenn verfügbar).
6. Die **Render-Adresse** verwenden, nicht die GitHub-Pages-Adresse. GitHub Pages kann die API nicht ausführen.

## Dauerhafte Konten mit PostgreSQL (wichtig!)
Ohne `DATABASE_URL` wird `local-data.json` genutzt. Das ist nur zum lokalen Testen gedacht. Render Free verliert diese Datei bei Neustarts und Redeploys.

Für dauerhafte Konten:
1. PostgreSQL-Datenbank anlegen, z. B. bei Neon.
2. In Neon über **Connect** den vollständigen Connection String kopieren.
3. Render > Web Service > Environment > Add Environment Variable:
   - Key: `DATABASE_URL`
   - Value: der **geheime** PostgreSQL-Connection-String
4. Speichern und neu deployen. Der Server legt `tq_users` automatisch an.
5. Niemals die Verbindungsdaten in GitHub oder JavaScript-Dateien schreiben.

Neon: https://neon.com/docs/get-started/connect-neon
Render: https://render.com/docs/free

## Grenzen / Sicherheit
Dies ist ein **Hobby-Prototyp**, keine vollständig gehärtete öffentliche Gaming-Plattform:
- Sitzungen, Räume, Chat und Matchmaking liegen im RAM. Nach Neustart muss man sich erneut anmelden; laufende Duelle gehen verloren.
- Rangpunkte sind ein **einfaches** Wertungssystem, kein ausgereiftes Skill-Matchmaking. Es gibt noch keine Turnierbäume oder Zuschaueransicht.
- Shop-Designs werden im Profil gespeichert; aufwendige Skins/Animationen sind noch nicht umgesetzt.
- Für öffentliche Accounts fehlen Passwort-Reset per E-Mail, Verifizierung, umfassende Rate-Limits und Missbrauchsschutz.
- Trainingswerte werden vom Client gemeldet und sind **nicht manipulationssicher**. Ebenso können Duellfortschritte technisch automatisiert eingereicht werden.
- Keine vorhandenen Accounts aus früheren TippQuelle-Versionen werden automatisch importiert.
- Passwörter müssen mindestens 10 Zeichen haben. Verwende keine echten Passwörter anderer Dienste.

## Dateistruktur
```
public/index.html
public/style.css
public/app.js
server.js
store.js
package.json
README.md
.gitignore
```
