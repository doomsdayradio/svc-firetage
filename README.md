# svc-firetage

## Die Doomsday-Welt

**Doomsday Radio ist unserer Zeit 195 Jahre voraus** — Radio, Geschichten
und Signale aus einer Zukunft, die noch verhindert werden kann. Ein unabhängiges
Online-Radio als zusammenhängende Welt: automatisierte Sendungen, Musik,
Hörspiele, Spiele und Werkzeuge. Jede Komponente ist ein eigener Sender im
Netzwerk — dieser Service ist einer davon.

```text
SOURCE MATERIAL  --->  PRODUCTION  --->  TRANSMISSION  --->  YOU
      lore            services          radio/CDN         [::]
```

`NO SIGNAL IS EVER TRULY LOST // EST. 2222`

**Firetage** ist der statische, deutschsprachige Monatskalender von Doomsday Radio
aus `aktionstage.json`, vorgesehen für `https://doomsday.radio/firetage/`.
Beim Öffnen ist der heutige Tag ausgewählt und fokussiert. Navigation über
Monatspfeile, Monatsauswahl und Jahresfeld (1 bis 9999); **Heute** kehrt zum
aktuellen Datum zurück. Die Tagesdetails enthalten alle Anlässe mit Beschreibung
und regionaler Einordnung, ohne Quellenangaben.
Die Pfeiltasten bewegen die Auswahl im Kalender.

Feste Termine werden anhand von `MM-DD` jedes Jahr wiederholt, auch im Jahr
2222. Der 29. Februar erscheint nur in gregorianischen Schaltjahren.
Bewegliche Feste werden für das ausgewählte Jahr neu berechnet.

## Doomsday-Bezug und Radiomoderation

Alle **907 festen Ereignisse** enthalten zusätzlich ein eigenes `doomsday`-Objekt.
Sachbeschreibung, Datum, regionale Einordnung, Quellen und Reihenfolge bleiben
unverändert. Die **21 beweglichen Feste** erhalten dieselben Felder bei ihrer
Berechnung für das ausgewählte Jahr.

| Feld | Inhalt |
| --- | --- |
| `relevanz` | Kommentar zum Doomsday-Bezug; Fiktion ist ausdrücklich gekennzeichnet |
| `moderation` | Vorlesbarer Einstieg mit Anlass, Kurzbeschreibung und thematischer Brücke |
| `hoererfrage` | Frage für einen Gesprächs- oder Hörerimpuls |
| `ueberleitung` | Übergang zum nächsten Musikstück |
| `redaktionshinweis` | Interne Prüf- und Tonalitätshinweise, nicht zum Vorlesen |
| `lore_bezug` | Verwendete kanonische Markdown-Pfade im gemeinsamen Workspace |

Die Tagesdetails zeigen diese Texte unter **Doomsday & Radiomoderation**.
Sachliche Beschreibung und Moderation sind getrennt; Quellenlinks werden weiterhin
nicht angezeigt. Der iCalendar-Export enthält weiterhin nur die Sachdetails.

Die Anreicherung ist deterministisch und verwendet 21 Themenprofile sowie gezielte
Titelregeln. Sie ist **keine vollständige manuelle Einzelredaktion**. Historische
Gedenktage, Gesundheit, Religion und Teilhabe erhalten Schutzregeln: keine
Opferwitze, Fraktionsvergleiche realer Menschen oder medizinischen Ratschläge.
Angaben und regionale Geltung vor Ausstrahlung anhand der Ereignisquellen prüfen.

Gelesene und verwendete Lore-Grundlagen im Nachbar-Repository `lore`:

- `content/story/Kanon/index.md`: Welt, Versorgung, Erinnerung und Funkraum.
- `content/story/Radio/index.md`: Kultur und menschliche Stimmen im Äther.
- `content/story/Gruppen/Maker/index.md`: Reparatur und geteiltes Wissen.
- `content/story/Gruppen/Orden/retros.md`: Saatgut, einfache Landwirtschaft und Routinen.
- `content/story/Orte/Handelsposten/Messingmarkt-9.md`: Handel und Teilelager.

Die browserfähige Textlogik liegt in [apps/doomsday.cjs](apps/doomsday.cjs).
Nach redaktionellen Änderungen mit `npm run enrich:doomsday` das JSON neu erzeugen
und mit `npm run build` das Browser-Bündel aktualisieren. Der Generator benötigt
das Nachbar-Repository `../lore` zur Prüfung seiner Kanonpfade; der Website-Build
und die GitHub Action benötigen es nicht. `node scripts/enrich-doomsday.cjs --check`
prüft die Übereinstimmung; `--audit` zeigt die Profilentscheidung je Ereignis.

## Veröffentlichung unter firetage

[Die GitHub Action](.github/workflows/deploy-bunny.yml) startet bei Push auf `main`
oder manuell über `workflow_dispatch`. Sie verwendet denselben Bunny-S3-Ablauf wie
die bestehenden Site-/Lore-Workflows: Installation, Datenprüfung, Build,
Browserprüfung und anschließend `aws s3 sync`.

Erforderliche GitHub-Konfiguration im **svc-firetage-Repository**:

- Secret `WEBSITE_S3_ENDPOINT_URL`: S3-Endpunkt der Website-Zone.
- Secret `WEBSITE_S3_ZONE_NAME`: Storage-Zone, zugleich Access-Key-ID.
- Secret `WEBSITE_S3_PW`: Passwort der Storage-Zone.

Das sind dieselben Secrets wie im Sendeplan-, Map- und News666-Workflow.
- Optional `BUNNY_PULL_ZONE_ID` (Variable) und `BUNNY_API_KEY` (Secret) für die
  Cache-Leerung der gesamten Pull-Zone, wie im bestehenden Site-Workflow.

Mit `npm ci` und `npm run build` entsteht `dist/firetage/` mit ausschließlich
HTML, Kalender-JSON, iCalendar, Browser-Bündel und Bibliothekslizenz. Der Upload
geht nach `s3://${BUNNY_STORAGE_ZONE}/firetage/`; private Entwicklungsdateien,
Tests, Lore-Quellen und `node_modules` werden nicht veröffentlicht. `--delete`
wird bewusst nicht verwendet; andere Routen bleiben unberührt.

Für die erzeugte Ausgabe lokal starten:

```powershell
python -m http.server 8087 --bind 127.0.0.1 --directory dist
```

Website: <http://127.0.0.1:8087/firetage/>

Zum Rückgängigmachen einer Veröffentlichung den letzten funktionierenden Commit
erneut über die Action bauen und veröffentlichen. Dies überschreibt die fünf
Website-Dateien unter `firetage/`, ohne den Bucket zu löschen. Frühere zusätzliche
Dateien werden nicht automatisch entfernt. Die lokalen Zusatzfelder lassen sich
getrennt von den Sachangaben zurücknehmen. Keine Container oder Hostdienste
müssen für diese statische Website neu gestartet werden.

[Betriebsentscheidung](docs/decisions.md).

## iCalendar-Export

[aktionstage.ics](aktionstage.ics) kann in Kalenderprogramme importiert werden.
Enthalten sind 928 Ganztagsserien mit Beschreibungen und regionaler Einordnung,
ohne Quellenlinks oder Erinnerungen. Die Termine blockieren keine Verfügbarkeit.

907 feste Termine wiederholen sich mit `RRULE:FREQ=YEARLY` ohne Enddatum.
Der 29. Februar erscheint nur in Schaltjahren. Die 21 beweglichen Feste
haben jährlich berechnete Wiederholungsdaten (`RDATE`) von **2026 bis 2299**,
einschließlich 2222. Ab 2300 muss dieser Bereich erweitert werden: Standard-iCal
hat keine allgemein unterstützte Regel für Ostern oder chinesisches Neujahr.

Mit `npm run export:ical` neu erzeugen. Ein anderer Bereich ist beispielsweise
mit `npm run export:ical -- 2026 2399` möglich. Stabile Termin-IDs helfen beim
Abgleich aktualisierter Exporte; ob ein erneuter Import Einträge aktualisiert
oder dupliziert, hängt vom Kalenderprogramm ab.

## Klassische Feiertage

Der feste Datenbestand enthält jetzt **907 Ereignisse**, einschließlich
Heiligabend, beider Weihnachtstage, Silvester, Neujahr, Nikolaus, Dreikönig,
Tag der Arbeit, Tag der Deutschen Einheit, Reformationstag, Halloween,
Mariä Himmelfahrt, Allerheiligen, Allerseelen und Martinstag.

Zusätzlich erscheinen **21 jahresabhängige Feste**: Rosenmontag,
Fastnachtsdienstag, Aschermittwoch, Palmsonntag, Gründonnerstag, Karfreitag,
Ostersonntag und -montag, Christi Himmelfahrt, Pfingstsonntag und -montag,
Fronleichnam, Erntedank, Buß- und Bettag, Totensonntag, die vier Adventssonntage,
chinesisches Neujahr und das chinesische Laternenfest. Die Tagesdetails
erklären jeweils kurz Anlass und Bräuche sowie regionale Feiertagsregeln.
Feiertage stehen vor den sonstigen Aktionstagen in den Tagesfeldern.

Ostern folgt dem westlichen gregorianischen Kirchenkalender, berechnet mit
[`date-easter`](https://www.npmjs.com/package/date-easter). Chinesische Feste
nutzen den integrierten chinesischen Kalender von `Intl.DateTimeFormat`
mit der Zeitzone `Asia/Shanghai`. Erntedank folgt dem verbreiteten deutschen
Termin am ersten Oktobersonntag. Andere regionale, orthodoxe oder kulturelle
Kalendervarianten und Ersatzfeiertage werden nicht automatisch abgebildet.
In fernen oder historischen Jahren sind die Termine Fortschreibungen heutiger
Kalenderregeln, keine Aussagen über damalige oder künftige Feiertagsgesetze.

## Recherche und Datenbestand

Aktionstagsrecherche vom 8. Oktober 2026: **894 Ereignisse**, davon **140 neu ergänzt**, auf
allen 366 möglichen Kalenderdaten. Alle sechs vorgegebenen Übersichten
sowie sämtliche zwölf Monatsseiten bei Wikipedia und Kuriose Feiertage
wurden gelesen. 142 ausgewählte Kandidaten wurden anhand direkter Artikel
auf ihr Datum geprüft; vorhandene Einträge und alternative Namen wurden
nicht doppelt importiert.

Die Ergänzungen umfassen etwa Holocaust-Gedenktag, Weltgesundheitstag,
Weltflüchtlingstag, Tag der Menschenrechte und zahlreiche weitere soziale,
gesundheitliche, kulturelle und kuriose Anlässe. Jeder ergänzte Eintrag hat
eine eigene Kurzbeschreibung und einen intern gespeicherten Quellenlink;
die Website zeigt die Quellen nicht an.

[Rechercheprotokoll mit allen Monatsquellen und Kandidaten](docs/recherche-2026-10-08.json).
Die Sammlung bleibt kuratiert, nicht vollständig. Bewegliche Termine sind
nicht im festen Datensatz enthalten; ausgewählte klassische Feste ergänzt
die Website wie oben beschrieben. Der letzte Februartag, der 256. Jahrestag
und der fünfjährliche Weltstatistiktag bleiben ausgeschlossen.
Welt-Polio-Tag bleibt wegen widersprüchlicher Datumsangaben (24./28. Oktober)
bis zum Primärquellenabgleich offen. Bereits vorhandene Einträge wurden
nicht vollständig neu recherchiert.

Der strukturierte Import ist mit `node scripts/import-recherche.cjs`
wiederholbar; er vermeidet doppelte Einträge und aktualisiert die Metadaten.

## Lokal starten

Im Repository-Verzeichnis mit Python 3:

```powershell
python -m http.server 8087 --bind 127.0.0.1
```

Website: <http://127.0.0.1:8087/apps/>

Zum Veröffentlichen das Repository auf einem statischen Webserver ablegen
und `/apps/` öffnen. Kein Backend und kein Build erforderlich. HTML und JSON
müssen zusammen bereitgestellt werden; direktes Öffnen per `file://` ist
wegen des JSON-Fetches nicht unterstützt. Die optionalen Google Fonts haben
lokale Sans-Serif-Fallbacks.

Das lokale Browser-Bündel der Feiertagsberechnung ist mitgeliefert. Nach
Änderungen an `apps/feiertage.cjs` mit `npm install` und
`npm run build:feiertage` neu erzeugen; zur Nutzung ist kein Build nötig.
Die Lizenz der Osterbibliothek liegt in [apps/date-easter.LICENSE](apps/date-easter.LICENSE).

## Tests

GitHub Actions runs the unit and browser tests for pull requests targeting `main`
and pushes to `main`.

Bei laufendem lokalen Webserver, mit Node.js:

```powershell
npm install
npx playwright install chromium
npm test
```

Für einen anderen Webserver `CALENDAR_URL` auf die vollständige Kalender-URL
setzen. Die Tests prüfen Heute-Fokus, 2222, Jahreswechsel, Schaltjahre,
Tastaturnavigation, mobile Darstellung, neue Einträge ohne Quellenlinks und
Ladefehler sowie getrennte Moderationsdetails auf Desktop und Mobilgeräten.
Für die erzeugte Ausgabe `CALENDAR_URL=http://127.0.0.1:8087/firetage/` verwenden.
Datenprüfungen kontrollieren vollständige, reproduzierbare Moderationsfelder,
Gedenktag-Schutzregeln, Vollständigkeit der Datumsschlüssel,
Metadaten, Pflichtfelder, Dubletten, Recherchebelege und bekannte Ausschlüsse.
`npm run test:data` benötigt keinen Webserver oder Browser.
Zusätzliche Prüfungen decken feste Feiertage, bekannte Ostertermine,
chinesisches Neujahr, Advent und Jahreswechsel bis 2222 sowie die
Berechnungsgrenzen 1 und 9999 ab.
