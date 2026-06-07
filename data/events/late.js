import { ev } from './helpers.js';

export const LATE_EVENTS = [
    ev('cobranca_promessas', 'COBRANÇA DE PROMESSAS',
        'Jornalista lista cinco promessas impossíveis feitas em comícios. Pede prazo e orçamento.',
        [
            { lbl: 'NOVAS PROMESSAS MAIORES', votes: 3, res: 'Problema adiado com estilo.', promises: 2, scandal: 5 },
            { lbl: 'PLANO DE TRANSIÇÃO (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 4, res: 'Adulto na sala.' },
            { lbl: 'CULPAR CONGRESSO (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'Clássico político.' },
        ], { phase: ['late'], minDay: 21, tags: ['promise'], npc: 'journalist' }),

    ev('cpi_rapida', 'CPI RELÂMPAGO',
        'Escândalo alto motiva CPI. Convocação chega antes do almoço.',
        [
            { lbl: 'COMPARECER COM ADVOGADOS', votes: -2, res: 'Horas de transmissão.', scandal: -5 },
            { lbl: 'NÃO COMPARECER', votes: -5, res: 'Manchete negativa.', scandal: 10 },
            { lbl: 'TRANSFORMAR EM SHOW (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 3, res: 'Audiência confusa mas alta.' },
        ], { phase: ['late'], minDay: 22, tags: ['scandal'], npc: 'journalist' }),

    ev('doacao_suspeita', 'DOAÇÃO SUSPEITA',
        'Reportagem questiona doação de empresa de ônibus com contratos públicos.',
        [
            { lbl: 'DEVOLVER VALORES', votes: 1, res: 'Integridade reconhecida.', fund: -3, scandal: -10, requiresFundGte: 3, hidden: true },
            { lbl: 'PUBLICAR NOTA DE ESCLARECIMENTO', votes: 0, res: 'Transparência parcial.', scandal: -3, fund: 1 },
            { lbl: 'NEGAR IRREGULARIDADE (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 2, res: 'Sobreviveu por hoje.', scandal: 8 },
            { lbl: 'ATACAR VEÍCULO (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 3, res: 'Guerra com imprensa.', scandal: 6 },
        ], { phase: ['late'], tags: ['scandal'], npc: 'journalist' }),

    ev('filho_viral', 'FILHO VIRA INFLUENCIADOR',
        'Seu filho lança canal "Política Explicada por Quem Moro em Casa" sem avisar.',
        [
            { lbl: 'APOIAR O CANAL', votes: 4, res: 'Gen Z a bordo.' },
            { lbl: 'PEDIR PARA SAIR DO AR', votes: -2, res: 'Drama familiar público.' },
            { lbl: 'COLOCAR COMO ASSESSOR', votes: 2, res: 'Nepotismo moderno.', scandal: 5 },
        ], { phase: ['late'], tags: ['media'], npc: 'crowd' }),

    ev('tiktok_dance', 'DESAFIO TIKTOK',
        'Equipe grava trend de 12 segundos. Rival já postou versão com coreografia melhor.',
        [
            { lbl: 'ENSaiar 6 HORAS', votes: 5, res: 'Algoritmo a favor.', fund: -1 },
            { lbl: 'POSTAR SEM ENSaiar', votes: 2, res: 'Autenticidade duvidosa.' },
            { lbl: 'RECUSAR E CRITICAR RIVAL', votes: 0, res: 'Tom tiozão confirmado.', vsRival: true },
        ], { phase: ['late'], tags: ['media'], npc: 'rival', vsRival: true }),

    ev('enquete_errada', 'ENQUETE CONFIGURADA ERRADA',
        'Site oficial pergunta "Devemos acabar com a democracia?" por erro de CMS. 200 mil votos antes de tirar do ar.',
        [
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -3, res: 'Estagiário virou herói involuntário.' },
            { lbl: 'EXPLICAR BUG COM HUMOR (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'Crise virou meme controlado.' },
            { lbl: 'SILÊNCIO', votes: -4, res: 'Prints eternos.' },
        ], { phase: ['late'], tags: ['media'], npc: 'journalist' }),

    ev('blackout_debate', 'BLACKOUT NO ESTÚDIO',
        'Luz cai no meio de entrevista decisiva. Só restam holofotes de celular.',
        [
            { lbl: 'CONTINUAR NO ESCURO (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 6, res: 'Imagem de guerra.' },
            { lbl: 'PEDIR ADIAMENTO', votes: -1, res: 'Oportunidade perdida.' },
            { lbl: 'LER DISCURSO DO CELULAR (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 3, res: 'Preparado salva.' },
        ], { phase: ['late'], tags: ['media'], npc: 'journalist' }),

    ev('comicio_pago', 'COMÍCIO PAGO',
        'Pode alugar praça premium com som profissional ou fazer carreata gratuita.',
        [
            { lbl: 'PRAÇA PREMIUM (CUSTO)', votes: 5, res: 'Multidão impressionante.', fund: -3 },
            { lbl: 'CARREATA GRATUITA', votes: 3, res: 'Buzinas e esperança.' },
            { lbl: 'COMPRAR PESQUISA EM VEZ (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 2, res: 'Números bonitos, ruas vazias.', fund: -2 },
        ], { phase: ['late'], tags: ['campaign'], npc: 'crowd' }),

    ev('aliado_traidor', 'ALIADO TRAIDOR',
        'Aliado regional anuncia apoio ao rival em coletiva surpresa.',
        [
            { lbl: 'OFERECER CARGO MAIOR (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 3, res: 'Lealdade comprada.', fund: -2, scandal: 8 },
            { lbl: 'EXpor CONVERSAS (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 4, res: 'Guerra suja.', scandal: 15 },
            { lbl: 'ACEITAR PERDA E SEGUIR', votes: -2, res: 'Dignidade intacta.' },
        ], { phase: ['late'], tags: ['rival'], npc: 'rival', vsRival: true }),

    ev('fake_pastel', 'FAKE NEWS DO PASTEL',
        'Boato que você quer taxar pastel. Associação de bares em pé de guerra.',
        [
            { lbl: 'JURAR AMOR ETERNO AO PASTEL', votes: 5, res: 'Paz com fritura.' },
            { lbl: 'EXPLICAR QUE É MONTAGEM', votes: 2, res: 'Metade acreditou.' },
            { lbl: 'IGNORAR', votes: -3, res: 'Greve de pastelarias.' },
        ], { phase: ['late'], tags: ['culture'], npc: 'crowd' }),

    ev('semana_tres_dias', 'SEMANA DE TRÊS DIAS',
        'Promessa viral de semana laboral de três dias para todos os setores.',
        [
            { lbl: 'CONFIRMAR PROMESSA', votes: 6, res: 'Trabalhadores eufóricos. Empresários em pânico silencioso.', promises: 2 },
            { lbl: 'QUALIFICAR PARA SETOR PÚBLICO', votes: 3, res: 'Menos abrangente.' },
            { lbl: 'RETIRAR PROMESSA (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: -2, res: 'Honesto e impopular.' },
        ], { phase: ['late'], tags: ['promise'], npc: 'journalist' }),

    ev('ultimo_debate_interno', 'REUNIÃO DE CRISE',
        'Comitê discute se foca em ataque ao rival ou em proposta positiva nas últimas 48h.',
        [
            { lbl: 'ATAQUE TOTAL (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 3, res: 'Tom agressivo.', scandal: 4, vsRival: true },
            { lbl: 'PROPOSTA POSITIVA (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 4, res: 'Tom presidencial.' },
            { lbl: 'MEMES APENAS (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 5, res: 'Caos calculado.' },
            { lbl: 'MISTURAR PROPOSTA E ATAQUE LEVE', votes: 2, res: 'Comitê dividido, mas funcional.' },
        ], { phase: ['late'], minDay: 27, tags: ['campaign'], npc: 'crowd' }),
];
