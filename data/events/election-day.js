import { ev } from './helpers.js';

/** Eventos fixos do dia 30 — manhã e tarde (não entram no pool aleatório) */
export const ELECTION_DAY_EVENTS = [
    ev('eleicao_abre_urnas', 'ABERTURA DAS URNAS',
        '6h da manhã. Urnas abertas. Jornalistas filmam filas. Um eleitor pergunta se você já votou em si mesmo.',
        [
            { lbl: 'DIZER QUE VOTO É SEGREDO', votes: 1, res: 'Resposta correta e sem graça.' },
            { lbl: 'MOSTRAR DEDO COM TINTA E PIADA', votes: 2, res: 'Foto simpática.' },
        ], { phase: ['election'], forcedDay: 30, once: true, npc: 'crowd' }),

    ev('eleicao_fila', 'FILA DO COLÉGIO',
        'Na fila, oferecem café, pastel e análise geopolítica. Repórter pede declaração de 10 segundos.',
        [
            { lbl: 'PASTEL E DEMOCRACIA', votes: 2, res: 'Clipe perfeito.' },
            { lbl: 'FALAR DE PESQUISA DE BOCA DE URNA', votes: 1, res: 'Técnico demais para fila.' },
            { lbl: 'ABRAÇAR ELEITORES (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'Calor humano (e suor).' },
        ], { phase: ['election'], forcedDay: 30, once: true, npc: 'crowd' }),

    ev('eleicao_cpi_ultima_hora', 'CPI DE ÚLTIMA HORA',
        'Com escândalo alto, oposição pede suspensão da eleição por duas horas. País em suspense. Apuração só é suspensa de fato se escândalo ≥ 90.',
        [
            { lbl: 'ACEITAR EXPLICAÇÕES RÁPIDAS', votes: -2, res: 'Perdeu manhã, ganhou sobrevivência.', scandal: -5 },
            { lbl: 'IGNORAR E IR ÀS URNAS', votes: 1, res: 'Audácia midiática.', scandal: 5 },
        ], { phase: ['election'], forcedDay: 30, once: true, requiresFlag: null, npc: 'journalist' }),

    ev('eleicao_ultima_decisao', 'ÚLTIMA DECISÃO',
        '14h. Pode gravar vídeo emocional, disparar SMS para base ou visitar colégio decisivo.',
        [
            { lbl: 'VÍDEO EMOCIONAL', votes: 2, res: 'Lágrimas em HD.', electionBonus: 2 },
            { lbl: 'SMS PARA BASE (FUND)', votes: 1, res: 'Spam patriótico.', fund: -1, electionBonus: 1 },
            { lbl: 'COLÉGIO DECISIVO (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 3, res: 'Presença física conta.', electionBonus: 3 },
        ], { phase: ['election'], forcedDay: 30, once: true, npc: 'crowd' }),

    ev('eleicao_comicio_final', 'COMÍCIO FINAL',
        'Praça lotada. Helicópteros. Você esqueceu o texto no hotel.',
        [
            { lbl: 'IMPROVISAR (CAR > 4)', req: { s: 'CARISMA', v: 4 }, votes: 4, res: 'História política.', electionBonus: 3 },
            { lbl: 'DISCURSO TÉCNICO (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 3, res: 'Indecisos convencidos.', electionBonus: 2 },
            { lbl: 'LER CARDÁPIO DO HOTEL', votes: 2, res: 'Lasanha aplaudida.', electionBonus: 1 },
        ], { phase: ['election'], forcedDay: 30, once: true, npc: 'crowd' }),
];

/** Micro-eventos durante apuração */
export const ELECTION_MICRO_EVENTS = [
    {
        id: 'breaking_fraude',
        title: 'BREAKING: ACUSAÇÃO DE FRAUDE',
        text: 'Rival acusa fraude em seção do interior. Câmeras ao vivo no seu comitê.',
        opts: [
            { lbl: 'PEDIR TRANSPARÊNCIA TOTAL', votes: 0, apuracaoDelta: 1, res: 'Credibilidade subiu.' },
            { lbl: 'NEGAR COM AGRESSIVIDADE (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 0, apuracaoDelta: 2, res: 'Base energizada.' },
            { lbl: 'CONTRA-ATACAR RIVAL', votes: 0, apuracaoDelta: -1, res: 'Tom duvidoso.', scandal: 5 },
        ],
    },
    {
        id: 'breaking_exit_poll',
        title: 'BREAKING: BOCA DE URNA VAZOU',
        text: 'Pesquisa preliminar circula no Twitter antes da hora.',
        opts: [
            { lbl: 'COMEMORAR COM CAUTELA', votes: 0, apuracaoDelta: 1, res: 'Expectativa controlada.' },
            { lbl: 'DESCREDENCIAR PESQUISA (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 0, apuracaoDelta: 0, res: 'Prudência técnica.' },
        ],
    },
    {
        id: 'breaking_apagao',
        title: 'BREAKING: APAGÃO NO TSE',
        text: 'Luz cai no centro de apuração. Tela preta por 30 segundos que parecem horas.',
        opts: [
            { lbl: 'PIADA NO TWITTER', votes: 0, apuracaoDelta: 1, res: 'Tensão quebrada.' },
            { lbl: 'MOMENTO DE SILÊNCIO', votes: 0, apuracaoDelta: 0, res: 'Sério e memorável.' },
        ],
    },
];

export const RUNOFF_EVENTS = [
    ev('runoff_debate_final', 'SEGUNDO TURNO — DEBATE FINAL',
        'Só restam você e o finalista na TV. O país para. Três rodadas decidem o impulso final.',
        [],
        {
            phase: ['election'],
            forcedDay: 30,
            once: true,
            npc: 'opponent',
            vsRival: true,
            tags: ['debate'],
            debate: { themeId: 'runoff_final', scale: 'milestone' },
        }),

    ev('runoff_spoiler_votes', 'SEGUNDO TURNO — VOTO DO SPOILER',
        'Bolinha (o cão) desiste e “declara apoio” em rede nacional. Para quem será?',
        [
            { lbl: 'ABRAÇAR BOLINHA', votes: 0, res: 'Memes a favor.', runoffBonus: 3 },
            { lbl: 'RECUSAR APOIO CÃO', votes: 0, res: 'Coerência questionada.', runoffBonus: 0 },
            { lbl: 'OFERECER OSSO (FUND)', votes: 0, res: 'Apoio simbólico garantido.', fund: -1, runoffBonus: 2 },
        ], { phase: ['election'], forcedDay: 30, once: true, npc: 'opponent', opponentId: 'op_spoiler' }),
];

export function getElectionDayQueue(campaign) {
    const queue = [
        'eleicao_abre_urnas',
        'eleicao_fila',
    ];
    if (campaign.scandal >= 70) {
        queue.push('eleicao_cpi_ultima_hora');
    }
    queue.push('eleicao_ultima_decisao', 'eleicao_comicio_final');
    return queue;
}
