import { ev } from './helpers.js';

export const CHAIN_EVENTS = [
    ev('chain_fake_apology_start', 'POST FALSO DE DESCULPAS',
        'Assessor publica pedido de desculpas em seu nome — você não escreveu uma vírgula.',
        [
            { lbl: 'APROVEITAR E PEDIR VOTOS', votes: 2, res: 'Desculpa virou campanha.', scandal: 4 },
            { lbl: 'NEGAR AUTORIA (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 1, res: 'Dúvida plantada.', setFlag: 'fake_apology' },
            { lbl: 'DEMITIR ASSESSOR', votes: -2, res: 'Caos interno.', fund: -1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['media'], npc: 'journalist' }),

    ev('chain_fake_apology_leak', 'VÍDEO VAZA — DESCULPA ERA FALSA',
        'Gravação mostra você rindo da "desculpa automática". Flag fake_apology ativa.',
        [
            { lbl: 'CONTEXTUALIZAR (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 2, res: 'Narrativa paralela.', scandal: 5 },
            { lbl: 'ASSUMIR (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: -2, res: 'Respeito e queda.', scandal: -6 },
            { lbl: 'CULPAR HACKER', votes: -4, res: 'Ninguém comprou.', scandal: 8 },
        ], { phase: ['mid'], minDay: 12, requiresFlag: 'fake_apology', once: true, tags: ['scandal'], npc: 'journalist' }),

    ev('chain_pix_universal', 'PROMESSA DE PIX UNIVERSAL',
        'Em live você promete "PIX para todo mundo, inclusive quem não tem conta".',
        [
            { lbl: 'DOBRAR PROMESSA', votes: 3, res: 'Viral econômico.', promises: 2, setFlag: 'promessa_pix' },
            { lbl: 'CORRIGIR AO VIVO', votes: 1, res: 'Matou metade do hype.' },
            { lbl: 'CORTAR LIVE', votes: -3, res: 'Sumiu na hora H.', scandal: 5 },
        ], { phase: ['mid'], minDay: 11, tags: ['economy'], npc: 'crowd' }),

    ev('chain_pix_cobranca', 'ELEITORES COBRAM O PIX',
        'Fila de eleitores com celular na mão pede o PIX prometido. Jornalistas filmam.',
        [
            { lbl: 'PILOTO EM 3 CIDADES (FUND)', votes: 2, res: 'Caro e simbólico.', fund: -3, promises: -1 },
            { lbl: 'DIZER QUE ERA METÁFORA', votes: -5, res: 'Tom de tiozão.', scandal: 10, promises: -1 },
            { lbl: 'MEME AUTOPIXA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 1, res: 'Riu e chorou.', scandal: 4 },
        ], { phase: ['late'], minDay: 22, requiresFlag: 'promessa_pix', once: true, minPromises: 2, tags: ['crisis'], npc: 'crowd' }),

    ev('chain_aliado_vaza', 'ALIADO VAZA PLANO NO GRUPO ERRADO',
        'PDF do plano de governo aparece em grupo de rival. Capa tem seu rosto.',
        [
            { lbl: 'EXPULSAR ALIADO', votes: 1, res: 'Disciplina interna.', scandal: 3, setFlag: 'aliado_traidor' },
            { lbl: 'DIZER QUE É MONTAGEM', votes: -2, res: 'Fraco.', scandal: 7 },
            { lbl: 'CONTRA-VAZAR RIVAL (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 2, res: 'Guerra suja.', scandal: 12, vsRival: true, attackOpponent: 'op_establishment' },
        ], { phase: ['mid'], minDay: 14, tags: ['rival'], npc: 'journalist' }),

    ev('chain_aliado_cpi', 'CPI CONVOCA EX-ALIADO',
        'Ex-aliado depõe ao vivo. Tom sério: comissão quer seu sigilo bancário.',
        [
            { lbl: 'COLABORAR', votes: -2, res: 'Transparência cara.', scandal: -5 },
            { lbl: 'ATACAR CPI (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 1, res: 'Polarizou.', scandal: 10 },
            { lbl: 'OFERECER CAFÉ NA CPI', votes: 0, res: 'Meme benigno.', scandal: 2 },
        ], { phase: ['late'], minDay: 24, requiresFlag: 'aliado_traidor', once: true, tags: ['crisis'], npc: 'journalist' }),

    ev('chain_bolinha_abraço', 'ABRAÇO EM BOLINHA (CÃO)',
        'Você abraça candidato cão em evento. Foto viraliza antes do discurso.',
        [
            { lbl: 'ADOTAR NARRATIVA PET', votes: 3, res: 'Meme positivo.', setFlag: 'bolinha_meme' },
            { lbl: 'DIZER QUE FOI ARMADILHA', votes: -2, res: 'Pareceu ingrato.' },
            { lbl: 'PROMETER OSSO NACIONAL', votes: 2, res: 'Absurdo querido.', promises: 1, scandal: 3 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['media'], npc: 'opponent', opponentId: 'op_spoiler' }),

    ev('chain_bolinha_rouba', 'BOLINHA "ROUBA" 2% SEU',
        'Pesquisa mostra migração de voto para o cão. Hashtag #BolinhaPresidente.',
        [
            { lbl: 'PEDIR APOIO DE BOLINHA', votes: 2, res: 'Meme a favor.', opponentGain: { op_spoiler: 1 } },
            { lbl: 'ATACAR CÃO (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: -4, res: 'Haters de pets.', scandal: 8 },
            { lbl: 'IGNORAR', votes: -2, res: 'Indecisos riem.', opponentGain: { op_spoiler: 2 } },
        ], { phase: ['late'], minDay: 23, requiresFlag: 'bolinha_meme', once: true, tags: ['rival'], npc: 'opponent', opponentId: 'op_spoiler' }),

    ev('chain_debate_gaffe', 'GAFE: PIADA NO DEBATE REGIONAL',
        'Você ri de tema sério no debate. Clip já tem legenda.',
        [
            { lbl: 'PEDIR DESCULPAS', votes: -1, res: 'Contido.', scandal: -3, setFlag: 'debate_gaffe' },
            { lbl: 'DIZER QUE ERA SARCASMO', votes: -3, res: 'Piorou.', scandal: 6 },
            { lbl: 'ATACAR MODERADOR', votes: -5, res: 'Tom autoritário.', scandal: 10, vsRival: true },
        ], { phase: ['mid'], minDay: 10, tags: ['debate_lore'], npc: 'journalist' }),

    ev('chain_gaffe_factcheck', 'FACT-CHECK DA GAFE',
        'Canal reprise sua gafe com gráfico e trilha triste.',
        [
            { lbl: 'CONTRA-PROGRAMA EMOCIONAL', votes: 2, res: 'Lágrima sincronizada.', scandal: -2 },
            { lbl: 'PROCESSAR CANAL', votes: 0, res: 'Advogados felizes.' },
            { lbl: 'FAZER MEME', votes: -3, res: 'Backfire.', scandal: 7 },
        ], { phase: ['late'], minDay: 21, requiresFlag: 'debate_gaffe', once: true, tags: ['debate_lore'], npc: 'journalist' }),

    ev('chain_caixa_zerada', 'CAIXA ZERADA — ALERTA VERMELHO',
        'Tesoureiro informa: comitê sem dinheiro para café. Tom sério.',
        [
            { lbl: 'EMPRÉSTIMO BANCÁRIO', votes: 1, res: 'Dívida campanha.', fund: 4, scandal: 5, setFlag: 'caixa_zero' },
            { lbl: 'VAQUINHA ONLINE', votes: 2, res: 'Base ajuda.', fund: 2, scandal: 3 },
            { lbl: 'PARAR COMÍCIOS', votes: -4, res: 'Sumiu da mídia.', fund: 0 },
        ], { phase: ['mid'], minDay: 15, tags: ['economy'], npc: 'journalist' }),

    ev('chain_caixa_emprestimo', 'EMPRESTIMO SUSPEITO VAZA',
        'Jornal questiona origem do aporte ao comitê. CPI ameaça.',
        [
            { lbl: 'TRANSPARÊNCIA TOTAL', votes: 2, res: 'Credibilidade.', scandal: -4 },
            { lbl: 'ATACAR JORNAL', votes: -3, res: 'Tom Trump local.', scandal: 8 },
            { lbl: 'DEVOLVER DINHEIRO', votes: -2, res: 'Honesto e fraco.', fund: -4, scandal: -2 },
        ], { phase: ['late'], minDay: 25, requiresFlag: 'caixa_zero', once: true, tags: ['crisis'], npc: 'journalist' }),
];
