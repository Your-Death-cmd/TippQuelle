# TippQuelle 2.0 – EINMAL hochladen

Diese Version hat **keinen `public`-Ordner**. `server.js` sucht `index.html`, `style.css` und `app.js` direkt im Hauptverzeichnis.

## Einmal auf GitHub hochladen
1. ZIP auf deinem PC entpacken.
2. Im Repository `TippQuelle` auf **Add file > Upload files** klicken.
3. Die sechs entpackten Dateien **zusammen markieren** und hochladen: `index.html`, `style.css`, `app.js`, `server.js`, `package.json`, `README.md`.
4. **Commit changes** klicken. Vorhandene Dateien mit gleichem Namen werden dabei ersetzt.
5. Render startet bei aktiviertem Auto-Deploy nach dem Commit automatisch neu. Sonst **Manual Deploy > Deploy latest commit**.
6. Öffne deine Render-Adresse, nicht GitHub Pages.

## Lokal
Node.js 18+ installieren. Terminal: `npm start`. Browser: `http://localhost:3000`.

## Funktionen
200 Übungen (automatisch generiert), Registrierung mit Passwort, 1v1-Duelle, Schnellspiel, Lobby-Chat, XP, Münzen, Shop, Freunde, Rangliste, Statistiken.

## Grenzen
Diese Version ist für einen **einfachen Upload ohne Unterordner** optimiert. Konten werden in `users.json` gespeichert. **Render Free verliert diese Datei bei Neustarts oder Redeploys.** Eine dauerhafte Datenbank ist hier noch nicht eingebaut. Nicht als sichere öffentliche Plattform verwenden: Es fehlen u.a. Passwort-Reset, umfassende Rate-Limits und Schutz gegen manipulierte Ergebnisse.

Die ZIP selbst nicht auf GitHub hochladen. **Zuerst entpacken, dann alle Dateien gemeinsam hochladen.** GitHub entpackt hochgeladene ZIPs nicht automatisch.

## Neu: Fünf echte Design-Themes
Im Shop kannst du **Ozean**, **Smaragd**, **Gold**, **Neon** und **Champion** kaufen und aktivieren. Alle fünf ändern sichtbar die gesamte Seite: Hintergrund, Menü, Karten, Buttons und virtuelle Tastatur. Ozean hat eine animierte Welle, Neon animierte Farben. Die Vorschau im Shop zeigt jedes Design. Bereits gekaufte Designs kosten beim Wechsel keine Münzen mehr. Standard **Violett** ist kostenlos. Das gewählte Design wird im Benutzerprofil gespeichert, solange die Serverdaten existieren.
