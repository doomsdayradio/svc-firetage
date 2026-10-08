# svc-firetage

Statischer, deutschsprachiger Monatskalender aus `aktionstage.json`.
Beim Öffnen ist der heutige Tag ausgewählt und fokussiert. Navigation über
Monatspfeile, Monatsauswahl und Jahresfeld (1 bis 9999); **Heute** kehrt zum
aktuellen Datum zurück. Die Tagesdetails enthalten alle Anlässe mit Beschreibung
und regionaler Einordnung, ohne Quellenangaben.
Die Pfeiltasten bewegen die Auswahl im Kalender.

Feste Termine werden anhand von `MM-DD` jedes Jahr wiederholt, auch im Jahr
2222. Der 29. Februar erscheint nur in gregorianischen Schaltjahren.
Bewegliche Feste werden für das ausgewählte Jahr neu berechnet.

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

Website: http://127.0.0.1:8087/apps/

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

Bei laufendem lokalen Webserver, mit Node.js:

```powershell
npm install
npx playwright install chromium
npm test
```

Für einen anderen Webserver `CALENDAR_URL` auf die vollständige Kalender-URL
setzen. Die Tests prüfen Heute-Fokus, 2222, Jahreswechsel, Schaltjahre,
Tastaturnavigation, mobile Darstellung, neue Einträge ohne Quellenlinks und
Ladefehler. Datenprüfungen kontrollieren Vollständigkeit der Datumsschlüssel,
Metadaten, Pflichtfelder, Dubletten, Recherchebelege und bekannte Ausschlüsse.
`npm run test:data` benötigt keinen Webserver oder Browser.
Zusätzliche Prüfungen decken feste Feiertage, bekannte Ostertermine,
chinesisches Neujahr, Advent und Jahreswechsel bis 2222 sowie die
Berechnungsgrenzen 1 und 9999 ab.