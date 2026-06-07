import { ev } from './helpers.js';

export const EARLY_EVENTS = [
    ev('entrevista_local', 'ENTREVISTA LOCAL',
        "A repórter Marcela Fontes aponta o microfone: 'Os postos estão sem médico há três meses. O que o senhor faz, concretamente?' A câmera está ligada.",
        [
            { lbl: 'PROMETER HOSPITAL EM CADA BAIRRO NO PRIMEIRO ANO', votes: 3, res: 'A promessa era impossível, mas o povo aplaudiu de pé.', promises: 1 },
            { lbl: 'EXPLICAR OS LIMITES DO ORÇAMENTO', votes: 1, res: 'Verdade dita. O estúdio ficou em silêncio.' },
            { lbl: 'CULPAR O GOVERNO ANTERIOR (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 5, res: 'Você transformou o futuro numa execução do passado.', scandal: 5 },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),

    ev('escandalo_lixeira', 'O ESCÂNDALO',
        "Às 6h17, jornais estampam você chutando uma lixeira azul. Ambientalistas exigem explicações. Seu telefone não para.",
        [
            { lbl: 'DIZER QUE A FOTO FOI IA', votes: 2, res: 'Metade acreditou. A outra metade criou você chutando monumentos.', scandal: 8 },
            { lbl: 'PEDIR DESCULPAS', votes: -2, res: 'Pronunciamento emocionado. A lixeira permaneceu em silêncio.', scandal: -5 },
            { lbl: 'DIZER QUE A LIXEIRA MERECEU (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 6, res: 'Nasceu o movimento Anti-Lixeira Opressora.', scandal: 3, setFlag: 'lixeira' },
        ], { phase: ['early', 'mid'], once: true, tags: ['scandal'], npc: 'crowd' }),

    ev('aviao_campanha', 'O AVIÃO DE CAMPANHA',
        'Pouso de emergência no interior. Em vinte minutos: carreata, três churrascos e pedido de aeroporto internacional para 12 mil habitantes.',
        [
            { lbl: 'PROMETER O AEROPORTO', votes: 4, res: 'Multidão em delírio. Nenhum especialista consultado.', promises: 1 },
            { lbl: 'EXPLICAR QUE NÃO FAZ SENTIDO (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 2, res: 'Verdade dita. Vereador decepcionado.' },
            { lbl: 'PROMETER ESTAÇÃO ESPACIAL TAMBÉM', votes: 6, res: 'A população decidiu sonhar grande.', promises: 2 },
        ], { phase: ['early'], tags: ['promise'], npc: 'crowd' }),

    ev('cafe_empresarios', 'CAFÉ COM EMPRESÁRIOS',
        'Bilionários perguntam sobre economia. Outro pergunta incentivos para barcos de luxo para gatos. Ninguém ri.',
        [
            { lbl: 'PROMETER ESTUDAR O SETOR', votes: 2, res: 'Grupo de trabalho sobre embarcações felinas criado.' },
            { lbl: 'DIZER QUE É RIDÍCULO', votes: -3, res: 'Vários milionários irritados.' },
            { lbl: 'PLANO ECONÔMICO (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 5, res: 'Alguém falou de economia. Gatos desapontados.' },
        ], { phase: ['early', 'mid'], tags: ['economy'], npc: 'crowd' }),

    ev('visita_feira', 'VISITA À FEIRA',
        'Vendedor pergunta: pastel de queijo ou de carne? Emissoras transmitem ao vivo. O país aguarda.',
        [
            { lbl: 'PASTEL DE QUEIJO', votes: 2, res: 'Produtores de carne em repúdio.' },
            { lbl: 'PASTEL DE CARNE', votes: 2, res: 'Produtores de queijo prometeram vingança.' },
            { lbl: 'UNIÃO DOS PASTÉIS (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 5, res: 'Nação dividida unida por frito.' },
        ], { phase: ['early'], tags: ['culture'], npc: 'crowd' }),

    ev('meme_presidencial', 'O MEME PRESIDENCIAL',
        'Foto com pastel virou meme. Você aparece como astronauta, gladiador e liquidificador.',
        [
            { lbl: 'ABRAÇAR O MEME (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 5, res: 'Milhões de novos seguidores.' },
            { lbl: 'PROCESSAR QUEM FEZ', votes: -4, res: 'Dez vezes mais memes.' },
            { lbl: 'IGNORAR', votes: 1, res: 'Internet entediada mudou de vítima.' },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),

    ev('revolta_capivaras', 'A REVOLTA DAS CAPIVARAS',
        'Foto com capivara viralizou. Movimento exige Ministério das Capivaras.',
        [
            { lbl: 'APOIAR O MOVIMENTO', votes: 5, res: 'Favorito das redes.' },
            { lbl: 'DIZER QUE É ABSURDO', votes: -3, res: 'Internet declarou guerra.' },
            { lbl: 'COMISSÃO DE ESTUDOS', votes: 3, res: 'Nova missão burocrática.' },
        ], { phase: ['early', 'mid'], tags: ['culture'], npc: 'crowd' }),

    ev('cafe_manha', 'CAFÉ DA MANHÃ AO VIVO',
        'Apresentadora pergunta o preço do arroz. Silêncio no estúdio.',
        [
            { lbl: 'CHUTAR UM VALOR', votes: -2, res: 'Você não faz compras há tempo.' },
            { lbl: 'ADMITIR QUE NÃO SABE', votes: 2, res: 'Sincero, pelo menos.' },
            { lbl: 'FALAR DE INFLAÇÃO (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 5, res: 'Armadilha virou aula.' },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),

    ev('influencers', 'A INVASÃO DOS INFLUENCIADORES',
        'Influencers propõem dança, pegadinhas e competição de pastel.',
        [
            { lbl: 'PARTICIPAR DE TUDO', votes: 5, res: 'Jovens adoraram. Assessores envelheceram.', fund: -1 },
            { lbl: 'SÓ DESAFIOS SEGUROS', votes: 3, res: 'Equilíbrio sem lesões.' },
            { lbl: 'RECUSAR', votes: -2, res: 'Classificado como tiozão.' },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'crowd' }),

    ev('whatsapp_vazado', 'GRUPO DE WHATSAPP VAZOU',
        'Vazou print seu num grupo "ESTRATÉGIA SERÍSSIMA" com piadas sobre eleitores e receita de miojo.',
        [
            { lbl: 'DIZER QUE O GRUPO É FALSO', votes: -3, res: 'Alguém reconheceu sua figurinha.', scandal: 10 },
            { lbl: 'PEDIR DESCULPAS E REFORMULAR EQUIPE', votes: 0, res: 'Crise contida com humildade.', scandal: -3 },
            { lbl: 'VIRAR PIADA PROPOSITALMENTE (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'Virou "candidato autêntico".' },
        ], { phase: ['early'], tags: ['scandal'], npc: 'journalist' }),

    ev('candidato_animal', 'RIVAL DE QUATRO PATAS',
        'Um cachorro chamado "Bolinha" entra na disputa por erro de cadastro. Pesquisas mostram 8% para ele.',
        [
            { lbl: 'CUMPRIMENTAR BOLINHA AO VIVO', votes: 4, res: 'Você pareceu simpático. Bolinha lambeu o microfone.' },
            { lbl: 'EXIGIR DESCLASSIFICAÇÃO (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 2, res: 'Pareceu autoritário com cães.', scandal: 5 },
            { lbl: 'PROPOR MINISTÉRIO PET', votes: 3, res: 'Donos de pets consideraram.', promises: 1 },
        ], { phase: ['early'], tags: ['rival'], npc: 'rival' }),

    ev('panfleto_errado', 'PANFLETO COM NÚMERO ERRADO',
        'Milhares de panfletos saíram com número trocado — liga para pizzaria.',
        [
            { lbl: 'ABRAÇAR A PIZZARIA', votes: 3, res: 'Pizzaria virou comitê informal.' },
            { lbl: 'REIMPRIMIR TUDO (CUSTO)', votes: 1, res: 'Correto e caro.', fund: -2 },
            { lbl: 'CULPAR GRÁFICA (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 4, res: 'Gráfica cancelada no Twitter.' },
        ], { phase: ['early'], tags: ['media'], npc: 'crowd' }),

    ev('selfie_decepção', 'SELFIE COM ELEITOR',
        'Selfie viral onde você parece desviar o olhar de um bebê. Legenda: "candidato vs futuro eleitor".',
        [
            { lbl: 'REPETIR COM 100 BEBÊS', votes: 4, res: 'Montagem humanitária.', fund: -1 },
            { lbl: 'EXPLICAR QUE ESTAVA PISCANDO', votes: 1, res: 'Poucos compraram.' },
            { lbl: 'IGNORAR E ATACAR RIVAL (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 3, res: 'Assunto desviado com sucesso.', vsRival: true },
        ], { phase: ['early'], tags: ['media'], npc: 'crowd' }),

    ev('promessa_wifi', 'INTERNET GRÁTIS NO AR',
        'Em comício improvisado prometeram Wi-Fi gratuito em praças públicas via balão.',
        [
            { lbl: 'CONFIRMAR O BALÃO', votes: 5, res: 'Engenheiros choraram.', promises: 2 },
            { lbl: 'CORRIGIR PARA "ESTUDAR VIABILIDADE"', votes: 2, res: 'Menos mágico, mais plausível.' },
            { lbl: 'DIZER QUE FOI PIADA DO ASSESSOR', votes: -1, res: 'Assessor demitido e recontratado no mesmo dia.' },
        ], { phase: ['early'], tags: ['promise'], npc: 'crowd' }),

    ev('erro_sms', 'SMS PARA ELEITOR ERRADO',
        'Campanha enviou SMS "VOTE 99999" para lista de pizza. 40 mil reclamações.',
        [
            { lbl: 'PEDIR DESCULPAS COM CUPOM DE PASTEL', votes: 3, res: 'Crise virou promoção.', fund: -1 },
            { lbl: 'CULPAR OPERADORA (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'Operadora negou tudo.', scandal: 5 },
            { lbl: 'IGNORAR', votes: -2, res: 'Print eterno.' },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),
];
