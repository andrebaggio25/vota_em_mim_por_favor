import { ev } from './helpers.js';

/** Emergência: pool esgotado na campanha — IDs com prefixo fb_ podem repetir só neste caso */
export const FALLBACK_EVENTS = [
    ev('fb_agenda_vazia', 'AGENDA SURPREENDENTEMENTE VAZIA',
        'Nenhum escândalo novo. Jornalistas entediados postam foto do seu café. O país suspeita de estratégia.',
        [
            { lbl: 'POSTAR RECEITA DO CAFÉ', votes: 1, res: 'Virou trend culinária por 4 horas.' },
            { lbl: 'INVENTAR FAKE LEAK', votes: -2, res: 'Vazou que era mentira.', scandal: 5 },
            { lbl: 'DESCANSAR', votes: 0, res: 'Rival apareceu em todo canal.' },
        ], { phase: ['early', 'mid', 'late'], tags: ['fallback'], isFallback: true }),

    ev('fb_coletiva_curta', 'COLETIVA DE 3 MINUTOS',
        'Sua equipe agenda coletiva relâmpago. Só cabe uma frase antes do microfone ser desligado.',
        [
            { lbl: 'PROMETER TRANSPARÊNCIA', votes: 1, res: 'Frase genérica aplaudida.' },
            { lbl: 'ATACAR IMPRENSA (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 2, res: 'Tom agressivo viralizou.', scandal: 4 },
            { lbl: 'SAIR SEM FALAR', votes: -1, res: 'Manchete negativa.' },
        ], { phase: ['early', 'mid', 'late'], tags: ['fallback'], isFallback: true }),

    ev('fb_pesquisa_estavel', 'PESQUISA ESTAGNADA',
        'Dataholle mostra variação de 0,2% — estatisticamente irrelevante, midiaticamente dramático.',
        [
            { lbl: 'CELEBRAR ESTABILIDADE', votes: 1, res: 'Base tranquila.' },
            { lbl: 'INVENTAR NOVA POLÊMICA', votes: 2, res: 'Funcionou. Por ora.', scandal: 6 },
            { lbl: 'IGNORAR', votes: 0, res: 'Concorrentes não ignoraram.' },
        ], { phase: ['mid', 'late'], tags: ['fallback'], isFallback: true }),

    ev('fb_equipe_cansada', 'EQUIPE EXAUSTA',
        'Assessores pedem meio dia sem redes sociais. Um dorme em live sem perceber.',
        [
            { lbl: 'AUTORIZAR PAUSA', votes: 0, res: 'Rivais preencheram o vácuo.', opponentGain: { op_media: 2 } },
            { lbl: 'MANTER POSTAGENS', votes: -1, res: 'Erro de digitação nacional.' },
            { lbl: 'TROCAR EQUIPE (FUND)', votes: 1, res: 'Novatos energéticos.', fund: -2 },
        ], { phase: ['mid', 'late'], tags: ['fallback'], isFallback: true }),

    ev('fb_clima_ruim', 'CHUVA NO COMÍCIO',
        'Temporal no palco. Público corre. Microfone em curto-circuito poético.',
        [
            { lbl: 'DANÇAR NA CHUVA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'Imagem épica.' },
            { lbl: 'CANCELAR', votes: -2, res: 'Favoritos apareceram em estúdio seco.' },
            { lbl: 'CULPAR PREFEITURA', votes: 1, res: 'Clássico.', scandal: 3 },
        ], { phase: ['early', 'mid', 'late'], tags: ['fallback'], isFallback: true }),

    ev('fb_meme_antigo', 'MEME DE 2014 RESSURGE',
        'Internet redescobre sua foto antiga. Ninguém lembra o contexto. Todos riem.',
        [
            { lbl: 'ABRAÇAR', votes: 2, res: 'Nostalgia eleitoral.' },
            { lbl: 'NEGAR AUTENTICIDADE', votes: -3, res: 'Fact-checkers trabalharam.' },
            { lbl: 'IGNORAR', votes: 0, res: 'Morreu em um dia.' },
        ], { phase: ['early', 'mid', 'late'], tags: ['fallback'], isFallback: true }),
];
