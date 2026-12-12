# TippQuelle mit Passwort und 1v1

## Start
1. ZIP entpacken, Dateien in VS Code öffnen.
2. Node.js 18+ installieren.
3. Im Terminal `npm start` ausführen.
4. `http://localhost:3000` öffnen.
5. Unter **Mein Konto** registrieren oder anmelden.
6. Unter **1v1 Duell** Raum erstellen und Code weitergeben.

## GitHub / Render
Die sechs Dateien direkt ins Stammverzeichnis deines GitHub-Repositories hochladen. Auf Render den bestehenden Web Service aus diesem Repository neu deployen lassen. Build Command: `npm install`, Start Command: `npm start`, Plan: Free.

**Wichtig:** GitHub Pages kann den Node.js-Server nicht ausführen. Für Duelle die öffentliche Render-Adresse benutzen.

## Sicherheit und Grenzen
- Passwörter werden mit scrypt und individuellem Salt gehasht, niemals als Klartext gespeichert.
- Anmeldung wird serverseitig geprüft. Sitzungen sind temporär und werden bei Serverneustart gelöscht.
- **Render Free speichert `users.json` nicht dauerhaft**: Beim Neustart, Einschlafen oder Redeploy können Accounts und Ergebnisse verloren gehen. Für echte dauerhafte Accounts brauchst du eine externe Datenbank.
- Diese Version ist ein Lernprototyp, keine fertig gehärtete öffentliche Plattform. Für den produktiven Einsatz fehlen u. a. Passwort-Zurücksetzung, dauerhafte Sitzungen, E-Mail-Verifizierung, umfassende Abuse-Abwehr und eine echte Datenbank.
- Bestehende alte Namensprofile werden nicht automatisch übernommen.
