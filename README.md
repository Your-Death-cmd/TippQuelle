# TippQuelle 2.4: Ranglisten-Bots

## Einmal auf GitHub hochladen
1. ZIP herunterladen und entpacken.
2. GitHub-Repository `TippQuelle` öffnen: **Add file > Upload files**.
3. Die sechs Dateien `index.html`, `style.css`, `app.js`, `server.js`, `package.json`, `README.md` zusammen hochladen.
4. **Commit changes**. Vorhandene Dateien mit denselben Namen werden ersetzt. Kein `public`-Ordner nötig.
5. Auf Render das neue Deployment abwarten. Falls Auto-Deploy ausgeschaltet ist: **Manual Deploy > Deploy latest commit**.
6. `DATABASE_URL` in Render bleibt unverändert und geheim. Build Command `npm install`, Start Command `npm start`.
7. Auf `https://tippquelle.onrender.com/api/health` prüfen, ob `version` `2.4` und `storage` `postgres` sind.

## Neu
Im Menü **Duelle & Bots** gibt es jetzt zwei getrennte Bot-Modi:
- **Ranglisten-Bot**: Sieg +25 Rating, Niederlage -18 Rating. Die Rating-Änderung wird im bestehenden Neon-Profil gespeichert. Auch XP, Münzen und Duell-Historie werden gespeichert.
- **Trainings-Bot**: keine Ratingänderung. Andere Spielbelohnungen bleiben wie zuvor.

Beide Modi haben sechs einstellbare Stufen:
- Anfänger: 18–30 WPM
- Leicht: 30–45 WPM
- Mittel: 45–65 WPM
- Schwer: 65–90 WPM
- Profi: 90–120 WPM
- Legendär: 120–155 WPM

Die Bots simulieren Tippgeschwindigkeit und kleine Pausen. Die Ranglisten-Bots sind **keine menschlichen Gegner** und werden **nicht als eigene Benutzer** in der Rangliste angezeigt.

## Erhalten
200 Lektionen, Neon-Profile und Fortschritte, XP, Münzen, gekaufte Designs, Freundesliste, private Duelle, Online-Matchmaking, Rangliste und Duell-Historie. Die Tabelle `tippquelle_users` und das bestehende JSONB-Profilformat bleiben unverändert.

## Grenzen
Die ZIP ist ein Hobby-Prototyp. Ranglistenspiele gegen Bots sind nicht gleichwertig mit kompetitiven PvP-Rängen. Es fehlen noch Anti-Cheat, umfassende Rate-Limits, dauerhafte Sessions und robuste Parallelitätskontrolle. Live-Duelle und Sessions gehen bei Server-Neustart verloren. Ein Test gegen deine echte Neon-Datenbank ist hier nicht möglich.

## TippQuelle 2.5: Direkt lostippen und Rangstufen
- Im Duell erscheint der Tippbereich direkt über den Spieler-Fortschrittskarten. Sobald der Countdown vorbei ist, wird das Eingabefeld automatisch fokussiert, ohne die Seite nach unten zu scrollen. Falls der Fokus verloren geht, werden Buchstaben direkt ins Duellfeld übernommen, solange du nicht gerade im Chat oder einem anderen Eingabefeld schreibst.
- In der Rangliste sind alle sechs Rating-Bereiche als übersichtliche Karten sichtbar: Bronze 0–1099, Silber 1100–1249, Gold 1250–1449, Platin 1450–1699, Diamant 1700–1999, Champion ab 2000.
- Die bestehende Neon-Datenbank und die Bot-Ranglistenmodi bleiben erhalten.

## TippQuelle 2.6: Animierter Rangwechsel
- Nach einem **Ranglistenduell** mit tatsächlicher Ranggrenzen-Überschreitung erscheint eine bildschirmfüllende Animation (auch bei Ranglisten-Bots).
- Beispiel: Silber → Gold. Erst das alte, dann das neue Abzeichen, Lichtpartikel und Rating-Veränderung.
- Ein Rangabstieg bekommt eine dezente eigene Anzeige.
- Bei einem Aufstieg ertönt ein kurzer synthetisierter Jingle, soweit der Browser Audio erlaubt.
- Die Animation schließt sich automatisch nach rund sechs Sekunden oder per **Weiter / Überspringen**.
- Die Rangänderung kommt aus der Serverberechnung und wird in Neon gespeichert; kein Rangwechsel bedeutet keine Animation.
- Das Update behält den bestehenden Datenbankaufbau und alle vorhandenen Konten bei. Kein neuer Ordner nötig.

## Neu in TippQuelle 2.7: Ranglisten-Zentrale
1. Ganz oben das Leaderboard mit Top-100-Spielern, Suchfeld und Markierung des eigenen Accounts.
2. Danach dein persönlicher Fortschrittsbalken zum nächsten Rang, inklusive benötigter Ratingpunkte und Prozentwert.
3. Anschließend alle sechs Ranggrenzen als Karten, der eigene Rang ist markiert.
4. Zusätzliche Karten: Rating-Regeln, persönliche Rekorde und Tipp-Tipps sowie direkte Buttons zu Duellen und Lektionen.
5. Bestehende Rangaufstiegsanimation, Bot-Ranglistenmodus, XP, Shop und Neon-Speicherung bleiben erhalten.
