const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const ICAL = require('ical.js');
const calendarData = require('../aktionstage.json');
const { holidaysForYear } = require('../apps/feiertage.cjs');

function makeDate(year, month, day) {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  date.setUTCHours(0, 0, 0, 0);
  return date;
}

function calendarDate(date) {
  return ICAL.Time.fromDateString(date.toISOString().slice(0, 10));
}

function buildCalendar({ startYear = 2026, endYear = 2299, stamp = new Date(), data = calendarData } = {}) {
  if (!Number.isInteger(startYear) || !Number.isInteger(endYear) || startYear < 1 || startYear > 9996 || endYear < startYear || endYear > 9999) {
    throw new RangeError('Ungültiger Jahresbereich: Start 1–9996, Ende bis 9999, Ende nicht vor Start.');
  }
  const calendar = new ICAL.Component('vcalendar');
  calendar.addPropertyWithValue('version', '2.0');
  calendar.addPropertyWithValue('prodid', '-//svc-firetage//Aktionstage und Feiertage//DE');
  calendar.addPropertyWithValue('calscale', 'GREGORIAN');
  calendar.addPropertyWithValue('method', 'PUBLISH');
  calendar.addPropertyWithValue('x-wr-calname', 'Aktionstage und Feiertage');
  calendar.addPropertyWithValue('x-wr-caldesc', `Feste Termine jährlich ohne Enddatum; bewegliche Feste mit vorberechneten Jahresdaten ${startYear}–${endYear}. Ganztägig, ohne Quellenangaben.`);

  const addEvent = (event, date, identity) => {
    const component = new ICAL.Component('vevent');
    const uid = createHash('sha256').update(identity.normalize('NFC')).digest('hex');
    component.addPropertyWithValue('uid', `${uid}@svc-firetage`);
    component.addPropertyWithValue('dtstamp', ICAL.Time.fromJSDate(stamp, true));
    component.addPropertyWithValue('dtstart', calendarDate(date));
    component.addPropertyWithValue('dtend', calendarDate(makeDate(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate() + 1)));
    component.addPropertyWithValue('summary', event.titel);
    component.addPropertyWithValue('description', `${event.beschreibung}\n\n${event.einordnung} · ${event.geltungsbereich}`);
    component.addPropertyWithValue('transp', 'TRANSPARENT');
    calendar.addSubcomponent(component);
    return component;
  };

  for (const day of data.tage) {
    const [month, dateDay] = day.datum.split('-').map(Number);
    let firstYear = startYear;
    while (makeDate(firstYear, month, dateDay).getUTCMonth() + 1 !== month) firstYear++;
    for (const event of day.ereignisse) {
      const component = addEvent(event, makeDate(firstYear, month, dateDay), `fixed:${day.datum}:${event.titel}`);
      component.addPropertyWithValue('rrule', ICAL.Recur.fromString(`FREQ=YEARLY;BYMONTH=${month};BYMONTHDAY=${dateDay}`));
    }
  }

  const moving = new Map();
  for (let year = startYear; year <= endYear; year++) {
    for (const [day, events] of holidaysForYear(year)) {
      const [month, dateDay] = day.split('-').map(Number);
      for (const event of events) {
        const series = moving.get(event.titel) || { event, dates: [] };
        series.dates.push(makeDate(year, month, dateDay));
        moving.set(event.titel, series);
      }
    }
  }
  for (const { event, dates } of moving.values()) {
    const description = `${event.beschreibung}\n\nJährliche Terminserie mit wechselndem Datum, vorberechnet für ${startYear}–${endYear}. Nach ${endYear} muss der Export erweitert werden.`;
    const component = addEvent({ ...event, beschreibung: description }, dates[0], `moving:${event.titel}`);
    const recurrence = new ICAL.Property('rdate');
    recurrence.setValues(dates.map(calendarDate));
    component.addProperty(recurrence);
  }
  const previousFoldLength = ICAL.foldLength;
  ICAL.foldLength = 74;
  try {
    return calendar.toString() + '\r\n';
  } finally {
    ICAL.foldLength = previousFoldLength;
  }
}

if (require.main === module) {
  const startYear = process.argv[2] === undefined ? 2026 : Number(process.argv[2]);
  const endYear = process.argv[3] === undefined ? 2299 : Number(process.argv[3]);
  const content = buildCalendar({ startYear, endYear });
  const target = path.join(__dirname, '..', 'aktionstage.ics');
  fs.writeFileSync(target, content, 'utf8');
  const count = new ICAL.Component(ICAL.parse(content)).getAllSubcomponents('vevent').length;
  console.log(`aktionstage.ics: ${count} Ganztagsserien; feste Termine jährlich unbegrenzt, bewegliche Termine ${startYear}–${endYear}.`);
}

module.exports = { buildCalendar };