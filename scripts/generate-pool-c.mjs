/**
 * Gera lotes early-c / mid-c / late-c (~85 eventos cada).
 * Uso: node scripts/generate-pool-c.mjs
 */
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import {
    TOPICS,
    SATIRE_TITLE_TEMPLATES,
    SERIOUS_TITLE_TEMPLATES,
    HOOKS_SATIRE,
    HOOKS_SERIOUS,
    OPT_PATTERNS,
    pick,
    esc,
    optCountFor,
    tagsFor,
    writeOptLines,
} from './event-gen-shared.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '../data/events');

function genBatch(exportName, prefix, phaseList, count, startIdx) {
    const lines = [`import { ev } from './helpers.js';\n`, `export const ${exportName} = [`];
    const baseMinDay = phaseList.includes('late') && !phaseList.includes('early') && !phaseList.includes('mid')
        ? 21
        : phaseList.includes('mid') && !phaseList.includes('early')
          ? 11
          : 1;

    for (let i = 0; i < count; i++) {
        const n = startIdx + i;
        const serious = n % 9 === 0;
        const topic = pick(TOPICS, n + prefix.length);
        const titleFn = serious ? pick(SERIOUS_TITLE_TEMPLATES, n) : pick(SATIRE_TITLE_TEMPLATES, n);
        const title = titleFn(topic);
        const hookFn = serious ? pick(HOOKS_SERIOUS, n) : pick(HOOKS_SATIRE, n);
        const hook = hookFn(topic);
        const pattern = pick(OPT_PATTERNS, n);
        const optN = optCountFor(n);
        const opts = pattern.slice(0, optN);
        const id = `${prefix.replace('-', '_')}_${n}`;
        const phase = phaseList.map((p) => `'${p}'`).join(', ');
        const minDay = Math.min(29, baseMinDay + (n % 5));
        const diff = n % 11 === 0 || serious ? `, difficulty: 'hard'` : '';
        const vs = n % 5 === 0 ? `, vsRival: true, npc: 'opponent'` : serious ? `, npc: 'journalist'` : `, npc: 'crowd'`;
        const runtime = n % 4 === 0 ? `, runtime: { layer: 'v1' }` : '';
        const topicMeta = n % 3 === 0 ? `, topic: '${esc(topic)}'` : '';

        lines.push(`    ev('${id}', '${esc(title)}',`);
        lines.push(`        '${esc(hook)}',`);
        lines.push('        [');
        writeOptLines(opts, lines);
        lines.push(`        ], { phase: [${phase}], minDay: ${minDay}${tagsFor(n, serious)}${diff}${vs}${runtime}${topicMeta} }),`);
        lines.push('');
    }
    lines.push('];');
    lines.push('');
    return lines.join('\n');
}

const configs = [
    { file: 'early-c.js', export: 'EARLY_C_EVENTS', prefix: 'ec', phases: ['early', 'mid'], count: 85, start: 1 },
    { file: 'mid-c.js', export: 'MID_C_EVENTS', prefix: 'mc', phases: ['mid', 'late'], count: 85, start: 1 },
    { file: 'late-c.js', export: 'LATE_C_EVENTS', prefix: 'lc', phases: ['late'], count: 85, start: 1 },
];

for (const c of configs) {
    writeFileSync(join(outDir, c.file), genBatch(c.export, c.prefix, c.phases, c.count, c.start));
    console.log('Wrote', c.file, c.count, 'events');
}

console.log('Total new:', configs.reduce((s, c) => s + c.count, 0));
