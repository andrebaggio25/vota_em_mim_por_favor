import { ev } from './helpers.js';

export const LATE_C_EVENTS = [
    ev('lc_1', 'DATAHOLLE APERTA HOSPITAIS EM PRAÇA DAS BANDEIRAS',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre hospitais em Praça das Bandeiras. O telão trava em um boleto gigante, enquanto uma enfermeira de plantão cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM PRAÇA DAS BANDEIRAS R1 (CAR > 2)', votes: 2, res: 'Em Praça das Bandeiras, a escolha sobre hospitais vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM PRAÇA DAS BANDEIRAS R2', votes: 1, res: 'Em Praça das Bandeiras, a escolha sobre hospitais vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 3, vsRival: true },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM PRAÇA DAS BANDEIRAS R3', votes: -3, res: 'Em Praça das Bandeiras, a escolha sobre hospitais vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.' },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd' }),

    ev('lc_2', 'DATAHOLLE EXPÕE PIX EM TERMINAL BALSA NORTE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre PIX em Terminal Balsa Norte. O telão trava em um telão congelado, enquanto um fiscal de urna cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'COMPRAR RESPIRO NA TV EM TERMINAL BALSA NORTE R1 (FUND)', votes: 3, res: 'Em Terminal Balsa Norte, a escolha sobre PIX vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', fund: -2 },
            { lbl: 'TORCER A NARRATIVA EM TERMINAL BALSA NORTE R2 (MAN > 2)', votes: 1, res: 'Em Terminal Balsa Norte, a escolha sobre PIX vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'BAIXAR O TOM DA CRISE EM TERMINAL BALSA NORTE R3', votes: -1, res: 'Em Terminal Balsa Norte, a escolha sobre PIX vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd' }),

    ev('lc_3', 'DATAHOLLE CERCA EMENDAS EM FEIRA DO RELÓGIO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre emendas em Feira do Relógio. O telão trava em uma lixeira azul, enquanto um motoboy furioso cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM FEIRA DO RELÓGIO R1', votes: 2, res: 'Em Feira do Relógio, a escolha sobre emendas vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.' },
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM FEIRA DO RELÓGIO R2', votes: 1, res: 'Em Feira do Relógio, a escolha sobre emendas vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.' },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM FEIRA DO RELÓGIO R3', votes: -4, res: 'Em Feira do Relógio, a escolha sobre emendas vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd', topic: 'emendas' }),

    ev('lc_4', 'DATAHOLLE ESPREME AGROTÓXICO EM AUDITÓRIO LARANJEIRAS',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre agrotóxico em Auditório Laranjeiras. O telão trava em um relatório molhado, enquanto uma professora sem giz cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM AUDITÓRIO LARANJEIRAS R1 (CAR > 2)', votes: 4, res: 'Em Auditório Laranjeiras, a escolha sobre agrotóxico vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ABRIR O ERRO NA MESA EM AUDITÓRIO LARANJEIRAS R2 (HON > 2)', votes: 1, res: 'Em Auditório Laranjeiras, a escolha sobre agrotóxico vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM AUDITÓRIO LARANJEIRAS R3', votes: -2, res: 'Em Auditório Laranjeiras, a escolha sobre agrotóxico vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 2 },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('lc_5', 'DATAHOLLE INCENDE PRIVATIZAÇÃO EM VIADUTO DO LIMÃO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre privatização em Viaduto do Limão. O telão trava em um drone sem bateria, enquanto um pastor com cronômetro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SUBIR A APOSTA NO ESCURO EM VIADUTO DO LIMÃO R1 (AMB > 2)', votes: 2, res: 'Em Viaduto do Limão, a escolha sobre privatização vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER COM PRAZO CURTO EM VIADUTO DO LIMÃO R2', votes: 2, res: 'Em Viaduto do Limão, a escolha sobre privatização vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', promises: 1 },
            { lbl: 'COMPRAR RESPIRO NA TV EM VIADUTO DO LIMÃO R3 (FUND)', votes: 0, res: 'Em Viaduto do Limão, a escolha sobre privatização vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', fund: -2 },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('lc_6', 'DATAHOLLE TRAVA APOSENTADORIA EM HOSPITAL SANTO PIXEL',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre aposentadoria em Hospital Santo Pixel. O telão trava em uma marmita de pastel, enquanto uma influencer sem filtro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM HOSPITAL SANTO PIXEL R1 (INT > 2)', votes: 3, res: 'Em Hospital Santo Pixel, a escolha sobre aposentadoria vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM HOSPITAL SANTO PIXEL R2', votes: 1, res: 'Em Hospital Santo Pixel, a escolha sobre aposentadoria vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 5, vsRival: true },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM HOSPITAL SANTO PIXEL R3', votes: -4, res: 'Em Hospital Santo Pixel, a escolha sobre aposentadoria vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.' },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd', topic: 'aposentadoria' }),

    ev('lc_7', 'DATAHOLLE VIRA COMBUSTÍVEL EM ESTÚDIO 12',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre combustível em Estúdio 12. O telão trava em um megafone rouco, enquanto um aposentado de megafone cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'BAIXAR O TOM DA CRISE EM ESTÚDIO 12 R1', votes: 2, res: 'Em Estúdio 12, a escolha sobre combustível vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'COMPRAR RESPIRO NA TV EM ESTÚDIO 12 R2 (FUND)', votes: 3, res: 'Em Estúdio 12, a escolha sobre combustível vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM ESTÚDIO 12 R3', votes: -5, res: 'Em Estúdio 12, a escolha sobre combustível vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 8 },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd' }),

    ev('lc_8', 'DATAHOLLE COBRA TREND ROUBA FRASE DE ALUGUEL EM RUA DOS CAVALETES',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre trend rouba frase de aluguel em Rua dos Cavaletes. O telão trava em um PDF carimbado, enquanto uma mãe de grupo escolar cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM RUA DOS CAVALETES R1 (INT > 3)', votes: 4, res: 'Em Rua dos Cavaletes, a escolha sobre trend rouba frase de aluguel vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER COM PRAZO CURTO EM RUA DOS CAVALETES R2', votes: 1, res: 'Em Rua dos Cavaletes, a escolha sobre trend rouba frase de aluguel vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', promises: 1 },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM RUA DOS CAVALETES R3', votes: -2, res: 'Em Rua dos Cavaletes, a escolha sobre trend rouba frase de aluguel vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 6, vsRival: true },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('lc_9', 'DATAHOLLE VAZA DENGUE EM CLUBE DOS APOSENTADOS',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre dengue em Clube dos Aposentados. O telão trava em um gráfico de pizza fria, enquanto um sindicalista rouco cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM CLUBE DOS APOSENTADOS R1', votes: 2, res: 'Em Clube dos Aposentados, a escolha sobre dengue vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 3 },
            { lbl: 'ABRIR O ERRO NA MESA EM CLUBE DOS APOSENTADOS R2 (HON > 2)', votes: 1, res: 'Em Clube dos Aposentados, a escolha sobre dengue vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM CLUBE DOS APOSENTADOS R3', votes: -2, res: 'Em Clube dos Aposentados, a escolha sobre dengue vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 25, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'dengue' }),

    ev('lc_10', 'DATAHOLLE TESTA ENCHENTE EM MERCADO DA SIRENE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre enchente em Mercado da Sirene. O telão trava em uma faixa com erro de crase, enquanto uma ambulante de pastel cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM MERCADO DA SIRENE R1 (CAR > 2)', votes: 3, res: 'Em Mercado da Sirene, a escolha sobre enchente vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM MERCADO DA SIRENE R2', votes: -5, res: 'Em Mercado da Sirene, a escolha sobre enchente vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM MERCADO DA SIRENE R3', votes: -1, res: 'Em Mercado da Sirene, a escolha sobre enchente vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 4 },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('lc_11', 'DATAHOLLE APERTA BOLINHA OPINA SOBRE APLICATIVO EM ESCOLA JOÃO WI-FI',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre bolinha opina sobre aplicativo em Escola João Wi-Fi. O telão trava em uma urna cenográfica, enquanto uma enfermeira de plantão cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'COMPRAR RESPIRO NA TV EM ESCOLA JOÃO WI-FI R1 (FUND)', votes: 4, res: 'Em Escola João Wi-Fi, a escolha sobre bolinha opina sobre aplicativo vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 2, fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM ESCOLA JOÃO WI-FI R2', votes: -2, res: 'Em Escola João Wi-Fi, a escolha sobre bolinha opina sobre aplicativo vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.' },
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM ESCOLA JOÃO WI-FI R3', votes: 1, res: 'Em Escola João Wi-Fi, a escolha sobre bolinha opina sobre aplicativo vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', scandal: 5 },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], difficulty: 'hard', npc: 'crowd' }),

    ev('lc_12', 'DATAHOLLE EXPÕE INFLUENCER EM GINÁSIO DA CAPIVARA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre influencer em Ginásio da Capivara. O telão trava em um cachorro de colete, enquanto um fiscal de urna cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'PROMETER COM PRAZO CURTO EM GINÁSIO DA CAPIVARA R1', votes: 5, res: 'Em Ginásio da Capivara, a escolha sobre influencer vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 4, promises: 2 },
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM GINÁSIO DA CAPIVARA R2 (INT > 2)', votes: 2, res: 'Em Ginásio da Capivara, a escolha sobre influencer vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('lc_13', 'DATAHOLLE CERCA CPI EM PÁTIO DO CARTÓRIO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre CPI em Pátio do Cartório. O telão trava em um carimbo vermelho, enquanto um motoboy furioso cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SUBIR A APOSTA NO ESCURO EM PÁTIO DO CARTÓRIO R1 (AMB > 2)', votes: 2, res: 'Em Pátio do Cartório, a escolha sobre CPI vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'COMPRAR RESPIRO NA TV EM PÁTIO DO CARTÓRIO R2 (FUND)', votes: 3, res: 'Em Pátio do Cartório, a escolha sobre CPI vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM PÁTIO DO CARTÓRIO R3', votes: -3, res: 'Em Pátio do Cartório, a escolha sobre CPI vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.' },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd' }),

    ev('lc_14', 'DATAHOLLE ESPREME URNA EM LADEIRA DO DRONE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre urna em Ladeira do Drone. O telão trava em um microfone aberto, enquanto uma professora sem giz cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'USAR BOLINHA COMO ESCUDO EM LADEIRA DO DRONE R1', votes: 3, res: 'Em Ladeira do Drone, a escolha sobre urna vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM LADEIRA DO DRONE R2', votes: -2, res: 'Em Ladeira do Drone, a escolha sobre urna vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 6, vsRival: true },
            { lbl: 'PROMETER COM PRAZO CURTO EM LADEIRA DO DRONE R3', votes: 2, res: 'Em Ladeira do Drone, a escolha sobre urna vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', promises: 1 },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd' }),

    ev('lc_15', 'DATAHOLLE INCENDE CARTÓRIO EM GALPÃO DAS EMENDAS',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre cartório em Galpão das Emendas. O telão trava em uma planilha sem soma, enquanto um pastor com cronômetro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'ABRIR O ERRO NA MESA EM GALPÃO DAS EMENDAS R1 (HON > 2)', votes: 1, res: 'Em Galpão das Emendas, a escolha sobre cartório vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'TORCER A NARRATIVA EM GALPÃO DAS EMENDAS R2 (MAN > 3)', votes: 2, res: 'Em Galpão das Emendas, a escolha sobre cartório vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'BATER NA REDAÇÃO AO VIVO EM GALPÃO DAS EMENDAS R3', votes: 3, res: 'Em Galpão das Emendas, a escolha sobre cartório vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'cartório' }),

    ev('lc_16', 'DATAHOLLE TRAVA SINDICATO EM CINE DATAHOLLE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre sindicato em Cine Dataholle. O telão trava em um boleto gigante, enquanto uma influencer sem filtro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'ENXUGAR PROMESSAS NO TELÃO EM CINE DATAHOLLE R1', votes: 2, res: 'Em Cine Dataholle, a escolha sobre sindicato vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER COM PRAZO CURTO EM CINE DATAHOLLE R2', votes: 3, res: 'Em Cine Dataholle, a escolha sobre sindicato vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 5, promises: 2 },
            { lbl: 'TORCER A NARRATIVA EM CINE DATAHOLLE R3 (MAN > 2)', votes: 2, res: 'Em Cine Dataholle, a escolha sobre sindicato vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('lc_17', 'DATAHOLLE VIRA IGREJA EM ROTATÓRIA DO PASTEL',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre igreja em Rotatória do Pastel. O telão trava em um telão congelado, enquanto um aposentado de megafone cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM ROTATÓRIA DO PASTEL R1', votes: 2, res: 'Em Rotatória do Pastel, a escolha sobre igreja vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.' },
            { lbl: 'VIRAR O PALCO NO GRITO EM ROTATÓRIA DO PASTEL R2 (CAR > 3)', votes: 4, res: 'Em Rotatória do Pastel, a escolha sobre igreja vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM ROTATÓRIA DO PASTEL R3', votes: -3, res: 'Em Rotatória do Pastel, a escolha sobre igreja vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 7 },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd' }),

    ev('lc_18', 'DATAHOLLE COBRA TORCIDA EM TEATRO DA CPI',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre torcida em Teatro da CPI. O telão trava em uma lixeira azul, enquanto uma mãe de grupo escolar cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'PROMETER COM PRAZO CURTO EM TEATRO DA CPI R1', votes: 2, res: 'Em Teatro da CPI, a escolha sobre torcida vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', promises: 1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM TEATRO DA CPI R2', votes: -2, res: 'Em Teatro da CPI, a escolha sobre torcida vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.' },
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM TEATRO DA CPI R3 (INT > 2)', votes: 3, res: 'Em Teatro da CPI, a escolha sobre torcida vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['late'], minDay: 24, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'torcida' }),

    ev('lc_19', 'DATAHOLLE VAZA MANIFESTAÇÃO EM CAIS DO GERADOR',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre manifestação em Cais do Gerador. O telão trava em um relatório molhado, enquanto um sindicalista rouco cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM CAIS DO GERADOR R1 (CAR > 2)', votes: 2, res: 'Em Cais do Gerador, a escolha sobre manifestação vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM CAIS DO GERADOR R2', votes: 1, res: 'Em Cais do Gerador, a escolha sobre manifestação vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 3, vsRival: true },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM CAIS DO GERADOR R3', votes: -3, res: 'Em Cais do Gerador, a escolha sobre manifestação vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.' },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd' }),

    ev('lc_20', 'DATAHOLLE TESTA DATAHOLLE FLAGRA DEEPFAKE EM BARRACÃO DO ZAP',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre dataholle flagra deepfake em Barracão do ZAP. O telão trava em um drone sem bateria, enquanto uma ambulante de pastel cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'COMPRAR RESPIRO NA TV EM BARRACÃO DO ZAP R1 (FUND)', votes: 3, res: 'Em Barracão do ZAP, a escolha sobre dataholle flagra deepfake vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', fund: -2 },
            { lbl: 'TORCER A NARRATIVA EM BARRACÃO DO ZAP R2 (MAN > 2)', votes: 1, res: 'Em Barracão do ZAP, a escolha sobre dataholle flagra deepfake vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'BAIXAR O TOM DA CRISE EM BARRACÃO DO ZAP R3', votes: -1, res: 'Em Barracão do ZAP, a escolha sobre dataholle flagra deepfake vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('lc_21', 'DATAHOLLE APERTA WHATSAPP EM AVENIDA DAS LIVES',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre WhatsApp em Avenida das Lives. O telão trava em uma marmita de pastel, enquanto uma enfermeira de plantão cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM AVENIDA DAS LIVES R1', votes: 2, res: 'Em Avenida das Lives, a escolha sobre WhatsApp vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.' },
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM AVENIDA DAS LIVES R2', votes: 1, res: 'Em Avenida das Lives, a escolha sobre WhatsApp vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.' },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM AVENIDA DAS LIVES R3', votes: -4, res: 'Em Avenida das Lives, a escolha sobre WhatsApp vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd', topic: 'WhatsApp' }),

    ev('lc_22', 'DATAHOLLE EXPÕE TIKTOK EM POSTO DO COMBUSTÍVEL',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre TikTok em Posto do Combustível. O telão trava em um megafone rouco, enquanto um fiscal de urna cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM POSTO DO COMBUSTÍVEL R1 (CAR > 2)', votes: 4, res: 'Em Posto do Combustível, a escolha sobre TikTok vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ABRIR O ERRO NA MESA EM POSTO DO COMBUSTÍVEL R2 (HON > 2)', votes: 1, res: 'Em Posto do Combustível, a escolha sobre TikTok vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM POSTO DO COMBUSTÍVEL R3', votes: -2, res: 'Em Posto do Combustível, a escolha sobre TikTok vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 2 },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], difficulty: 'hard', npc: 'crowd' }),

    ev('lc_23', 'DATAHOLLE CERCA PROMESSA DE PODCAST VIRA PDF EM MORRO DO SANEAMENTO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre promessa de podcast vira pdf em Morro do Saneamento. O telão trava em um PDF carimbado, enquanto um motoboy furioso cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SUBIR A APOSTA NO ESCURO EM MORRO DO SANEAMENTO R1 (AMB > 2)', votes: 2, res: 'Em Morro do Saneamento, a escolha sobre promessa de podcast vira pdf vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER COM PRAZO CURTO EM MORRO DO SANEAMENTO R2', votes: 2, res: 'Em Morro do Saneamento, a escolha sobre promessa de podcast vira pdf vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', promises: 1 },
            { lbl: 'COMPRAR RESPIRO NA TV EM MORRO DO SANEAMENTO R3 (FUND)', votes: 0, res: 'Em Morro do Saneamento, a escolha sobre promessa de podcast vira pdf vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', fund: -2 },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd' }),

    ev('lc_24', 'DATAHOLLE ESPREME ENQUETE EM ESQUINA DO PODCAST',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre enquete em Esquina do Podcast. O telão trava em um gráfico de pizza fria, enquanto uma professora sem giz cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM ESQUINA DO PODCAST R1 (INT > 2)', votes: 3, res: 'Em Esquina do Podcast, a escolha sobre enquete vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM ESQUINA DO PODCAST R2', votes: 1, res: 'Em Esquina do Podcast, a escolha sobre enquete vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 5, vsRival: true },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM ESQUINA DO PODCAST R3', votes: -4, res: 'Em Esquina do Podcast, a escolha sobre enquete vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.' },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('lc_25', 'DATAHOLLE INCENDE INTELIGÊNCIA ARTIFICIAL EM PARQUE DA URNA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre inteligência artificial em Parque da Urna. O telão trava em uma faixa com erro de crase, enquanto um pastor com cronômetro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'BAIXAR O TOM DA CRISE EM PARQUE DA URNA R1', votes: 2, res: 'Em Parque da Urna, a escolha sobre inteligência artificial vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'COMPRAR RESPIRO NA TV EM PARQUE DA URNA R2 (FUND)', votes: 3, res: 'Em Parque da Urna, a escolha sobre inteligência artificial vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM PARQUE DA URNA R3', votes: -5, res: 'Em Parque da Urna, a escolha sobre inteligência artificial vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 8 },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('lc_26', 'DATAHOLLE TRAVA 5G EM PASSARELA DA DENGUE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre 5G em Passarela da Dengue. O telão trava em uma urna cenográfica, enquanto uma influencer sem filtro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM PASSARELA DA DENGUE R1 (INT > 3)', votes: 4, res: 'Em Passarela da Dengue, a escolha sobre 5G vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER COM PRAZO CURTO EM PASSARELA DA DENGUE R2', votes: 1, res: 'Em Passarela da Dengue, a escolha sobre 5G vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', promises: 1 },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM PASSARELA DA DENGUE R3', votes: -2, res: 'Em Passarela da Dengue, a escolha sobre 5G vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', scandal: 6, vsRival: true },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd' }),

    ev('lc_27', 'DATAHOLLE VIRA UBER EM ARENA DO FOGUETE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre Uber em Arena do Foguete. O telão trava em um cachorro de colete, enquanto um aposentado de megafone cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM ARENA DO FOGUETE R1', votes: 2, res: 'Em Arena do Foguete, a escolha sobre Uber vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 3 },
            { lbl: 'ABRIR O ERRO NA MESA EM ARENA DO FOGUETE R2 (HON > 2)', votes: 1, res: 'Em Arena do Foguete, a escolha sobre Uber vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM ARENA DO FOGUETE R3', votes: -2, res: 'Em Arena do Foguete, a escolha sobre Uber vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 23, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'Uber' }),

    ev('lc_28', 'DATAHOLLE COBRA FOGUETE EM BECO DO INFLUENCER',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre foguete em Beco do Influencer. O telão trava em um carimbo vermelho, enquanto uma mãe de grupo escolar cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM BECO DO INFLUENCER R1 (CAR > 2)', votes: 3, res: 'Em Beco do Influencer, a escolha sobre foguete vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM BECO DO INFLUENCER R2', votes: -5, res: 'Em Beco do Influencer, a escolha sobre foguete vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM BECO DO INFLUENCER R3', votes: -1, res: 'Em Beco do Influencer, a escolha sobre foguete vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 4 },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('lc_29', 'DATAHOLLE VAZA TETO DE GASTOS EM GINÁSIO DO SINDICATO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre teto de gastos em Ginásio do Sindicato. O telão trava em um microfone aberto, enquanto um sindicalista rouco cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'COMPRAR RESPIRO NA TV EM GINÁSIO DO SINDICATO R1 (FUND)', votes: 4, res: 'Em Ginásio do Sindicato, a escolha sobre teto de gastos vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 2, fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM GINÁSIO DO SINDICATO R2', votes: -2, res: 'Em Ginásio do Sindicato, a escolha sobre teto de gastos vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.' },
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM GINÁSIO DO SINDICATO R3', votes: 1, res: 'Em Ginásio do Sindicato, a escolha sobre teto de gastos vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 5 },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd' }),

    ev('lc_30', 'DATAHOLLE TESTA AUXÍLIO EM TENDA DA EDUCAÇÃO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre auxílio em Tenda da Educação. O telão trava em uma planilha sem soma, enquanto uma ambulante de pastel cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'PROMETER COM PRAZO CURTO EM TENDA DA EDUCAÇÃO R1', votes: 5, res: 'Em Tenda da Educação, a escolha sobre auxílio vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 4, promises: 2 },
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM TENDA DA EDUCAÇÃO R2 (INT > 2)', votes: 2, res: 'Em Tenda da Educação, a escolha sobre auxílio vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'auxílio' }),

    ev('lc_31', 'DATAHOLLE APERTA BOIADA EM PALANQUE DOS ÔNIBUS',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre boiada em Palanque dos Ônibus. O telão trava em um boleto gigante, enquanto uma enfermeira de plantão cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SUBIR A APOSTA NO ESCURO EM PALANQUE DOS ÔNIBUS R1 (AMB > 2)', votes: 2, res: 'Em Palanque dos Ônibus, a escolha sobre boiada vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'COMPRAR RESPIRO NA TV EM PALANQUE DOS ÔNIBUS R2 (FUND)', votes: 3, res: 'Em Palanque dos Ônibus, a escolha sobre boiada vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM PALANQUE DOS ÔNIBUS R3', votes: -3, res: 'Em Palanque dos Ônibus, a escolha sobre boiada vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.' },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd' }),

    ev('lc_32', 'DATAHOLLE EXPÕE MEME DE CAPIVARA SEM CONTEXTO EM CORETO BOLINHA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre meme de capivara sem contexto em Coreto Bolinha. O telão trava em um telão congelado, enquanto um fiscal de urna cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'USAR BOLINHA COMO ESCUDO EM CORETO BOLINHA R1', votes: 3, res: 'Em Coreto Bolinha, a escolha sobre meme de capivara sem contexto vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM CORETO BOLINHA R2', votes: -2, res: 'Em Coreto Bolinha, a escolha sobre meme de capivara sem contexto vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', scandal: 6, vsRival: true },
            { lbl: 'PROMETER COM PRAZO CURTO EM CORETO BOLINHA R3', votes: 2, res: 'Em Coreto Bolinha, a escolha sobre meme de capivara sem contexto vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', promises: 1 },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('lc_33', 'DATAHOLLE CERCA METRÔ FANTASMA EM CLUBE DO MEME',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre metrô fantasma em Clube do Meme. O telão trava em uma lixeira azul, enquanto um motoboy furioso cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'ABRIR O ERRO NA MESA EM CLUBE DO MEME R1 (HON > 2)', votes: 1, res: 'Em Clube do Meme, a escolha sobre metrô fantasma vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'TORCER A NARRATIVA EM CLUBE DO MEME R2 (MAN > 3)', votes: 2, res: 'Em Clube do Meme, a escolha sobre metrô fantasma vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'BATER NA REDAÇÃO AO VIVO EM CLUBE DO MEME R3', votes: 3, res: 'Em Clube do Meme, a escolha sobre metrô fantasma vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], difficulty: 'hard', npc: 'crowd', topic: 'metrô fantasma' }),

    ev('lc_34', 'DATAHOLLE ESPREME PASTEL EM PORTÃO DO METRÔ',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre pastel em Portão do Metrô. O telão trava em um relatório molhado, enquanto uma professora sem giz cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'ENXUGAR PROMESSAS NO TELÃO EM PORTÃO DO METRÔ R1', votes: 2, res: 'Em Portão do Metrô, a escolha sobre pastel vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER COM PRAZO CURTO EM PORTÃO DO METRÔ R2', votes: 3, res: 'Em Portão do Metrô, a escolha sobre pastel vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 5, promises: 2 },
            { lbl: 'TORCER A NARRATIVA EM PORTÃO DO METRÔ R3 (MAN > 2)', votes: 2, res: 'Em Portão do Metrô, a escolha sobre pastel vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd' }),

    ev('lc_35', 'DATAHOLLE INCENDE PASTEL OU LIXEIRA AZUL EM FEIRÃO DO 5G',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre pastel ou lixeira azul em Feirão do 5G. O telão trava em um drone sem bateria, enquanto um pastor com cronômetro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM FEIRÃO DO 5G R1', votes: 2, res: 'Em Feirão do 5G, a escolha sobre pastel ou lixeira azul vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.' },
            { lbl: 'VIRAR O PALCO NO GRITO EM FEIRÃO DO 5G R2 (CAR > 3)', votes: 4, res: 'Em Feirão do 5G, a escolha sobre pastel ou lixeira azul vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM FEIRÃO DO 5G R3', votes: -3, res: 'Em Feirão do 5G, a escolha sobre pastel ou lixeira azul vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 7 },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('lc_36', 'DATAHOLLE TRAVA DATAHOLLE EM PRÉDIO DA ENQUETE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre Dataholle em Prédio da Enquete. O telão trava em uma marmita de pastel, enquanto uma influencer sem filtro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'PROMETER COM PRAZO CURTO EM PRÉDIO DA ENQUETE R1', votes: 2, res: 'Em Prédio da Enquete, a escolha sobre Dataholle vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', promises: 1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM PRÉDIO DA ENQUETE R2', votes: -2, res: 'Em Prédio da Enquete, a escolha sobre Dataholle vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.' },
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM PRÉDIO DA ENQUETE R3 (INT > 2)', votes: 3, res: 'Em Prédio da Enquete, a escolha sobre Dataholle vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['late'], minDay: 22, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('lc_37', 'DATAHOLLE VIRA BOLINHA EM PONTE DO AUXÍLIO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre Bolinha em Ponte do Auxílio. O telão trava em um megafone rouco, enquanto um aposentado de megafone cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM PONTE DO AUXÍLIO R1 (CAR > 2)', votes: 2, res: 'Em Ponte do Auxílio, a escolha sobre Bolinha vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM PONTE DO AUXÍLIO R2', votes: 1, res: 'Em Ponte do Auxílio, a escolha sobre Bolinha vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', scandal: 3, vsRival: true },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM PONTE DO AUXÍLIO R3', votes: -3, res: 'Em Ponte do Auxílio, a escolha sobre Bolinha vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.' },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd' }),

    ev('lc_38', 'DATAHOLLE COBRA GERADOR ELÉTRICO EM GARAGEM DO UBER',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre gerador elétrico em Garagem do Uber. O telão trava em um PDF carimbado, enquanto uma mãe de grupo escolar cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'COMPRAR RESPIRO NA TV EM GARAGEM DO UBER R1 (FUND)', votes: 3, res: 'Em Garagem do Uber, a escolha sobre gerador elétrico vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', fund: -2 },
            { lbl: 'TORCER A NARRATIVA EM GARAGEM DO UBER R2 (MAN > 2)', votes: 1, res: 'Em Garagem do Uber, a escolha sobre gerador elétrico vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'BAIXAR O TOM DA CRISE EM GARAGEM DO UBER R3', votes: -1, res: 'Em Garagem do Uber, a escolha sobre gerador elétrico vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd' }),

    ev('lc_39', 'DATAHOLLE VAZA MEME SEM CONTEXTO EM PÁTIO DA BOIADA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre meme sem contexto em Pátio da Boiada. O telão trava em um gráfico de pizza fria, enquanto um sindicalista rouco cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM PÁTIO DA BOIADA R1', votes: 2, res: 'Em Pátio da Boiada, a escolha sobre meme sem contexto vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.' },
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM PÁTIO DA BOIADA R2', votes: 1, res: 'Em Pátio da Boiada, a escolha sobre meme sem contexto vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.' },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM PÁTIO DA BOIADA R3', votes: -4, res: 'Em Pátio da Boiada, a escolha sobre meme sem contexto vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd', topic: 'meme sem contexto' }),

    ev('lc_40', 'DATAHOLLE TESTA COMIC SANS EM AUDITÓRIO COMIC SANS',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre Comic Sans em Auditório Comic Sans. O telão trava em uma faixa com erro de crase, enquanto uma ambulante de pastel cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM AUDITÓRIO COMIC SANS R1 (CAR > 2)', votes: 4, res: 'Em Auditório Comic Sans, a escolha sobre Comic Sans vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ABRIR O ERRO NA MESA EM AUDITÓRIO COMIC SANS R2 (HON > 2)', votes: 1, res: 'Em Auditório Comic Sans, a escolha sobre Comic Sans vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM AUDITÓRIO COMIC SANS R3', votes: -2, res: 'Em Auditório Comic Sans, a escolha sobre Comic Sans vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 2 },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('lc_41', 'DATAHOLLE APERTA ESTAGIÁRIO EM LARGO DA TRANSPARÊNCIA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre estagiário em Largo da Transparência. O telão trava em uma urna cenográfica, enquanto uma enfermeira de plantão cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SUBIR A APOSTA NO ESCURO EM LARGO DA TRANSPARÊNCIA R1 (AMB > 2)', votes: 2, res: 'Em Largo da Transparência, a escolha sobre estagiário vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER COM PRAZO CURTO EM LARGO DA TRANSPARÊNCIA R2', votes: 2, res: 'Em Largo da Transparência, a escolha sobre estagiário vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', promises: 1 },
            { lbl: 'COMPRAR RESPIRO NA TV EM LARGO DA TRANSPARÊNCIA R3 (FUND)', votes: 0, res: 'Em Largo da Transparência, a escolha sobre estagiário vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', fund: -2 },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd' }),

    ev('lc_42', 'DATAHOLLE EXPÕE SANEAMENTO EM SUBSOLO DO CARTÓRIO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre saneamento em Subsolo do Cartório. O telão trava em um cachorro de colete, enquanto um fiscal de urna cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM SUBSOLO DO CARTÓRIO R1 (INT > 2)', votes: 3, res: 'Em Subsolo do Cartório, a escolha sobre saneamento vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM SUBSOLO DO CARTÓRIO R2', votes: 1, res: 'Em Subsolo do Cartório, a escolha sobre saneamento vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', scandal: 5, vsRival: true },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM SUBSOLO DO CARTÓRIO R3', votes: -4, res: 'Em Subsolo do Cartório, a escolha sobre saneamento vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.' },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd', topic: 'saneamento' }),

    ev('lc_43', 'DATAHOLLE CERCA EDUCAÇÃO EM RAMPA DAS PROMESSAS',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre educação em Rampa das Promessas. O telão trava em um carimbo vermelho, enquanto um motoboy furioso cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'BAIXAR O TOM DA CRISE EM RAMPA DAS PROMESSAS R1', votes: 2, res: 'Em Rampa das Promessas, a escolha sobre educação vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'COMPRAR RESPIRO NA TV EM RAMPA DAS PROMESSAS R2 (FUND)', votes: 3, res: 'Em Rampa das Promessas, a escolha sobre educação vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM RAMPA DAS PROMESSAS R3', votes: -5, res: 'Em Rampa das Promessas, a escolha sobre educação vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 8 },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd' }),

    ev('lc_44', 'DATAHOLLE ESPREME LIXEIRA AZUL VS ÔNIBUS EM ESTÚDIO DO APAGÃO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre lixeira azul vs ônibus em Estúdio do Apagão. O telão trava em um microfone aberto, enquanto uma professora sem giz cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM ESTÚDIO DO APAGÃO R1 (INT > 3)', votes: 4, res: 'Em Estúdio do Apagão, a escolha sobre lixeira azul vs ônibus vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER COM PRAZO CURTO EM ESTÚDIO DO APAGÃO R2', votes: 1, res: 'Em Estúdio do Apagão, a escolha sobre lixeira azul vs ônibus vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', promises: 1 },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM ESTÚDIO DO APAGÃO R3', votes: -2, res: 'Em Estúdio do Apagão, a escolha sobre lixeira azul vs ônibus vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 6, vsRival: true },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('lc_45', 'DATAHOLLE INCENDE HOSPITAIS EM QUADRA DOS HOSPITAIS',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre hospitais em Quadra dos Hospitais. O telão trava em uma planilha sem soma, enquanto um pastor com cronômetro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM QUADRA DOS HOSPITAIS R1', votes: 2, res: 'Em Quadra dos Hospitais, a escolha sobre hospitais vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 3 },
            { lbl: 'ABRIR O ERRO NA MESA EM QUADRA DOS HOSPITAIS R2 (HON > 2)', votes: 1, res: 'Em Quadra dos Hospitais, a escolha sobre hospitais vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM QUADRA DOS HOSPITAIS R3', votes: -2, res: 'Em Quadra dos Hospitais, a escolha sobre hospitais vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', topic: 'hospitais' }),

    ev('lc_46', 'DATAHOLLE TRAVA PIX EM CALÇADÃO DO PIX',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre PIX em Calçadão do PIX. O telão trava em um boleto gigante, enquanto uma influencer sem filtro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM CALÇADÃO DO PIX R1 (CAR > 2)', votes: 3, res: 'Em Calçadão do PIX, a escolha sobre PIX vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM CALÇADÃO DO PIX R2', votes: -5, res: 'Em Calçadão do PIX, a escolha sobre PIX vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM CALÇADÃO DO PIX R3', votes: -1, res: 'Em Calçadão do PIX, a escolha sobre PIX vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', scandal: 4 },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd' }),

    ev('lc_47', 'DATAHOLLE VIRA FACT CHECK AO VIVO  EMENDAS EM SEDE DAS EMENDAS',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre fact check ao vivo  emendas em Sede das Emendas. O telão trava em um telão congelado, enquanto um aposentado de megafone cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'COMPRAR RESPIRO NA TV EM SEDE DAS EMENDAS R1 (FUND)', votes: 4, res: 'Em Sede das Emendas, a escolha sobre fact check ao vivo  emendas vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 2, fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM SEDE DAS EMENDAS R2', votes: -2, res: 'Em Sede das Emendas, a escolha sobre fact check ao vivo  emendas vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.' },
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM SEDE DAS EMENDAS R3', votes: 1, res: 'Em Sede das Emendas, a escolha sobre fact check ao vivo  emendas vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 5 },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd' }),

    ev('lc_48', 'DATAHOLLE COBRA AGROTÓXICO EM CERCADINHO RURAL',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre agrotóxico em Cercadinho Rural. O telão trava em uma lixeira azul, enquanto uma mãe de grupo escolar cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'PROMETER COM PRAZO CURTO EM CERCADINHO RURAL R1', votes: 5, res: 'Em Cercadinho Rural, a escolha sobre agrotóxico vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', scandal: 4, promises: 2 },
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM CERCADINHO RURAL R2 (INT > 2)', votes: 2, res: 'Em Cercadinho Rural, a escolha sobre agrotóxico vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('lc_49', 'DATAHOLLE VAZA PRIVATIZAÇÃO EM BANCO DA PRIVATIZAÇÃO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre privatização em Banco da Privatização. O telão trava em um relatório molhado, enquanto um sindicalista rouco cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SUBIR A APOSTA NO ESCURO EM BANCO DA PRIVATIZAÇÃO R1 (AMB > 2)', votes: 2, res: 'Em Banco da Privatização, a escolha sobre privatização vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'COMPRAR RESPIRO NA TV EM BANCO DA PRIVATIZAÇÃO R2 (FUND)', votes: 3, res: 'Em Banco da Privatização, a escolha sobre privatização vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM BANCO DA PRIVATIZAÇÃO R3', votes: -3, res: 'Em Banco da Privatização, a escolha sobre privatização vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.' },
            { lbl: 'TORCER A NARRATIVA EM BANCO DA PRIVATIZAÇÃO R4 (MAN > 3)', votes: 1, res: 'Em Banco da Privatização, a escolha sobre privatização vira teste de nervo 4. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 6 },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd' }),

    ev('lc_50', 'DATAHOLLE TESTA APOSENTADORIA EM SALA DA APOSENTADORIA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre aposentadoria em Sala da Aposentadoria. O telão trava em um drone sem bateria, enquanto uma ambulante de pastel cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'USAR BOLINHA COMO ESCUDO EM SALA DA APOSENTADORIA R1', votes: 3, res: 'Em Sala da Aposentadoria, a escolha sobre aposentadoria vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM SALA DA APOSENTADORIA R2', votes: -2, res: 'Em Sala da Aposentadoria, a escolha sobre aposentadoria vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 6, vsRival: true },
            { lbl: 'PROMETER COM PRAZO CURTO EM SALA DA APOSENTADORIA R3', votes: 2, res: 'Em Sala da Aposentadoria, a escolha sobre aposentadoria vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', promises: 1 },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('lc_51', 'DATAHOLLE APERTA COMBUSTÍVEL EM ILHA DO COMBUSTÍVEL',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre combustível em Ilha do Combustível. O telão trava em uma marmita de pastel, enquanto uma enfermeira de plantão cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'ABRIR O ERRO NA MESA EM ILHA DO COMBUSTÍVEL R1 (HON > 2)', votes: 1, res: 'Em Ilha do Combustível, a escolha sobre combustível vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'TORCER A NARRATIVA EM ILHA DO COMBUSTÍVEL R2 (MAN > 3)', votes: 2, res: 'Em Ilha do Combustível, a escolha sobre combustível vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'BATER NA REDAÇÃO AO VIVO EM ILHA DO COMBUSTÍVEL R3', votes: 3, res: 'Em Ilha do Combustível, a escolha sobre combustível vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd', topic: 'combustível' }),

    ev('lc_52', 'DATAHOLLE EXPÕE ALUGUEL EM VILA DO ALUGUEL',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre aluguel em Vila do Aluguel. O telão trava em um megafone rouco, enquanto um fiscal de urna cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'ENXUGAR PROMESSAS NO TELÃO EM VILA DO ALUGUEL R1', votes: 2, res: 'Em Vila do Aluguel, a escolha sobre aluguel vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER COM PRAZO CURTO EM VILA DO ALUGUEL R2', votes: 3, res: 'Em Vila do Aluguel, a escolha sobre aluguel vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', scandal: 5, promises: 2 },
            { lbl: 'TORCER A NARRATIVA EM VILA DO ALUGUEL R3 (MAN > 2)', votes: 2, res: 'Em Vila do Aluguel, a escolha sobre aluguel vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('lc_53', 'DATAHOLLE CERCA DENGUE EM POSTO DA DENGUE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre dengue em Posto da Dengue. O telão trava em um PDF carimbado, enquanto um motoboy furioso cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM POSTO DA DENGUE R1', votes: 2, res: 'Em Posto da Dengue, a escolha sobre dengue vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.' },
            { lbl: 'VIRAR O PALCO NO GRITO EM POSTO DA DENGUE R2 (CAR > 3)', votes: 4, res: 'Em Posto da Dengue, a escolha sobre dengue vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM POSTO DA DENGUE R3', votes: -3, res: 'Em Posto da Dengue, a escolha sobre dengue vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 7 },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd' }),

    ev('lc_54', 'DATAHOLLE ESPREME ENCHENTE EM MARGEM DA ENCHENTE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre enchente em Margem da Enchente. O telão trava em um gráfico de pizza fria, enquanto uma professora sem giz cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'PROMETER COM PRAZO CURTO EM MARGEM DA ENCHENTE R1', votes: 2, res: 'Em Margem da Enchente, a escolha sobre enchente vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', promises: 1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM MARGEM DA ENCHENTE R2', votes: -2, res: 'Em Margem da Enchente, a escolha sobre enchente vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.' },
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM MARGEM DA ENCHENTE R3 (INT > 2)', votes: 3, res: 'Em Margem da Enchente, a escolha sobre enchente vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['late'], minDay: 25, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'enchente' }),

    ev('lc_55', 'DATAHOLLE INCENDE APLICATIVO EM CENTRAL DO APLICATIVO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre aplicativo em Central do Aplicativo. O telão trava em uma faixa com erro de crase, enquanto um pastor com cronômetro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM CENTRAL DO APLICATIVO R1 (CAR > 2)', votes: 2, res: 'Em Central do Aplicativo, a escolha sobre aplicativo vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM CENTRAL DO APLICATIVO R2', votes: 1, res: 'Em Central do Aplicativo, a escolha sobre aplicativo vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 3, vsRival: true },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM CENTRAL DO APLICATIVO R3', votes: -3, res: 'Em Central do Aplicativo, a escolha sobre aplicativo vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.' },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent' }),

    ev('lc_56', 'DATAHOLLE TRAVA ZAP DA MÃE SOBRE INFLUENCER EM CASA DO INFLUENCER',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre zap da mãe sobre influencer em Casa do Influencer. O telão trava em uma urna cenográfica, enquanto uma influencer sem filtro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'COMPRAR RESPIRO NA TV EM CASA DO INFLUENCER R1 (FUND)', votes: 3, res: 'Em Casa do Influencer, a escolha sobre zap da mãe sobre influencer vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', fund: -2 },
            { lbl: 'TORCER A NARRATIVA EM CASA DO INFLUENCER R2 (MAN > 2)', votes: 1, res: 'Em Casa do Influencer, a escolha sobre zap da mãe sobre influencer vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'BAIXAR O TOM DA CRISE EM CASA DO INFLUENCER R3', votes: -1, res: 'Em Casa do Influencer, a escolha sobre zap da mãe sobre influencer vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('lc_57', 'DATAHOLLE VIRA CPI EM PLENÁRIO DA CPI',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre CPI em Plenário da CPI. O telão trava em um cachorro de colete, enquanto um aposentado de megafone cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM PLENÁRIO DA CPI R1', votes: 2, res: 'Em Plenário da CPI, a escolha sobre CPI vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.' },
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM PLENÁRIO DA CPI R2', votes: 1, res: 'Em Plenário da CPI, a escolha sobre CPI vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.' },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM PLENÁRIO DA CPI R3', votes: -4, res: 'Em Plenário da CPI, a escolha sobre CPI vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd', topic: 'CPI' }),

    ev('lc_58', 'DATAHOLLE COBRA URNA EM CENTRAL DA URNA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre urna em Central da Urna. O telão trava em um carimbo vermelho, enquanto uma mãe de grupo escolar cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM CENTRAL DA URNA R1 (CAR > 2)', votes: 4, res: 'Em Central da Urna, a escolha sobre urna vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ABRIR O ERRO NA MESA EM CENTRAL DA URNA R2 (HON > 2)', votes: 1, res: 'Em Central da Urna, a escolha sobre urna vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM CENTRAL DA URNA R3', votes: -2, res: 'Em Central da Urna, a escolha sobre urna vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 2 },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd' }),

    ev('lc_59', 'DATAHOLLE VAZA COMIC SANS NO OFÍCIO DE CARTÓRIO EM ARQUIVO DO CARTÓRIO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre comic sans no ofício de cartório em Arquivo do Cartório. O telão trava em um microfone aberto, enquanto um sindicalista rouco cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SUBIR A APOSTA NO ESCURO EM ARQUIVO DO CARTÓRIO R1 (AMB > 2)', votes: 2, res: 'Em Arquivo do Cartório, a escolha sobre comic sans no ofício de cartório vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER COM PRAZO CURTO EM ARQUIVO DO CARTÓRIO R2', votes: 2, res: 'Em Arquivo do Cartório, a escolha sobre comic sans no ofício de cartório vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', promises: 1 },
            { lbl: 'COMPRAR RESPIRO NA TV EM ARQUIVO DO CARTÓRIO R3 (FUND)', votes: 0, res: 'Em Arquivo do Cartório, a escolha sobre comic sans no ofício de cartório vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', fund: -2 },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd' }),

    ev('lc_60', 'DATAHOLLE TESTA SINDICATO EM ASSEMBLEIA DO SINDICATO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre sindicato em Assembleia do Sindicato. O telão trava em uma planilha sem soma, enquanto uma ambulante de pastel cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM ASSEMBLEIA DO SINDICATO R1 (INT > 2)', votes: 3, res: 'Em Assembleia do Sindicato, a escolha sobre sindicato vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM ASSEMBLEIA DO SINDICATO R2', votes: 1, res: 'Em Assembleia do Sindicato, a escolha sobre sindicato vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 5, vsRival: true },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM ASSEMBLEIA DO SINDICATO R3', votes: -4, res: 'Em Assembleia do Sindicato, a escolha sobre sindicato vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.' },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('lc_61', 'DATAHOLLE APERTA IGREJA EM SACRISTIA DO DEBATE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre igreja em Sacristia do Debate. O telão trava em um boleto gigante, enquanto uma enfermeira de plantão cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'BAIXAR O TOM DA CRISE EM SACRISTIA DO DEBATE R1', votes: 2, res: 'Em Sacristia do Debate, a escolha sobre igreja vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'COMPRAR RESPIRO NA TV EM SACRISTIA DO DEBATE R2 (FUND)', votes: 3, res: 'Em Sacristia do Debate, a escolha sobre igreja vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM SACRISTIA DO DEBATE R3', votes: -5, res: 'Em Sacristia do Debate, a escolha sobre igreja vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', scandal: 8 },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd' }),

    ev('lc_62', 'DATAHOLLE EXPÕE TORCIDA EM ARQUIBANCADA DA TORCIDA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre torcida em Arquibancada da Torcida. O telão trava em um telão congelado, enquanto um fiscal de urna cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM ARQUIBANCADA DA TORCIDA R1 (INT > 3)', votes: 4, res: 'Em Arquibancada da Torcida, a escolha sobre torcida vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER COM PRAZO CURTO EM ARQUIBANCADA DA TORCIDA R2', votes: 1, res: 'Em Arquibancada da Torcida, a escolha sobre torcida vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', promises: 1 },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM ARQUIBANCADA DA TORCIDA R3', votes: -2, res: 'Em Arquibancada da Torcida, a escolha sobre torcida vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 6, vsRival: true },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd' }),

    ev('lc_63', 'DATAHOLLE CERCA MANIFESTAÇÃO EM AVENIDA DA MANIFESTAÇÃO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre manifestação em Avenida da Manifestação. O telão trava em uma lixeira azul, enquanto um motoboy furioso cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM AVENIDA DA MANIFESTAÇÃO R1', votes: 2, res: 'Em Avenida da Manifestação, a escolha sobre manifestação vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', scandal: 3 },
            { lbl: 'ABRIR O ERRO NA MESA EM AVENIDA DA MANIFESTAÇÃO R2 (HON > 2)', votes: 1, res: 'Em Avenida da Manifestação, a escolha sobre manifestação vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM AVENIDA DA MANIFESTAÇÃO R3', votes: -2, res: 'Em Avenida da Manifestação, a escolha sobre manifestação vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', opponentGain: { op_media: 2 } },
            { lbl: 'BAIXAR O TOM DA CRISE EM AVENIDA DA MANIFESTAÇÃO R4', votes: 0, res: 'Em Avenida da Manifestação, a escolha sobre manifestação vira teste de nervo 4. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: -2, fund: 1 },
        ], { phase: ['late'], minDay: 24, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'manifestação' }),

    ev('lc_64', 'DATAHOLLE ESPREME DEEPFAKE EM NÚCLEO DO DEEPFAKE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre deepfake em Núcleo do Deepfake. O telão trava em um relatório molhado, enquanto uma professora sem giz cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM NÚCLEO DO DEEPFAKE R1 (CAR > 2)', votes: 3, res: 'Em Núcleo do Deepfake, a escolha sobre deepfake vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM NÚCLEO DO DEEPFAKE R2', votes: -5, res: 'Em Núcleo do Deepfake, a escolha sobre deepfake vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM NÚCLEO DO DEEPFAKE R3', votes: -1, res: 'Em Núcleo do Deepfake, a escolha sobre deepfake vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 4 },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('lc_65', 'DATAHOLLE INCENDE WHATSAPP EM CENTRAL DO WHATSAPP',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre WhatsApp em Central do WhatsApp. O telão trava em um drone sem bateria, enquanto um pastor com cronômetro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'COMPRAR RESPIRO NA TV EM CENTRAL DO WHATSAPP R1 (FUND)', votes: 4, res: 'Em Central do WhatsApp, a escolha sobre WhatsApp vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 2, fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM CENTRAL DO WHATSAPP R2', votes: -2, res: 'Em Central do WhatsApp, a escolha sobre WhatsApp vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.' },
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM CENTRAL DO WHATSAPP R3', votes: 1, res: 'Em Central do WhatsApp, a escolha sobre WhatsApp vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 5 },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('lc_66', 'DATAHOLLE TRAVA TIKTOK EM ESTAÇÃO TIKTOK',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre TikTok em Estação TikTok. O telão trava em uma marmita de pastel, enquanto uma influencer sem filtro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'PROMETER COM PRAZO CURTO EM ESTAÇÃO TIKTOK R1', votes: 5, res: 'Em Estação TikTok, a escolha sobre TikTok vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 4, promises: 2 },
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM ESTAÇÃO TIKTOK R2 (INT > 2)', votes: 2, res: 'Em Estação TikTok, a escolha sobre TikTok vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], difficulty: 'hard', npc: 'crowd', topic: 'TikTok' }),

    ev('lc_67', 'DATAHOLLE VIRA PODCAST EM ESTÚDIO DO PODCAST',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre podcast em Estúdio do Podcast. O telão trava em um megafone rouco, enquanto um aposentado de megafone cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SUBIR A APOSTA NO ESCURO EM ESTÚDIO DO PODCAST R1 (AMB > 2)', votes: 2, res: 'Em Estúdio do Podcast, a escolha sobre podcast vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'COMPRAR RESPIRO NA TV EM ESTÚDIO DO PODCAST R2 (FUND)', votes: 3, res: 'Em Estúdio do Podcast, a escolha sobre podcast vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM ESTÚDIO DO PODCAST R3', votes: -3, res: 'Em Estúdio do Podcast, a escolha sobre podcast vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.' },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd' }),

    ev('lc_68', 'DATAHOLLE COBRA TREND ROUBA FRASE DE ENQUETE EM SALA DA ENQUETE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre trend rouba frase de enquete em Sala da Enquete. O telão trava em um PDF carimbado, enquanto uma mãe de grupo escolar cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'USAR BOLINHA COMO ESCUDO EM SALA DA ENQUETE R1', votes: 3, res: 'Em Sala da Enquete, a escolha sobre trend rouba frase de enquete vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM SALA DA ENQUETE R2', votes: -2, res: 'Em Sala da Enquete, a escolha sobre trend rouba frase de enquete vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 6, vsRival: true },
            { lbl: 'PROMETER COM PRAZO CURTO EM SALA DA ENQUETE R3', votes: 2, res: 'Em Sala da Enquete, a escolha sobre trend rouba frase de enquete vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', promises: 1 },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('lc_69', 'DATAHOLLE VAZA INTELIGÊNCIA ARTIFICIAL EM LABORATÓRIO DA IA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre inteligência artificial em Laboratório da IA. O telão trava em um gráfico de pizza fria, enquanto um sindicalista rouco cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'ABRIR O ERRO NA MESA EM LABORATÓRIO DA IA R1 (HON > 2)', votes: 1, res: 'Em Laboratório da IA, a escolha sobre inteligência artificial vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'TORCER A NARRATIVA EM LABORATÓRIO DA IA R2 (MAN > 3)', votes: 2, res: 'Em Laboratório da IA, a escolha sobre inteligência artificial vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'BATER NA REDAÇÃO AO VIVO EM LABORATÓRIO DA IA R3', votes: 3, res: 'Em Laboratório da IA, a escolha sobre inteligência artificial vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd', topic: 'inteligência artificial' }),

    ev('lc_70', 'DATAHOLLE TESTA 5G EM ANTENA DO 5G',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre 5G em Antena do 5G. O telão trava em uma faixa com erro de crase, enquanto uma ambulante de pastel cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'ENXUGAR PROMESSAS NO TELÃO EM ANTENA DO 5G R1', votes: 2, res: 'Em Antena do 5G, a escolha sobre 5G vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER COM PRAZO CURTO EM ANTENA DO 5G R2', votes: 3, res: 'Em Antena do 5G, a escolha sobre 5G vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 5, promises: 2 },
            { lbl: 'TORCER A NARRATIVA EM ANTENA DO 5G R3 (MAN > 2)', votes: 2, res: 'Em Antena do 5G, a escolha sobre 5G vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'MANIPULACAO', v: 2 } },
            { lbl: 'MOSTRAR SÓ O QUE CABE EM ANTENA DO 5G R4 (PROM > 4)', votes: -1, res: 'Em Antena do 5G, a escolha sobre 5G vira teste de nervo 4. A base respira, mas ninguém guarda o celular no bolso.', requiresPromisesGte: 4, hidden: true },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('lc_71', 'DATAHOLLE APERTA BOLINHA OPINA SOBRE UBER EM BAIA DO UBER',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre bolinha opina sobre uber em Baia do Uber. O telão trava em uma urna cenográfica, enquanto uma enfermeira de plantão cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM BAIA DO UBER R1', votes: 2, res: 'Em Baia do Uber, a escolha sobre bolinha opina sobre uber vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.' },
            { lbl: 'VIRAR O PALCO NO GRITO EM BAIA DO UBER R2 (CAR > 3)', votes: 4, res: 'Em Baia do Uber, a escolha sobre bolinha opina sobre uber vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM BAIA DO UBER R3', votes: -3, res: 'Em Baia do Uber, a escolha sobre bolinha opina sobre uber vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', scandal: 7 },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd' }),

    ev('lc_72', 'DATAHOLLE EXPÕE FOGUETE EM HANGAR DO FOGUETE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre foguete em Hangar do Foguete. O telão trava em um cachorro de colete, enquanto um fiscal de urna cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'PROMETER COM PRAZO CURTO EM HANGAR DO FOGUETE R1', votes: 2, res: 'Em Hangar do Foguete, a escolha sobre foguete vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', promises: 1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM HANGAR DO FOGUETE R2', votes: -2, res: 'Em Hangar do Foguete, a escolha sobre foguete vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.' },
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM HANGAR DO FOGUETE R3 (INT > 2)', votes: 3, res: 'Em Hangar do Foguete, a escolha sobre foguete vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['late'], minDay: 23, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('lc_73', 'DATAHOLLE CERCA TETO DE GASTOS EM PLANILHA DO TETO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre teto de gastos em Planilha do Teto. O telão trava em um carimbo vermelho, enquanto um motoboy furioso cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM PLANILHA DO TETO R1 (CAR > 2)', votes: 2, res: 'Em Planilha do Teto, a escolha sobre teto de gastos vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM PLANILHA DO TETO R2', votes: 1, res: 'Em Planilha do Teto, a escolha sobre teto de gastos vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 3, vsRival: true },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM PLANILHA DO TETO R3', votes: -3, res: 'Em Planilha do Teto, a escolha sobre teto de gastos vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.' },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd' }),

    ev('lc_74', 'DATAHOLLE ESPREME AUXÍLIO EM FILA DO AUXÍLIO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre auxílio em Fila do Auxílio. O telão trava em um microfone aberto, enquanto uma professora sem giz cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'COMPRAR RESPIRO NA TV EM FILA DO AUXÍLIO R1 (FUND)', votes: 3, res: 'Em Fila do Auxílio, a escolha sobre auxílio vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', fund: -2 },
            { lbl: 'TORCER A NARRATIVA EM FILA DO AUXÍLIO R2 (MAN > 2)', votes: 1, res: 'Em Fila do Auxílio, a escolha sobre auxílio vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'BAIXAR O TOM DA CRISE EM FILA DO AUXÍLIO R3', votes: -1, res: 'Em Fila do Auxílio, a escolha sobre auxílio vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd' }),

    ev('lc_75', 'DATAHOLLE INCENDE BOIADA EM CURRAL DA BOIADA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre boiada em Curral da Boiada. O telão trava em uma planilha sem soma, enquanto um pastor com cronômetro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM CURRAL DA BOIADA R1', votes: 2, res: 'Em Curral da Boiada, a escolha sobre boiada vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.' },
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM CURRAL DA BOIADA R2', votes: 1, res: 'Em Curral da Boiada, a escolha sobre boiada vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.' },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM CURRAL DA BOIADA R3', votes: -4, res: 'Em Curral da Boiada, a escolha sobre boiada vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'boiada' }),

    ev('lc_76', 'DATAHOLLE TRAVA CAPIVARA EM LAGO DA CAPIVARA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre capivara em Lago da Capivara. O telão trava em um boleto gigante, enquanto uma influencer sem filtro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM LAGO DA CAPIVARA R1 (CAR > 2)', votes: 4, res: 'Em Lago da Capivara, a escolha sobre capivara vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ABRIR O ERRO NA MESA EM LAGO DA CAPIVARA R2 (HON > 2)', votes: 1, res: 'Em Lago da Capivara, a escolha sobre capivara vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM LAGO DA CAPIVARA R3', votes: -2, res: 'Em Lago da Capivara, a escolha sobre capivara vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', scandal: 2 },
        ], { phase: ['late'], minDay: 22, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('lc_77', 'DATAHOLLE VIRA METRÔ FANTASMA EM TÚNEL DO METRÔ',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre metrô fantasma em Túnel do Metrô. O telão trava em um telão congelado, enquanto um aposentado de megafone cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SUBIR A APOSTA NO ESCURO EM TÚNEL DO METRÔ R1 (AMB > 2)', votes: 2, res: 'Em Túnel do Metrô, a escolha sobre metrô fantasma vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER COM PRAZO CURTO EM TÚNEL DO METRÔ R2', votes: 2, res: 'Em Túnel do Metrô, a escolha sobre metrô fantasma vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', promises: 1 },
            { lbl: 'COMPRAR RESPIRO NA TV EM TÚNEL DO METRÔ R3 (FUND)', votes: 0, res: 'Em Túnel do Metrô, a escolha sobre metrô fantasma vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', fund: -2 },
            { lbl: 'BAIXAR O TOM DA CRISE EM TÚNEL DO METRÔ R4', votes: 0, res: 'Em Túnel do Metrô, a escolha sobre metrô fantasma vira teste de nervo 4. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: -2, fund: 1 },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], difficulty: 'hard', npc: 'crowd' }),

    ev('lc_78', 'DATAHOLLE COBRA PASTEL EM BARRACA DO PASTEL',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre pastel em Barraca do Pastel. O telão trava em uma lixeira azul, enquanto uma mãe de grupo escolar cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM BARRACA DO PASTEL R1 (INT > 2)', votes: 3, res: 'Em Barraca do Pastel, a escolha sobre pastel vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM BARRACA DO PASTEL R2', votes: 1, res: 'Em Barraca do Pastel, a escolha sobre pastel vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 5, vsRival: true },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM BARRACA DO PASTEL R3', votes: -4, res: 'Em Barraca do Pastel, a escolha sobre pastel vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.' },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd', topic: 'pastel' }),

    ev('lc_79', 'DATAHOLLE VAZA LIXEIRA AZUL EM DEPÓSITO AZUL',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre lixeira azul em Depósito Azul. O telão trava em um relatório molhado, enquanto um sindicalista rouco cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'BAIXAR O TOM DA CRISE EM DEPÓSITO AZUL R1', votes: 2, res: 'Em Depósito Azul, a escolha sobre lixeira azul vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'COMPRAR RESPIRO NA TV EM DEPÓSITO AZUL R2 (FUND)', votes: 3, res: 'Em Depósito Azul, a escolha sobre lixeira azul vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM DEPÓSITO AZUL R3', votes: -5, res: 'Em Depósito Azul, a escolha sobre lixeira azul vira teste de nervo 3. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 8 },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd' }),

    ev('lc_80', 'DATAHOLLE TESTA DATAHOLLE FLAGRA DATAHOLLE EM MESA DATAHOLLE',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre dataholle flagra dataholle em Mesa Dataholle. O telão trava em um drone sem bateria, enquanto uma ambulante de pastel cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM MESA DATAHOLLE R1 (INT > 3)', votes: 4, res: 'Em Mesa Dataholle, a escolha sobre dataholle flagra dataholle vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER COM PRAZO CURTO EM MESA DATAHOLLE R2', votes: 1, res: 'Em Mesa Dataholle, a escolha sobre dataholle flagra dataholle vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', promises: 1 },
            { lbl: 'MIRAR O RIVAL SEM PISCAR EM MESA DATAHOLLE R3', votes: -2, res: 'Em Mesa Dataholle, a escolha sobre dataholle flagra dataholle vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', scandal: 6, vsRival: true },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('lc_81', 'DATAHOLLE APERTA BOLINHA EM CANIL BOLINHA',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre Bolinha em Canil Bolinha. O telão trava em uma marmita de pastel, enquanto uma enfermeira de plantão cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM CANIL BOLINHA R1', votes: 2, res: 'Em Canil Bolinha, a escolha sobre Bolinha vira teste de nervo 1. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', scandal: 3 },
            { lbl: 'ABRIR O ERRO NA MESA EM CANIL BOLINHA R2 (HON > 2)', votes: 1, res: 'Em Canil Bolinha, a escolha sobre Bolinha vira teste de nervo 2. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM CANIL BOLINHA R3', votes: -2, res: 'Em Canil Bolinha, a escolha sobre Bolinha vira teste de nervo 3. A base respira, mas ninguém guarda o celular no bolso.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 22, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'Bolinha' }),

    ev('lc_82', 'DATAHOLLE EXPÕE GERADOR ELÉTRICO EM USINA DO GERADOR',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre gerador elétrico em Usina do Gerador. O telão trava em um megafone rouco, enquanto um fiscal de urna cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'VIRAR O PALCO NO GRITO EM USINA DO GERADOR R1 (CAR > 2)', votes: 3, res: 'Em Usina do Gerador, a escolha sobre gerador elétrico vira teste de nervo 1. O corte roda antes do intervalo e transforma suor em métrica eleitoral.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM USINA DO GERADOR R2', votes: -5, res: 'Em Usina do Gerador, a escolha sobre gerador elétrico vira teste de nervo 2. A base respira, mas ninguém guarda o celular no bolso.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM USINA DO GERADOR R3', votes: -1, res: 'Em Usina do Gerador, a escolha sobre gerador elétrico vira teste de nervo 3. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 4 },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd' }),

    ev('lc_83', 'DATAHOLLE CERCA PROMESSA DE MEME SEM CONTE VIRA PDF EM NUVEM DO MEME',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre promessa de meme sem conte vira pdf em Nuvem do Meme. O telão trava em um PDF carimbado, enquanto um motoboy furioso cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'COMPRAR RESPIRO NA TV EM NUVEM DO MEME R1 (FUND)', votes: 4, res: 'Em Nuvem do Meme, a escolha sobre promessa de meme sem conte vira pdf vira teste de nervo 1. A base respira, mas ninguém guarda o celular no bolso.', scandal: 2, fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM NUVEM DO MEME R2', votes: -2, res: 'Em Nuvem do Meme, a escolha sobre promessa de meme sem conte vira pdf vira teste de nervo 2. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.' },
            { lbl: 'SEGURAR A LINHA NO MICROFONE EM NUVEM DO MEME R3', votes: 1, res: 'Em Nuvem do Meme, a escolha sobre promessa de meme sem conte vira pdf vira teste de nervo 3. A crise não acaba, só troca de legenda e ganha contador regressivo.', scandal: 5 },
        ], { phase: ['late'], minDay: 24, tags: ['promise'], npc: 'crowd' }),

    ev('lc_84', 'DATAHOLLE ESPREME COMIC SANS EM FONTE COMIC SANS',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre Comic Sans em Fonte Comic Sans. O telão trava em um gráfico de pizza fria, enquanto uma professora sem giz cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'PROMETER COM PRAZO CURTO EM FONTE COMIC SANS R1', votes: 5, res: 'Em Fonte Comic Sans, a escolha sobre Comic Sans vira teste de nervo 1. O rival tenta sorrir, mas a câmera pega o assessor dele recalculando dano.', scandal: 4, promises: 2 },
            { lbl: 'EMPILHAR DADO VERIFICÁVEL EM FONTE COMIC SANS R2 (INT > 2)', votes: 2, res: 'Em Fonte Comic Sans, a escolha sobre Comic Sans vira teste de nervo 2. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['late'], minDay: 25, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('lc_85', 'DATAHOLLE INCENDE ESTAGIÁRIO EM MESA DO ESTAGIÁRIO',
        'Faltam poucos dias e o Dataholle solta uma parcial sobre estagiário em Mesa do Estagiário. O telão trava em uma faixa com erro de crase, enquanto um pastor com cronômetro cobra {name} na frente das câmeras. {rivalShort} surge no rodapé com ar de velório animado, e qualquer frase agora parece mudar urna.',
        [
            { lbl: 'SUBIR A APOSTA NO ESCURO EM MESA DO ESTAGIÁRIO R1 (AMB > 2)', votes: 2, res: 'Em Mesa do Estagiário, a escolha sobre estagiário vira teste de nervo 1. A crise não acaba, só troca de legenda e ganha contador regressivo.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'COMPRAR RESPIRO NA TV EM MESA DO ESTAGIÁRIO R2 (FUND)', votes: 3, res: 'Em Mesa do Estagiário, a escolha sobre estagiário vira teste de nervo 2. A plateia engole seco e o Dataholle registra os indecisos piscando vermelho.', fund: -1 },
            { lbl: 'FUGIR PELO FUNDO DO PALCO EM MESA DO ESTAGIÁRIO R3', votes: -3, res: 'Em Mesa do Estagiário, a escolha sobre estagiário vira teste de nervo 3. O corte roda antes do intervalo e transforma suor em métrica eleitoral.' },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], vsRival: true, npc: 'opponent' }),

];
