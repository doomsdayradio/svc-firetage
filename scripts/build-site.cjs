'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist/firetage');
const html = fs.readFileSync(path.join(root, 'apps/index.html'), 'utf8');
const dataPath = 'content="../aktionstage.json"';
assert.equal(html.split(dataPath).length, 2, 'Genau ein relativer Datenpfad muss vorhanden sein.');
fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(path.join(output, 'index.html'), html.replace(dataPath, 'content="./aktionstage.json"'));
for (const [source, destination] of [
  ['aktionstage.json', 'aktionstage.json'],
  ['aktionstage.ics', 'aktionstage.ics'],
  ['apps/feiertage.js', 'feiertage.js'],
  ['apps/date-easter.LICENSE', 'date-easter.LICENSE']
]) {
  fs.copyFileSync(path.join(root, source), path.join(output, destination));
}
console.log('Statische Website erstellt: dist/firetage/');