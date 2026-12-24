import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
const path = readdirSync('/input')[0];
const rows = readFileSync('/input/' + path, 'utf8').split('\n');
if (!rows.at(-1)) rows.pop();
writeFileSync('/output/' + path.slice(0, -2) + 'out', rows.map((line) => [...line].reverse().join('') + '\n').join(''));
