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

## Verbindliche Shoppreise (Münzen)
Ozean 100, Smaragd 150, Gold 250, Neon 400, Champion 600, Galaxy 300, Inferno 350, Ice 250, Sakura 275, Cyber 450, Midnight 325, Crystal 500, Sunset 225.

## Version 3.3
Für someone und shadowslayerx: Im Profil WPM zwischen 1 und 250 speichern. Der Wert steuert die Duell-Automatik und die Lektions-Automatik. Gegen Menschen mit Automatik keine Ratingpunkte.

## Countdown-Fix
Die Warteschlange zeigt jetzt ausdrücklich Gegnersuche statt Countdown. Ein Countdown beginnt erst nach Verbindung zweier echter Spieler und aktualisiert sich auch ohne neue Server-Nachrichten. Für den Test zwei getrennte Konten in zwei Browserfenstern verwenden.

## Automatik immer sichtbar
Für shadowslayerx und someone erscheint in der linken Seitenleiste dauerhaft der Ein/Aus-Schalter. Einstellung bleibt während der Browsersitzung gespeichert und wird bei neuen Bot- und Duellräumen aktiviert. Bei anderen Spielern wird aktive Automatik im Duell gekennzeichnet.

## Automatik und Rating
Bei Mensch-gegen-Mensch-Duellen gilt: Wenn irgendein Spieler zu irgendeinem Zeitpunkt Automatik aktiviert, bleibt das gesamte Duell ungewertet, auch nach Deaktivierung. Es gibt kein separates Auto-Rating. Bei Bot-Duellen gelten weiterhin die Bot-Ratingpunkte.

Finale Regel: Automatik bleibt für shadowslayerx und someone verfügbar. Bot-Duelle vergeben Rating auch bei Automatik. Sobald in einem Mensch-gegen-Mensch-Duell Automatik aktiviert wird, wird das gesamte Duell ungewertet, selbst wenn sie danach ausgeschaltet wird.

## 17 Ränge
Nach Champion (3000) folgen Meister 3500, Großmeister 4000, Elite 4500, Titan 5000, Mythic 5500, Immortal 6000, Eternal 7000, Ultimate Legend 8000. WPM-Richtwerte: 165, 180, 195, 210, 225, 240, 260, 300.

Zusatzbots: Hyper 180 WPM (+110), Ultra 220 (+135), Blitz 280 (+165), Unbesiegbar 350 (+200). Benutzerdefinierte Automatik 1–400 WPM für someone und shadowslayerx.

## Multiplayer-Automatik-Fix
Ursache: Bei Mensch-gegen-Mensch-Räumen fehlte der serverseitige 200-ms-Timer. Er startet jetzt beim Beitritt des zweiten Spielers und bewegt beide Automatik-Spieler nach Countdown.
