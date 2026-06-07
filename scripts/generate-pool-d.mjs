/**
 * Lotes satíricos early-d / mid-d / late-d (~85 cada) — meta 5 runs, ~15% tom sério.
 * Uso: node scripts/generate-pool-d.mjs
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

/** Títulos punchy fixos — pareados com hook pelo mesmo índice n */
const SATIRE_TITLES = [
    'MICROFONE ABERTO NO CHURRASCO',
    'PROMETEU PIX E ENTREGOU PDF',
    'DANCINHA PATRIOTA CORTADA',
    'GRÁFICO DE CABEÇA PARA BAIXO',
    'BOLINHA APROVA SEU PLANO',
    'CPI PEDE SENHA DO ZAP',
    'EMENDA VIRA EMOJI DE FOGUETE',
    'FACT-CHECK EM TEMPO REAL',
    'LIVE CAI, RIVAL BRILHA',
    'PASTA VAZIA VIROU METÁFORA',
    'MANIFESTANTE PEDE SELFIE',
    'INFLUENCER EXIGE FILTRO',
    'TORCIDA ERRA SEU NÚMERO',
    'DEEPFAKE DO SEU ABRAÇO',
    'WHATSAPP DA MÃE VAZOU',
    'PODCAST DE 4 HORAS',
    'ENQUETE ERRADA NO AR',
    'CARTOLA SORRI NO SEU TURN',
    'BRITO PROMETE PASTEL',
    'TREND ROUBA SUA FRASE',
    'MEME SEM CONTEXTO',
    'AGENDA MOSTRA "DORMIR"',
    'ASSESSOR CURTE RIVAL',
    'URNA TESTE APITA',
    'COMIC SANS NO OFÍCIO',
    'LIXEIRA AZUL EM ALTA',
    'CAPivara NA ENQUETE',
    'FOGUETE NO ORÇAMENTO',
    'IA ESCREVE DISCURSO',
    'ESTAGIÁRIO VIRou HERÓI',
];

const SERIOUS_TITLES = [
    'ENCHENTE ISOLA COMÍCIO',
    'ATAQUE A ESCOLA — POSICIONAMENTO',
    'FILA DE HOSPITAL AO VIVO',
    'APAGÃO NACIONAL — CRISE',
    'MORTE EM MANIFESTAÇÃO',
    'AUDITORIA SERIA NA CAIXA',
    'PEDIDO DE DESCULPAS OBRIGATÓRIO',
    'GREVE PARALISA CIDADE',
    'DENÚNCIA SEM MEME',
    'FAMÍLIA PEDE RESPOSTA',
    'DENGUE EM ALTA — DEBATE',
    'INCÊNDIO NO ENTORNO',
    'ACIDENTE NA ESTRADA',
];

function genBatch(exportName, prefix, phaseList, count) {
    const lines = [`import { ev } from './helpers.js';\n`, `export const ${exportName} = [`];
    const minDay = phaseList.includes('late') && !phaseList.includes('mid') && !phaseList.includes('early')
        ? 21
        : phaseList.includes('mid') && !phaseList.includes('early')
          ? 11
          : 1;

    for (let i = 1; i <= count; i++) {
        const n = i;
        const serious = n % 7 === 0;
        const topic = pick(TOPICS, n + prefix.length);
        const title = serious ? pick(SERIOUS_TITLES, n) : pick(SATIRE_TITLES, n);
        const hookFn = serious ? pick(HOOKS_SERIOUS, n) : pick(HOOKS_SATIRE, n);
        const hook = hookFn(topic);
        const pattern = pick(OPT_PATTERNS, n + 3);
        const optN = optCountFor(n);
        const opts = pattern.slice(0, optN);
        const id = `${prefix}_${n}`;
        const phase = phaseList.map((p) => `'${p}'`).join(', ');
        const diff = n % 11 === 0 || serious ? `, difficulty: 'hard'` : '';
        const vs = n % 5 === 0 ? `, vsRival: true, npc: 'opponent'` : serious ? `, npc: 'journalist'` : `, npc: 'crowd'`;
        const runtime = `, runtime: { layer: 'v1' }`;
        const topicMeta = `, topic: '${esc(topic)}'`;
        const lateOnly = phaseList.includes('late') && !phaseList.includes('early') && !phaseList.includes('mid');
        const eventMinDay = serious && lateOnly && minDay < 21
            ? 21
            : Math.min(29, minDay + (n % 4));

        lines.push(`    ev('${id}', '${esc(title)}',`);
        lines.push(`        '${esc(hook)}',`);
        lines.push('        [');
        writeOptLines(opts, lines);
        lines.push(`        ], { phase: [${phase}], minDay: ${eventMinDay}${tagsFor(n, serious)}${diff}${vs}${runtime}${topicMeta} }),`);
        lines.push('');
    }
    lines.push('];');
    lines.push('');
    return lines.join('\n');
}

const configs = [
    { file: 'early-d.js', export: 'EARLY_D_EVENTS', prefix: 'ed', phases: ['early', 'mid'] },
    { file: 'mid-d.js', export: 'MID_D_EVENTS', prefix: 'md', phases: ['mid', 'late'] },
    { file: 'late-d.js', export: 'LATE_D_EVENTS', prefix: 'ld', phases: ['late'] },
];

for (const c of configs) {
    writeFileSync(join(outDir, c.file), genBatch(c.export, c.prefix, c.phases, 85));
    console.log('Wrote', c.file);
}

console.log('Total +255 events');
