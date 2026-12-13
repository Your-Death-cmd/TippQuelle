# TippQuelle 3.5

Komplettes neues Node.js-Projekt mit 50 Rängen, 100 Erfolgen, 500 nummerierten Übungen, Leveln bis 1000, Tagesbonus, Siegesserie, 16 Bots, KI-Rangliste, Freunden, Design-Shop, VS-Anzeige, Live-Multiplayer und Chat.

## Start
1. `npm start`
2. Im Browser `http://localhost:3000` öffnen.

## Wichtig vor Render-Deployment
Diese Version verwendet eine eigene JSON-Datenbank `data.json`. Sie ist auf Render ohne persistenten Datenträger nicht dauerhaft. Alte Konten werden nicht automatisch übernommen. Vor einem Deployment unbedingt die bestehende Datenbank sichern. Die Implementierung ist ein eigenständiger Neuaufbau, keine kompatible Migration. Server-Sitzungen und laufende Duelle sind nur im Speicher eines Prozesses. Nicht ohne Sicherheits- und Mehrspieler-Tests produktiv verwenden.

Die 500 Lektionen sind nummerierte Übungen mit derselben Textvorlage, keine 500 verschiedenen Unterrichtseinheiten. Die 100 Erfolge sind vier Typen mit je 25 Stufen. Belohnungen werden beim Erreichen automatisch vergeben. Der Spezialname shadowslayerx bekommt nach Registrierung oder Login den höchsten Rang und alle Designs. Automatik 1-400 WPM für shadowslayerx und someone; Menschenduelle mit Automatik zählen nicht fürs Rating. Die sechs benannten KI-Bots erhalten bei einer Niederlage eines Spielers genau dessen verlorenes Rating.

Update 3.6: Schnell gewertetes Match startet direkt gegen einen zufälligen, sichtbar als KI markierten benannten Bot. Rang 48 für shadowslayerx (150000 Rating), Serienrekord und gespeicherter Emoji-Avatar-Designer. Kein vollständiger Browsertest.

Update 3.6.1: shadowslayerx startet bei Level 903 (40.680.200 XP) und behält diesen Mindestlevel bei erneuter Anmeldung.
