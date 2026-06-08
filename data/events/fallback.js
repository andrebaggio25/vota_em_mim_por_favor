import { ev } from './helpers.js';

/** Emergência: pool esgotado na campanha — IDs com prefixo fb_ podem repetir só neste caso */
export const FALLBACK_EVENTS = [
    ev('fb_agenda_vazia', 'O DIA EM QUE NADA EXPLODIU',
        'Nenhum escândalo novo aparece até o almoço, o que deixa a imprensa mais nervosa que denúncia confirmada. Repórteres fotografam seu café, o copo d’água e a sombra do assessor. A Dataholle abre enquete: estabilidade ou blefe?',
        [
            { lbl: 'POSTAR O MÉTODO DO CAFÉ', votes: 1, res: 'A campanha vira trend culinária por quatro horas e ninguém pergunta de orçamento.' },
            { lbl: 'PLANTAR UM VAZAMENTO CONTROLADO', votes: -2, res: 'Vaza também que o vazamento era plantado; controle vira irrigação.', scandal: 5 },
            { lbl: 'TIRAR MEIO TURNO DE SILÊNCIO', votes: 0, res: 'O descanso rende, mas o rival ocupa cada estúdio disponível.' },
        ], { phase: ['early', 'mid', 'late'], tags: ['fallback'], isFallback: true }),

    ev('fb_coletiva_curta', 'COLETIVA COM CRONÔMETRO VISÍVEL',
        'A equipe agenda uma coletiva relâmpago no corredor do comitê, entre uma porta emperrada e um banner torto. O microfone será cortado em três minutos, por economia e medo. Só cabe uma frase antes que a imprensa decida a manchete sozinha.',
        [
            { lbl: 'USAR A FRASE DA TRANSPARÊNCIA', votes: 1, res: 'Genérica, mas com postura; o clipe parece institucional.' },
            { lbl: 'BATER NA IMPRENSA (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 2, res: 'O tom agressivo viraliza antes de alguém pedir réplica.', scandal: 4 },
            { lbl: 'SAIR PELO CORREDOR SEM FALAR', votes: -1, res: 'A manchete ganha verbo de fuga e foto desfavorável.' },
        ], { phase: ['early', 'mid', 'late'], tags: ['fallback'], isFallback: true }),

    ev('fb_pesquisa_estavel', 'PESQUISA EMPACADA NO RODAPÉ',
        'A Dataholle mostra variação de 0,2%, estatisticamente irrelevante e midiaticamente tratada como terremoto. O gráfico parece parado, mas os comentaristas gritam como se ele tivesse caído da escada. O comitê procura uma vitória dentro da margem de erro.',
        [
            { lbl: 'VENDER COMO ESTABILIDADE MADURA', votes: 1, res: 'A base respira e chama platô de estratégia.' },
            { lbl: 'FABRICAR UMA POLÊMICA NOVA', votes: 2, res: 'Funciona por ora, com juros narrativos embutidos.', scandal: 6 },
            { lbl: 'FINGIR QUE NÃO VIU O GRÁFICO', votes: 0, res: 'Você ignora; os concorrentes fazem carrossel explicativo.' },
        ], { phase: ['mid', 'late'], tags: ['fallback'], isFallback: true }),

    ev('fb_equipe_cansada', 'ASSESSORIA EM MODO AVIÃO',
        'Assessores pedem meio dia sem redes sociais, café ou planilha de crise. Um deles dorme em live e ronca durante pergunta sobre responsabilidade fiscal. O chat chama de "sinceridade fisiológica".',
        [
            { lbl: 'DAR MEIO TURNO DE RESPIRO', votes: 0, res: 'A equipe volta humana, enquanto os rivais preenchem o vácuo.', opponentGain: { op_media: 2 } },
            { lbl: 'EXIGIR POSTAGEM NORMAL', votes: -1, res: 'Um erro de digitação vira política externa por engano.' },
            { lbl: 'CONTRATAR REFORÇO FRESCO (FUND)', votes: 1, res: 'Novatos chegam energéticos e perguntam onde fica a crise.', fund: -2 },
        ], { phase: ['mid', 'late'], tags: ['fallback'], isFallback: true }),

    ev('fb_clima_ruim', 'TEMPORAL NO PALANQUE',
        'O temporal chega exatamente quando o jingle sobe, como se a meteorologia tivesse lado. O público se espalha, a lona cede e o microfone solta um estalo com pretensão poética. Alguém grita que até o céu entrou na campanha.',
        [
            { lbl: 'DANÇAR NA CHUVA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'A imagem fica épica, molhada e levemente perigosa.' },
            { lbl: 'CANCELAR O ATO', votes: -2, res: 'Os favoritos aparecem em estúdio seco, com cabelo intacto.' },
            { lbl: 'CULPAR A PREFEITURA PELO CÉU', votes: 1, res: 'A explicação é clássica, absurda e convenientemente local.', scandal: 3 },
        ], { phase: ['early', 'mid', 'late'], tags: ['fallback'], isFallback: true }),

    ev('fb_meme_antigo', 'FOTO DE 2014 VOLTA DO PÂNTANO',
        'A internet redescobre uma foto sua de 2014 com camiseta promocional e olhar de quem confiava no algoritmo. Ninguém lembra o contexto, o que permite a todos inventarem um melhor. O meme atravessa grupos de família antes do café da tarde.',
        [
            { lbl: 'ABRAÇAR A VERSÃO ANTIGA', votes: 2, res: 'A nostalgia eleitoral trabalha de graça por algumas horas.' },
            { lbl: 'NEGAR QUE SEJA VOCÊ', votes: -3, res: 'Fact-checkers encontram a foto original, o álbum e a legenda.' },
            { lbl: 'DEIXAR O MEME QUEIMAR SOZINHO', votes: 0, res: 'Ele morre em um dia, como quase tudo que parecia eterno.' },
        ], { phase: ['early', 'mid', 'late'], tags: ['fallback'], isFallback: true }),
];
