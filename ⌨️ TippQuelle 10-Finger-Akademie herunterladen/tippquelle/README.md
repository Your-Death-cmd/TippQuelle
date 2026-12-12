# TippQuelle – 10-Finger-Akademie

Eine selbstständige Web-App mit modernem Dark-Design, 50 Lektionen, XP, Leveln, Tastaturhilfe, Tipptests, Erfolgen, Bestenliste und Live-Mehrspieler-Räumen.

## Start in VS Code

1. ZIP entpacken und **den enthaltenen Ordnerinhalt** in VS Code öffnen.
2. [Node.js](https://nodejs.org/) installieren, falls noch nicht vorhanden.
3. VS Code: **Terminal > Neues Terminal**.
4. `npm start` ausführen (alternativ `node server.js`).
5. Im Browser `http://localhost:3000` öffnen.

Es ist **kein `npm install` erforderlich**. Die App nutzt nur integrierte Node.js-Module.

## Mehrspieler

- Auf **Mehrspieler** klicken und einen Raum erstellen.
- Den sechsstelligen Code an Freunde weitergeben.
- Alle Spieler müssen dieselbe laufende Serveradresse öffnen. Im gleichen WLAN funktioniert dies z. B. über `http://DEINE-LOKALE-IP:3000` (gegebenenfalls Firewall-Freigabe erforderlich).
- Über das Internet wird ein öffentlich erreichbarer Node.js-Server bzw. Hosting benötigt. Der lokale Rechner allein ist nicht automatisch öffentlich erreichbar.
- Ein Spieler startet das Rennen, dann beginnt ein gemeinsamer Countdown.

## Speicherung

- XP, abgeschlossene Lektionen, Profil und Erfolge: Browser `localStorage`.
- Leaderboard: Datei `leaderboard.json` im Projektordner, wird beim ersten Eintrag erstellt.
- Räume: im Serverspeicher, werden beim Neustart gelöscht.

## Hinweise

- Die Bestenliste verwendet gemeldete Werte und ist nicht manipulationssicher. Für einen öffentlichen Wettbewerb wären Benutzerkonten und serverseitige Prüfung erforderlich.
- Mehrspieler-Fortschritt wird live übertragen. Bei Tippfehlern zählt nur der fehlerfreie Präfix als Fortschritt.
- Nicht auf einem ungeschützten öffentlichen Server ohne zusätzliche Sicherheitsmaßnahmen einsetzen.
