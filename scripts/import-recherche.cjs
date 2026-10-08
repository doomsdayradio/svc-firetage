const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const calendarPath = path.join(__dirname, '..', 'aktionstage.json');
const auditPath = path.join(__dirname, '..', 'docs', 'recherche-2026-10-08.json');
const calendar = JSON.parse(fs.readFileSync(calendarPath, 'utf8'));
const audit = JSON.parse(fs.readFileSync(auditPath, 'utf8'));
const aliases = new Map([
  ['Internationaler Tag zur Beseitigung von Gewalt gegen Frauen', 'Tag der weißen Schleife']
]);
let added = 0;
let enriched = 0;

for (const [date, title, description, scope, source] of audit.ergaenzungen) {
  const day = calendar.tage.find(entry => entry.datum === date);
  assert(day, `Unbekanntes Datum: ${date}`);
  assert.equal(new URL(source).protocol, 'https:');
  assert(description && scope && title);
  const existing = day.ereignisse.find(event =>
    event.titel === title || event.titel === aliases.get(title)
  );
  if (existing) {
    if (existing.titel === aliases.get(title)) {
      existing.titel = `${title} – Tag der weißen Schleife`;
      existing.beschreibung = description;
      existing.geltungsbereich = scope;
    }
    if (!existing.quellen.includes(source)) {
      existing.quellen.push(source);
      enriched++;
    }
    continue;
  }
  const combined = day.ereignisse.find(event => event.titel.startsWith(`${title} – `));
  if (combined) {
    assert(combined.quellen.includes(source), `Fehlender Beleg: ${title}`);
    continue;
  }
  day.ereignisse.push({
    titel: title,
    beschreibung: description,
    einordnung: 'Aktionstag / Thementag',
    geltungsbereich: scope,
    quellen: [source]
  });
  added++;
}

calendar.metadaten.anzahl_tage = calendar.tage.length;
calendar.metadaten.anzahl_ereignisse = calendar.tage.reduce((total, day) => total + day.ereignisse.length, 0);
calendar.metadaten.minimum_ereignisse_pro_tag = Math.min(...calendar.tage.map(day => day.ereignisse.length));
calendar.metadaten.recherchiert_am = audit.recherchiert_am;
calendar.metadaten.rechercheprotokoll = 'docs/recherche-2026-10-08.json';
fs.writeFileSync(calendarPath, JSON.stringify(calendar, null, 2) + '\n', 'utf8');
console.log(`${added} neue Ereignisse, ${enriched} Quellen ergänzt; insgesamt ${calendar.metadaten.anzahl_ereignisse} Ereignisse.`);