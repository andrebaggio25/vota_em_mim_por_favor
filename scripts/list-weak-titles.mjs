/**
 * Lista eventos *-d cujo título parece genérico ou curto.
 * node scripts/list-weak-titles.mjs
 */
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const files = ['early-d.js', 'mid-d.js', 'late-d.js'];

for (const f of files) {
    const content = readFileSync(join(__dirname, '../data/events', f), 'utf8');
    const matches = [...content.matchAll(/ev\('(\w+_\d+)', '([^']+)'/g)];
    const weak = matches.filter((m) => /#\d|EC #|MD #|LD #/i.test(m[2]) || m[2].length < 12);
    console.log(f, 'total', matches.length, 'weak', weak.length);
    weak.slice(0, 5).forEach((m) => console.log(' ', m[1], m[2]));
}
