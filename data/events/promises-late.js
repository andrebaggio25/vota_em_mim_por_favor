import { ev } from './helpers.js';

export const PROMISES_LATE_EVENTS = [
    ev('pl_cobranca_comicio', 'COMÍCIO — PLATEIA COBRA PROMESSAS',
        'Cartaz lista suas promessas da campanha. Microfone pede resposta.',
        [
            { lbl: 'CUMPRIR UMA NA HORA (FUND)', votes: 2, res: 'Simbólico e caro.', fund: -2, promises: -1 },
            { lbl: 'PEDIR MAIS 30 DIAS', votes: -3, res: 'Fraco.', promises: 1 },
            { lbl: 'HUMOR (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 1, res: 'Risada mista.' },
        ], { phase: ['late'], minDay: 22, minPromises: 4, tags: ['crisis'], npc: 'crowd' }),

    ev('pl_debate_promessas', 'DEBATE — LISTA DE PROMESSAS NA TELA',
        'Moderador projeta 8 promessas suas. Rival sorri.',
        [
            { lbl: 'PRIORIZAR 3 (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 3, res: 'Foco salvou.', promisesDebt: true },
            { lbl: 'NEGAR ALGUMAS', votes: -4, res: 'Tom incoerente.', scandal: 8, promisesDebt: true },
            { lbl: 'ATACAR RIVAL', votes: 1, res: 'Desvio.', vsRival: true, attackOpponent: 'op_establishment' },
        ], { phase: ['late'], minDay: 23, minPromises: 5, tags: ['debate_lore'], npc: 'opponent', vsRival: true }),

    ev('pl_live_promessas', 'LIVE — CHAT SÓ PEDE PROMESSA',
        'Comentários repetem "cadê o que prometeu". Você transpira no ring light.',
        [
            { lbl: 'LIVE DE 4H CUMPRINDO', votes: 2, res: 'Exaustão heroica.', fund: -1, promises: -2 },
            { lbl: 'BANIR PALAVRA PROMESSA', votes: -5, res: 'Meme de censura.', scandal: 10 },
            { lbl: 'MEME AUTOIRÔNICO', votes: 1, res: 'Gen Z dividida.', scandal: 3 },
        ], { phase: ['late'], minDay: 24, minPromises: 3, tags: ['media'], npc: 'journalist' }),

    ev('pl_cpi_promessas', 'CPI — PROMESSAS COMO PROVA',
        'Tom sério: comissão lê suas promessas em voz alta por 20 minutos.',
        [
            { lbl: 'ASSINAR CRONOGRAMA', votes: 2, res: 'Sério.', scandal: -3, promises: -1 },
            { lbl: 'DIZER QUE ERA METÁFORA', votes: -6, res: 'Desastre.', scandal: 12, promisesDebt: true },
            { lbl: 'PIADA ALIVIAR (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: -2, res: 'Tom inadequado.', scandal: 6 },
        ], { phase: ['late'], minDay: 25, minPromises: 6, tags: ['crisis'], difficulty: 'hard', npc: 'journalist' }),

    ev('pl_jornal_capa', 'CAPA: PROMETEU DEMAIS',
        'Revista estampa suas frases sem contexto. Banca de bancaço comenta.',
        [
            { lbl: 'ENTREVISTA DE 6H', votes: 1, res: 'Explicação infinita.' },
            { lbl: 'PROCESSAR REVISTA', votes: 0, res: 'Advogados.' },
            { lbl: 'ASSUMIR E RESUMIR (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: 3, res: 'Respeito.', scandal: -4, promises: -1 },
        ], { phase: ['late'], minDay: 22, minPromises: 4, tags: ['media'], npc: 'journalist' }),

    ev('pl_aliado_promete', 'ALIADO PROMETE EM SEU NOME DE NOVO',
        'Vice promete hospital em cada esquina. Você não autorizou.',
        [
            { lbl: 'RATIFICAR TUDO', votes: 2, res: 'Promessas dobram.', promises: 2 },
            { lbl: 'RENEGAR VICE', votes: -1, res: 'Caos interno.', scandal: 5 },
            { lbl: 'DEMITIR NA HORA', votes: -3, res: 'Disciplina dura.', fund: -1 },
        ], { phase: ['late'], minDay: 26, minPromises: 5, tags: ['media'], npc: 'journalist' }),

    ev('pl_calculadora', 'CALCULADORA DE PROMESSAS',
        'Economista ao vivo: custo das suas promessas = PIB de país fictício.',
        [
            { lbl: 'MOSTRAR PLANILHA (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 4, res: 'Técnico.', promisesDebt: true },
            { lbl: 'CULPAR ECONOMISTA', votes: -3, res: 'Clássico.', scandal: 5 },
            { lbl: 'PROMETER MAIS', votes: -4, res: 'Piada triste.', promises: 1, scandal: 6 },
        ], { phase: ['late'], minDay: 27, minPromises: 5, tags: ['economy'], npc: 'journalist' }),

    ev('pl_final_promessas', 'RETa FINAL — COBRANÇA TOTAL',
        'Debate final vira leitura de promessas. Tom sério + sátira no chat.',
        [
            { lbl: 'PACOTE REALISTA', votes: 3, res: 'Indecisos convencidos.', promises: -2, fund: -2 },
            { lbl: 'FOGUEIRA DE NOTAS', votes: -5, res: 'Simbolismo extremo.', scandal: 8 },
            { lbl: 'BLAME RIVALS', votes: 0, res: 'Desvio.', vsRival: true, opponentGain: { op_populist: 2 } },
        ], { phase: ['late'], minDay: 28, minPromises: 7, tags: ['debate_lore'], difficulty: 'hard', npc: 'opponent' }),
];
