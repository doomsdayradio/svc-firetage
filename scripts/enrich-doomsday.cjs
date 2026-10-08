'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const { SOURCES, doomsdayForEvent, selectionForEvent } = require('../apps/doomsday.cjs');

function withoutDoomsday(data) {
  return {
    ...data,
    tage: data.tage.map(day => ({ ...day, ereignisse: day.ereignisse.map(event => {
      const { doomsday, ...original } = event;
      return original;
    }) }))
  };
}

function enrich(data) {
  return { ...data, tage: data.tage.map(day => ({ ...day, ereignisse: day.ereignisse.map(event => ({ ...event, doomsday: doomsdayForEvent(event) })) })) };
}

function validate(original, enriched, workspace) {
  assert.deepStrictEqual(withoutDoomsday(enriched), withoutDoomsday(original), 'Sachfelder, Metadaten, Datumswerte und Reihenfolge müssen erhalten bleiben.');
  const events = enriched.tage.flatMap(day => day.ereignisse);
  assert.equal(events.length, 907);
  assert.equal(enriched.tage.length, 366);
  assert.deepStrictEqual(enrich(enriched), enriched, 'Anreicherung muss idempotent sein.');
  const fields = ['relevanz', 'moderation', 'hoererfrage', 'ueberleitung', 'redaktionshinweis'];
  for (const event of events) {
    assert.deepStrictEqual(Object.keys(event.doomsday), [...fields, 'lore_bezug']);
    for (const field of fields) assert.equal(typeof event.doomsday[field], 'string');
    for (const field of fields) assert.ok(event.doomsday[field].trim());
    assert.ok(event.doomsday.moderation.includes(event.titel));
    assert.ok(Array.isArray(event.doomsday.lore_bezug) && event.doomsday.lore_bezug.length > 0);
    for (const source of event.doomsday.lore_bezug) {
      assert.ok(Object.values(SOURCES).includes(source));
      assert.ok(fs.existsSync(path.join(workspace, source)), `Lore-Quelle fehlt: ${source}`);
    }
  }
  return events;
}

function main() {
  const args = process.argv.slice(2);
  if (args.some(argument => !['--check', '--audit'].includes(argument))) throw new Error('Erlaubte Optionen: --check, --audit');
  const target = path.resolve(__dirname, '../aktionstage.json');
  const originalBytes = fs.readFileSync(target, 'utf8');
  const original = JSON.parse(originalBytes);
  const enriched = enrich(original);
  const events = validate(original, enriched, path.resolve(__dirname, '../..'));
  const output = `${JSON.stringify(enriched, null, 2)}\n`;
  if (args.includes('--check')) assert.deepStrictEqual(original, enriched, 'JSON muss mit dem Generator übereinstimmen.');
  else if (originalBytes !== output) fs.writeFileSync(target, output, 'utf8');
  if (args.includes('--audit')) {
    const counts = {};
    for (const day of enriched.tage) for (const event of day.ereignisse) {
      const selection = selectionForEvent(event);
      counts[selection.profil] = (counts[selection.profil] || 0) + 1;
      console.log(JSON.stringify({ datum: day.datum, titel: event.titel, ...selection }));
    }
    console.log(JSON.stringify({ profile: counts }));
  }
  console.log(`${events.length} Ereignisse / ${enriched.tage.length} Tage geprüft; Sachfelder unverändert, Schema und Idempotenz gültig.`);
}

module.exports = { doomsdayForEvent, selectionForEvent };
if (require.main === module) main();