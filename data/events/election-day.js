import { ev } from './helpers.js';

const ELECTION_START_ANCHORS = ['eleicao_abre_urnas', 'eleicao_fila'];
const ELECTION_END_ANCHORS = ['eleicao_ultima_decisao', 'eleicao_comicio_final'];

/** Eventos fixos do dia 30 — manhã e tarde */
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
        ], { phase: ['election'], forcedDay: 30, once: true, npc: 'journalist' }),

    ev('eleicao_urna_pisca', 'URNA QUE PISCA',
        'Em uma seção do centro, a urna pisca em ritmo de samba. Ninguém sabe se é bug, homenagem ou interferência.',
        [
            { lbl: 'GRAVAR REEL ENGRAÇADO', votes: 1, res: 'Viraliza antes da explicação técnica.' },
            { lbl: 'PEDIR AUDITORIA IMEDIATA', votes: 0, res: 'Seriedade aparente.', scandal: -2 },
            { lbl: 'IGNORAR — É SÓ LED', votes: 2, res: 'O país aceita o mistério.' },
        ], { phase: ['election'], forcedDay: 30, once: true, electionOptional: true, npc: 'journalist' }),

    ev('eleicao_dataholle_recalcula', 'DATAHOLLE RECALCULANDO',
        'O painel oficial pisca "RECALCULANDO..." por sete minutos. Nenhum número muda. Todos fingem entender.',
        [
            { lbl: 'EXPLICAR COM GRÁFICO FALSO', votes: 1, res: 'Autoridade performática.', scandal: 2 },
            { lbl: 'DIZER QUE É NORMAL', votes: 0, res: 'Calma forçada.' },
            { lbl: 'ACUSAR MANIPULAÇÃO (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'Narrativa de conspiração útil.', scandal: 4 },
        ], { phase: ['election'], forcedDay: 30, once: true, electionOptional: true, npc: 'journalist' }),

    ev('eleicao_mensagem_anonima', 'MENSAGEM ANÔNIMA',
        'Seu comitê recebe envelope sem remetente: "Eu sei onde você estava às 3h14." A letra é de máquina de escrever.',
        [
            { lbl: 'QUEIMAR ENVELOPE NA FRENTE DA IMPRENSA', votes: 1, res: 'Dramático e suspeito.', scandal: 3 },
            { lbl: 'LER EM VOZ ALTA', votes: -1, res: 'Mistério vira piada.', scandal: 1 },
            { lbl: 'IGNORAR — PROVAVEL SPAM', votes: 0, res: 'Ninguém confirma se era real.' },
        ], { phase: ['election'], forcedDay: 30, once: true, electionOptional: true, npc: 'journalist' }),

    ev('eleicao_bolinha_estudio', 'BOLINHA NO ESTÚDIO',
        'Bolinha (o cão) invade transmissão ao vivo, lambe lente e senta na cadeira do âncora. Plateia aplaude sem contexto.',
        [
            { lbl: 'DECLARAR APOIO MÚTUO', votes: 2, res: 'Meme nacional instantâneo.', electionBonus: 1 },
            { lbl: 'PEDIR SEGURANÇA', votes: 0, res: 'Seriedade recuperada.', scandal: 2 },
            { lbl: 'DEIXAR BOLINHA APRESENTAR', votes: 1, res: 'Audiência recorde.', scandal: 3 },
        ], { phase: ['election'], forcedDay: 30, once: true, electionOptional: true, npc: 'opponent', opponentId: 'op_spoiler' }),

    ev('eleicao_foto_prova', 'FOTO "PROVA" DUVIDOSA',
        'Eleitor mostra print borrado: "Você prometeu metrô em 2019." A data do print é de ontem.',
        [
            { lbl: 'PEDIR PERÍCIA DIGITAL', votes: 0, res: 'Burocracia salva.', scandal: -1 },
            { lbl: 'RIR E SEGUIR', votes: 1, res: 'Clima leve na fila.' },
            { lbl: 'CONTRA-ATACAR COM DOSSIÊ (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 2, res: 'Guerra de prints.', scandal: 5 },
        ], { phase: ['election'], forcedDay: 30, once: true, electionOptional: true, npc: 'crowd' }),

    ev('eleicao_apagao_bairro', 'APAGÃO NO BAIRRO DECISIVO',
        'Luz cai em três quarteirões onde a disputa está em 0,3 ponto. Gerador falha. Fila continua no escuro.',
        [
            { lbl: 'ACENDER CELULAR E DISCURSAR', votes: 2, res: 'Improviso heroico.', electionBonus: 1 },
            { lbl: 'MANDAR GERADOR DO COMITÊ (FUND)', votes: 1, res: 'Logística salva o dia.', fund: -2 },
            { lbl: 'CULPAR RIVAL', votes: 0, res: 'Teoria sem prova.', scandal: 4 },
        ], { phase: ['election'], forcedDay: 30, once: true, electionOptional: true, npc: 'crowd' }),

    ev('eleicao_promessas_cobranca', 'COBRANÇA DE PROMESSAS',
        'Grupo de eleitores leva cartaz com cada promessa que você fez. Um deles trouxe planilha impressa.',
        [
            { lbl: 'PEDIR PRAZO DE 100 DIAS', votes: 0, res: 'Empurra problema.', promises: 0 },
            { lbl: 'ASSUMIR E CHORAR', votes: 1, res: 'Emocional funciona.', scandal: 2 },
            { lbl: 'NEGAR TUDO (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 2, res: 'Audácia total.', scandal: 6 },
        ], { phase: ['election'], forcedDay: 30, once: true, electionOptional: true, minPromises: 3, npc: 'crowd' }),

    ev('eleicao_manchete_escandalo', 'MANCHETE AMBÍGUA',
        'Jornal estampa "CANDIDATO NO CENTRO DO ESCÂNDALO" sem dizer qual. Você não sabe se é sobre você.',
        [
            { lbl: 'SOLICITAR RETRAÇÃO', votes: -1, res: 'Parece culpado.', scandal: 2 },
            { lbl: 'FAZER PIADA NO INSTAGRAM', votes: 1, res: 'Desarma tensão.' },
            { lbl: 'CONFIRMAR SEM DETALHES', votes: 0, res: 'Caos informativo.', scandal: 5 },
        ], { phase: ['election'], forcedDay: 30, once: true, electionOptional: true, minScandal: 40, npc: 'journalist' }),

    ev('eleicao_whatsapp_vazou', 'GRUPO DE WHATSAPP VAZOU',
        'Print de conversa interna do seu comitê circula: "Se perder, culpa a urna." Autoria não confirmada.',
        [
            { lbl: 'DIZER QUE É MONTAGEM', votes: 0, res: 'Versão oficial.', scandal: 3 },
            { lbl: 'PROMETER TRANSPARÊNCIA', votes: 1, res: 'Credibilidade parcial.', scandal: -2 },
            { lbl: 'EXPULSAR RESPONSÁVEL (FUND)', votes: -1, res: 'Sacrifício rápido.', fund: -1, scandal: -3 },
        ], { phase: ['election'], forcedDay: 30, once: true, electionOptional: true, npc: 'journalist' }),

    ev('eleicao_urna_fantasma', 'SEÇÃO FANTASMA',
        'Uma seção eleitoral aparece com 0 votos até meio-dia. Depois salta para 4.000 sem explicação clara.',
        [
            { lbl: 'PEDIR AUDITORIA', votes: 0, res: 'Procedimento lento.' },
            { lbl: 'COMENTAR EM TOM DE MEME', votes: 2, res: 'País ri de nervoso.' },
            { lbl: 'ACUSAR FRAUDE DO RIVAL', votes: 1, res: 'Tom agressivo.', scandal: 4 },
        ], { phase: ['election'], forcedDay: 30, once: true, electionOptional: true, npc: 'journalist' }),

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
    {
        id: 'breaking_recontagem',
        title: 'BREAKING: RECONTAGEM SÚBITA',
        text: 'TSE anuncia recontagem em um estado-chave. Ninguém sabe qual candidato ganha com isso.',
        opts: [
            { lbl: 'ACOLHER COM TRANQUILIDADE', votes: 0, apuracaoDelta: 1, res: 'Postura presidencial.' },
            { lbl: 'EXIGIR RESULTADO JÁ', votes: 0, apuracaoDelta: -1, res: 'Impaciência visível.', scandal: 3 },
        ],
    },
    {
        id: 'breaking_viral_video',
        title: 'BREAKING: VÍDEO VIRALIZA',
        text: 'Clipe de você tropeçando na rampa reaparece com legenda "símbolo da campanha".',
        opts: [
            { lbl: 'RI DA PRÓPRIA CENA', votes: 0, apuracaoDelta: 1, res: 'Humaniza.' },
            { lbl: 'AMEAÇAR PROCESSO', votes: 0, apuracaoDelta: -1, res: 'Tom defensivo.', scandal: 4 },
        ],
    },
    {
        id: 'breaking_bolinha_urna',
        title: 'BREAKING: BOLINHA NA URNA',
        text: 'Câmera flagra Bolinha (o cão) farejando urna em escola pública. País para para ver.',
        opts: [
            { lbl: 'DIZER QUE É SEGURANÇA EXTRA', votes: 0, apuracaoDelta: 1, res: 'Meme a favor.' },
            { lbl: 'PEDIR REMOÇÃO DO ANIMAL', votes: 0, apuracaoDelta: 0, res: 'Seriedade questionada.' },
        ],
    },
    {
        id: 'breaking_dado_sumiu',
        title: 'BREAKING: DADO SUMIU',
        text: 'Percentual do líder some da tela por dois minutos. Quando volta, mudou 0,1 ponto. Ninguém explica.',
        opts: [
            { lbl: 'PERGUNTAR AO ÂNCORA', votes: 0, apuracaoDelta: 0, res: 'Transparência teatral.' },
            { lbl: 'DECLARAR VITÓRIA ANTECIPADA', votes: 0, apuracaoDelta: -2, res: 'Arriscado.', scandal: 5 },
        ],
    },
    {
        id: 'breaking_alerta_internacional',
        title: 'BREAKING: OBSERVADORES INTERNACIONAIS',
        text: 'Missão estrangeira pede "paciência democrática". Tradutor troca "paciência" por "café".',
        opts: [
            { lbl: 'ACENAR SOLENEMENTE', votes: 0, apuracaoDelta: 1, res: 'Imagem estável.' },
            { lbl: 'MANDAR PASTEL PARA A MISSÃO', votes: 0, apuracaoDelta: 0, res: 'Diplomacia informal.' },
        ],
    },
    {
        id: 'breaking_troca_justica',
        title: 'BREAKING: PEDIDO NA JUSTIÇA',
        text: 'Advogado de rival pede liminar misteriosa. Texto tem 400 páginas. Ninguém leu.',
        opts: [
            { lbl: 'AGUARDAR DECISÃO', votes: 0, apuracaoDelta: 0, res: 'Calma forçada.' },
            { lbl: 'LIVE LENDO O PDF (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 0, apuracaoDelta: 2, res: 'Audiência presa na transmissão.' },
        ],
    },
    {
        id: 'breaking_indiscreto',
        title: 'BREAKING: MICROFONE ABERTO',
        text: 'Seu assessor diz "se ganhar, apaga o grupo" com microfone ligado no estúdio da apuração.',
        opts: [
            { lbl: 'DEMITIR AO VIVO', votes: 0, apuracaoDelta: 1, res: 'Corte rápido.', scandal: -2 },
            { lbl: 'DIZER QUE FOI PIADA', votes: 0, apuracaoDelta: -1, res: 'Não convence.', scandal: 4 },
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

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function isElectionOptionalEligible(event, campaign) {
    if (!event.electionOptional) return false;
    if (event.requiresFlag && !campaign.flags?.[event.requiresFlag]) return false;
    if (event.minPromises != null && (campaign.promises ?? 0) < event.minPromises) return false;
    if (event.minScandal != null && (campaign.scandal ?? 0) < event.minScandal) return false;
    return true;
}

/** Sorteia eventos opcionais da manhã (2–3 por run). */
export function pickElectionOptionalEvents(campaign) {
    const pool = ELECTION_DAY_EVENTS.filter((e) => isElectionOptionalEligible(e, campaign));
    const target = Math.min(pool.length, 2 + Math.floor(Math.random() * 2));
    return shuffle(pool).slice(0, target).map((e) => e.id);
}

/** Sorteia micro-eventos de apuração sem repetição. */
export function pickElectionMicroEvents(pool, max = 3) {
    const shuffled = shuffle(pool);
    const n = Math.min(max, 2 + Math.floor(Math.random() * 2));
    return shuffled.slice(0, n);
}

export function getElectionDayQueue(campaign) {
    const queue = [...ELECTION_START_ANCHORS];
    if (campaign.scandal >= 70) {
        queue.push('eleicao_cpi_ultima_hora');
    }
    queue.push(...pickElectionOptionalEvents(campaign));
    queue.push(...ELECTION_END_ANCHORS);
    return queue;
}
