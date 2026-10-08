# Betriebsentscheidungen

## 2026-10-08: Statische Website unter firetage

Firetage wird ohne Backend oder zusätzliche Cloud-Ressourcen in der bestehenden
Bunny-Storage-Zone veröffentlicht. Die GitHub Action übernimmt S3-Endpunkt,
Storage-Zone und Secret-Namen der Site-/Lore-Workflows. Ziel ist ausschließlich
`firetage/`, nicht die Bucket-Wurzel.

Der Build bündelt nur fünf öffentliche Dateien in `dist/firetage/`. Alle
907 festen und 21 beweglichen Anlässe erhalten getrennte Lore- und
Moderationsfelder. Fakten, Termine und Kalenderregeln bleiben erhalten.
Die Themenprofile sind eine redaktionelle Ausgangsbasis, keine ungeprüft
verbindlichen Sendetexte. Reale Gedenkanlässe werden nicht in die Fiktion verlegt.

Daten- und Browsertests müssen vor dem Upload bestehen. Der Upload überschreibt
Website-Dateien, verwendet aber kein `--delete`: kein automatisches Löschen und
keine Veränderung anderer S3-Routen. Ein Rollback veröffentlicht einen vorherigen
funktionierenden Commit erneut. Zugangsdaten bleiben ausschließlich in
GitHub-Secrets. Die optionale Cache-Leerung betrifft die gesamte Pull-Zone und
erfordert die bestehenden separaten Bunny-API-Secrets.

Es werden keine Ports geöffnet, keine Container oder produktiven Dienste neu
gestartet und keine zusätzlichen laufenden Infrastrukturkosten eingeführt.
Storage-, CDN- und GitHub-Actions-Nutzung folgt den bestehenden Tarifen.
