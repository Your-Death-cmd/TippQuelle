# TippQuelle Duell-Arena

## Start in VS Code
1. ZIP entpacken und die Dateien in VS Code öffnen.
2. Node.js 18 oder neuer installieren.
3. Im Terminal `npm start` ausführen.
4. `http://localhost:3000` im Browser öffnen.
5. In **Profil** einen Namen erstellen, in **1v1 Duelle** einen Raum erstellen.
6. Freund öffnet **dieselbe Serveradresse**, erstellt ein Profil und tritt mit dem Raumcode bei.
7. Sobald beide da sind, auf **Rennen starten** klicken. Beide tippen denselben Text. Wer zuerst fehlerfrei fertig ist, gewinnt.

## Internet / GitHub Pages
GitHub Pages führt **keinen Node.js-Server** aus. Wenn du nur die HTML-, CSS- und JS-Dateien in dein Pages-Repository hochlädst, funktionieren die Online-Duelle nicht. Für Duelle im Internet musst du die gesamte App auf einem öffentlich erreichbaren Node.js-Host betreiben. Das Hosting muss Schreibzugriff für `profiles.json` erlauben, damit Ergebnisse dauerhaft gespeichert werden.

## Wichtige Hinweise
- Profile sind **Namensprofile ohne Anmeldung oder Passwort** und keine sicheren Benutzerkonten. Jeder kann einen existierenden Namen verwenden. Keine privaten Daten eingeben.
- Fortschritt wird vom Server anhand des eingereichten Textes geprüft, aber es gibt keinen Schutz vor Bots oder Manipulation. Für öffentliche Ranglisten sind Authentifizierung und zusätzliche Prüfungen nötig.
- Räume sind nur während der Serverlaufzeit vorhanden.
- Ein 1v1-Raum erlaubt maximal zwei Teilnehmer.
