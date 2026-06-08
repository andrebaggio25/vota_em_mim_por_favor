import { ev } from './helpers.js';

export const LATE_D_EVENTS = [
    ev('ld_1', 'PLANTÃO ACENDE HOSPITAIS EM BUNKER DA MADRUGADA',
        'Na blitz final, o Dataholle transforma hospitais em contagem regressiva em Bunker da Madrugada. Um jornalista sem sono entrega um print ampliado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM BUNKER DA MADRUGADA R1 (CAR > 2)', votes: 4, res: 'Em Bunker da Madrugada, a manobra sobre hospitais ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CONFESSAR ANTES DO CORTE EM BUNKER DA MADRUGADA R2 (HON > 2)', votes: 1, res: 'Em Bunker da Madrugada, a manobra sobre hospitais ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM BUNKER DA MADRUGADA R3', votes: -2, res: 'Em Bunker da Madrugada, a manobra sobre hospitais ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 2 },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'hospitais' }),

    ev('ld_2', 'PLANTÃO ESTOURA PIX EM COZINHA DO COMITÊ',
        'Na blitz final, o Dataholle transforma PIX em contagem regressiva em Cozinha do Comitê. Uma família com cartaz entrega uma sirene cenográfica para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'DOBRAR A META SEM FREIO EM COZINHA DO COMITÊ R1 (AMB > 2)', votes: 2, res: 'Em Cozinha do Comitê, a manobra sobre PIX ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM COZINHA DO COMITÊ R2', votes: 2, res: 'Em Cozinha do Comitê, a manobra sobre PIX ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', promises: 1 },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM COZINHA DO COMITÊ R3 (FUND)', votes: 0, res: 'Em Cozinha do Comitê, a manobra sobre PIX ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', fund: -2 },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'PIX' }),

    ev('ld_3', 'PLANTÃO ENCURRALA EMENDAS EM ESTACIONAMENTO DA TV',
        'Na blitz final, o Dataholle transforma emendas em contagem regressiva em Estacionamento da TV. Um assessor pálido entrega um extrato amassado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM ESTACIONAMENTO DA TV R1 (INT > 2)', votes: 3, res: 'Em Estacionamento da TV, a manobra sobre emendas ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'COLAR A CRISE NO RIVAL EM ESTACIONAMENTO DA TV R2', votes: 1, res: 'Em Estacionamento da TV, a manobra sobre emendas ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 5, vsRival: true },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM ESTACIONAMENTO DA TV R3', votes: -4, res: 'Em Estacionamento da TV, a manobra sobre emendas ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.' },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'emendas' }),

    ev('ld_4', 'PLANTÃO QUEIMA AGROTÓXICO EM PORTA DO IML',
        'Na blitz final, o Dataholle transforma agrotóxico em contagem regressiva em Porta do IML. Uma vereadora em live entrega um boneco de posto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'TROCAR PIADA POR LUTO EM PORTA DO IML R1', votes: 2, res: 'Em Porta do IML, a manobra sobre agrotóxico ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM PORTA DO IML R2 (FUND)', votes: 3, res: 'Em Porta do IML, a manobra sobre agrotóxico ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM PORTA DO IML R3', votes: -5, res: 'Em Porta do IML, a manobra sobre agrotóxico ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 8 },
        ], { phase: ['late'], minDay: 21, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('ld_5', 'PLANTÃO ARRASTA PRIVATIZAÇÃO EM CAMARIM DO RIVAL',
        'Na blitz final, o Dataholle transforma privatização em contagem regressiva em Camarim do Rival. Um motorista de app entrega uma claquete de crise para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM CAMARIM DO RIVAL R1 (INT > 3)', votes: 4, res: 'Em Camarim do Rival, a manobra sobre privatização ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM CAMARIM DO RIVAL R2', votes: 1, res: 'Em Camarim do Rival, a manobra sobre privatização ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', promises: 1 },
            { lbl: 'COLAR A CRISE NO RIVAL EM CAMARIM DO RIVAL R3', votes: -2, res: 'Em Camarim do Rival, a manobra sobre privatização ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 6, vsRival: true },
        ], { phase: ['late'], minDay: 22, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'privatização' }),

    ev('ld_6', 'PLANTÃO DERRUBA APOSENTADORIA EM CORREDOR DA UPA',
        'Na blitz final, o Dataholle transforma aposentadoria em contagem regressiva em Corredor da UPA. Um técnico do dataholle entrega um crachá vencido para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM CORREDOR DA UPA R1', votes: 2, res: 'Em Corredor da UPA, a manobra sobre aposentadoria ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 3 },
            { lbl: 'CONFESSAR ANTES DO CORTE EM CORREDOR DA UPA R2 (HON > 2)', votes: 1, res: 'Em Corredor da UPA, a manobra sobre aposentadoria ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM CORREDOR DA UPA R3', votes: -2, res: 'Em Corredor da UPA, a manobra sobre aposentadoria ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 23, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aposentadoria' }),

    ev('ld_7', 'PLANTÃO VIGIA COMBUSTÍVEL EM SALA SEM JANELA',
        'Na blitz final, o Dataholle transforma combustível em contagem regressiva em Sala Sem Janela. Uma líder comunitária entrega um contrato borrado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM SALA SEM JANELA R1 (CAR > 2)', votes: 3, res: 'Em Sala Sem Janela, a manobra sobre combustível ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM SALA SEM JANELA R2', votes: -5, res: 'Em Sala Sem Janela, a manobra sobre combustível ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM SALA SEM JANELA R3', votes: -1, res: 'Em Sala Sem Janela, a manobra sobre combustível ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 4 },
        ], { phase: ['late'], minDay: 24, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'combustível' }),

    ev('ld_8', 'PLANTÃO REVELA ALUGUEL EM TERREIRO DA PESQUISA',
        'Na blitz final, o Dataholle transforma aluguel em contagem regressiva em Terreiro da Pesquisa. Um cartola sorridente entrega uma ata sem assinatura para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM TERREIRO DA PESQUISA R1 (FUND)', votes: 4, res: 'Em Terreiro da Pesquisa, a manobra sobre aluguel ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 2, fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM TERREIRO DA PESQUISA R2', votes: -2, res: 'Em Terreiro da Pesquisa, a manobra sobre aluguel ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.' },
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM TERREIRO DA PESQUISA R3', votes: 1, res: 'Em Terreiro da Pesquisa, a manobra sobre aluguel ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 5 },
        ], { phase: ['late'], minDay: 21, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aluguel' }),

    ev('ld_9', 'PLANTÃO SATURA DENGUE EM VARANDA DO SINDICATO',
        'Na blitz final, o Dataholle transforma dengue em contagem regressiva em Varanda do Sindicato. Uma estudante filmando entrega um recibo fluorescente para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM VARANDA DO SINDICATO R1', votes: 5, res: 'Em Varanda do Sindicato, a manobra sobre dengue ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 4, promises: 2 },
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM VARANDA DO SINDICATO R2 (INT > 2)', votes: 2, res: 'Em Varanda do Sindicato, a manobra sobre dengue ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['late'], minDay: 22, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'dengue' }),

    ev('ld_10', 'PLANTÃO CORTA ENCHENTE EM GARAGEM DA ENCHENTE',
        'Na blitz final, o Dataholle transforma enchente em contagem regressiva em Garagem da Enchente. Um advogado de plantão entrega um cartaz torto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'DOBRAR A META SEM FREIO EM GARAGEM DA ENCHENTE R1 (AMB > 2)', votes: 2, res: 'Em Garagem da Enchente, a manobra sobre enchente ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM GARAGEM DA ENCHENTE R2 (FUND)', votes: 3, res: 'Em Garagem da Enchente, a manobra sobre enchente ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM GARAGEM DA ENCHENTE R3', votes: -3, res: 'Em Garagem da Enchente, a manobra sobre enchente ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.' },
        ], { phase: ['late'], minDay: 23, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'enchente' }),

    ev('ld_11', 'PLANTÃO ACENDE APLICATIVO EM TENDA DOS FISCAIS',
        'Na blitz final, o Dataholle transforma aplicativo em contagem regressiva em Tenda dos Fiscais. Um jornalista sem sono entrega uma câmera na cara para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'LEVAR BOLINHA PARA A CÂMERA EM TENDA DOS FISCAIS R1', votes: 3, res: 'Em Tenda dos Fiscais, a manobra sobre aplicativo ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', setFlag: 'bolinha_meme' },
            { lbl: 'COLAR A CRISE NO RIVAL EM TENDA DOS FISCAIS R2', votes: -2, res: 'Em Tenda dos Fiscais, a manobra sobre aplicativo ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM TENDA DOS FISCAIS R3', votes: 2, res: 'Em Tenda dos Fiscais, a manobra sobre aplicativo ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', promises: 1 },
        ], { phase: ['late'], minDay: 24, tags: ['economy'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aplicativo' }),

    ev('ld_12', 'PLANTÃO ESTOURA INFLUENCER EM DEQUE DO APLICATIVO',
        'Na blitz final, o Dataholle transforma influencer em contagem regressiva em Deque do Aplicativo. Uma família com cartaz entrega um notebook travado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CONFESSAR ANTES DO CORTE EM DEQUE DO APLICATIVO R1 (HON > 2)', votes: 1, res: 'Em Deque do Aplicativo, a manobra sobre influencer ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM DEQUE DO APLICATIVO R2 (MAN > 3)', votes: 2, res: 'Em Deque do Aplicativo, a manobra sobre influencer ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ACUSAR A REDAÇÃO DE TEATRO EM DEQUE DO APLICATIVO R3', votes: 3, res: 'Em Deque do Aplicativo, a manobra sobre influencer ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['late'], minDay: 21, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('ld_13', 'PLANTÃO ENCURRALA CPI EM MESA DOS PASTÉIS',
        'Na blitz final, o Dataholle transforma CPI em contagem regressiva em Mesa dos Pastéis. Um assessor pálido entrega uma pesquisa rasurada para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CORTAR PROMESSA NO OSSO EM MESA DOS PASTÉIS R1', votes: 2, res: 'Em Mesa dos Pastéis, a manobra sobre CPI ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM MESA DOS PASTÉIS R2', votes: 3, res: 'Em Mesa dos Pastéis, a manobra sobre CPI ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 5, promises: 2 },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM MESA DOS PASTÉIS R3 (MAN > 2)', votes: 2, res: 'Em Mesa dos Pastéis, a manobra sobre CPI ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['late'], minDay: 22, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'CPI' }),

    ev('ld_14', 'PLANTÃO QUEIMA URNA EM HELIPONTO DA CPI',
        'Na blitz final, o Dataholle transforma urna em contagem regressiva em Heliponto da CPI. Uma vereadora em live entrega um copo de café frio para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM HELIPONTO DA CPI R1', votes: 2, res: 'Em Heliponto da CPI, a manobra sobre urna ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.' },
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM HELIPONTO DA CPI R2 (CAR > 3)', votes: 4, res: 'Em Heliponto da CPI, a manobra sobre urna ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM HELIPONTO DA CPI R3', votes: -3, res: 'Em Heliponto da CPI, a manobra sobre urna ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 7 },
        ], { phase: ['late'], minDay: 23, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'urna' }),

    ev('ld_15', 'PLANTÃO ARRASTA CARTÓRIO EM CABINE DA URNA',
        'Na blitz final, o Dataholle transforma cartório em contagem regressiva em Cabine da Urna. Um motorista de app entrega um banner remendado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM CABINE DA URNA R1', votes: 2, res: 'Em Cabine da Urna, a manobra sobre cartório ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', promises: 1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM CABINE DA URNA R2', votes: -2, res: 'Em Cabine da Urna, a manobra sobre cartório ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.' },
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM CABINE DA URNA R3 (INT > 2)', votes: 3, res: 'Em Cabine da Urna, a manobra sobre cartório ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['late'], minDay: 24, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'cartório' }),

    ev('ld_16', 'PLANTÃO DERRUBA SINDICATO EM FUNDO DA GRÁFICA',
        'Na blitz final, o Dataholle transforma sindicato em contagem regressiva em Fundo da Gráfica. Um técnico do dataholle entrega um print ampliado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM FUNDO DA GRÁFICA R1 (CAR > 2)', votes: 2, res: 'Em Fundo da Gráfica, a manobra sobre sindicato ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'COLAR A CRISE NO RIVAL EM FUNDO DA GRÁFICA R2', votes: 1, res: 'Em Fundo da Gráfica, a manobra sobre sindicato ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 3, vsRival: true },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM FUNDO DA GRÁFICA R3', votes: -3, res: 'Em Fundo da Gráfica, a manobra sobre sindicato ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.' },
        ], { phase: ['late'], minDay: 21, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('ld_17', 'PLANTÃO VIGIA IGREJA EM SAGUÃO DA IGREJA',
        'Na blitz final, o Dataholle transforma igreja em contagem regressiva em Saguão da Igreja. Uma líder comunitária entrega uma sirene cenográfica para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM SAGUÃO DA IGREJA R1 (FUND)', votes: 3, res: 'Em Saguão da Igreja, a manobra sobre igreja ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', fund: -2 },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM SAGUÃO DA IGREJA R2 (MAN > 2)', votes: 1, res: 'Em Saguão da Igreja, a manobra sobre igreja ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'TROCAR PIADA POR LUTO EM SAGUÃO DA IGREJA R3', votes: -1, res: 'Em Saguão da Igreja, a manobra sobre igreja ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['late'], minDay: 22, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'igreja' }),

    ev('ld_18', 'PLANTÃO REVELA TORCIDA EM BAR DA TORCIDA',
        'Na blitz final, o Dataholle transforma torcida em contagem regressiva em Bar da Torcida. Um cartola sorridente entrega um extrato amassado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM BAR DA TORCIDA R1', votes: 2, res: 'Em Bar da Torcida, a manobra sobre torcida ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.' },
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM BAR DA TORCIDA R2', votes: 1, res: 'Em Bar da Torcida, a manobra sobre torcida ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.' },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM BAR DA TORCIDA R3', votes: -4, res: 'Em Bar da Torcida, a manobra sobre torcida ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 23, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'torcida' }),

    ev('ld_19', 'PLANTÃO SATURA MANIFESTAÇÃO EM ESCADARIA DO PROTESTO',
        'Na blitz final, o Dataholle transforma manifestação em contagem regressiva em Escadaria do Protesto. Uma estudante filmando entrega um boneco de posto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM ESCADARIA DO PROTESTO R1 (CAR > 2)', votes: 4, res: 'Em Escadaria do Protesto, a manobra sobre manifestação ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CONFESSAR ANTES DO CORTE EM ESCADARIA DO PROTESTO R2 (HON > 2)', votes: 1, res: 'Em Escadaria do Protesto, a manobra sobre manifestação ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM ESCADARIA DO PROTESTO R3', votes: -2, res: 'Em Escadaria do Protesto, a manobra sobre manifestação ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 2 },
        ], { phase: ['late'], minDay: 24, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'manifestação' }),

    ev('ld_20', 'PLANTÃO CORTA DEEPFAKE EM PORÃO DO DEEPFAKE',
        'Na blitz final, o Dataholle transforma deepfake em contagem regressiva em Porão do Deepfake. Um advogado de plantão entrega uma claquete de crise para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'DOBRAR A META SEM FREIO EM PORÃO DO DEEPFAKE R1 (AMB > 2)', votes: 2, res: 'Em Porão do Deepfake, a manobra sobre deepfake ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM PORÃO DO DEEPFAKE R2', votes: 2, res: 'Em Porão do Deepfake, a manobra sobre deepfake ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', promises: 1 },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM PORÃO DO DEEPFAKE R3 (FUND)', votes: 0, res: 'Em Porão do Deepfake, a manobra sobre deepfake ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', fund: -2 },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'deepfake' }),

    ev('ld_21', 'PLANTÃO ACENDE WHATSAPP EM AUDITÓRIO DAS FAMÍLIAS',
        'Na blitz final, o Dataholle transforma WhatsApp em contagem regressiva em Auditório das Famílias. Um jornalista sem sono entrega um crachá vencido para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM AUDITÓRIO DAS FAMÍLIAS R1 (INT > 2)', votes: 3, res: 'Em Auditório das Famílias, a manobra sobre WhatsApp ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'COLAR A CRISE NO RIVAL EM AUDITÓRIO DAS FAMÍLIAS R2', votes: 1, res: 'Em Auditório das Famílias, a manobra sobre WhatsApp ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 5, vsRival: true },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM AUDITÓRIO DAS FAMÍLIAS R3', votes: -4, res: 'Em Auditório das Famílias, a manobra sobre WhatsApp ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.' },
        ], { phase: ['late'], minDay: 22, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'WhatsApp' }),

    ev('ld_22', 'PLANTÃO ESTOURA TIKTOK EM PONTO DO TIKTOK',
        'Na blitz final, o Dataholle transforma TikTok em contagem regressiva em Ponto do TikTok. Uma família com cartaz entrega um contrato borrado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'TROCAR PIADA POR LUTO EM PONTO DO TIKTOK R1', votes: 2, res: 'Em Ponto do TikTok, a manobra sobre TikTok ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM PONTO DO TIKTOK R2 (FUND)', votes: 3, res: 'Em Ponto do TikTok, a manobra sobre TikTok ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM PONTO DO TIKTOK R3', votes: -5, res: 'Em Ponto do TikTok, a manobra sobre TikTok ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 8 },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'TikTok' }),

    ev('ld_23', 'PLANTÃO ENCURRALA PODCAST EM CABINE DO PODCAST',
        'Na blitz final, o Dataholle transforma podcast em contagem regressiva em Cabine do Podcast. Um assessor pálido entrega uma ata sem assinatura para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM CABINE DO PODCAST R1 (INT > 3)', votes: 4, res: 'Em Cabine do Podcast, a manobra sobre podcast ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM CABINE DO PODCAST R2', votes: 1, res: 'Em Cabine do Podcast, a manobra sobre podcast ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', promises: 1 },
            { lbl: 'COLAR A CRISE NO RIVAL EM CABINE DO PODCAST R3', votes: -2, res: 'Em Cabine do Podcast, a manobra sobre podcast ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 6, vsRival: true },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'podcast' }),

    ev('ld_24', 'PLANTÃO QUEIMA ENQUETE EM ARQUIVO DA ENQUETE',
        'Na blitz final, o Dataholle transforma enquete em contagem regressiva em Arquivo da Enquete. Uma vereadora em live entrega um recibo fluorescente para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM ARQUIVO DA ENQUETE R1', votes: 2, res: 'Em Arquivo da Enquete, a manobra sobre enquete ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 3 },
            { lbl: 'CONFESSAR ANTES DO CORTE EM ARQUIVO DA ENQUETE R2 (HON > 2)', votes: 1, res: 'Em Arquivo da Enquete, a manobra sobre enquete ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM ARQUIVO DA ENQUETE R3', votes: -2, res: 'Em Arquivo da Enquete, a manobra sobre enquete ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 21, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('ld_25', 'PLANTÃO ARRASTA INTELIGÊNCIA ARTIFICIAL EM COFRE DA IA',
        'Na blitz final, o Dataholle transforma inteligência artificial em contagem regressiva em Cofre da IA. Um motorista de app entrega um cartaz torto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM COFRE DA IA R1 (CAR > 2)', votes: 3, res: 'Em Cofre da IA, a manobra sobre inteligência artificial ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM COFRE DA IA R2', votes: -5, res: 'Em Cofre da IA, a manobra sobre inteligência artificial ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM COFRE DA IA R3', votes: -1, res: 'Em Cofre da IA, a manobra sobre inteligência artificial ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 4 },
        ], { phase: ['late'], minDay: 22, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'inteligência artificial' }),

    ev('ld_26', 'PLANTÃO DERRUBA 5G EM ANTESSALA DO 5G',
        'Na blitz final, o Dataholle transforma 5G em contagem regressiva em Antessala do 5G. Um técnico do dataholle entrega uma câmera na cara para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM ANTESSALA DO 5G R1 (FUND)', votes: 4, res: 'Em Antessala do 5G, a manobra sobre 5G ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 2, fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM ANTESSALA DO 5G R2', votes: -2, res: 'Em Antessala do 5G, a manobra sobre 5G ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.' },
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM ANTESSALA DO 5G R3', votes: 1, res: 'Em Antessala do 5G, a manobra sobre 5G ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 5 },
        ], { phase: ['late'], minDay: 23, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: '5G' }),

    ev('ld_27', 'PLANTÃO VIGIA UBER EM PONTO DO UBER',
        'Na blitz final, o Dataholle transforma Uber em contagem regressiva em Ponto do Uber. Uma líder comunitária entrega um notebook travado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM PONTO DO UBER R1', votes: 5, res: 'Em Ponto do Uber, a manobra sobre Uber ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 4, promises: 2 },
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM PONTO DO UBER R2 (INT > 2)', votes: 2, res: 'Em Ponto do Uber, a manobra sobre Uber ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['late'], minDay: 24, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Uber' }),

    ev('ld_28', 'PLANTÃO REVELA FOGUETE EM LEITO DO FOGUETE',
        'Na blitz final, o Dataholle transforma foguete em contagem regressiva em Leito do Foguete. Um cartola sorridente entrega uma pesquisa rasurada para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'DOBRAR A META SEM FREIO EM LEITO DO FOGUETE R1 (AMB > 2)', votes: 2, res: 'Em Leito do Foguete, a manobra sobre foguete ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM LEITO DO FOGUETE R2 (FUND)', votes: 3, res: 'Em Leito do Foguete, a manobra sobre foguete ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM LEITO DO FOGUETE R3', votes: -3, res: 'Em Leito do Foguete, a manobra sobre foguete ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.' },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM LEITO DO FOGUETE R4 (MAN > 3)', votes: 1, res: 'Em Leito do Foguete, a manobra sobre foguete ganha replay 4. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 6 },
        ], { phase: ['late'], minDay: 21, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('ld_29', 'PLANTÃO SATURA TETO DE GASTOS EM OFICINA DO TETO',
        'Na blitz final, o Dataholle transforma teto de gastos em contagem regressiva em Oficina do Teto. Uma estudante filmando entrega um copo de café frio para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'LEVAR BOLINHA PARA A CÂMERA EM OFICINA DO TETO R1', votes: 3, res: 'Em Oficina do Teto, a manobra sobre teto de gastos ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', setFlag: 'bolinha_meme' },
            { lbl: 'COLAR A CRISE NO RIVAL EM OFICINA DO TETO R2', votes: -2, res: 'Em Oficina do Teto, a manobra sobre teto de gastos ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM OFICINA DO TETO R3', votes: 2, res: 'Em Oficina do Teto, a manobra sobre teto de gastos ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', promises: 1 },
        ], { phase: ['late'], minDay: 22, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'teto de gastos' }),

    ev('ld_30', 'PLANTÃO CORTA AUXÍLIO EM CHURRASQUEIRA DO AUXÍLIO',
        'Na blitz final, o Dataholle transforma auxílio em contagem regressiva em Churrasqueira do Auxílio. Um advogado de plantão entrega um banner remendado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CONFESSAR ANTES DO CORTE EM CHURRASQUEIRA DO AUXÍLIO R1 (HON > 2)', votes: 1, res: 'Em Churrasqueira do Auxílio, a manobra sobre auxílio ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM CHURRASQUEIRA DO AUXÍLIO R2 (MAN > 3)', votes: 2, res: 'Em Churrasqueira do Auxílio, a manobra sobre auxílio ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ACUSAR A REDAÇÃO DE TEATRO EM CHURRASQUEIRA DO AUXÍLIO R3', votes: 3, res: 'Em Churrasqueira do Auxílio, a manobra sobre auxílio ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['late'], minDay: 23, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'auxílio' }),

    ev('ld_31', 'PLANTÃO ACENDE BOIADA EM PORTEIRA DA BOIADA',
        'Na blitz final, o Dataholle transforma boiada em contagem regressiva em Porteira da Boiada. Um jornalista sem sono entrega um print ampliado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CORTAR PROMESSA NO OSSO EM PORTEIRA DA BOIADA R1', votes: 2, res: 'Em Porteira da Boiada, a manobra sobre boiada ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM PORTEIRA DA BOIADA R2', votes: 3, res: 'Em Porteira da Boiada, a manobra sobre boiada ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 5, promises: 2 },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM PORTEIRA DA BOIADA R3 (MAN > 2)', votes: 2, res: 'Em Porteira da Boiada, a manobra sobre boiada ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['late'], minDay: 24, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'boiada' }),

    ev('ld_32', 'PLANTÃO ESTOURA CAPIVARA EM DECK DA CAPIVARA',
        'Na blitz final, o Dataholle transforma capivara em contagem regressiva em Deck da Capivara. Uma família com cartaz entrega uma sirene cenográfica para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM DECK DA CAPIVARA R1', votes: 2, res: 'Em Deck da Capivara, a manobra sobre capivara ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.' },
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM DECK DA CAPIVARA R2 (CAR > 3)', votes: 4, res: 'Em Deck da Capivara, a manobra sobre capivara ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM DECK DA CAPIVARA R3', votes: -3, res: 'Em Deck da Capivara, a manobra sobre capivara ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 7 },
        ], { phase: ['late'], minDay: 21, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'capivara' }),

    ev('ld_33', 'PLANTÃO ENCURRALA METRÔ FANTASMA EM BOCA DO METRÔ',
        'Na blitz final, o Dataholle transforma metrô fantasma em contagem regressiva em Boca do Metrô. Um assessor pálido entrega um extrato amassado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM BOCA DO METRÔ R1', votes: 2, res: 'Em Boca do Metrô, a manobra sobre metrô fantasma ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', promises: 1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM BOCA DO METRÔ R2', votes: -2, res: 'Em Boca do Metrô, a manobra sobre metrô fantasma ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.' },
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM BOCA DO METRÔ R3 (INT > 2)', votes: 3, res: 'Em Boca do Metrô, a manobra sobre metrô fantasma ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['late'], minDay: 22, tags: ['promise'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'metrô fantasma' }),

    ev('ld_34', 'PLANTÃO QUEIMA PASTEL EM BARRANCO DO PASTEL',
        'Na blitz final, o Dataholle transforma pastel em contagem regressiva em Barranco do Pastel. Uma vereadora em live entrega um boneco de posto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM BARRANCO DO PASTEL R1 (CAR > 2)', votes: 2, res: 'Em Barranco do Pastel, a manobra sobre pastel ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'COLAR A CRISE NO RIVAL EM BARRANCO DO PASTEL R2', votes: 1, res: 'Em Barranco do Pastel, a manobra sobre pastel ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 3, vsRival: true },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM BARRANCO DO PASTEL R3', votes: -3, res: 'Em Barranco do Pastel, a manobra sobre pastel ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.' },
        ], { phase: ['late'], minDay: 23, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'pastel' }),

    ev('ld_35', 'PLANTÃO ARRASTA LIXEIRA AZUL EM ALMOXARIFADO AZUL',
        'Na blitz final, o Dataholle transforma lixeira azul em contagem regressiva em Almoxarifado Azul. Um motorista de app entrega uma claquete de crise para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM ALMOXARIFADO AZUL R1 (FUND)', votes: 3, res: 'Em Almoxarifado Azul, a manobra sobre lixeira azul ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', fund: -2 },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM ALMOXARIFADO AZUL R2 (MAN > 2)', votes: 1, res: 'Em Almoxarifado Azul, a manobra sobre lixeira azul ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'TROCAR PIADA POR LUTO EM ALMOXARIFADO AZUL R3', votes: -1, res: 'Em Almoxarifado Azul, a manobra sobre lixeira azul ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['late'], minDay: 24, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'lixeira azul' }),

    ev('ld_36', 'PLANTÃO DERRUBA DATAHOLLE EM REDAÇÃO DATAHOLLE',
        'Na blitz final, o Dataholle transforma Dataholle em contagem regressiva em Redação Dataholle. Um técnico do dataholle entrega um crachá vencido para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM REDAÇÃO DATAHOLLE R1', votes: 2, res: 'Em Redação Dataholle, a manobra sobre Dataholle ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.' },
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM REDAÇÃO DATAHOLLE R2', votes: 1, res: 'Em Redação Dataholle, a manobra sobre Dataholle ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.' },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM REDAÇÃO DATAHOLLE R3', votes: -4, res: 'Em Redação Dataholle, a manobra sobre Dataholle ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 21, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('ld_37', 'PLANTÃO VIGIA BOLINHA EM CANIL DA LIVE',
        'Na blitz final, o Dataholle transforma Bolinha em contagem regressiva em Canil da Live. Uma líder comunitária entrega um contrato borrado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM CANIL DA LIVE R1 (CAR > 2)', votes: 4, res: 'Em Canil da Live, a manobra sobre Bolinha ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CONFESSAR ANTES DO CORTE EM CANIL DA LIVE R2 (HON > 2)', votes: 1, res: 'Em Canil da Live, a manobra sobre Bolinha ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM CANIL DA LIVE R3', votes: -2, res: 'Em Canil da Live, a manobra sobre Bolinha ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 2 },
        ], { phase: ['late'], minDay: 22, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Bolinha' }),

    ev('ld_38', 'PLANTÃO REVELA GERADOR ELÉTRICO EM CONTAINER DO GERADOR',
        'Na blitz final, o Dataholle transforma gerador elétrico em contagem regressiva em Container do Gerador. Um cartola sorridente entrega uma ata sem assinatura para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'DOBRAR A META SEM FREIO EM CONTAINER DO GERADOR R1 (AMB > 2)', votes: 2, res: 'Em Container do Gerador, a manobra sobre gerador elétrico ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM CONTAINER DO GERADOR R2', votes: 2, res: 'Em Container do Gerador, a manobra sobre gerador elétrico ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', promises: 1 },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM CONTAINER DO GERADOR R3 (FUND)', votes: 0, res: 'Em Container do Gerador, a manobra sobre gerador elétrico ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', fund: -2 },
        ], { phase: ['late'], minDay: 23, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'gerador elétrico' }),

    ev('ld_39', 'PLANTÃO SATURA MEME SEM CONTEXTO EM MURAL DO MEME',
        'Na blitz final, o Dataholle transforma meme sem contexto em contagem regressiva em Mural do Meme. Uma estudante filmando entrega um recibo fluorescente para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM MURAL DO MEME R1 (INT > 2)', votes: 3, res: 'Em Mural do Meme, a manobra sobre meme sem contexto ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'COLAR A CRISE NO RIVAL EM MURAL DO MEME R2', votes: 1, res: 'Em Mural do Meme, a manobra sobre meme sem contexto ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 5, vsRival: true },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM MURAL DO MEME R3', votes: -4, res: 'Em Mural do Meme, a manobra sobre meme sem contexto ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.' },
        ], { phase: ['late'], minDay: 24, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'meme sem contexto' }),

    ev('ld_40', 'PLANTÃO CORTA COMIC SANS EM TIPOGRAFIA COMIC SANS',
        'Na blitz final, o Dataholle transforma Comic Sans em contagem regressiva em Tipografia Comic Sans. Um advogado de plantão entrega um cartaz torto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'TROCAR PIADA POR LUTO EM TIPOGRAFIA COMIC SANS R1', votes: 2, res: 'Em Tipografia Comic Sans, a manobra sobre Comic Sans ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM TIPOGRAFIA COMIC SANS R2 (FUND)', votes: 3, res: 'Em Tipografia Comic Sans, a manobra sobre Comic Sans ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM TIPOGRAFIA COMIC SANS R3', votes: -5, res: 'Em Tipografia Comic Sans, a manobra sobre Comic Sans ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 8 },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('ld_41', 'PLANTÃO ACENDE ESTAGIÁRIO EM MESA DO ESTAGIÁRIO',
        'Na blitz final, o Dataholle transforma estagiário em contagem regressiva em Mesa do Estagiário. Um jornalista sem sono entrega uma câmera na cara para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM MESA DO ESTAGIÁRIO R1 (INT > 3)', votes: 4, res: 'Em Mesa do Estagiário, a manobra sobre estagiário ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM MESA DO ESTAGIÁRIO R2', votes: 1, res: 'Em Mesa do Estagiário, a manobra sobre estagiário ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', promises: 1 },
            { lbl: 'COLAR A CRISE NO RIVAL EM MESA DO ESTAGIÁRIO R3', votes: -2, res: 'Em Mesa do Estagiário, a manobra sobre estagiário ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 6, vsRival: true },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'estagiário' }),

    ev('ld_42', 'PLANTÃO ESTOURA SANEAMENTO EM RESERVATÓRIO SECO',
        'Na blitz final, o Dataholle transforma saneamento em contagem regressiva em Reservatório Seco. Uma família com cartaz entrega um notebook travado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM RESERVATÓRIO SECO R1', votes: 2, res: 'Em Reservatório Seco, a manobra sobre saneamento ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 3 },
            { lbl: 'CONFESSAR ANTES DO CORTE EM RESERVATÓRIO SECO R2 (HON > 2)', votes: 1, res: 'Em Reservatório Seco, a manobra sobre saneamento ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM RESERVATÓRIO SECO R3', votes: -2, res: 'Em Reservatório Seco, a manobra sobre saneamento ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', opponentGain: { op_media: 2 } },
            { lbl: 'TROCAR PIADA POR LUTO EM RESERVATÓRIO SECO R4', votes: 0, res: 'Em Reservatório Seco, a manobra sobre saneamento ganha replay 4. A crise perde volume por um minuto e volta com vinheta nova.', scandal: -2, fund: 1 },
        ], { phase: ['late'], minDay: 23, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'saneamento' }),

    ev('ld_43', 'PLANTÃO ENCURRALA EDUCAÇÃO EM ESCOLA FECHADA',
        'Na blitz final, o Dataholle transforma educação em contagem regressiva em Escola Fechada. Um assessor pálido entrega uma pesquisa rasurada para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM ESCOLA FECHADA R1 (CAR > 2)', votes: 3, res: 'Em Escola Fechada, a manobra sobre educação ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM ESCOLA FECHADA R2', votes: -5, res: 'Em Escola Fechada, a manobra sobre educação ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM ESCOLA FECHADA R3', votes: -1, res: 'Em Escola Fechada, a manobra sobre educação ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 4 },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'educação' }),

    ev('ld_44', 'PLANTÃO QUEIMA ÔNIBUS EM TERMINAL TRAVADO',
        'Na blitz final, o Dataholle transforma ônibus em contagem regressiva em Terminal Travado. Uma vereadora em live entrega um copo de café frio para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM TERMINAL TRAVADO R1 (FUND)', votes: 4, res: 'Em Terminal Travado, a manobra sobre ônibus ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 2, fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM TERMINAL TRAVADO R2', votes: -2, res: 'Em Terminal Travado, a manobra sobre ônibus ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.' },
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM TERMINAL TRAVADO R3', votes: 1, res: 'Em Terminal Travado, a manobra sobre ônibus ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 5 },
        ], { phase: ['late'], minDay: 21, tags: ['scandal'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'ônibus' }),

    ev('ld_45', 'PLANTÃO ARRASTA HOSPITAIS EM PRONTO SOCORRO LOTADO',
        'Na blitz final, o Dataholle transforma hospitais em contagem regressiva em Pronto Socorro Lotado. Um motorista de app entrega um banner remendado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM PRONTO SOCORRO LOTADO R1', votes: 5, res: 'Em Pronto Socorro Lotado, a manobra sobre hospitais ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 4, promises: 2 },
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM PRONTO SOCORRO LOTADO R2 (INT > 2)', votes: 2, res: 'Em Pronto Socorro Lotado, a manobra sobre hospitais ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['late'], minDay: 22, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'hospitais' }),

    ev('ld_46', 'PLANTÃO DERRUBA PIX EM CAIXA DO PIX',
        'Na blitz final, o Dataholle transforma PIX em contagem regressiva em Caixa do PIX. Um técnico do dataholle entrega um print ampliado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'DOBRAR A META SEM FREIO EM CAIXA DO PIX R1 (AMB > 2)', votes: 2, res: 'Em Caixa do PIX, a manobra sobre PIX ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM CAIXA DO PIX R2 (FUND)', votes: 3, res: 'Em Caixa do PIX, a manobra sobre PIX ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM CAIXA DO PIX R3', votes: -3, res: 'Em Caixa do PIX, a manobra sobre PIX ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.' },
        ], { phase: ['late'], minDay: 23, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'PIX' }),

    ev('ld_47', 'PLANTÃO VIGIA EMENDAS EM ELEVADOR DAS EMENDAS',
        'Na blitz final, o Dataholle transforma emendas em contagem regressiva em Elevador das Emendas. Uma líder comunitária entrega uma sirene cenográfica para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'LEVAR BOLINHA PARA A CÂMERA EM ELEVADOR DAS EMENDAS R1', votes: 3, res: 'Em Elevador das Emendas, a manobra sobre emendas ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', setFlag: 'bolinha_meme' },
            { lbl: 'COLAR A CRISE NO RIVAL EM ELEVADOR DAS EMENDAS R2', votes: -2, res: 'Em Elevador das Emendas, a manobra sobre emendas ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM ELEVADOR DAS EMENDAS R3', votes: 2, res: 'Em Elevador das Emendas, a manobra sobre emendas ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', promises: 1 },
        ], { phase: ['late'], minDay: 24, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'emendas' }),

    ev('ld_48', 'PLANTÃO REVELA AGROTÓXICO EM PLANTAÇÃO FILMADA',
        'Na blitz final, o Dataholle transforma agrotóxico em contagem regressiva em Plantação Filmada. Um cartola sorridente entrega um extrato amassado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CONFESSAR ANTES DO CORTE EM PLANTAÇÃO FILMADA R1 (HON > 2)', votes: 1, res: 'Em Plantação Filmada, a manobra sobre agrotóxico ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM PLANTAÇÃO FILMADA R2 (MAN > 3)', votes: 2, res: 'Em Plantação Filmada, a manobra sobre agrotóxico ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ACUSAR A REDAÇÃO DE TEATRO EM PLANTAÇÃO FILMADA R3', votes: 3, res: 'Em Plantação Filmada, a manobra sobre agrotóxico ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['late'], minDay: 21, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('ld_49', 'PLANTÃO SATURA PRIVATIZAÇÃO EM LEILÃO DA PRIVATIZAÇÃO',
        'Na blitz final, o Dataholle transforma privatização em contagem regressiva em Leilão da Privatização. Uma estudante filmando entrega um boneco de posto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CORTAR PROMESSA NO OSSO EM LEILÃO DA PRIVATIZAÇÃO R1', votes: 2, res: 'Em Leilão da Privatização, a manobra sobre privatização ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM LEILÃO DA PRIVATIZAÇÃO R2', votes: 3, res: 'Em Leilão da Privatização, a manobra sobre privatização ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 5, promises: 2 },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM LEILÃO DA PRIVATIZAÇÃO R3 (MAN > 2)', votes: 2, res: 'Em Leilão da Privatização, a manobra sobre privatização ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'MANIPULACAO', v: 2 } },
            { lbl: 'ESCONDER A LISTA IMPOSSÍVEL EM LEILÃO DA PRIVATIZAÇÃO R4 (PROM > 4)', votes: -1, res: 'Em Leilão da Privatização, a manobra sobre privatização ganha replay 4. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', requiresPromisesGte: 4, hidden: true },
        ], { phase: ['late'], minDay: 22, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'privatização' }),

    ev('ld_50', 'PLANTÃO CORTA APOSENTADORIA EM GUICHÊ DA APOSENTADORIA',
        'Na blitz final, o Dataholle transforma aposentadoria em contagem regressiva em Guichê da Aposentadoria. Um advogado de plantão entrega uma claquete de crise para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM GUICHÊ DA APOSENTADORIA R1', votes: 2, res: 'Em Guichê da Aposentadoria, a manobra sobre aposentadoria ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.' },
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM GUICHÊ DA APOSENTADORIA R2 (CAR > 3)', votes: 4, res: 'Em Guichê da Aposentadoria, a manobra sobre aposentadoria ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM GUICHÊ DA APOSENTADORIA R3', votes: -3, res: 'Em Guichê da Aposentadoria, a manobra sobre aposentadoria ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 7 },
        ], { phase: ['late'], minDay: 23, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'aposentadoria' }),

    ev('ld_51', 'PLANTÃO ACENDE COMBUSTÍVEL EM BOMBA DO POSTO',
        'Na blitz final, o Dataholle transforma combustível em contagem regressiva em Bomba do Posto. Um jornalista sem sono entrega um crachá vencido para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM BOMBA DO POSTO R1', votes: 2, res: 'Em Bomba do Posto, a manobra sobre combustível ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', promises: 1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM BOMBA DO POSTO R2', votes: -2, res: 'Em Bomba do Posto, a manobra sobre combustível ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.' },
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM BOMBA DO POSTO R3 (INT > 2)', votes: 3, res: 'Em Bomba do Posto, a manobra sobre combustível ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['late'], minDay: 24, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'combustível' }),

    ev('ld_52', 'PLANTÃO ESTOURA ALUGUEL EM CORTIÇO DO ALUGUEL',
        'Na blitz final, o Dataholle transforma aluguel em contagem regressiva em Cortiço do Aluguel. Uma família com cartaz entrega um contrato borrado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM CORTIÇO DO ALUGUEL R1 (CAR > 2)', votes: 2, res: 'Em Cortiço do Aluguel, a manobra sobre aluguel ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'COLAR A CRISE NO RIVAL EM CORTIÇO DO ALUGUEL R2', votes: 1, res: 'Em Cortiço do Aluguel, a manobra sobre aluguel ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 3, vsRival: true },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM CORTIÇO DO ALUGUEL R3', votes: -3, res: 'Em Cortiço do Aluguel, a manobra sobre aluguel ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.' },
        ], { phase: ['late'], minDay: 21, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aluguel' }),

    ev('ld_53', 'PLANTÃO ENCURRALA DENGUE EM UBS DA DENGUE',
        'Na blitz final, o Dataholle transforma dengue em contagem regressiva em UBS da Dengue. Um assessor pálido entrega uma ata sem assinatura para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM UBS DA DENGUE R1 (FUND)', votes: 3, res: 'Em UBS da Dengue, a manobra sobre dengue ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', fund: -2 },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM UBS DA DENGUE R2 (MAN > 2)', votes: 1, res: 'Em UBS da Dengue, a manobra sobre dengue ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'TROCAR PIADA POR LUTO EM UBS DA DENGUE R3', votes: -1, res: 'Em UBS da Dengue, a manobra sobre dengue ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['late'], minDay: 22, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'dengue' }),

    ev('ld_54', 'PLANTÃO QUEIMA ENCHENTE EM BARCO DA ENCHENTE',
        'Na blitz final, o Dataholle transforma enchente em contagem regressiva em Barco da Enchente. Uma vereadora em live entrega um recibo fluorescente para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM BARCO DA ENCHENTE R1', votes: 2, res: 'Em Barco da Enchente, a manobra sobre enchente ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.' },
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM BARCO DA ENCHENTE R2', votes: 1, res: 'Em Barco da Enchente, a manobra sobre enchente ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.' },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM BARCO DA ENCHENTE R3', votes: -4, res: 'Em Barco da Enchente, a manobra sobre enchente ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 23, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enchente' }),

    ev('ld_55', 'PLANTÃO ARRASTA APLICATIVO EM SERVIDOR DO APP',
        'Na blitz final, o Dataholle transforma aplicativo em contagem regressiva em Servidor do App. Um motorista de app entrega um cartaz torto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM SERVIDOR DO APP R1 (CAR > 2)', votes: 4, res: 'Em Servidor do App, a manobra sobre aplicativo ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CONFESSAR ANTES DO CORTE EM SERVIDOR DO APP R2 (HON > 2)', votes: 1, res: 'Em Servidor do App, a manobra sobre aplicativo ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM SERVIDOR DO APP R3', votes: -2, res: 'Em Servidor do App, a manobra sobre aplicativo ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 2 },
        ], { phase: ['late'], minDay: 24, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'aplicativo' }),

    ev('ld_56', 'PLANTÃO DERRUBA INFLUENCER EM RING LIGHT DO INFLUENCER',
        'Na blitz final, o Dataholle transforma influencer em contagem regressiva em Ring Light do Influencer. Um técnico do dataholle entrega uma câmera na cara para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'DOBRAR A META SEM FREIO EM RING LIGHT DO INFLUENCER R1 (AMB > 2)', votes: 2, res: 'Em Ring Light do Influencer, a manobra sobre influencer ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM RING LIGHT DO INFLUENCER R2', votes: 2, res: 'Em Ring Light do Influencer, a manobra sobre influencer ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', promises: 1 },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM RING LIGHT DO INFLUENCER R3 (FUND)', votes: 0, res: 'Em Ring Light do Influencer, a manobra sobre influencer ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', fund: -2 },
            { lbl: 'TROCAR PIADA POR LUTO EM RING LIGHT DO INFLUENCER R4', votes: 0, res: 'Em Ring Light do Influencer, a manobra sobre influencer ganha replay 4. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: -2, fund: 1 },
        ], { phase: ['late'], minDay: 21, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('ld_57', 'PLANTÃO VIGIA CPI EM ARQUIVO DA CPI',
        'Na blitz final, o Dataholle transforma CPI em contagem regressiva em Arquivo da CPI. Uma líder comunitária entrega um notebook travado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM ARQUIVO DA CPI R1 (INT > 2)', votes: 3, res: 'Em Arquivo da CPI, a manobra sobre CPI ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'COLAR A CRISE NO RIVAL EM ARQUIVO DA CPI R2', votes: 1, res: 'Em Arquivo da CPI, a manobra sobre CPI ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 5, vsRival: true },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM ARQUIVO DA CPI R3', votes: -4, res: 'Em Arquivo da CPI, a manobra sobre CPI ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.' },
        ], { phase: ['late'], minDay: 22, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'CPI' }),

    ev('ld_58', 'PLANTÃO REVELA URNA EM SALA DA ZERÉSIMA',
        'Na blitz final, o Dataholle transforma urna em contagem regressiva em Sala da Zerésima. Um cartola sorridente entrega uma pesquisa rasurada para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'TROCAR PIADA POR LUTO EM SALA DA ZERÉSIMA R1', votes: 2, res: 'Em Sala da Zerésima, a manobra sobre urna ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM SALA DA ZERÉSIMA R2 (FUND)', votes: 3, res: 'Em Sala da Zerésima, a manobra sobre urna ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM SALA DA ZERÉSIMA R3', votes: -5, res: 'Em Sala da Zerésima, a manobra sobre urna ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 8 },
        ], { phase: ['late'], minDay: 23, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'urna' }),

    ev('ld_59', 'PLANTÃO SATURA CARTÓRIO EM BALCÃO DO CARTÓRIO',
        'Na blitz final, o Dataholle transforma cartório em contagem regressiva em Balcão do Cartório. Uma estudante filmando entrega um copo de café frio para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM BALCÃO DO CARTÓRIO R1 (INT > 3)', votes: 4, res: 'Em Balcão do Cartório, a manobra sobre cartório ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM BALCÃO DO CARTÓRIO R2', votes: 1, res: 'Em Balcão do Cartório, a manobra sobre cartório ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', promises: 1 },
            { lbl: 'COLAR A CRISE NO RIVAL EM BALCÃO DO CARTÓRIO R3', votes: -2, res: 'Em Balcão do Cartório, a manobra sobre cartório ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 6, vsRival: true },
        ], { phase: ['late'], minDay: 24, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'cartório' }),

    ev('ld_60', 'PLANTÃO CORTA SINDICATO EM PLENÁRIA DO SINDICATO',
        'Na blitz final, o Dataholle transforma sindicato em contagem regressiva em Plenária do Sindicato. Um advogado de plantão entrega um banner remendado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM PLENÁRIA DO SINDICATO R1', votes: 2, res: 'Em Plenária do Sindicato, a manobra sobre sindicato ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 3 },
            { lbl: 'CONFESSAR ANTES DO CORTE EM PLENÁRIA DO SINDICATO R2 (HON > 2)', votes: 1, res: 'Em Plenária do Sindicato, a manobra sobre sindicato ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM PLENÁRIA DO SINDICATO R3', votes: -2, res: 'Em Plenária do Sindicato, a manobra sobre sindicato ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('ld_61', 'PLANTÃO ACENDE IGREJA EM BANCO DA IGREJA',
        'Na blitz final, o Dataholle transforma igreja em contagem regressiva em Banco da Igreja. Um jornalista sem sono entrega um print ampliado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM BANCO DA IGREJA R1 (CAR > 2)', votes: 3, res: 'Em Banco da Igreja, a manobra sobre igreja ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM BANCO DA IGREJA R2', votes: -5, res: 'Em Banco da Igreja, a manobra sobre igreja ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM BANCO DA IGREJA R3', votes: -1, res: 'Em Banco da Igreja, a manobra sobre igreja ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 4 },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'igreja' }),

    ev('ld_62', 'PLANTÃO ESTOURA TORCIDA EM PORTÃO DA TORCIDA',
        'Na blitz final, o Dataholle transforma torcida em contagem regressiva em Portão da Torcida. Uma família com cartaz entrega uma sirene cenográfica para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM PORTÃO DA TORCIDA R1 (FUND)', votes: 4, res: 'Em Portão da Torcida, a manobra sobre torcida ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 2, fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM PORTÃO DA TORCIDA R2', votes: -2, res: 'Em Portão da Torcida, a manobra sobre torcida ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.' },
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM PORTÃO DA TORCIDA R3', votes: 1, res: 'Em Portão da Torcida, a manobra sobre torcida ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 5 },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'torcida' }),

    ev('ld_63', 'PLANTÃO ENCURRALA MANIFESTAÇÃO EM CORDÃO DA MANIFESTAÇÃO',
        'Na blitz final, o Dataholle transforma manifestação em contagem regressiva em Cordão da Manifestação. Um assessor pálido entrega um extrato amassado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM CORDÃO DA MANIFESTAÇÃO R1', votes: 5, res: 'Em Cordão da Manifestação, a manobra sobre manifestação ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 4, promises: 2 },
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM CORDÃO DA MANIFESTAÇÃO R2 (INT > 2)', votes: 2, res: 'Em Cordão da Manifestação, a manobra sobre manifestação ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['late'], minDay: 24, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'manifestação' }),

    ev('ld_64', 'PLANTÃO QUEIMA DEEPFAKE EM ESTÚDIO FALSO',
        'Na blitz final, o Dataholle transforma deepfake em contagem regressiva em Estúdio Falso. Uma vereadora em live entrega um boneco de posto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'DOBRAR A META SEM FREIO EM ESTÚDIO FALSO R1 (AMB > 2)', votes: 2, res: 'Em Estúdio Falso, a manobra sobre deepfake ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM ESTÚDIO FALSO R2 (FUND)', votes: 3, res: 'Em Estúdio Falso, a manobra sobre deepfake ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM ESTÚDIO FALSO R3', votes: -3, res: 'Em Estúdio Falso, a manobra sobre deepfake ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.' },
        ], { phase: ['late'], minDay: 21, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'deepfake' }),

    ev('ld_65', 'PLANTÃO ARRASTA WHATSAPP EM GRUPO DO WHATSAPP',
        'Na blitz final, o Dataholle transforma WhatsApp em contagem regressiva em Grupo do WhatsApp. Um motorista de app entrega uma claquete de crise para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'LEVAR BOLINHA PARA A CÂMERA EM GRUPO DO WHATSAPP R1', votes: 3, res: 'Em Grupo do WhatsApp, a manobra sobre WhatsApp ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', setFlag: 'bolinha_meme' },
            { lbl: 'COLAR A CRISE NO RIVAL EM GRUPO DO WHATSAPP R2', votes: -2, res: 'Em Grupo do WhatsApp, a manobra sobre WhatsApp ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM GRUPO DO WHATSAPP R3', votes: 2, res: 'Em Grupo do WhatsApp, a manobra sobre WhatsApp ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', promises: 1 },
        ], { phase: ['late'], minDay: 22, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'WhatsApp' }),

    ev('ld_66', 'PLANTÃO DERRUBA TIKTOK EM COREOGRAFIA TIKTOK',
        'Na blitz final, o Dataholle transforma TikTok em contagem regressiva em Coreografia TikTok. Um técnico do dataholle entrega um crachá vencido para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CONFESSAR ANTES DO CORTE EM COREOGRAFIA TIKTOK R1 (HON > 2)', votes: 1, res: 'Em Coreografia TikTok, a manobra sobre TikTok ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM COREOGRAFIA TIKTOK R2 (MAN > 3)', votes: 2, res: 'Em Coreografia TikTok, a manobra sobre TikTok ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ACUSAR A REDAÇÃO DE TEATRO EM COREOGRAFIA TIKTOK R3', votes: 3, res: 'Em Coreografia TikTok, a manobra sobre TikTok ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['late'], minDay: 23, tags: ['economy'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'TikTok' }),

    ev('ld_67', 'PLANTÃO VIGIA PODCAST EM MESA DO PODCAST',
        'Na blitz final, o Dataholle transforma podcast em contagem regressiva em Mesa do Podcast. Uma líder comunitária entrega um contrato borrado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CORTAR PROMESSA NO OSSO EM MESA DO PODCAST R1', votes: 2, res: 'Em Mesa do Podcast, a manobra sobre podcast ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM MESA DO PODCAST R2', votes: 3, res: 'Em Mesa do Podcast, a manobra sobre podcast ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 5, promises: 2 },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM MESA DO PODCAST R3 (MAN > 2)', votes: 2, res: 'Em Mesa do Podcast, a manobra sobre podcast ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['late'], minDay: 24, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'podcast' }),

    ev('ld_68', 'PLANTÃO REVELA ENQUETE EM TOTEM DA ENQUETE',
        'Na blitz final, o Dataholle transforma enquete em contagem regressiva em Totem da Enquete. Um cartola sorridente entrega uma ata sem assinatura para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM TOTEM DA ENQUETE R1', votes: 2, res: 'Em Totem da Enquete, a manobra sobre enquete ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.' },
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM TOTEM DA ENQUETE R2 (CAR > 3)', votes: 4, res: 'Em Totem da Enquete, a manobra sobre enquete ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM TOTEM DA ENQUETE R3', votes: -3, res: 'Em Totem da Enquete, a manobra sobre enquete ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 7 },
        ], { phase: ['late'], minDay: 21, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('ld_69', 'PLANTÃO SATURA INTELIGÊNCIA ARTIFICIAL EM SERVIDOR DA IA',
        'Na blitz final, o Dataholle transforma inteligência artificial em contagem regressiva em Servidor da IA. Uma estudante filmando entrega um recibo fluorescente para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM SERVIDOR DA IA R1', votes: 2, res: 'Em Servidor da IA, a manobra sobre inteligência artificial ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', promises: 1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM SERVIDOR DA IA R2', votes: -2, res: 'Em Servidor da IA, a manobra sobre inteligência artificial ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.' },
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM SERVIDOR DA IA R3 (INT > 2)', votes: 3, res: 'Em Servidor da IA, a manobra sobre inteligência artificial ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['late'], minDay: 22, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'inteligência artificial' }),

    ev('ld_70', 'PLANTÃO CORTA 5G EM TORRE DO 5G',
        'Na blitz final, o Dataholle transforma 5G em contagem regressiva em Torre do 5G. Um advogado de plantão entrega um cartaz torto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM TORRE DO 5G R1 (CAR > 2)', votes: 2, res: 'Em Torre do 5G, a manobra sobre 5G ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'COLAR A CRISE NO RIVAL EM TORRE DO 5G R2', votes: 1, res: 'Em Torre do 5G, a manobra sobre 5G ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 3, vsRival: true },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM TORRE DO 5G R3', votes: -3, res: 'Em Torre do 5G, a manobra sobre 5G ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.' },
        ], { phase: ['late'], minDay: 23, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: '5G' }),

    ev('ld_71', 'PLANTÃO ACENDE UBER EM BANCO DO UBER',
        'Na blitz final, o Dataholle transforma Uber em contagem regressiva em Banco do Uber. Um jornalista sem sono entrega uma câmera na cara para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM BANCO DO UBER R1 (FUND)', votes: 3, res: 'Em Banco do Uber, a manobra sobre Uber ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', fund: -2 },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM BANCO DO UBER R2 (MAN > 2)', votes: 1, res: 'Em Banco do Uber, a manobra sobre Uber ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'TROCAR PIADA POR LUTO EM BANCO DO UBER R3', votes: -1, res: 'Em Banco do Uber, a manobra sobre Uber ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['late'], minDay: 24, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Uber' }),

    ev('ld_72', 'PLANTÃO ESTOURA FOGUETE EM PISTA DO FOGUETE',
        'Na blitz final, o Dataholle transforma foguete em contagem regressiva em Pista do Foguete. Uma família com cartaz entrega um notebook travado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM PISTA DO FOGUETE R1', votes: 2, res: 'Em Pista do Foguete, a manobra sobre foguete ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.' },
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM PISTA DO FOGUETE R2', votes: 1, res: 'Em Pista do Foguete, a manobra sobre foguete ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.' },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM PISTA DO FOGUETE R3', votes: -4, res: 'Em Pista do Foguete, a manobra sobre foguete ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 21, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('ld_73', 'PLANTÃO ENCURRALA TETO DE GASTOS EM COFRE DO TETO',
        'Na blitz final, o Dataholle transforma teto de gastos em contagem regressiva em Cofre do Teto. Um assessor pálido entrega uma pesquisa rasurada para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM COFRE DO TETO R1 (CAR > 2)', votes: 4, res: 'Em Cofre do Teto, a manobra sobre teto de gastos ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CONFESSAR ANTES DO CORTE EM COFRE DO TETO R2 (HON > 2)', votes: 1, res: 'Em Cofre do Teto, a manobra sobre teto de gastos ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM COFRE DO TETO R3', votes: -2, res: 'Em Cofre do Teto, a manobra sobre teto de gastos ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 2 },
        ], { phase: ['late'], minDay: 22, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'teto de gastos' }),

    ev('ld_74', 'PLANTÃO QUEIMA AUXÍLIO EM FILA DO AUXÍLIO',
        'Na blitz final, o Dataholle transforma auxílio em contagem regressiva em Fila do Auxílio. Uma vereadora em live entrega um copo de café frio para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'DOBRAR A META SEM FREIO EM FILA DO AUXÍLIO R1 (AMB > 2)', votes: 2, res: 'Em Fila do Auxílio, a manobra sobre auxílio ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM FILA DO AUXÍLIO R2', votes: 2, res: 'Em Fila do Auxílio, a manobra sobre auxílio ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', promises: 1 },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM FILA DO AUXÍLIO R3 (FUND)', votes: 0, res: 'Em Fila do Auxílio, a manobra sobre auxílio ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', fund: -2 },
        ], { phase: ['late'], minDay: 23, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'auxílio' }),

    ev('ld_75', 'PLANTÃO ARRASTA BOIADA EM CURRAL DOS SLIDES',
        'Na blitz final, o Dataholle transforma boiada em contagem regressiva em Curral dos Slides. Um motorista de app entrega um banner remendado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM CURRAL DOS SLIDES R1 (INT > 2)', votes: 3, res: 'Em Curral dos Slides, a manobra sobre boiada ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'COLAR A CRISE NO RIVAL EM CURRAL DOS SLIDES R2', votes: 1, res: 'Em Curral dos Slides, a manobra sobre boiada ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 5, vsRival: true },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM CURRAL DOS SLIDES R3', votes: -4, res: 'Em Curral dos Slides, a manobra sobre boiada ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.' },
        ], { phase: ['late'], minDay: 24, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'boiada' }),

    ev('ld_76', 'PLANTÃO DERRUBA CAPIVARA EM LAGOA DA CAPIVARA',
        'Na blitz final, o Dataholle transforma capivara em contagem regressiva em Lagoa da Capivara. Um técnico do dataholle entrega um print ampliado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'TROCAR PIADA POR LUTO EM LAGOA DA CAPIVARA R1', votes: 2, res: 'Em Lagoa da Capivara, a manobra sobre capivara ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM LAGOA DA CAPIVARA R2 (FUND)', votes: 3, res: 'Em Lagoa da Capivara, a manobra sobre capivara ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM LAGOA DA CAPIVARA R3', votes: -5, res: 'Em Lagoa da Capivara, a manobra sobre capivara ganha replay 3. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 8 },
        ], { phase: ['late'], minDay: 21, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'capivara' }),

    ev('ld_77', 'PLANTÃO VIGIA METRÔ FANTASMA EM TRILHO FANTASMA',
        'Na blitz final, o Dataholle transforma metrô fantasma em contagem regressiva em Trilho Fantasma. Uma líder comunitária entrega uma sirene cenográfica para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM TRILHO FANTASMA R1 (INT > 3)', votes: 4, res: 'Em Trilho Fantasma, a manobra sobre metrô fantasma ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM TRILHO FANTASMA R2', votes: 1, res: 'Em Trilho Fantasma, a manobra sobre metrô fantasma ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', promises: 1 },
            { lbl: 'COLAR A CRISE NO RIVAL EM TRILHO FANTASMA R3', votes: -2, res: 'Em Trilho Fantasma, a manobra sobre metrô fantasma ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 6, vsRival: true },
        ], { phase: ['late'], minDay: 22, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'metrô fantasma' }),

    ev('ld_78', 'PLANTÃO REVELA PASTEL EM TACHO DO PASTEL',
        'Na blitz final, o Dataholle transforma pastel em contagem regressiva em Tacho do Pastel. Um cartola sorridente entrega um extrato amassado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM TACHO DO PASTEL R1', votes: 2, res: 'Em Tacho do Pastel, a manobra sobre pastel ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', scandal: 3 },
            { lbl: 'CONFESSAR ANTES DO CORTE EM TACHO DO PASTEL R2 (HON > 2)', votes: 1, res: 'Em Tacho do Pastel, a manobra sobre pastel ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM TACHO DO PASTEL R3', votes: -2, res: 'Em Tacho do Pastel, a manobra sobre pastel ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 23, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'pastel' }),

    ev('ld_79', 'PLANTÃO SATURA LIXEIRA AZUL EM CAÇAMBA AZUL',
        'Na blitz final, o Dataholle transforma lixeira azul em contagem regressiva em Caçamba Azul. Uma estudante filmando entrega um boneco de posto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ARRASTAR A PLATEIA NO IMPROVISO EM CAÇAMBA AZUL R1 (CAR > 2)', votes: 3, res: 'Em Caçamba Azul, a manobra sobre lixeira azul ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM CAÇAMBA AZUL R2', votes: -5, res: 'Em Caçamba Azul, a manobra sobre lixeira azul ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM CAÇAMBA AZUL R3', votes: -1, res: 'Em Caçamba Azul, a manobra sobre lixeira azul ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 4 },
        ], { phase: ['late'], minDay: 24, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'lixeira azul' }),

    ev('ld_80', 'PLANTÃO CORTA DATAHOLLE EM MESA DA PESQUISA',
        'Na blitz final, o Dataholle transforma Dataholle em contagem regressiva em Mesa da Pesquisa. Um advogado de plantão entrega uma claquete de crise para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM MESA DA PESQUISA R1 (FUND)', votes: 4, res: 'Em Mesa da Pesquisa, a manobra sobre Dataholle ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', scandal: 2, fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM MESA DA PESQUISA R2', votes: -2, res: 'Em Mesa da Pesquisa, a manobra sobre Dataholle ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.' },
            { lbl: 'RESPONDER COM CARA DE PLANTÃO EM MESA DA PESQUISA R3', votes: 1, res: 'Em Mesa da Pesquisa, a manobra sobre Dataholle ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: 5 },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('ld_81', 'PLANTÃO ACENDE BOLINHA EM CASINHA BOLINHA',
        'Na blitz final, o Dataholle transforma Bolinha em contagem regressiva em Casinha Bolinha. Um jornalista sem sono entrega um crachá vencido para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM CASINHA BOLINHA R1', votes: 5, res: 'Em Casinha Bolinha, a manobra sobre Bolinha ganha replay 1. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 4, promises: 2 },
            { lbl: 'CHAMAR A PLANILHA PARA DEPOR EM CASINHA BOLINHA R2 (INT > 2)', votes: 2, res: 'Em Casinha Bolinha, a manobra sobre Bolinha ganha replay 2. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Bolinha' }),

    ev('ld_82', 'PLANTÃO ESTOURA GERADOR ELÉTRICO EM GALPÃO DO GERADOR',
        'Na blitz final, o Dataholle transforma gerador elétrico em contagem regressiva em Galpão do Gerador. Uma família com cartaz entrega um contrato borrado para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'DOBRAR A META SEM FREIO EM GALPÃO DO GERADOR R1 (AMB > 2)', votes: 2, res: 'Em Galpão do Gerador, a manobra sobre gerador elétrico ganha replay 1. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM BLOCO DE EMERGÊNCIA EM GALPÃO DO GERADOR R2 (FUND)', votes: 3, res: 'Em Galpão do Gerador, a manobra sobre gerador elétrico ganha replay 2. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', fund: -1 },
            { lbl: 'SUMIR ATRÁS DO BACKDROP EM GALPÃO DO GERADOR R3', votes: -3, res: 'Em Galpão do Gerador, a manobra sobre gerador elétrico ganha replay 3. O rival transforma a resposta em peça paga antes do café esfriar.' },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'gerador elétrico' }),

    ev('ld_83', 'PLANTÃO ENCURRALA MEME SEM CONTEXTO EM PAINEL DO MEME',
        'Na blitz final, o Dataholle transforma meme sem contexto em contagem regressiva em Painel do Meme. Um assessor pálido entrega uma ata sem assinatura para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'LEVAR BOLINHA PARA A CÂMERA EM PAINEL DO MEME R1', votes: 3, res: 'Em Painel do Meme, a manobra sobre meme sem contexto ganha replay 1. Os cabos eleitorais aplaudem tarde demais, mas ainda aplaudem.', setFlag: 'bolinha_meme' },
            { lbl: 'COLAR A CRISE NO RIVAL EM PAINEL DO MEME R2', votes: -2, res: 'Em Painel do Meme, a manobra sobre meme sem contexto ganha replay 2. O rival transforma a resposta em peça paga antes do café esfriar.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM PAINEL DO MEME R3', votes: 2, res: 'Em Painel do Meme, a manobra sobre meme sem contexto ganha replay 3. A crise perde volume por um minuto e volta com vinheta nova.', promises: 1 },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'meme sem contexto' }),

    ev('ld_84', 'PLANTÃO QUEIMA COMIC SANS EM IMPRESSORA COMIC SANS',
        'Na blitz final, o Dataholle transforma Comic Sans em contagem regressiva em Impressora Comic Sans. Uma vereadora em live entrega um recibo fluorescente para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CONFESSAR ANTES DO CORTE EM IMPRESSORA COMIC SANS R1 (HON > 2)', votes: 1, res: 'Em Impressora Comic Sans, a manobra sobre Comic Sans ganha replay 1. O rival transforma a resposta em peça paga antes do café esfriar.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM IMPRESSORA COMIC SANS R2 (MAN > 3)', votes: 2, res: 'Em Impressora Comic Sans, a manobra sobre Comic Sans ganha replay 2. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ACUSAR A REDAÇÃO DE TEATRO EM IMPRESSORA COMIC SANS R3', votes: 3, res: 'Em Impressora Comic Sans, a manobra sobre Comic Sans ganha replay 3. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 6, attackOpponent: 'op_media' },
            { lbl: 'TROCAR PIADA POR LUTO EM IMPRESSORA COMIC SANS R4', votes: 0, res: 'Em Impressora Comic Sans, a manobra sobre Comic Sans ganha replay 4. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', scandal: -4, fund: 2 },
        ], { phase: ['late'], minDay: 21, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('ld_85', 'PLANTÃO ARRASTA ESTAGIÁRIO EM CADEIRA DO ESTAGIÁRIO',
        'Na blitz final, o Dataholle transforma estagiário em contagem regressiva em Cadeira do Estagiário. Um motorista de app entrega um cartaz torto para {name}, e o microfone aberto pega a equipe discutindo dano eleitoral. {rival} já compra o corte para a madrugada, como se a república dependesse do replay.',
        [
            { lbl: 'CORTAR PROMESSA NO OSSO EM CADEIRA DO ESTAGIÁRIO R1', votes: 2, res: 'Em Cadeira do Estagiário, a manobra sobre estagiário ganha replay 1. A crise perde volume por um minuto e volta com vinheta nova.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'ASSINAR MAIS UMA URGÊNCIA EM CADEIRA DO ESTAGIÁRIO R2', votes: 3, res: 'Em Cadeira do Estagiário, a manobra sobre estagiário ganha replay 2. O Dataholle chama de reação adulta, o que em Dataholle já soa como ameaça.', scandal: 5, promises: 2 },
            { lbl: 'REEDITAR O CAOS EM TEMPO REAL EM CADEIRA DO ESTAGIÁRIO R3 (MAN > 2)', votes: 2, res: 'Em Cadeira do Estagiário, a manobra sobre estagiário ganha replay 3. A madrugada compra o trecho e a campanha passa a medir silêncio em votos.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['late'], minDay: 22, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'estagiário' }),

];
