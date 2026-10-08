const assert = require('node:assert/strict');
const { test } = require('node:test');
const calendar = require('../aktionstage.json');
const audit = require('../docs/recherche-2026-10-08.json');
const { holidaysForYear } = require('../apps/feiertage.cjs');
const ICAL = require('ical.js');
const { buildCalendar } = require('../scripts/export-ical.cjs');
const { doomsdayForEvent } = require('../apps/doomsday.cjs');

test('all fixed and moving events have reproducible, separate radio moderation fields', () => {
  const fixed = calendar.tage.flatMap(day => day.ereignisse);
  const moving = [...holidaysForYear(2026).values()].flat();
  assert.equal(fixed.length, 907);
  assert.equal(moving.length, 21);
  for (const event of [...fixed, ...moving]) {
    assert.deepEqual(event.doomsday, doomsdayForEvent(event), event.titel);
    for (const field of ['relevanz', 'moderation', 'hoererfrage', 'ueberleitung', 'redaktionshinweis']) {
      assert.equal(typeof event.doomsday[field], 'string');
      assert(event.doomsday[field].trim(), `${event.titel}: ${field}`);
    }
    assert(event.doomsday.moderation.includes(event.titel));
    assert(event.doomsday.lore_bezug.length > 0);
    assert(event.doomsday.lore_bezug.every(source => /^lore\/content\/story\/.+\.md$/.test(source)));
  }
});

test('remembrance does not turn real victims into fictional factions', () => {
  const event = calendar.tage.find(day => day.datum === '01-27').ereignisse.find(event => /Holocaust/.test(event.titel));
  assert(event);
  assert(!/Maker|Retros|Messingmarkt|Wasteland/.test(event.doomsday.moderation));
  assert.match(event.doomsday.redaktionshinweis, /Keine Opferwitze/);
});

test('all 366 valid month-day keys are unique, ordered and complete', () => {
  const expected = [];
  for (let month = 0; month < 12; month++) {
    const length = new Date(2000, month + 1, 0).getDate();
    for (let day = 1; day <= length; day++) {
      expected.push(`${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`);
    }
  }
  assert.deepEqual(calendar.tage.map(day => day.datum), expected);
});

test('metadata and event fields match the actual data', () => {
  assert.equal(calendar.metadaten.anzahl_tage, calendar.tage.length);
  assert.equal(calendar.metadaten.anzahl_ereignisse, calendar.tage.reduce((total, day) => total + day.ereignisse.length, 0));
  assert.equal(calendar.metadaten.minimum_ereignisse_pro_tag, Math.min(...calendar.tage.map(day => day.ereignisse.length)));
  assert.equal(calendar.metadaten.nur_feste_termine, true);
  for (const day of calendar.tage) {
    const titles = new Set();
    for (const event of day.ereignisse) {
      for (const field of ['titel', 'beschreibung', 'einordnung', 'geltungsbereich']) {
        assert.equal(typeof event[field], 'string');
        assert(event[field].trim(), `${day.datum}: ${field}`);
      }
      const normalized = event.titel.normalize('NFKC').toLocaleLowerCase('de-DE');
      assert(!titles.has(normalized), `Doppelter Titel: ${day.datum} ${event.titel}`);
      titles.add(normalized);
      assert(event.quellen.length > 0);
      assert.equal(new Set(event.quellen).size, event.quellen.length);
      for (const source of event.quellen) assert(['http:', 'https:'].includes(new URL(source).protocol));
    }
  }
});

test('every curated addition is present exactly once with its direct source', () => {
  for (const [date, title, , , source] of audit.ergaenzungen) {
    const matches = calendar.tage.find(day => day.datum === date).ereignisse.filter(event =>
      event.titel === title || event.titel === `${title} – Tag der weißen Schleife`
    );
    assert.equal(matches.length, 1, `${date}: ${title}`);
    assert(matches[0].quellen.includes(source), `${date}: ${source}`);
  }
  assert.equal(audit.monatslisten.length, 12);
  assert.equal(audit.monatsquellen.length, 24);
});

test('known moving days and nonannual observances are not assigned fixed dates', () => {
  const titles = calendar.tage.flatMap(day => day.ereignisse.map(event => event.titel));
  const moving = /Safer Internet|Welt-Lepra|Ada-Lovelace|Welttag der Philosophie|Welt-Ei-Tag|Black Friday|seltenen (Krankheiten|Erkrankungen)|Programmierer|Weltstatistiktag/i;
  assert.deepEqual(titles.filter(title => moving.test(title)), []);
});

test('classical fixed holidays are present exactly once, with explanations and sources', () => {
  for (const [date, title] of [['01-01', 'Neujahr'], ['01-06', 'Heilige Drei Könige – Epiphanias'], ['05-01', 'Tag der Arbeit'], ['08-15', 'Mariä Himmelfahrt'], ['10-03', 'Tag der Deutschen Einheit'], ['10-31', 'Reformationstag'], ['10-31', 'Halloween'], ['11-01', 'Allerheiligen'], ['11-02', 'Allerseelen'], ['11-11', 'Martinstag'], ['12-06', 'Nikolaustag'], ['12-24', 'Heiligabend'], ['12-25', 'Weihnachten – 1. Weihnachtsfeiertag'], ['12-26', '2. Weihnachtsfeiertag – Stephanstag'], ['12-31', 'Silvester']]) {
    const matches = calendar.tage.find(day => day.datum === date).ereignisse.filter(event => event.titel === title);
    assert.equal(matches.length, 1, title);
    assert(matches[0].beschreibung.length > 30, title);
    assert(matches[0].quellen.length > 0, title);
  }
  assert(!calendar.tage.some(day => day.ereignisse.some(event => /Ostersonntag|Chinesisches Neujahr/.test(event.titel))));
});

test('Easter and related holidays follow known dates instead of fixed month-day keys', () => {
  for (const [year, easter] of [[2024, '03-31'], [2025, '04-20'], [2026, '04-05'], [2027, '03-28'], [2038, '04-25']]) {
    const events = holidaysForYear(year);
    assert(events.get(easter).some(event => event.titel === 'Ostersonntag'), String(year));
    assert.equal([...events.values()].flat().filter(event => event.titel === 'Ostersonntag').length, 1);
  }
  const events = holidaysForYear(2026);
  for (const [date, title] of [['02-16', 'Rosenmontag'], ['02-18', 'Aschermittwoch'], ['04-03', 'Karfreitag'], ['04-06', 'Ostermontag'], ['05-14', 'Christi Himmelfahrt'], ['05-24', 'Pfingstsonntag'], ['05-25', 'Pfingstmontag'], ['06-04', 'Fronleichnam']]) {
    assert(events.get(date).some(event => event.titel === title), title);
  }
});

test('Chinese New Year follows known Chinese-calendar dates and the lantern festival follows 14 days later', () => {
  for (const [year, newYear] of [[2024, '02-10'], [2025, '01-29'], [2026, '02-17'], [2027, '02-07']]) {
    const events = holidaysForYear(year);
    assert(events.get(newYear).some(event => event.titel.startsWith('Chinesisches Neujahr')), String(year));
    assert.equal([...events.values()].flat().filter(event => event.titel.startsWith('Chinesisches Neujahr')).length, 1);
  }
  assert(holidaysForYear(2026).get('03-03').some(event => event.titel === 'Chinesisches Laternenfest'));
});

test('Advent, harvest and remembrance holidays use their weekday rules', () => {
  const events = holidaysForYear(2026);
  for (const [date, title] of [['10-04', 'Erntedankfest'], ['11-18', 'Buß- und Bettag'], ['11-22', 'Totensonntag'], ['11-29', '1. Advent'], ['12-06', '2. Advent'], ['12-13', '3. Advent'], ['12-20', '4. Advent']]) {
    assert(events.get(date).some(event => event.titel === title), title);
  }
  for (const [date, title] of [['12-03', '1. Advent'], ['12-24', '4. Advent']]) {
    assert(holidaysForYear(2023).get(date).some(event => event.titel === title), title);
  }
});

test('moving holiday calculations support the full calendar range without timezone-sensitive keys', () => {
  for (const year of [1, 99, 2000, 2100, 2222, 9999]) {
    const events = holidaysForYear(year);
    const titles = [...events.values()].flat().map(event => event.titel);
    assert.equal(titles.length, 21);
    assert.equal(new Set(titles).size, titles.length);
    for (const [date, entries] of events) {
      assert(calendar.tage.some(day => day.datum === date), date);
      for (const event of entries) {
        assert(event.beschreibung && event.geltungsbereich && event.einordnung);
        assert.equal(new URL(event.quellen[0]).protocol, 'https:');
      }
    }
  }
  for (const year of [0, 10000, 2026.5, NaN]) assert.throws(() => holidaysForYear(year), RangeError);
});

test('iCalendar contains all holidays as unique all-day series without sources or alarms', () => {
  const output = buildCalendar({ stamp: new Date('2026-10-08T00:00:00Z') });
  const parsed = new ICAL.Component(ICAL.parse(output));
  const events = parsed.getAllSubcomponents('vevent');
  assert.equal(events.length, calendar.metadaten.anzahl_ereignisse + 21);
  assert.equal(new Set(events.map(event => event.getFirstPropertyValue('uid'))).size, events.length);
  assert.equal(parsed.getFirstPropertyValue('version'), '2.0');
  for (const event of events) {
    assert(event.getFirstPropertyValue('dtstart').isDate);
    assert(event.getFirstPropertyValue('dtend').isDate);
    assert(event.getFirstPropertyValue('description').length > 30);
    assert.equal(event.getFirstPropertyValue('transp'), 'TRANSPARENT');
    assert.equal(event.getAllSubcomponents('valarm').length, 0);
    assert.equal(event.getFirstPropertyValue('url'), null);
    assert(!/https?:\/\/|Quelle/.test(event.getFirstPropertyValue('description')));
  }
  assert(output.endsWith('\r\n'));
  assert(!/(?<!\r)\n/.test(output));
  for (const line of output.split('\r\n')) assert(Buffer.byteLength(line, 'utf8') <= 75);
});

test('iCalendar fixed dates recur indefinitely and leap-day dates skip ordinary years', () => {
  const parsed = new ICAL.Component(ICAL.parse(buildCalendar()));
  const events = parsed.getAllSubcomponents('vevent');
  const christmas = events.find(event => event.getFirstPropertyValue('summary') === 'Weihnachten – 1. Weihnachtsfeiertag');
  assert.equal(christmas.getFirstPropertyValue('dtstart').toString(), '2026-12-25');
  assert.equal(christmas.getFirstPropertyValue('dtend').toString(), '2026-12-26');
  assert.equal(christmas.getFirstPropertyValue('rrule').toString(), 'FREQ=YEARLY;BYMONTH=12;BYMONTHDAY=25');
  const leapDay = events.find(event => event.getFirstPropertyValue('dtstart').toString() === '2028-02-29');
  const iterator = new ICAL.Event(leapDay).iterator();
  let occurrence;
  const years = [];
  while ((occurrence = iterator.next()) && occurrence.year <= 2224) years.push(occurrence.year);
  assert(years.includes(2096));
  assert(!years.includes(2100));
  assert(!years.includes(2222));
  assert(years.includes(2224));
});

test('iCalendar moving series recur on their calculated dates through 2299 including 2222', () => {
  const parsed = new ICAL.Component(ICAL.parse(buildCalendar()));
  const moving = parsed.getAllSubcomponents('vevent').filter(event => event.hasProperty('rdate'));
  assert.equal(moving.length, 21);
  for (const event of moving) {
    assert(!event.hasProperty('rrule'));
    const dates = event.getFirstProperty('rdate').getValues();
    assert.equal(dates.length, 274);
    assert.equal(dates.at(-1).year, 2299);
    const date = dates.find(date => date.year === 2222);
    const key = `${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`;
    assert(holidaysForYear(2222).get(key).some(holiday => holiday.titel === event.getFirstPropertyValue('summary')));
  }
  const chinese = moving.find(event => event.getFirstPropertyValue('summary').startsWith('Chinesisches Neujahr'));
  assert.equal(chinese.getFirstPropertyValue('dtstart').toString(), '2026-02-17');
  const iterator = new ICAL.Event(chinese).iterator();
  assert.equal(iterator.next().toString(), '2026-02-17');
  assert.equal(iterator.next().toString(), '2027-02-07');
  const easter = moving.find(event => event.getFirstPropertyValue('summary') === 'Ostersonntag');
  assert.equal(easter.getFirstPropertyValue('dtstart').toString(), '2026-04-05');
  assert.equal(easter.getFirstProperty('rdate').getValues()[1].toString(), '2027-03-28');
});

test('iCalendar round-trips escaped descriptions and keeps UIDs stable across exports', () => {
  const event = { titel: 'Test; Komma, und \\', beschreibung: 'Grüße; Komma, Backslash \\ und\nneue Zeile '.repeat(8), einordnung: 'Test', geltungsbereich: 'überall' };
  const data = { tage: [{ datum: '01-01', ereignisse: [event] }] };
  const first = new ICAL.Component(ICAL.parse(buildCalendar({ data, startYear: 2026, endYear: 2027 })));
  const next = new ICAL.Component(ICAL.parse(buildCalendar({ data, startYear: 2027, endYear: 2028 })));
  const exported = first.getAllSubcomponents('vevent')[0];
  assert.equal(exported.getFirstPropertyValue('summary'), event.titel);
  assert.equal(exported.getFirstPropertyValue('description'), `${event.beschreibung}\n\nTest · überall`);
  assert.deepEqual(first.getAllSubcomponents('vevent').map(event => event.getFirstPropertyValue('uid')).sort(), next.getAllSubcomponents('vevent').map(event => event.getFirstPropertyValue('uid')).sort());
  for (const options of [{ startYear: 0 }, { startYear: 2026.5 }, { endYear: 10000 }, { startYear: 2027, endYear: 2026 }]) {
    assert.throws(() => buildCalendar(options), RangeError);
  }
});