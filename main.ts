import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
const rows = readFileSync('/input/' + file, 'utf8').split('\n');
rows.length-=!rows.at(-1);
writeFileSync('/output/' + file.slice(0, -2) + 'out', rows.map((line) => [...line].reverse().join('') + '\n').join(''))