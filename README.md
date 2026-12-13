# TippQuelle 3.3 - vollständige Neuimplementierung

Start: npm install; npm start. Browser: http://localhost:3000.
Render: Node Web Service, Build npm install, Start npm start.

Neu: 500 Lektionen, 27 Ränge, 16 Bots, Rangliste mit 6 KI-Bots und täglich erspielten Punkten, Live-Multiplayer, Chat, Fehleranzeige, Fortschrittsbalken, Automatik 1-400 WPM für someone und shadowslayerx.

shadowslayerx erhält bei Registrierung bzw. erneuter Anmeldung den höchsten Rang Eclipse Supreme (mindestens 25000 Rating) und alle Designs. Automatik kann links aktiviert werden.

Achtung: Die neue Datenstruktur importiert vorhandene Konten nicht automatisch. Unbedingt vorher ein Backup der alten Datenbank anlegen. Ohne DATABASE_URL werden Daten nur lokal in data.json gespeichert; auf Render ist dies nicht dauerhaft. Mit DATABASE_URL wird PostgreSQL genutzt.

Die 500 Lektionen sind nummerierte Übungen mit einer wiederverwendeten Textvorlage, keine 500 individuell geschriebenen Lehrtexte. Diese Version enthält kein Freunde-Modul. Keine Sicherheits-, Last- oder vollständigen Browsertests durchgeführt.
