const { gregorianEaster } = require('date-easter');
const { doomsdayForEvent } = require('./doomsday.cjs');

const chineseCalendar = new Intl.DateTimeFormat('en-u-ca-chinese', {
  timeZone: 'Asia/Shanghai', month: 'numeric', day: 'numeric'
});

function makeDate(year, month, day) {
  const date = new Date(0);
  date.setUTCFullYear(year, month, day);
  date.setUTCHours(12, 0, 0, 0);
  return date;
}

function holidaysForYear(year) {
  if (!Number.isInteger(year) || year < 1 || year > 9999) throw new RangeError('Ungültiges Kalenderjahr');
  const events = new Map();
  const add = (date, title, description, scope, article, classification = 'Religiöses Fest / Brauchtum') => {
    if (date.getUTCFullYear() !== year) return;
    const key = `${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
    const entries = events.get(key) || [];
    const event = {
      titel: title, beschreibung: description, einordnung: classification,
      geltungsbereich: scope, quellen: [`https://de.wikipedia.org/wiki/${article}`]
    };
    entries.push({ ...event, doomsday: doomsdayForEvent(event) });
    events.set(key, entries);
  };
  const easter = gregorianEaster(year);
  const western = 'Christliche Tradition (westlicher Kalender)';
  const easterEvents = [
    [-48, 'Rosenmontag', 'Höhepunkt vieler Karnevalsfeiern mit Umzügen und Kostümen. Liegt 48 Tage vor Ostersonntag und ist in Deutschland kein allgemeiner gesetzlicher Feiertag.', 'Karnevalsregionen, insbesondere Deutschland', 'Rosenmontag'],
    [-47, 'Fastnachtsdienstag', 'Letzter Tag der Fastnacht vor Beginn der christlichen Fastenzeit, regional auch Faschingsdienstag genannt.', 'Karnevalsregionen', 'Fastnachtsdienstag'],
    [-46, 'Aschermittwoch', 'Beginnt die christliche Fastenzeit vor Ostern. Das Aschenkreuz erinnert an Vergänglichkeit und Umkehr.', western, 'Aschermittwoch'],
    [-7, 'Palmsonntag', 'Erinnert an den Einzug Jesu in Jerusalem und eröffnet die Karwoche vor Ostern.', western, 'Palmsonntag'],
    [-3, 'Gründonnerstag', 'Erinnert an das letzte Abendmahl Jesu mit seinen Jüngern am Vorabend seiner Kreuzigung.', western, 'Gr%C3%BCndonnerstag'],
    [-2, 'Karfreitag', 'Christlicher Gedenktag an die Kreuzigung und den Tod Jesu. In Deutschland ein bundesweiter gesetzlicher Feiertag.', western, 'Karfreitag'],
    [0, 'Ostersonntag', 'Christinnen und Christen feiern die Auferstehung Jesu. Das Datum folgt dem westlichen kirchlichen Osterkalender und wechselt jährlich zwischen dem 22. März und 25. April.', western, 'Ostern'],
    [1, 'Ostermontag', 'Zweiter Festtag des Osterfestes, das die Auferstehung Jesu feiert. In Deutschland ein bundesweiter gesetzlicher Feiertag.', western, 'Ostermontag'],
    [39, 'Christi Himmelfahrt', 'Feiert nach christlichem Glauben die Aufnahme Jesu in den Himmel, 39 Tage nach Ostersonntag. In Deutschland zugleich traditioneller Vatertag und gesetzlicher Feiertag.', western, 'Christi_Himmelfahrt'],
    [49, 'Pfingstsonntag', 'Feiert die Sendung des Heiligen Geistes an die Jünger Jesu. Pfingsten gilt als Fest der Entstehung der Kirche und liegt sieben Wochen nach Ostern.', western, 'Pfingsten'],
    [50, 'Pfingstmontag', 'Zweiter Festtag von Pfingsten, dem christlichen Fest des Heiligen Geistes. In Deutschland ein bundesweiter gesetzlicher Feiertag.', western, 'Pfingstmontag'],
    [60, 'Fronleichnam', 'Katholisches Fest der Gegenwart Christi in der Eucharistie, häufig mit Prozessionen. Liegt 60 Tage nach Ostern und ist nur in einigen deutschen Regionen gesetzlicher Feiertag.', 'Katholische Kirche (westlicher Kalender)', 'Fronleichnam']
  ];
  for (const [offset, title, description, scope, article] of easterEvents) {
    add(makeDate(year, easter.month - 1, easter.day + offset), title, description, scope, article);
  }

  const october = makeDate(year, 9, 1);
  add(makeDate(year, 9, 1 + (7 - october.getUTCDay()) % 7), 'Erntedankfest',
    'Dank für die Ernte und die Versorgung mit Lebensmitteln. Hier gilt die verbreitete deutsche Tradition des ersten Sonntags im Oktober; Gemeinden können andere Termine wählen.',
    'Deutschland (verbreiteter kirchlicher Termin)', 'Erntedankfest');
  const november = makeDate(year, 10, 22);
  add(makeDate(year, 10, 22 - (november.getUTCDay() + 4) % 7), 'Buß- und Bettag',
    'Evangelischer Tag der Besinnung, Umkehr und des Gebets am Mittwoch vor dem 23. November. In Sachsen gesetzlicher Feiertag.',
    'Evangelische Kirchen / Deutschland', 'Bu%C3%9F-_und_Bettag');
  const christmasEve = makeDate(year, 11, 24);
  const firstAdvent = 24 - christmasEve.getUTCDay() - 21;
  add(makeDate(year, 11, firstAdvent - 7), 'Totensonntag',
    'Evangelischer Gedenktag für die Verstorbenen, auch Ewigkeitssonntag genannt. Er ist der Sonntag vor dem ersten Advent.',
    'Evangelische Kirchen / Deutschland', 'Totensonntag');
  for (let week = 0; week < 4; week++) {
    add(makeDate(year, 11, firstAdvent + week * 7), `${week + 1}. Advent`,
      'Die Adventszeit bereitet auf Weihnachten vor. An den vier Sonntagen vor dem Fest werden traditionell nacheinander die Kerzen des Adventskranzes entzündet.',
      western, 'Advent');
  }

  for (let offset = 0; offset < 31; offset++) {
    const date = makeDate(year, 0, 21 + offset);
    const parts = chineseCalendar.formatToParts(date);
    if (parts.find(part => part.type === 'month')?.value !== '1' || parts.find(part => part.type === 'day')?.value !== '1') continue;
    add(date, 'Chinesisches Neujahr – Frühlingsfest',
      'Beginn des neuen Jahres im chinesischen Mond-Sonnen-Kalender. Familien kommen zusammen, erinnern an ihre Vorfahren und verschenken oft rote Umschläge. Der Termin wechselt jährlich; ähnliche Neujahrsfeste anderer Kulturen haben eigene Traditionen.',
      'China und chinesische Gemeinschaften weltweit', 'Chinesisches_Neujahrsfest', 'Kulturelles Fest');
    add(makeDate(year, date.getUTCMonth(), date.getUTCDate() + 14), 'Chinesisches Laternenfest',
      'Am 15. Tag des ersten chinesischen Mondmonats schließen Laternen, Rätsel und süße Reisbällchen traditionell die Neujahrsfeiern ab.',
      'China und chinesische Gemeinschaften weltweit', 'Laternenfest', 'Kulturelles Fest');
    break;
  }
  return events;
}

module.exports = { holidaysForYear };