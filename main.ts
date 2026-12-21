import fs from 'node:fs';
process.umask(18);
const input = process.env.MAKEFUN_INPUT_DIR || '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const file = fs.readdirSync(input)[0];
const lines = fs.readFileSync(input + '/' + file, 'utf8').split('\n').slice(0, -1);
const key = (line) => line.split('\t')[1].replace(/\d+/g, (n) => n.padStart(99, '0'));
lines.sort((a, b) => (key(a) > key(b)) - (key(a) < key(b)));
fs.writeFileSync(output + '/' + file.slice(0, -2) + 'out', lines.join('\n') + '\n');
