import { ev } from './helpers.js';

export const MID_EVENTS = [
    ev('entrevista_nacional', 'ENTREVISTA NO JORNAL NACIONAL',
        "Jornalista pergunta: 'Reduzir impostos, aumentar investimentos, dobrar saúde e zerar déficit — qual a matemática?'",
        [
            { lbl: 'TERMOS ECONÔMICOS (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 5, res: 'Soou inteligente o suficiente.' },
            { lbl: 'MUDAR PARA PATRIOTISMO', votes: 2, res: 'Funcionou melhor que deveria.' },
            { lbl: 'ADMITIR QUE AINDA FAZ AS CONTAS', votes: -2, res: 'Honestidade nem sempre paga.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('governadores', 'ENCONTRO COM GOVERNADORES',
        'Governadores exigem recursos. Após duas horas discutem quem inventou pão de queijo.',
        [
            { lbl: 'PROMETER RECURSOS PARA TODOS', votes: 4, res: 'Problema adiado.', promises: 1 },
            { lbl: 'DIVISÃO TÉCNICA (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 5, res: 'Critérios aceitos.' },
            { lbl: 'ESCAPAR PELA PORTA DOS FUNDOS', votes: -2, res: 'Câmeras na saída.' },
        ], { phase: ['mid'], tags: ['economy'], npc: 'crowd' }),

    ev('podcast_6h', 'PODCAST DE 6 HORAS',
        'Após 4h ninguém lembra o tema. Perguntam sobre ETs, Atlantis e voto de capivaras.',
        [
            { lbl: 'RESPONDER COM SERIEDADE', votes: 3, res: 'Referência em assuntos inexistentes.' },
            { lbl: 'ENTRAR NA BRINCADEIRA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 5, res: 'Cortes viralizaram.' },
            { lbl: 'IR EMBORA', votes: -3, res: 'Internet não perdoa.' },
        ], { phase: ['mid'], tags: ['media'], npc: 'journalist' }),

    ev('greve_assessores', 'GREVE DOS ASSESSORES',
        'Equipe em greve. Um assessor administrou suas redes por três meses e nunca se recuperou.',
        [
            { lbl: 'DAR AUMENTO', votes: 3, res: 'Paz no comitê.', fund: -2 },
            { lbl: 'DISCURSO MOTIVACIONAL', votes: -2, res: 'Receberam PowerPoint.' },
            { lbl: 'NEGOCIAR (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 4, res: 'Ninguém satisfeito, todos voltaram.' },
        ], { phase: ['mid', 'late'], tags: ['campaign'], npc: 'crowd' }),

    ev('debate_ia', 'DEBATE COM IA',
        'Você enfrenta IA treinada com todos os discursos políticos. Respostas em 0,2 segundos.',
        [
            { lbl: 'ACEITAR (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 6, res: 'IA em silêncio por três segundos.' },
            { lbl: 'DIZER QUE É INJUSTO', votes: -2, res: 'Vitória antecipada da máquina.' },
            { lbl: 'DANÇA COMPETITIVA', votes: 4, res: 'IA sem coreografia.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('lideres_mundiais', 'ENCONTRO COM LÍDERES MUNDIAIS',
        "Intérprete traduz 'fortalecer relações' como 'dominar o planeta'. Três delegações pedem esclarecimentos.",
        [
            { lbl: 'ESCLARECER', votes: 3, res: 'Crise contornada.' },
            { lbl: 'ENTRAR NA BRINCADEIRA', votes: 5, res: 'Popular na internet, preocupante na diplomacia.' },
            { lbl: 'CULPAR TRADUÇÃO (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 4, res: 'Tradutor virou notícia.' },
        ], { phase: ['mid'], tags: ['economy'], npc: 'crowd' }),

    ev('video_danca', 'O VÍDEO DE DANÇA',
        'Vídeo antigo de dança questionável viraliza com remixes nacionais.',
        [
            { lbl: 'RECRIAR A DANÇA', votes: 6, res: 'Fenômeno cultural.' },
            { lbl: 'NEGAR', votes: -4, res: 'Sua tia confirmou autenticidade.' },
            { lbl: 'IGNORAR', votes: 1, res: 'Internet seguiu sem você.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'crowd' }),

    ev('trem_bala', 'A PROMESSA DO TREM-BALA',
        'Eleitor pergunta trem-bala; outro sugere versão anfíbia com Wi-Fi interplanetário.',
        [
            { lbl: 'PROMETER TUDO', votes: 5, res: 'Trilhos imaginários.', promises: 2 },
            { lbl: 'PLANO REALISTA (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 4, res: 'Menos emoção, mais possível.' },
            { lbl: 'SÓ O WI-FI', votes: 2, res: 'Alguém saiu feliz.' },
        ], { phase: ['mid', 'late'], tags: ['promise'], npc: 'crowd' }),

    ev('churrasco', 'O CANDIDATO E O CHURRASCO',
        'Churrasco ao vivo. Pergunta: ponto da carne? Audiência dispara.',
        [
            { lbl: 'MALPASSADA', votes: 2, res: 'Metade indignada.' },
            { lbl: 'BEM PASSADA', votes: 2, res: 'Guerra cultural iniciada.' },
            { lbl: 'LIBERDADE DA CARNE (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 5, res: 'Churrasqueiros unidos.' },
        ], { phase: ['mid'], tags: ['culture'], npc: 'crowd' }),

    ev('teleprompter', 'A FALHA NO TELEPROMPTER',
        'Teleprompter trava. Discurso substituído por receita de bolo de cenoura. País assiste.',
        [
            { lbl: 'LER A RECEITA', votes: 4, res: 'Bolo em tendência.' },
            { lbl: 'IMPROVISAR (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 6, res: 'Domínio da situação.' },
            { lbl: 'ABANDONAR PALCO', votes: -4, res: 'Receita aplaudida mais que você.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('ministerio_fantasma', 'O MINISTÉRIO FANTASMA',
        'Você menciona ministério inexistente. Especialistas debatem funções há uma hora.',
        [
            { lbl: 'CRIAR PROPOSTA', votes: 4, res: 'Erro virou política.', promises: 1 },
            { lbl: 'ATO FALHO', votes: 1, res: 'Poucos acreditaram.' },
            { lbl: 'SEMPRE EXISTIU (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 5, res: 'Assustadoramente funcionou.', scandal: 8 },
        ], { phase: ['mid', 'late'], tags: ['economy'], npc: 'journalist' }),

    ev('lixeira_parte2', 'O ESCÂNDALO — CAPÍTULO 2',
        'Após o chute na lixeira, fabricantes oferecem patrocínio se você pedir desculpas públicas à linha Premium Azul.',
        [
            { lbl: 'ACEITAR PATROCÍNIO', votes: 4, res: 'Comitê financiado por lixeiras.', fund: 3, scandal: 15 },
            { lbl: 'DEFENDER O CHUTE NOVAMENTE', votes: 2, res: 'Base fiel ao absurdismo.' },
            { lbl: 'IGNORAR E FALAR DE SAÚDE', votes: 0, res: 'Assunto não morreu.' },
        ], { phase: ['mid'], requiresFlag: 'lixeira', once: true, tags: ['scandal'], npc: 'crowd' }),

    ev('deepfake_rival', 'DEEPFAKE DO RIVAL',
        'Circula vídeo do rival dizendo que odeia cachorro-quente. Ele jurou que é montagem.',
        [
            { lbl: 'CONDENAR DEEPFAKE', votes: 2, res: 'Postura ética.' },
            { lbl: 'COMPARTILHAR "SEM CONFIRMAR" (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 5, res: 'Viral antes da desmentida.', scandal: 12, vsRival: true },
            { lbl: 'CRIAR DEEPFAKE SEU (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 3, res: 'Guerra suja digital.', scandal: 20 },
        ], { phase: ['mid', 'late'], tags: ['rival'], npc: 'rival', vsRival: true }),

    ev('pesquisa_falsa', 'PESQUISA "Vazada"',
        'Assessor "vaza" pesquisa interna mostrando você com 99%. Números são inventados.',
        [
            { lbl: 'CELEBRAR PUBLICAMENTE', votes: 4, res: 'Euforia temporária.', scandal: 10 },
            { lbl: 'EXPLICAR METODOLOGIA (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 3, res: 'Jornalistas desconfiados.' },
            { lbl: 'DEMITIR ASSESSOR E SEGUIR', votes: -1, res: 'Caos no comitê.' },
        ], { phase: ['mid'], tags: ['media'], npc: 'journalist' }),

    ev('ataque_rival_tv', 'RIVAL TE ATACA AO VIVO',
        'Rival chama você de "projeto sem conteúdo" no horário nobre.',
        [
            { lbl: 'RESPONDER COM DADOS (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 5, res: 'Tomou controle da narrativa.', vsRival: true },
            { lbl: 'PIADA DE TWITTER (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'Timing perfeito.', vsRival: true },
            { lbl: 'PROCESSAR (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 1, res: 'Advogados felizes, eleitores entediados.', vsRival: true },
            { lbl: 'IGNORAR E SEGUIR AGENDA', votes: -2, res: 'Rival monopolizou o horário.', vsRival: true },
        ], { phase: ['mid', 'late'], tags: ['rival'], npc: 'rival', vsRival: true }),

    ev('filtro_instagram', 'FILTRO ERRADO NO INSTAGRAM',
        'Live com filtro de gatinho ativo durante pronunciamento sobre segurança.',
        [
            { lbl: 'MANTER FILTRO', votes: 4, res: 'Meme benigno.' },
            { lbl: 'REINICIAR LIVE', votes: 1, res: 'Profissionalismo recuperado.' },
            { lbl: 'DIZER QUE É METÁFORA', votes: 2, res: 'Metáfora questionável.' },
        ], { phase: ['mid'], tags: ['media'], npc: 'journalist' }),
];
