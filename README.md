# TippQuelle 2.3 - Multiplayer Deluxe + Bots

## Einmal auf GitHub hochladen
1. ZIP herunterladen und **entpacken**.
2. Im GitHub-Repository `TippQuelle` auf **Add file > Upload files** klicken.
3. Die **6 Dateien gleichzeitig** auswählen und hochladen: `index.html`, `style.css`, `app.js`, `server.js`, `package.json`, `README.md`.
4. **Commit changes** klicken. Es ist **kein `public`-Ordner** nötig.
5. Render erstellt bei aktiviertem Auto-Deploy eine neue Version. Sonst **Manual Deploy > Deploy latest commit**.
6. Build Command: `npm install`; Start Command: `npm start`; Root Directory leer.
7. `DATABASE_URL` bleibt als geheime Umgebungsvariable in Render gespeichert. Nicht im GitHub-Repository veröffentlichen.
8. Prüfen: `https://tippquelle.onrender.com/api/health` sollte `"version":"2.3"` und `"storage":"postgres"` zeigen.

## Neu in 2.3
- **Bot-Duelle mit 6 Stufen:** Anfänger (18-30 WPM), Leicht (30-45), Mittel (45-65), Schwer (65-90), Profi (90-120), Legendär (120-155). Der Bot tippt automatisch und hat leichte zufällige Pausen. Werte sind Spielsimulation, keine echte KI.
- **1v1 Live-Rennen** mit gemeinsamem Text, Countdown, Live-Fortschritt und Lobby-Chat.
- **Ränge:** Bronze, Silber, Gold, Platin, Diamant, Champion. Rangpunkte steigen/sinken in Ranglistenduellen.
- **Schnellspiel** sucht einen anderen wartenden Spieler. Noch **keine** automatische Sortierung nach Spielstärke.
- **Freunde herausfordern** erstellt einen privaten Raumcode, den du deinem Freund schicken kannst.
- **Duell-Historie** mit Gegner, WPM und Ergebnis.
- Bestehende Features: 200 Übungen, XP, Münzen, Shop, fünf Farbdesigns, Profile, Freundesliste und Leaderboard.

## Speicherung
Die bestehende PostgreSQL-Tabelle `tippquelle_users` wird weiterverwendet. **Deine bisherigen Neon-Konten, Lektionen, Münzen und Designs bleiben erhalten**, sofern `DATABASE_URL` weiterhin auf dieselbe Datenbank zeigt. Neue Felder (`duels`) sind optional und werden beim ersten Duell ergänzt. Laufende Duelle und Sitzungen werden bei Render-Neustarts beendet.

## Einschränkungen
Diese Version ist ein Hobby-Prototyp, keine vollständig gehärtete öffentliche Plattform. Noch **keine Turnierbäume für 8/16 Spieler**, keine Zuschaueransicht und kein Skill-basiertes Matchmaking. Für faire öffentliche Ranglisten fehlen noch Manipulationsschutz, Rate-Limits und Missbrauchsschutz. Der Bot ist eine simulierte Schreibgeschwindigkeit. Bot-Duelle verändern keine Rangpunkte, aber Siege und Belohnungen.

## Lokal
Node.js 18+ installieren, dann `npm install` und `npm start`; Browser: `http://localhost:3000`. Ohne `DATABASE_URL` nutzt der Server eine lokale Testdatei, nicht dauerhaft auf Render.
