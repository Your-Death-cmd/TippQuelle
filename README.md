# TippQuelle 2.8 - Ränge + 145–155-WPM-Automatik

## Einmaliger GitHub-Upload
1. ZIP herunterladen und entpacken.
2. GitHub-Repository `TippQuelle` öffnen und **Add file > Upload files** wählen.
3. Alle sechs Dateien (`index.html`, `style.css`, `app.js`, `server.js`, `package.json`, `README.md`) gleichzeitig hochladen und **Commit changes** klicken.
4. Auf Render das automatische Deployment abwarten oder **Manual Deploy > Deploy latest commit**.
5. Render-Einstellungen: Build `npm install`, Start `npm start`, Root Directory leer.
6. `DATABASE_URL` muss in Render unverändert auf deine bestehende Neon-Datenbank zeigen. **Niemals veröffentlichen!**
7. Auf `/api/health` prüfen: `"version":"2.8"` und `"storage":"postgres"`.

## Neue Ränge
Bronze 0–1099, Silber 1100–1249, Gold 1250–1449, Platin 1450–1699, Diamant 1700–1999, Onyx 2000–2249, Nemesis 2250–2499, Legende 2500–2999, Champion ab 3000. Die Rangliste zeigt das Leaderboard zuerst, dann Fortschritt und alle Grenzen.

## 145–155-WPM-Automatik
- Nur für den angemeldeten Benutzernamen `shadowslayerx` ist der Schalter im Duell sichtbar.
- Die Aktivierung wird **serverseitig** geprüft und der Fortschritt mit simulierten 145 bis 155 WPM (zufällig) serverseitig berechnet.
- Der Gegner sieht einen Hinweis `Automatik`.
- Automatik funktioniert gegen Bots und Menschen, privat und in Ranglistenduellen.
- **Gegen Ranglisten-Bots gibt es +25 / -18 Rating**. Gegen Menschen mit aktivierter Automatik werden **keine regulären Ratingpunkte** vergeben, auch nicht für den menschlichen Gegner. Eine separate Automatik-Rangliste existiert nicht.
- Bot-Schwierigkeiten: Anfänger, Leicht, Mittel, Schwer, Profi, Legendär.

## Weitere Funktionen
200 Lektionen, XP, Münzen, Shop mit fünf Designs, Freunde, Live-Duelle, Rangaufstiegsanzeige, Duellhistorie. Dieselbe PostgreSQL-Tabelle `tippquelle_users` wie bisher wird genutzt. Vorhandene Profile bleiben erhalten, solange `DATABASE_URL` unverändert bleibt. Bei Render-Neustarts werden laufende Duelle und Sitzungen beendet.

## Grenzen
Dies ist ein Hobby-Prototyp, keine gehärtete öffentliche Wettkampfplattform. Es fehlen unter anderem Anti-Cheat-Schutz für manuelles Tippen, Rate-Limits, Passwort-Reset und dauerhaft gespeicherte Sitzungen. Die Verbindung zu deiner echten Neon-Datenbank muss nach dem Deployment getestet werden.

## Version 2.8.2
Ranglisten-Bot-Siege: Anfänger +5, Leicht +10, Mittel +25, Schwer +45, Profi +65, Legendär +90 Rating. Niederlage -18. Automatikschalter für shadowslayerx und someone, zufällig 145 bis 155 WPM. Gegen Menschen mit Automatik keine regulären Ratingpunkte.

## Version 2.9
Lektions-Automatik für someone und shadowslayerx (145–155 WPM). Sechs als simuliert gekennzeichnete KI-Demo-Profile mit ungefähr 70 WPM, getrennt von echten Ranglisteneinträgen.
