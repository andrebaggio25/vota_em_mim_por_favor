import { ev } from './helpers.js';

export const MID_C_EVENTS = [
    ev('mc_1', 'ECONOMY DE MEIO DE TU VIRA CARRO DE SOM',
        'No mercado do Peixe Azul, o Dataholle pendura um microfone com adesivo velho para explicar economy de meio de turno 1. {name} encontra professoras em greve de cafe discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ABRAÇAR A FILA ECONOMY DE MEIO DE (CAR > 2)', votes: 2, res: 'A resposta encaixa no barulho do mercado do Peixe Azul, e aposentados da primeira fila param de olhar para {rivalShort} por alguns minutos (C1.1).', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR {rivalShort} EM ECONOMY DE MEIO DE', votes: 1, res: 'professoras em greve de cafe riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C1.2).', scandal: 3, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE C1', votes: -3, res: 'A fuga deixa eco no feira da Rua das Emendas; até vereadores sem cracha completam a frase que {name} não quis dizer (C1.3).' },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd' }),

    ev('mc_2', 'PASTELÓGRAFO MEDE CULTURE DE MEIO DE TU',
        'No terminal do Jardim Lento, o Dataholle espreme uma caixa de som chiando para explicar culture de meio de turno 2. {name} encontra donos de pet com Bolinha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PAGAR UM MICROFONE COM ADESIVO VELHO (FUND)', votes: 3, res: 'O caixa geme, mas vereadores sem cracha repetem a versão da campanha até o Dataholle atualizar o placar (C2.1).', fund: -2 },
            { lbl: 'DOBRAR A MANCHETE CULTURE DE MEIO DE (MAN > 2)', votes: 1, res: 'influencers de bairro riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C2.2).', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PASSAR CHAPEU DO CULTURE DE MEIO DE', votes: -1, res: 'A fuga deixa eco no escadaria da Camara; até donos de pet com Bolinha completam a frase que {name} não quis dizer (C2.3).', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd' }),

    ev('mc_3', 'BOLINHA FISCALIZA EMENDAS',
        'No ginasio da Vila Planilha, o Dataholle pendura uma urna cenografica para explicar emendas. {name} encontra cabos eleitorais roucos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'RESPONDER NO GINÁSIO DA VILA PLANILHA', votes: 2, res: 'A resposta encaixa no barulho do ginasio da Vila Planilha, e donos de pet com Bolinha param de olhar para {rivalShort} por alguns minutos (C3.1).' },
            { lbl: 'REPETIR MENSAGEM NA FEIRA DAS EMENDAS', votes: 1, res: 'A resposta encaixa no barulho do feira da Rua das Emendas, e sindicalistas no modo sussurro param de olhar para {rivalShort} por alguns minutos (C3.2).' },
            { lbl: 'ENTREGAR PALANQUE EMENDAS', votes: -4, res: '{rivalShort} agradece em silêncio enquanto jornalistas do Dataholle transformam emendas em munição gratuita (C3.3).', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd', topic: 'emendas' }),

    ev('mc_4', 'PRINT ELEITORAL C4',
        'No radio comunitaria Boca de Urna, o Dataholle espreme um tripé emprestado para explicar scandal de meio de turno 4. {name} encontra aposentados da primeira fila discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CONDUZIR CORO SCANDAL DE MEIO DE (CAR > 2)', votes: 4, res: 'A plateia no radio comunitaria Boca de Urna compra a cena e transforma scandal de meio de turno 4 em aplauso numerável pelo Dataholle (C4.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ASSUMIR A ATA SCANDAL DE MEIO DE (HON > 2)', votes: 1, res: 'A resposta encaixa no barulho do escadaria da Camara, e cabos eleitorais roucos param de olhar para {rivalShort} por alguns minutos (C4.2).', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ASSOPRAR FUMAÇA SCANDAL DE MEIO DE', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e scandal de meio de turno 4 ganha uma segunda crise no Dataholle (C4.3).', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('mc_5', 'PLENÁRIA DO RIVAL DE MEIO DE TURN',
        'No feira da Rua das Emendas, o Dataholle pendura um telão torto para explicar rival de meio de turno 5. {name} encontra influencers de bairro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'SUBIR NO PALCO RIVAL DE MEIO DE T (AMB > 2)', votes: 2, res: 'fiscais de colete bege riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C5.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MUTIRAO RIVAL DE MEIO DE T', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa rival de meio de turno 5 brilhando no panfleto (C5.2).', promises: 1 },
            { lbl: 'PAGAR UM PASTEL MORDIDO (FUND)', votes: 0, res: 'Nada explode, nada encanta; o Dataholle chama de empate com cara de protocolo (C5.3).', fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('mc_6', 'ENQUETE TORTA C6',
        'No escadaria da Camara, o Dataholle espreme um microfone com adesivo velho para explicar aposentadoria. {name} encontra jornalistas do Dataholle discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CRUZAR DADOS APOSENTADORIA (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do escadaria da Camara, e aposentados da primeira fila param de olhar para {rivalShort} por alguns minutos (C6.1).', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR {rivalShort} EM APOSENTADORIA', votes: 1, res: 'professoras em greve de cafe riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C6.2).', scandal: 5, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE C6', votes: -4, res: 'A fuga deixa eco no Coreto da Praca Onze; até vereadores sem cracha completam a frase que {name} não quis dizer (C6.3).' },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd', topic: 'aposentadoria' }),

    ev('mc_7', 'COMITÊ REMENDA CULTURE DE MEIO DE TU',
        'No posto de saude do Morro Claro, o Dataholle pendura uma caixa de som chiando para explicar culture de meio de turno 7. {name} encontra motoboys curiosos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ESFRIAR BOATO CULTURE DE MEIO DE', votes: 2, res: 'O tom baixa no posto de saude do Morro Claro, e a manchete sobre culture de meio de turno 7 perde dentes antes do intervalo (C7.1).', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM TRIPÉ EMPRESTADO (FUND)', votes: 3, res: 'O caixa geme, mas influencers de bairro repetem a versão da campanha até o Dataholle atualizar o placar (C7.2).', fund: -1 },
            { lbl: 'ASSOPRAR FUMAÇA CULTURE DE MEIO DE', votes: -5, res: 'O gesto vira clipe, o clipe vira cobrança, e culture de meio de turno 7 ganha uma segunda crise no Dataholle (C7.3).', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd' }),

    ev('mc_8', 'RIVAL TROPEÇA EM PROMISE DE MEIO DE TU',
        'No bar do Pastel Soberano, o Dataholle espreme uma urna cenografica para explicar promise de meio de turno 8. {name} encontra vereadores sem cracha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CALCULAR ROTA PROMISE DE MEIO DE (INT > 3)', votes: 4, res: 'A plateia no bar do Pastel Soberano compra a cena e transforma promise de meio de turno 8 em aplauso numerável pelo Dataholle (C8.1).', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER MUTIRAO PROMISE DE MEIO DE', votes: 1, res: 'A promessa nasce grande, cabe em foto pequena e deixa promise de meio de turno 8 brilhando no panfleto (C8.2).', promises: 1 },
            { lbl: 'MIRAR {rivalShort} EM PROMISE DE MEIO DE', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e promise de meio de turno 8 ganha uma segunda crise no Dataholle (C8.3).', scandal: 6, vsRival: true },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('mc_9', 'DATAHOLLE COBRA PLANO C9',
        'No estacionamento do Dataholle, o Dataholle pendura um tripé emprestado para explicar dengue. {name} encontra sindicalistas no modo sussurro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ASSOPRAR FUMAÇA DENGUE', votes: 2, res: 'jornalistas do Dataholle riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C9.1).', scandal: 3 },
            { lbl: 'MOSTRAR PLANILHA DENGUE (HON > 2)', votes: 1, res: 'O tom baixa no mercado do Peixe Azul, e a manchete sobre dengue perde dentes antes do intervalo (C9.2).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ENTREGAR PALANQUE DENGUE', votes: -2, res: '{rivalShort} agradece em silêncio enquanto fiscais de colete bege transformam dengue em munição gratuita (C9.3).', opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'dengue' }),

    ev('mc_10', 'DATAHOLLE ABRE DOSSIÊ C10',
        'No Coreto da Praca Onze, o Dataholle espreme um telão torto para explicar rival de meio de turno 10. {name} encontra fiscais de colete bege discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PUXAR PALMAS RIVAL DE MEIO DE T (CAR > 2)', votes: 3, res: 'A resposta encaixa no barulho do Coreto da Praca Onze, e fiscais de colete bege param de olhar para {rivalShort} por alguns minutos (C10.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ENTREGAR PALANQUE RIVAL DE MEIO DE T', votes: -5, res: '{rivalShort} agradece em silêncio enquanto motoboys curiosos transformam rival de meio de turno 10 em munição gratuita (C10.2).', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'ASSOPRAR FUMAÇA RIVAL DE MEIO DE T', votes: -1, res: 'O gesto vira clipe, o clipe vira cobrança, e rival de meio de turno 10 ganha uma segunda crise no Dataholle (C10.3).', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('mc_11', 'RELATÓRIO DURO SOBRE ECONOMY DE MEIO DE TU',
        'No mercado do Peixe Azul, o Dataholle pendura um microfone com adesivo velho para explicar economy de meio de turno 11. {name} encontra professoras em greve de cafe discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PAGAR UMA FAIXA PLASTIFICADA (FUND)', votes: 4, res: 'A plateia no mercado do Peixe Azul compra a cena e transforma economy de meio de turno 11 em aplauso numerável pelo Dataholle (C11.1).', scandal: 2, fund: -1 },
            { lbl: 'FUGIR DO MICROFONE C11', votes: -2, res: 'A fuga deixa eco no ginasio da Vila Planilha; até professoras em greve de cafe completam a frase que {name} não quis dizer (C11.2).' },
            { lbl: 'ASSOPRAR FUMAÇA ECONOMY DE MEIO DE', votes: 1, res: 'vereadores sem cracha riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C11.3).', scandal: 5 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], difficulty: 'hard', npc: 'crowd' }),

    ev('mc_12', 'PASTELÓGRAFO MEDE INFLUENCER',
        'No terminal do Jardim Lento, o Dataholle espreme uma caixa de som chiando para explicar influencer. {name} encontra donos de pet com Bolinha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PROMETER MUTIRAO INFLUENCER', votes: 5, res: 'A plateia no terminal do Jardim Lento compra a cena e transforma influencer em aplauso numerável pelo Dataholle (C12.1).', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR MAPA INFLUENCER (INT > 2)', votes: 2, res: 'A resposta encaixa no barulho do radio comunitaria Boca de Urna, e influencers de bairro param de olhar para {rivalShort} por alguns minutos (C12.2).', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('mc_13', 'BOLINHA FISCALIZA PROMISE DE MEIO DE TU',
        'No ginasio da Vila Planilha, o Dataholle pendura uma urna cenografica para explicar promise de meio de turno 13. {name} encontra cabos eleitorais roucos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'SUBIR NO PALCO PROMISE DE MEIO DE (AMB > 2)', votes: 2, res: 'donos de pet com Bolinha riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C13.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UMA CAIXA DE SOM CHIANDO (FUND)', votes: 3, res: 'O caixa geme, mas sindicalistas no modo sussurro repetem a versão da campanha até o Dataholle atualizar o placar (C13.2).', fund: -1 },
            { lbl: 'FUGIR DO MICROFONE C13', votes: -3, res: 'A fuga deixa eco no posto de saude do Morro Claro; até jornalistas do Dataholle completam a frase que {name} não quis dizer (C13.3).' },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd' }),

    ev('mc_14', 'PRINT ELEITORAL C14',
        'No radio comunitaria Boca de Urna, o Dataholle espreme um tripé emprestado para explicar scandal de meio de turno 14. {name} encontra aposentados da primeira fila discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'BOTAR BOLINHA NO CASO C14', votes: 3, res: 'A resposta encaixa no barulho do radio comunitaria Boca de Urna, e jornalistas do Dataholle param de olhar para {rivalShort} por alguns minutos (C14.1).', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR {rivalShort} EM SCANDAL DE MEIO DE', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e scandal de meio de turno 14 ganha uma segunda crise no Dataholle (C14.2).', scandal: 6, vsRival: true },
            { lbl: 'PROMETER MUTIRAO SCANDAL DE MEIO DE', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa scandal de meio de turno 14 brilhando no panfleto (C14.3).', promises: 1 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd' }),

    ev('mc_15', 'PLENÁRIA DO CARTÓRIO',
        'No feira da Rua das Emendas, o Dataholle pendura um telão torto para explicar cartório. {name} encontra influencers de bairro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CORRIGIR O CARTAZ CARTÓRIO (HON > 2)', votes: 1, res: 'O tom baixa no feira da Rua das Emendas, e a manchete sobre cartório perde dentes antes do intervalo (C15.1).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'RENOMEAR CRISE CARTÓRIO (MAN > 3)', votes: 2, res: 'motoboys curiosos riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C15.2).', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'CUTUCAR REDACAO C15', votes: 3, res: 'aposentados da primeira fila riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C15.3).', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'cartório' }),

    ev('mc_16', 'ENQUETE TORTA C16',
        'No escadaria da Camara, o Dataholle espreme um microfone com adesivo velho para explicar economy de meio de turno 16. {name} encontra jornalistas do Dataholle discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CALCULAR ROTA ECONOMY DE MEIO DE (INT > 3)', votes: 2, res: 'A resposta encaixa no barulho do escadaria da Camara, e aposentados da primeira fila param de olhar para {rivalShort} por alguns minutos (C16.1).', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER MUTIRAO ECONOMY DE MEIO DE', votes: 3, res: 'professoras em greve de cafe riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C16.2).', scandal: 5, promises: 2 },
            { lbl: 'PLANTAR CONTEXTO ECONOMY DE MEIO DE (MAN > 2)', votes: 2, res: 'A resposta encaixa no barulho do Coreto da Praca Onze, e vereadores sem cracha param de olhar para {rivalShort} por alguns minutos (C16.3).', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('mc_17', 'COMITÊ REMENDA CULTURE DE MEIO DE TU',
        'No posto de saude do Morro Claro, o Dataholle pendura uma caixa de som chiando para explicar culture de meio de turno 17. {name} encontra motoboys curiosos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'OCUPAR PALCO CULTURE DE MEIO DE', votes: 2, res: 'A resposta encaixa no barulho do posto de saude do Morro Claro, e vereadores sem cracha param de olhar para {rivalShort} por alguns minutos (C17.1).' },
            { lbl: 'PUXAR PALMAS CULTURE DE MEIO DE (CAR > 3)', votes: 4, res: 'A plateia no estacionamento do Dataholle compra a cena e transforma culture de meio de turno 17 em aplauso numerável pelo Dataholle (C17.2).', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'ASSOPRAR FUMAÇA CULTURE DE MEIO DE', votes: -3, res: 'O gesto vira clipe, o clipe vira cobrança, e culture de meio de turno 17 ganha uma segunda crise no Dataholle (C17.3).', scandal: 7 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd' }),

    ev('mc_18', 'FAMÍLIAS PEDEM RESPOSTA C18',
        'No bar do Pastel Soberano, o Dataholle espreme uma urna cenografica para explicar torcida. {name} encontra vereadores sem cracha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PROMETER MUTIRAO TORCIDA', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa torcida brilhando no panfleto (C18.1).', promises: 1 },
            { lbl: 'FUGIR DO MICROFONE C18', votes: -2, res: 'A fuga deixa eco no Coreto da Praca Onze; até sindicalistas no modo sussurro completam a frase que {name} não quis dizer (C18.2).' },
            { lbl: 'CALCULAR ROTA TORCIDA (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do terminal do Jardim Lento, e jornalistas do Dataholle param de olhar para {rivalShort} por alguns minutos (C18.3).', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'torcida' }),

    ev('mc_19', 'ATA DO CORETO C19',
        'No estacionamento do Dataholle, o Dataholle pendura um tripé emprestado para explicar scandal de meio de turno 19. {name} encontra sindicalistas no modo sussurro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'RIR COM A FEIRA SCANDAL DE MEIO DE (CAR > 2)', votes: 2, res: 'A resposta encaixa no barulho do estacionamento do Dataholle, e jornalistas do Dataholle param de olhar para {rivalShort} por alguns minutos (C19.1).', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR {rivalShort} EM SCANDAL DE MEIO DE', votes: 1, res: 'cabos eleitorais roucos riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C19.2).', scandal: 3, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE C19', votes: -3, res: 'A fuga deixa eco no ginasio da Vila Planilha; até fiscais de colete bege completam a frase que {name} não quis dizer (C19.3).' },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd' }),

    ev('mc_20', 'DATAHOLLE ABRE DOSSIÊ C20',
        'No Coreto da Praca Onze, o Dataholle espreme um telão torto para explicar rival de meio de turno 20. {name} encontra fiscais de colete bege discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PAGAR UM TELÃO TORTO (FUND)', votes: 3, res: 'O caixa geme, mas fiscais de colete bege repetem a versão da campanha até o Dataholle atualizar o placar (C20.1).', fund: -2 },
            { lbl: 'VIRAR A NARRATIVA RIVAL DE MEIO DE T (MAN > 2)', votes: 1, res: 'motoboys curiosos riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C20.2).', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PASSAR CHAPEU DO RIVAL DE MEIO DE T', votes: -1, res: 'A fuga deixa eco no radio comunitaria Boca de Urna; até aposentados da primeira fila completam a frase que {name} não quis dizer (C20.3).', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('mc_21', 'WHATSAPP VIRA CARRO DE SOM',
        'No mercado do Peixe Azul, o Dataholle pendura um microfone com adesivo velho para explicar WhatsApp. {name} encontra professoras em greve de cafe discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'RESPONDER NO MERCADO DO PEIXE AZUL', votes: 2, res: 'A resposta encaixa no barulho do mercado do Peixe Azul, e aposentados da primeira fila param de olhar para {rivalShort} por alguns minutos (C21.1).' },
            { lbl: 'DISCIPLINAR PLATEIA NO GINÁSIO', votes: 1, res: 'A resposta encaixa no barulho do ginasio da Vila Planilha, e professoras em greve de cafe param de olhar para {rivalShort} por alguns minutos (C21.2).' },
            { lbl: 'ENTREGAR PALANQUE WHATSAPP', votes: -4, res: '{rivalShort} agradece em silêncio enquanto vereadores sem cracha transformam WhatsApp em munição gratuita (C21.3).', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd', topic: 'WhatsApp' }),

    ev('mc_22', 'FAMÍLIAS PEDEM RESPOSTA C22',
        'No terminal do Jardim Lento, o Dataholle espreme uma caixa de som chiando para explicar culture de meio de turno 22. {name} encontra donos de pet com Bolinha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PUXAR PALMAS CULTURE DE MEIO DE (CAR > 2)', votes: 4, res: 'A plateia no terminal do Jardim Lento compra a cena e transforma culture de meio de turno 22 em aplauso numerável pelo Dataholle (C22.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR O CARTAZ CULTURE DE MEIO DE (HON > 2)', votes: 1, res: 'A resposta encaixa no barulho do radio comunitaria Boca de Urna, e influencers de bairro param de olhar para {rivalShort} por alguns minutos (C22.2).', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ASSOPRAR FUMAÇA CULTURE DE MEIO DE', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e culture de meio de turno 22 ganha uma segunda crise no Dataholle (C22.3).', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], difficulty: 'hard', npc: 'crowd' }),

    ev('mc_23', 'BOLINHA FISCALIZA PROMISE DE MEIO DE TU',
        'No ginasio da Vila Planilha, o Dataholle pendura uma urna cenografica para explicar promise de meio de turno 23. {name} encontra cabos eleitorais roucos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CHAMAR COLETIVA PROMISE DE MEIO DE (AMB > 2)', votes: 2, res: 'donos de pet com Bolinha riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C23.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MUTIRAO PROMISE DE MEIO DE', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa promise de meio de turno 23 brilhando no panfleto (C23.2).', promises: 1 },
            { lbl: 'PAGAR UM BANNER DE LIXEIRA AZUL (FUND)', votes: 0, res: 'Nada explode, nada encanta; o Dataholle chama de empate com cara de protocolo (C23.3).', fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd' }),

    ev('mc_24', 'PRINT ELEITORAL C24',
        'No radio comunitaria Boca de Urna, o Dataholle espreme um tripé emprestado para explicar enquete. {name} encontra aposentados da primeira fila discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CALCULAR ROTA ENQUETE (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do radio comunitaria Boca de Urna, e jornalistas do Dataholle param de olhar para {rivalShort} por alguns minutos (C24.1).', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR {rivalShort} EM ENQUETE', votes: 1, res: 'cabos eleitorais roucos riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C24.2).', scandal: 5, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE C24', votes: -4, res: 'A fuga deixa eco no bar do Pastel Soberano; até fiscais de colete bege completam a frase que {name} não quis dizer (C24.3).' },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('mc_25', 'PLENÁRIA DO RIVAL DE MEIO DE TURN',
        'No feira da Rua das Emendas, o Dataholle pendura um telão torto para explicar rival de meio de turno 25. {name} encontra influencers de bairro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ESFRIAR BOATO RIVAL DE MEIO DE T', votes: 2, res: 'O tom baixa no feira da Rua das Emendas, e a manchete sobre rival de meio de turno 25 perde dentes antes do intervalo (C25.1).', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UMA URNA CENOGRAFICA (FUND)', votes: 3, res: 'O caixa geme, mas motoboys curiosos repetem a versão da campanha até o Dataholle atualizar o placar (C25.2).', fund: -1 },
            { lbl: 'ASSOPRAR FUMAÇA RIVAL DE MEIO DE T', votes: -5, res: 'O gesto vira clipe, o clipe vira cobrança, e rival de meio de turno 25 ganha uma segunda crise no Dataholle (C25.3).', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('mc_26', 'ENQUETE TORTA C26',
        'No escadaria da Camara, o Dataholle espreme um microfone com adesivo velho para explicar economy de meio de turno 26. {name} encontra jornalistas do Dataholle discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CRUZAR DADOS ECONOMY DE MEIO DE (INT > 3)', votes: 4, res: 'A plateia no escadaria da Camara compra a cena e transforma economy de meio de turno 26 em aplauso numerável pelo Dataholle (C26.1).', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER MUTIRAO ECONOMY DE MEIO DE', votes: 1, res: 'A promessa nasce grande, cabe em foto pequena e deixa economy de meio de turno 26 brilhando no panfleto (C26.2).', promises: 1 },
            { lbl: 'MIRAR {rivalShort} EM ECONOMY DE MEIO DE', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e economy de meio de turno 26 ganha uma segunda crise no Dataholle (C26.3).', scandal: 6, vsRival: true },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd' }),

    ev('mc_27', 'RELATÓRIO DURO SOBRE UBER',
        'No posto de saude do Morro Claro, o Dataholle pendura uma caixa de som chiando para explicar Uber. {name} encontra motoboys curiosos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ASSOPRAR FUMAÇA UBER', votes: 2, res: 'vereadores sem cracha riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C27.1).', scandal: 3 },
            { lbl: 'ABRIR RECIBOS UBER (HON > 2)', votes: 1, res: 'O tom baixa no estacionamento do Dataholle, e a manchete sobre Uber perde dentes antes do intervalo (C27.2).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ENTREGAR PALANQUE UBER', votes: -2, res: '{rivalShort} agradece em silêncio enquanto donos de pet com Bolinha transformam Uber em munição gratuita (C27.3).', opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'Uber' }),

    ev('mc_28', 'RIVAL TROPEÇA EM PROMISE DE MEIO DE TU',
        'No bar do Pastel Soberano, o Dataholle espreme uma urna cenografica para explicar promise de meio de turno 28. {name} encontra vereadores sem cracha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CONDUZIR CORO PROMISE DE MEIO DE (CAR > 2)', votes: 3, res: 'A resposta encaixa no barulho do bar do Pastel Soberano, e donos de pet com Bolinha param de olhar para {rivalShort} por alguns minutos (C28.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ENTREGAR PALANQUE PROMISE DE MEIO DE', votes: -5, res: '{rivalShort} agradece em silêncio enquanto sindicalistas no modo sussurro transformam promise de meio de turno 28 em munição gratuita (C28.2).', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'ASSOPRAR FUMAÇA PROMISE DE MEIO DE', votes: -1, res: 'O gesto vira clipe, o clipe vira cobrança, e promise de meio de turno 28 ganha uma segunda crise no Dataholle (C28.3).', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('mc_29', 'ATA DO CORETO C29',
        'No estacionamento do Dataholle, o Dataholle pendura um tripé emprestado para explicar scandal de meio de turno 29. {name} encontra sindicalistas no modo sussurro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PAGAR UMA MESA DE RECIBOS (FUND)', votes: 4, res: 'A plateia no estacionamento do Dataholle compra a cena e transforma scandal de meio de turno 29 em aplauso numerável pelo Dataholle (C29.1).', scandal: 2, fund: -1 },
            { lbl: 'FUGIR DO MICROFONE C29', votes: -2, res: 'A fuga deixa eco no mercado do Peixe Azul; até cabos eleitorais roucos completam a frase que {name} não quis dizer (C29.2).' },
            { lbl: 'ASSOPRAR FUMAÇA SCANDAL DE MEIO DE', votes: 1, res: 'fiscais de colete bege riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C29.3).', scandal: 5 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd' }),

    ev('mc_30', 'DATAHOLLE ABRE DOSSIÊ C30',
        'No Coreto da Praca Onze, o Dataholle espreme um telão torto para explicar auxílio. {name} encontra fiscais de colete bege discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PROMETER MUTIRAO AUXÍLIO', votes: 5, res: 'A plateia no Coreto da Praca Onze compra a cena e transforma auxílio em aplauso numerável pelo Dataholle (C30.1).', scandal: 4, promises: 2 },
            { lbl: 'DESENHAR CONTA AUXÍLIO (INT > 2)', votes: 2, res: 'A resposta encaixa no barulho do terminal do Jardim Lento, e motoboys curiosos param de olhar para {rivalShort} por alguns minutos (C30.2).', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'auxílio' }),

    ev('mc_31', 'ECONOMY DE MEIO DE TU VIRA CARRO DE SOM',
        'No mercado do Peixe Azul, o Dataholle pendura um microfone com adesivo velho para explicar economy de meio de turno 31. {name} encontra professoras em greve de cafe discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CHAMAR COLETIVA ECONOMY DE MEIO DE (AMB > 2)', votes: 2, res: 'aposentados da primeira fila riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C31.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM MICROFONE COM ADESIVO VELHO (FUND)', votes: 3, res: 'O caixa geme, mas professoras em greve de cafe repetem a versão da campanha até o Dataholle atualizar o placar (C31.2).', fund: -1 },
            { lbl: 'FUGIR DO MICROFONE C31', votes: -3, res: 'A fuga deixa eco no feira da Rua das Emendas; até vereadores sem cracha completam a frase que {name} não quis dizer (C31.3).' },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd' }),

    ev('mc_32', 'PASTELÓGRAFO MEDE CULTURE DE MEIO DE TU',
        'No terminal do Jardim Lento, o Dataholle espreme uma caixa de som chiando para explicar culture de meio de turno 32. {name} encontra donos de pet com Bolinha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'BOTAR BOLINHA NO CASO C32', votes: 3, res: 'A resposta encaixa no barulho do terminal do Jardim Lento, e vereadores sem cracha param de olhar para {rivalShort} por alguns minutos (C32.1).', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR {rivalShort} EM CULTURE DE MEIO DE', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e culture de meio de turno 32 ganha uma segunda crise no Dataholle (C32.2).', scandal: 6, vsRival: true },
            { lbl: 'PROMETER MUTIRAO CULTURE DE MEIO DE', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa culture de meio de turno 32 brilhando no panfleto (C32.3).', promises: 1 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('mc_33', 'DATAHOLLE COBRA PLANO C33',
        'No ginasio da Vila Planilha, o Dataholle pendura uma urna cenografica para explicar metrô fantasma. {name} encontra cabos eleitorais roucos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ASSUMIR A ATA METRÔ FANTASMA (HON > 2)', votes: 1, res: 'O tom baixa no ginasio da Vila Planilha, e a manchete sobre metrô fantasma perde dentes antes do intervalo (C33.1).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PLANTAR CONTEXTO METRÔ FANTASMA (MAN > 3)', votes: 2, res: 'sindicalistas no modo sussurro riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C33.2).', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'CUTUCAR REDACAO C33', votes: 3, res: 'jornalistas do Dataholle riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C33.3).', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], difficulty: 'hard', npc: 'crowd', topic: 'metrô fantasma' }),

    ev('mc_34', 'PRINT ELEITORAL C34',
        'No radio comunitaria Boca de Urna, o Dataholle espreme um tripé emprestado para explicar scandal de meio de turno 34. {name} encontra aposentados da primeira fila discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CRUZAR DADOS SCANDAL DE MEIO DE (INT > 3)', votes: 2, res: 'A resposta encaixa no barulho do radio comunitaria Boca de Urna, e jornalistas do Dataholle param de olhar para {rivalShort} por alguns minutos (C34.1).', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER MUTIRAO SCANDAL DE MEIO DE', votes: 3, res: 'cabos eleitorais roucos riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C34.2).', scandal: 5, promises: 2 },
            { lbl: 'RENOMEAR CRISE SCANDAL DE MEIO DE (MAN > 2)', votes: 2, res: 'A resposta encaixa no barulho do bar do Pastel Soberano, e fiscais de colete bege param de olhar para {rivalShort} por alguns minutos (C34.3).', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd' }),

    ev('mc_35', 'PLENÁRIA DO RIVAL DE MEIO DE TURN',
        'No feira da Rua das Emendas, o Dataholle pendura um telão torto para explicar rival de meio de turno 35. {name} encontra influencers de bairro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'OCUPAR PALCO RIVAL DE MEIO DE T', votes: 2, res: 'A resposta encaixa no barulho do feira da Rua das Emendas, e fiscais de colete bege param de olhar para {rivalShort} por alguns minutos (C35.1).' },
            { lbl: 'CONDUZIR CORO RIVAL DE MEIO DE T (CAR > 3)', votes: 4, res: 'A plateia no posto de saude do Morro Claro compra a cena e transforma rival de meio de turno 35 em aplauso numerável pelo Dataholle (C35.2).', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'ASSOPRAR FUMAÇA RIVAL DE MEIO DE T', votes: -3, res: 'O gesto vira clipe, o clipe vira cobrança, e rival de meio de turno 35 ganha uma segunda crise no Dataholle (C35.3).', scandal: 7 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('mc_36', 'CRISE LOCAL C36: DATAHOLLE',
        'No escadaria da Camara, o Dataholle espreme um microfone com adesivo velho para explicar Dataholle. {name} encontra jornalistas do Dataholle discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PROMETER MUTIRAO DATAHOLLE', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa Dataholle brilhando no panfleto (C36.1).', promises: 1 },
            { lbl: 'FUGIR DO MICROFONE C36', votes: -2, res: 'A fuga deixa eco no bar do Pastel Soberano; até professoras em greve de cafe completam a frase que {name} não quis dizer (C36.2).' },
            { lbl: 'CRUZAR DADOS DATAHOLLE (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do Coreto da Praca Onze, e vereadores sem cracha param de olhar para {rivalShort} por alguns minutos (C36.3).', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('mc_37', 'COMITÊ REMENDA CULTURE DE MEIO DE TU',
        'No posto de saude do Morro Claro, o Dataholle pendura uma caixa de som chiando para explicar culture de meio de turno 37. {name} encontra motoboys curiosos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ABRAÇAR A FILA CULTURE DE MEIO DE (CAR > 2)', votes: 2, res: 'A resposta encaixa no barulho do posto de saude do Morro Claro, e vereadores sem cracha param de olhar para {rivalShort} por alguns minutos (C37.1).', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR {rivalShort} EM CULTURE DE MEIO DE', votes: 1, res: 'influencers de bairro riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C37.2).', scandal: 3, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE C37', votes: -3, res: 'A fuga deixa eco no mercado do Peixe Azul; até donos de pet com Bolinha completam a frase que {name} não quis dizer (C37.3).' },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd' }),

    ev('mc_38', 'RIVAL TROPEÇA EM PROMISE DE MEIO DE TU',
        'No bar do Pastel Soberano, o Dataholle espreme uma urna cenografica para explicar promise de meio de turno 38. {name} encontra vereadores sem cracha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PAGAR UM TRIPÉ EMPRESTADO (FUND)', votes: 3, res: 'O caixa geme, mas donos de pet com Bolinha repetem a versão da campanha até o Dataholle atualizar o placar (C38.1).', fund: -2 },
            { lbl: 'DOBRAR A MANCHETE PROMISE DE MEIO DE (MAN > 2)', votes: 1, res: 'sindicalistas no modo sussurro riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C38.2).', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PASSAR CHAPEU DO PROMISE DE MEIO DE', votes: -1, res: 'A fuga deixa eco no terminal do Jardim Lento; até jornalistas do Dataholle completam a frase que {name} não quis dizer (C38.3).', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd' }),

    ev('mc_39', 'ATA DO CORETO C39',
        'No estacionamento do Dataholle, o Dataholle pendura um tripé emprestado para explicar meme sem contexto. {name} encontra sindicalistas no modo sussurro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'RESPONDER NO ESTACIONAMENTO DO DATAHOLLE', votes: 2, res: 'A resposta encaixa no barulho do estacionamento do Dataholle, e jornalistas do Dataholle param de olhar para {rivalShort} por alguns minutos (C39.1).' },
            { lbl: 'REPETIR MENSAGEM NO MERCADO DO PEIXE AZUL', votes: 1, res: 'A resposta encaixa no barulho do mercado do Peixe Azul, e cabos eleitorais roucos param de olhar para {rivalShort} por alguns minutos (C39.2).' },
            { lbl: 'ENTREGAR PALANQUE MEME SEM CONTEXTO', votes: -4, res: '{rivalShort} agradece em silêncio enquanto fiscais de colete bege transformam meme sem contexto em munição gratuita (C39.3).', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd', topic: 'meme sem contexto' }),

    ev('mc_40', 'DATAHOLLE ABRE DOSSIÊ C40',
        'No Coreto da Praca Onze, o Dataholle espreme um telão torto para explicar rival de meio de turno 40. {name} encontra fiscais de colete bege discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CONDUZIR CORO RIVAL DE MEIO DE T (CAR > 2)', votes: 4, res: 'A plateia no Coreto da Praca Onze compra a cena e transforma rival de meio de turno 40 em aplauso numerável pelo Dataholle (C40.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ASSUMIR A ATA RIVAL DE MEIO DE T (HON > 2)', votes: 1, res: 'A resposta encaixa no barulho do terminal do Jardim Lento, e motoboys curiosos param de olhar para {rivalShort} por alguns minutos (C40.2).', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ASSOPRAR FUMAÇA RIVAL DE MEIO DE T', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e rival de meio de turno 40 ganha uma segunda crise no Dataholle (C40.3).', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('mc_41', 'ECONOMY DE MEIO DE TU VIRA CARRO DE SOM',
        'No mercado do Peixe Azul, o Dataholle pendura um microfone com adesivo velho para explicar economy de meio de turno 41. {name} encontra professoras em greve de cafe discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'SUBIR NO PALCO ECONOMY DE MEIO DE (AMB > 2)', votes: 2, res: 'aposentados da primeira fila riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C41.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MUTIRAO ECONOMY DE MEIO DE', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa economy de meio de turno 41 brilhando no panfleto (C41.2).', promises: 1 },
            { lbl: 'PAGAR UM CAVALETE DE GRAFICO (FUND)', votes: 0, res: 'Nada explode, nada encanta; o Dataholle chama de empate com cara de protocolo (C41.3).', fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd' }),

    ev('mc_42', 'PASTELÓGRAFO MEDE SANEAMENTO',
        'No terminal do Jardim Lento, o Dataholle espreme uma caixa de som chiando para explicar saneamento. {name} encontra donos de pet com Bolinha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CRUZAR DADOS SANEAMENTO (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do terminal do Jardim Lento, e vereadores sem cracha param de olhar para {rivalShort} por alguns minutos (C42.1).', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR {rivalShort} EM SANEAMENTO', votes: 1, res: 'influencers de bairro riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C42.2).', scandal: 5, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE C42', votes: -4, res: 'A fuga deixa eco no escadaria da Camara; até donos de pet com Bolinha completam a frase que {name} não quis dizer (C42.3).' },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd', topic: 'saneamento' }),

    ev('mc_43', 'BOLINHA FISCALIZA PROMISE DE MEIO DE TU',
        'No ginasio da Vila Planilha, o Dataholle pendura uma urna cenografica para explicar promise de meio de turno 43. {name} encontra cabos eleitorais roucos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ESFRIAR BOATO PROMISE DE MEIO DE', votes: 2, res: 'O tom baixa no ginasio da Vila Planilha, e a manchete sobre promise de meio de turno 43 perde dentes antes do intervalo (C43.1).', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UMA CAIXA DE SOM CHIANDO (FUND)', votes: 3, res: 'O caixa geme, mas sindicalistas no modo sussurro repetem a versão da campanha até o Dataholle atualizar o placar (C43.2).', fund: -1 },
            { lbl: 'ASSOPRAR FUMAÇA PROMISE DE MEIO DE', votes: -5, res: 'O gesto vira clipe, o clipe vira cobrança, e promise de meio de turno 43 ganha uma segunda crise no Dataholle (C43.3).', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd' }),

    ev('mc_44', 'CRISE LOCAL C44: SCANDAL DE MEIO DE TU',
        'No radio comunitaria Boca de Urna, o Dataholle espreme um tripé emprestado para explicar scandal de meio de turno 44. {name} encontra aposentados da primeira fila discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CALCULAR ROTA SCANDAL DE MEIO DE (INT > 3)', votes: 4, res: 'A plateia no radio comunitaria Boca de Urna compra a cena e transforma scandal de meio de turno 44 em aplauso numerável pelo Dataholle (C44.1).', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER MUTIRAO SCANDAL DE MEIO DE', votes: 1, res: 'A promessa nasce grande, cabe em foto pequena e deixa scandal de meio de turno 44 brilhando no panfleto (C44.2).', promises: 1 },
            { lbl: 'MIRAR {rivalShort} EM SCANDAL DE MEIO DE', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e scandal de meio de turno 44 ganha uma segunda crise no Dataholle (C44.3).', scandal: 6, vsRival: true },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('mc_45', 'DATAHOLLE COBRA PLANO C45',
        'No feira da Rua das Emendas, o Dataholle pendura um telão torto para explicar hospitais. {name} encontra influencers de bairro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ASSOPRAR FUMAÇA HOSPITAIS', votes: 2, res: 'fiscais de colete bege riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C45.1).', scandal: 3 },
            { lbl: 'MOSTRAR PLANILHA HOSPITAIS (HON > 2)', votes: 1, res: 'O tom baixa no posto de saude do Morro Claro, e a manchete sobre hospitais perde dentes antes do intervalo (C45.2).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ENTREGAR PALANQUE HOSPITAIS', votes: -2, res: '{rivalShort} agradece em silêncio enquanto aposentados da primeira fila transformam hospitais em munição gratuita (C45.3).', opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', topic: 'hospitais' }),

    ev('mc_46', 'ENQUETE TORTA C46',
        'No escadaria da Camara, o Dataholle espreme um microfone com adesivo velho para explicar economy de meio de turno 46. {name} encontra jornalistas do Dataholle discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PUXAR PALMAS ECONOMY DE MEIO DE (CAR > 2)', votes: 3, res: 'A resposta encaixa no barulho do escadaria da Camara, e aposentados da primeira fila param de olhar para {rivalShort} por alguns minutos (C46.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ENTREGAR PALANQUE ECONOMY DE MEIO DE', votes: -5, res: '{rivalShort} agradece em silêncio enquanto professoras em greve de cafe transformam economy de meio de turno 46 em munição gratuita (C46.2).', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'ASSOPRAR FUMAÇA ECONOMY DE MEIO DE', votes: -1, res: 'O gesto vira clipe, o clipe vira cobrança, e economy de meio de turno 46 ganha uma segunda crise no Dataholle (C46.3).', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd' }),

    ev('mc_47', 'COMITÊ REMENDA CULTURE DE MEIO DE TU',
        'No posto de saude do Morro Claro, o Dataholle pendura uma caixa de som chiando para explicar culture de meio de turno 47. {name} encontra motoboys curiosos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PAGAR UM PASTEL MORDIDO (FUND)', votes: 4, res: 'A plateia no posto de saude do Morro Claro compra a cena e transforma culture de meio de turno 47 em aplauso numerável pelo Dataholle (C47.1).', scandal: 2, fund: -1 },
            { lbl: 'FUGIR DO MICROFONE C47', votes: -2, res: 'A fuga deixa eco no estacionamento do Dataholle; até influencers de bairro completam a frase que {name} não quis dizer (C47.2).' },
            { lbl: 'ASSOPRAR FUMAÇA CULTURE DE MEIO DE', votes: 1, res: 'donos de pet com Bolinha riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C47.3).', scandal: 5 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd' }),

    ev('mc_48', 'RIVAL TROPEÇA EM AGROTÓXICO',
        'No bar do Pastel Soberano, o Dataholle espreme uma urna cenografica para explicar agrotóxico. {name} encontra vereadores sem cracha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PROMETER MUTIRAO AGROTÓXICO', votes: 5, res: 'A plateia no bar do Pastel Soberano compra a cena e transforma agrotóxico em aplauso numerável pelo Dataholle (C48.1).', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR MAPA AGROTÓXICO (INT > 2)', votes: 2, res: 'A resposta encaixa no barulho do Coreto da Praca Onze, e sindicalistas no modo sussurro param de olhar para {rivalShort} por alguns minutos (C48.2).', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('mc_49', 'ATA DO CORETO C49',
        'No estacionamento do Dataholle, o Dataholle pendura um tripé emprestado para explicar scandal de meio de turno 49. {name} encontra sindicalistas no modo sussurro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'SUBIR NO PALCO SCANDAL DE MEIO DE (AMB > 2)', votes: 2, res: 'jornalistas do Dataholle riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C49.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM TELÃO TORTO (FUND)', votes: 3, res: 'O caixa geme, mas cabos eleitorais roucos repetem a versão da campanha até o Dataholle atualizar o placar (C49.2).', fund: -1 },
            { lbl: 'FUGIR DO MICROFONE C49', votes: -3, res: 'A fuga deixa eco no ginasio da Vila Planilha; até fiscais de colete bege completam a frase que {name} não quis dizer (C49.3).' },
            { lbl: 'RENOMEAR CRISE SCANDAL DE MEIO DE (MAN > 3)', votes: 1, res: 'motoboys curiosos riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C49.4).', req: { s: 'MANIPULACAO', v: 3 }, scandal: 6 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd' }),

    ev('mc_50', 'DATAHOLLE ABRE DOSSIÊ C50',
        'No Coreto da Praca Onze, o Dataholle espreme um telão torto para explicar rival de meio de turno 50. {name} encontra fiscais de colete bege discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'BOTAR BOLINHA NO CASO C50', votes: 3, res: 'A resposta encaixa no barulho do Coreto da Praca Onze, e fiscais de colete bege param de olhar para {rivalShort} por alguns minutos (C50.1).', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR {rivalShort} EM RIVAL DE MEIO DE T', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e rival de meio de turno 50 ganha uma segunda crise no Dataholle (C50.2).', scandal: 6, vsRival: true },
            { lbl: 'PROMETER MUTIRAO RIVAL DE MEIO DE T', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa rival de meio de turno 50 brilhando no panfleto (C50.3).', promises: 1 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('mc_51', 'COMBUSTÍVEL VIRA CARRO DE SOM',
        'No mercado do Peixe Azul, o Dataholle pendura um microfone com adesivo velho para explicar combustível. {name} encontra professoras em greve de cafe discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CORRIGIR O CARTAZ COMBUSTÍVEL (HON > 2)', votes: 1, res: 'O tom baixa no mercado do Peixe Azul, e a manchete sobre combustível perde dentes antes do intervalo (C51.1).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'RENOMEAR CRISE COMBUSTÍVEL (MAN > 3)', votes: 2, res: 'professoras em greve de cafe riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C51.2).', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'CUTUCAR REDACAO C51', votes: 3, res: 'vereadores sem cracha riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C51.3).', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd', topic: 'combustível' }),

    ev('mc_52', 'PASTELÓGRAFO MEDE CULTURE DE MEIO DE TU',
        'No terminal do Jardim Lento, o Dataholle espreme uma caixa de som chiando para explicar culture de meio de turno 52. {name} encontra donos de pet com Bolinha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CALCULAR ROTA CULTURE DE MEIO DE (INT > 3)', votes: 2, res: 'A resposta encaixa no barulho do terminal do Jardim Lento, e vereadores sem cracha param de olhar para {rivalShort} por alguns minutos (C52.1).', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER MUTIRAO CULTURE DE MEIO DE', votes: 3, res: 'influencers de bairro riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C52.2).', scandal: 5, promises: 2 },
            { lbl: 'PLANTAR CONTEXTO CULTURE DE MEIO DE (MAN > 2)', votes: 2, res: 'A resposta encaixa no barulho do escadaria da Camara, e donos de pet com Bolinha param de olhar para {rivalShort} por alguns minutos (C52.3).', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('mc_53', 'BOLINHA FISCALIZA PROMISE DE MEIO DE TU',
        'No ginasio da Vila Planilha, o Dataholle pendura uma urna cenografica para explicar promise de meio de turno 53. {name} encontra cabos eleitorais roucos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'OCUPAR PALCO PROMISE DE MEIO DE', votes: 2, res: 'A resposta encaixa no barulho do ginasio da Vila Planilha, e donos de pet com Bolinha param de olhar para {rivalShort} por alguns minutos (C53.1).' },
            { lbl: 'PUXAR PALMAS PROMISE DE MEIO DE (CAR > 3)', votes: 4, res: 'A plateia no feira da Rua das Emendas compra a cena e transforma promise de meio de turno 53 em aplauso numerável pelo Dataholle (C53.2).', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'ASSOPRAR FUMAÇA PROMISE DE MEIO DE', votes: -3, res: 'O gesto vira clipe, o clipe vira cobrança, e promise de meio de turno 53 ganha uma segunda crise no Dataholle (C53.3).', scandal: 7 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd' }),

    ev('mc_54', 'FAMÍLIAS PEDEM RESPOSTA C54',
        'No radio comunitaria Boca de Urna, o Dataholle espreme um tripé emprestado para explicar enchente. {name} encontra aposentados da primeira fila discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PROMETER MUTIRAO ENCHENTE', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa enchente brilhando no panfleto (C54.1).', promises: 1 },
            { lbl: 'FUGIR DO MICROFONE C54', votes: -2, res: 'A fuga deixa eco no escadaria da Camara; até cabos eleitorais roucos completam a frase que {name} não quis dizer (C54.2).' },
            { lbl: 'CALCULAR ROTA ENCHENTE (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do bar do Pastel Soberano, e fiscais de colete bege param de olhar para {rivalShort} por alguns minutos (C54.3).', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'enchente' }),

    ev('mc_55', 'RELATÓRIO DURO SOBRE RIVAL DE MEIO DE TURN',
        'No feira da Rua das Emendas, o Dataholle pendura um telão torto para explicar rival de meio de turno 55. {name} encontra influencers de bairro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'RIR COM A FEIRA RIVAL DE MEIO DE T (CAR > 2)', votes: 2, res: 'A resposta encaixa no barulho do feira da Rua das Emendas, e fiscais de colete bege param de olhar para {rivalShort} por alguns minutos (C55.1).', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR {rivalShort} EM RIVAL DE MEIO DE T', votes: 1, res: 'motoboys curiosos riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C55.2).', scandal: 3, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE C55', votes: -3, res: 'A fuga deixa eco no estacionamento do Dataholle; até aposentados da primeira fila completam a frase que {name} não quis dizer (C55.3).' },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent' }),

    ev('mc_56', 'ENQUETE TORTA C56',
        'No escadaria da Camara, o Dataholle espreme um microfone com adesivo velho para explicar economy de meio de turno 56. {name} encontra jornalistas do Dataholle discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PAGAR UMA URNA CENOGRAFICA (FUND)', votes: 3, res: 'O caixa geme, mas aposentados da primeira fila repetem a versão da campanha até o Dataholle atualizar o placar (C56.1).', fund: -2 },
            { lbl: 'VIRAR A NARRATIVA ECONOMY DE MEIO DE (MAN > 2)', votes: 1, res: 'professoras em greve de cafe riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C56.2).', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PASSAR CHAPEU DO ECONOMY DE MEIO DE', votes: -1, res: 'A fuga deixa eco no Coreto da Praca Onze; até vereadores sem cracha completam a frase que {name} não quis dizer (C56.3).', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('mc_57', 'COMITÊ REMENDA CPI',
        'No posto de saude do Morro Claro, o Dataholle pendura uma caixa de som chiando para explicar CPI. {name} encontra motoboys curiosos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'RESPONDER NO POSTO DE SAÚDE DO MORRO CLARO', votes: 2, res: 'A resposta encaixa no barulho do posto de saude do Morro Claro, e vereadores sem cracha param de olhar para {rivalShort} por alguns minutos (C57.1).' },
            { lbl: 'REPETIR MENSAGEM NO ESTACIONAMENTO DO DATAHOLLE', votes: 1, res: 'A resposta encaixa no barulho do estacionamento do Dataholle, e influencers de bairro param de olhar para {rivalShort} por alguns minutos (C57.2).' },
            { lbl: 'ENTREGAR PALANQUE CPI', votes: -4, res: '{rivalShort} agradece em silêncio enquanto donos de pet com Bolinha transformam CPI em munição gratuita (C57.3).', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd', topic: 'CPI' }),

    ev('mc_58', 'RIVAL TROPEÇA EM PROMISE DE MEIO DE TU',
        'No bar do Pastel Soberano, o Dataholle espreme uma urna cenografica para explicar promise de meio de turno 58. {name} encontra vereadores sem cracha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PUXAR PALMAS PROMISE DE MEIO DE (CAR > 2)', votes: 4, res: 'A plateia no bar do Pastel Soberano compra a cena e transforma promise de meio de turno 58 em aplauso numerável pelo Dataholle (C58.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR O CARTAZ PROMISE DE MEIO DE (HON > 2)', votes: 1, res: 'A resposta encaixa no barulho do Coreto da Praca Onze, e sindicalistas no modo sussurro param de olhar para {rivalShort} por alguns minutos (C58.2).', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ASSOPRAR FUMAÇA PROMISE DE MEIO DE', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e promise de meio de turno 58 ganha uma segunda crise no Dataholle (C58.3).', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd' }),

    ev('mc_59', 'ATA DO CORETO C59',
        'No estacionamento do Dataholle, o Dataholle pendura um tripé emprestado para explicar scandal de meio de turno 59. {name} encontra sindicalistas no modo sussurro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CHAMAR COLETIVA SCANDAL DE MEIO DE (AMB > 2)', votes: 2, res: 'jornalistas do Dataholle riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C59.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MUTIRAO SCANDAL DE MEIO DE', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa scandal de meio de turno 59 brilhando no panfleto (C59.2).', promises: 1 },
            { lbl: 'PAGAR UMA FAIXA PLASTIFICADA (FUND)', votes: 0, res: 'Nada explode, nada encanta; o Dataholle chama de empate com cara de protocolo (C59.3).', fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd' }),

    ev('mc_60', 'DATAHOLLE ABRE DOSSIÊ C60',
        'No Coreto da Praca Onze, o Dataholle espreme um telão torto para explicar sindicato. {name} encontra fiscais de colete bege discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CALCULAR ROTA SINDICATO (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do Coreto da Praca Onze, e fiscais de colete bege param de olhar para {rivalShort} por alguns minutos (C60.1).', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR {rivalShort} EM SINDICATO', votes: 1, res: 'motoboys curiosos riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C60.2).', scandal: 5, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE C60', votes: -4, res: 'A fuga deixa eco no radio comunitaria Boca de Urna; até aposentados da primeira fila completam a frase que {name} não quis dizer (C60.3).' },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('mc_61', 'ECONOMY DE MEIO DE TU VIRA CARRO DE SOM',
        'No mercado do Peixe Azul, o Dataholle pendura um microfone com adesivo velho para explicar economy de meio de turno 61. {name} encontra professoras em greve de cafe discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ESFRIAR BOATO ECONOMY DE MEIO DE', votes: 2, res: 'O tom baixa no mercado do Peixe Azul, e a manchete sobre economy de meio de turno 61 perde dentes antes do intervalo (C61.1).', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM MICROFONE COM ADESIVO VELHO (FUND)', votes: 3, res: 'O caixa geme, mas professoras em greve de cafe repetem a versão da campanha até o Dataholle atualizar o placar (C61.2).', fund: -1 },
            { lbl: 'ASSOPRAR FUMAÇA ECONOMY DE MEIO DE', votes: -5, res: 'O gesto vira clipe, o clipe vira cobrança, e economy de meio de turno 61 ganha uma segunda crise no Dataholle (C61.3).', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd' }),

    ev('mc_62', 'PASTELÓGRAFO MEDE CULTURE DE MEIO DE TU',
        'No terminal do Jardim Lento, o Dataholle espreme uma caixa de som chiando para explicar culture de meio de turno 62. {name} encontra donos de pet com Bolinha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CRUZAR DADOS CULTURE DE MEIO DE (INT > 3)', votes: 4, res: 'A plateia no terminal do Jardim Lento compra a cena e transforma culture de meio de turno 62 em aplauso numerável pelo Dataholle (C62.1).', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER MUTIRAO CULTURE DE MEIO DE', votes: 1, res: 'A promessa nasce grande, cabe em foto pequena e deixa culture de meio de turno 62 brilhando no panfleto (C62.2).', promises: 1 },
            { lbl: 'MIRAR {rivalShort} EM CULTURE DE MEIO DE', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e culture de meio de turno 62 ganha uma segunda crise no Dataholle (C62.3).', scandal: 6, vsRival: true },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd' }),

    ev('mc_63', 'RELATÓRIO DURO SOBRE MANIFESTAÇÃO',
        'No ginasio da Vila Planilha, o Dataholle pendura uma urna cenografica para explicar manifestação. {name} encontra cabos eleitorais roucos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ASSOPRAR FUMAÇA MANIFESTAÇÃO', votes: 2, res: 'donos de pet com Bolinha riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C63.1).', scandal: 3 },
            { lbl: 'ABRIR RECIBOS MANIFESTAÇÃO (HON > 2)', votes: 1, res: 'O tom baixa no feira da Rua das Emendas, e a manchete sobre manifestação perde dentes antes do intervalo (C63.2).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ENTREGAR PALANQUE MANIFESTAÇÃO', votes: -2, res: '{rivalShort} agradece em silêncio enquanto jornalistas do Dataholle transformam manifestação em munição gratuita (C63.3).', opponentGain: { op_media: 2 } },
            { lbl: 'PASSAR CHAPEU DO MANIFESTAÇÃO', votes: 0, res: 'A nota fica sem graça, mas segura o vazamento e devolve oxigênio ao comitê (C63.4).', scandal: -2, fund: 1 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'manifestação' }),

    ev('mc_64', 'PRINT ELEITORAL C64',
        'No radio comunitaria Boca de Urna, o Dataholle espreme um tripé emprestado para explicar scandal de meio de turno 64. {name} encontra aposentados da primeira fila discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CONDUZIR CORO SCANDAL DE MEIO DE (CAR > 2)', votes: 3, res: 'A resposta encaixa no barulho do radio comunitaria Boca de Urna, e jornalistas do Dataholle param de olhar para {rivalShort} por alguns minutos (C64.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ENTREGAR PALANQUE SCANDAL DE MEIO DE', votes: -5, res: '{rivalShort} agradece em silêncio enquanto cabos eleitorais roucos transformam scandal de meio de turno 64 em munição gratuita (C64.2).', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'ASSOPRAR FUMAÇA SCANDAL DE MEIO DE', votes: -1, res: 'O gesto vira clipe, o clipe vira cobrança, e scandal de meio de turno 64 ganha uma segunda crise no Dataholle (C64.3).', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('mc_65', 'PLENÁRIA DO RIVAL DE MEIO DE TURN',
        'No feira da Rua das Emendas, o Dataholle pendura um telão torto para explicar rival de meio de turno 65. {name} encontra influencers de bairro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PAGAR UM BANNER DE LIXEIRA AZUL (FUND)', votes: 4, res: 'A plateia no feira da Rua das Emendas compra a cena e transforma rival de meio de turno 65 em aplauso numerável pelo Dataholle (C65.1).', scandal: 2, fund: -1 },
            { lbl: 'FUGIR DO MICROFONE C65', votes: -2, res: 'A fuga deixa eco no posto de saude do Morro Claro; até motoboys curiosos completam a frase que {name} não quis dizer (C65.2).' },
            { lbl: 'ASSOPRAR FUMAÇA RIVAL DE MEIO DE T', votes: 1, res: 'aposentados da primeira fila riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C65.3).', scandal: 5 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('mc_66', 'FAMÍLIAS PEDEM RESPOSTA C66',
        'No escadaria da Camara, o Dataholle espreme um microfone com adesivo velho para explicar TikTok. {name} encontra jornalistas do Dataholle discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PROMETER MUTIRAO TIKTOK', votes: 5, res: 'A plateia no escadaria da Camara compra a cena e transforma TikTok em aplauso numerável pelo Dataholle (C66.1).', scandal: 4, promises: 2 },
            { lbl: 'DESENHAR CONTA TIKTOK (INT > 2)', votes: 2, res: 'A resposta encaixa no barulho do bar do Pastel Soberano, e professoras em greve de cafe param de olhar para {rivalShort} por alguns minutos (C66.2).', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], difficulty: 'hard', npc: 'crowd', topic: 'TikTok' }),

    ev('mc_67', 'COMITÊ REMENDA CULTURE DE MEIO DE TU',
        'No posto de saude do Morro Claro, o Dataholle pendura uma caixa de som chiando para explicar culture de meio de turno 67. {name} encontra motoboys curiosos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CHAMAR COLETIVA CULTURE DE MEIO DE (AMB > 2)', votes: 2, res: 'vereadores sem cracha riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C67.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM TRIPÉ EMPRESTADO (FUND)', votes: 3, res: 'O caixa geme, mas influencers de bairro repetem a versão da campanha até o Dataholle atualizar o placar (C67.2).', fund: -1 },
            { lbl: 'FUGIR DO MICROFONE C67', votes: -3, res: 'A fuga deixa eco no mercado do Peixe Azul; até donos de pet com Bolinha completam a frase que {name} não quis dizer (C67.3).' },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd' }),

    ev('mc_68', 'RIVAL TROPEÇA EM PROMISE DE MEIO DE TU',
        'No bar do Pastel Soberano, o Dataholle espreme uma urna cenografica para explicar promise de meio de turno 68. {name} encontra vereadores sem cracha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'BOTAR BOLINHA NO CASO C68', votes: 3, res: 'A resposta encaixa no barulho do bar do Pastel Soberano, e donos de pet com Bolinha param de olhar para {rivalShort} por alguns minutos (C68.1).', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR {rivalShort} EM PROMISE DE MEIO DE', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e promise de meio de turno 68 ganha uma segunda crise no Dataholle (C68.2).', scandal: 6, vsRival: true },
            { lbl: 'PROMETER MUTIRAO PROMISE DE MEIO DE', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa promise de meio de turno 68 brilhando no panfleto (C68.3).', promises: 1 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('mc_69', 'ATA DO CORETO C69',
        'No estacionamento do Dataholle, o Dataholle pendura um tripé emprestado para explicar inteligência artificial. {name} encontra sindicalistas no modo sussurro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ASSUMIR A ATA INTELIGÊNCIA ARTIF (HON > 2)', votes: 1, res: 'O tom baixa no estacionamento do Dataholle, e a manchete sobre inteligência artificial perde dentes antes do intervalo (C69.1).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PLANTAR CONTEXTO INTELIGÊNCIA ARTIF (MAN > 3)', votes: 2, res: 'cabos eleitorais roucos riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C69.2).', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'CUTUCAR REDACAO C69', votes: 3, res: 'fiscais de colete bege riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C69.3).', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd', topic: 'inteligência artificial' }),

    ev('mc_70', 'DATAHOLLE ABRE DOSSIÊ C70',
        'No Coreto da Praca Onze, o Dataholle espreme um telão torto para explicar rival de meio de turno 70. {name} encontra fiscais de colete bege discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CRUZAR DADOS RIVAL DE MEIO DE T (INT > 3)', votes: 2, res: 'A resposta encaixa no barulho do Coreto da Praca Onze, e fiscais de colete bege param de olhar para {rivalShort} por alguns minutos (C70.1).', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER MUTIRAO RIVAL DE MEIO DE T', votes: 3, res: 'motoboys curiosos riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C70.2).', scandal: 5, promises: 2 },
            { lbl: 'RENOMEAR CRISE RIVAL DE MEIO DE T (MAN > 2)', votes: 2, res: 'A resposta encaixa no barulho do radio comunitaria Boca de Urna, e aposentados da primeira fila param de olhar para {rivalShort} por alguns minutos (C70.3).', req: { s: 'MANIPULACAO', v: 2 } },
            { lbl: 'ESCONDER RODAPE C70', votes: -1, res: 'A fuga deixa eco no escadaria da Camara; até professoras em greve de cafe completam a frase que {name} não quis dizer (C70.4).', requiresPromisesGte: 4, hidden: true },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('mc_71', 'ECONOMY DE MEIO DE TU VIRA CARRO DE SOM',
        'No mercado do Peixe Azul, o Dataholle pendura um microfone com adesivo velho para explicar economy de meio de turno 71. {name} encontra professoras em greve de cafe discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'OCUPAR PALCO ECONOMY DE MEIO DE', votes: 2, res: 'A resposta encaixa no barulho do mercado do Peixe Azul, e aposentados da primeira fila param de olhar para {rivalShort} por alguns minutos (C71.1).' },
            { lbl: 'CONDUZIR CORO ECONOMY DE MEIO DE (CAR > 3)', votes: 4, res: 'A plateia no ginasio da Vila Planilha compra a cena e transforma economy de meio de turno 71 em aplauso numerável pelo Dataholle (C71.2).', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'ASSOPRAR FUMAÇA ECONOMY DE MEIO DE', votes: -3, res: 'O gesto vira clipe, o clipe vira cobrança, e economy de meio de turno 71 ganha uma segunda crise no Dataholle (C71.3).', scandal: 7 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd' }),

    ev('mc_72', 'CRISE LOCAL C72: FOGUETE',
        'No terminal do Jardim Lento, o Dataholle espreme uma caixa de som chiando para explicar foguete. {name} encontra donos de pet com Bolinha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PROMETER MUTIRAO FOGUETE', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa foguete brilhando no panfleto (C72.1).', promises: 1 },
            { lbl: 'FUGIR DO MICROFONE C72', votes: -2, res: 'A fuga deixa eco no radio comunitaria Boca de Urna; até influencers de bairro completam a frase que {name} não quis dizer (C72.2).' },
            { lbl: 'CRUZAR DADOS FOGUETE (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do escadaria da Camara, e donos de pet com Bolinha param de olhar para {rivalShort} por alguns minutos (C72.3).', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('mc_73', 'BOLINHA FISCALIZA PROMISE DE MEIO DE TU',
        'No ginasio da Vila Planilha, o Dataholle pendura uma urna cenografica para explicar promise de meio de turno 73. {name} encontra cabos eleitorais roucos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ABRAÇAR A FILA PROMISE DE MEIO DE (CAR > 2)', votes: 2, res: 'A resposta encaixa no barulho do ginasio da Vila Planilha, e donos de pet com Bolinha param de olhar para {rivalShort} por alguns minutos (C73.1).', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR {rivalShort} EM PROMISE DE MEIO DE', votes: 1, res: 'sindicalistas no modo sussurro riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C73.2).', scandal: 3, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE C73', votes: -3, res: 'A fuga deixa eco no posto de saude do Morro Claro; até jornalistas do Dataholle completam a frase que {name} não quis dizer (C73.3).' },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd' }),

    ev('mc_74', 'PRINT ELEITORAL C74',
        'No radio comunitaria Boca de Urna, o Dataholle espreme um tripé emprestado para explicar scandal de meio de turno 74. {name} encontra aposentados da primeira fila discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PAGAR UMA CAIXA DE SOM CHIANDO (FUND)', votes: 3, res: 'O caixa geme, mas jornalistas do Dataholle repetem a versão da campanha até o Dataholle atualizar o placar (C74.1).', fund: -2 },
            { lbl: 'DOBRAR A MANCHETE SCANDAL DE MEIO DE (MAN > 2)', votes: 1, res: 'cabos eleitorais roucos riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C74.2).', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PASSAR CHAPEU DO SCANDAL DE MEIO DE', votes: -1, res: 'A fuga deixa eco no bar do Pastel Soberano; até fiscais de colete bege completam a frase que {name} não quis dizer (C74.3).', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd' }),

    ev('mc_75', 'PLENÁRIA DO BOIADA',
        'No feira da Rua das Emendas, o Dataholle pendura um telão torto para explicar boiada. {name} encontra influencers de bairro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'RESPONDER NA FEIRA DA RUA DAS EMENDAS', votes: 2, res: 'A resposta encaixa no barulho do feira da Rua das Emendas, e fiscais de colete bege param de olhar para {rivalShort} por alguns minutos (C75.1).' },
            { lbl: 'DISCIPLINAR PLATEIA NO POSTO DE SAÚDE', votes: 1, res: 'A resposta encaixa no barulho do posto de saude do Morro Claro, e motoboys curiosos param de olhar para {rivalShort} por alguns minutos (C75.2).' },
            { lbl: 'ENTREGAR PALANQUE BOIADA', votes: -4, res: '{rivalShort} agradece em silêncio enquanto aposentados da primeira fila transformam boiada em munição gratuita (C75.3).', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'boiada' }),

    ev('mc_76', 'ENQUETE TORTA C76',
        'No escadaria da Camara, o Dataholle espreme um microfone com adesivo velho para explicar economy de meio de turno 76. {name} encontra jornalistas do Dataholle discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CONDUZIR CORO ECONOMY DE MEIO DE (CAR > 2)', votes: 4, res: 'A plateia no escadaria da Camara compra a cena e transforma economy de meio de turno 76 em aplauso numerável pelo Dataholle (C76.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ASSUMIR A ATA ECONOMY DE MEIO DE (HON > 2)', votes: 1, res: 'A resposta encaixa no barulho do bar do Pastel Soberano, e professoras em greve de cafe param de olhar para {rivalShort} por alguns minutos (C76.2).', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ASSOPRAR FUMAÇA ECONOMY DE MEIO DE', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e economy de meio de turno 76 ganha uma segunda crise no Dataholle (C76.3).', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('mc_77', 'DATAHOLLE COBRA PLANO C77',
        'No posto de saude do Morro Claro, o Dataholle pendura uma caixa de som chiando para explicar culture de meio de turno 77. {name} encontra motoboys curiosos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'SUBIR NO PALCO CULTURE DE MEIO DE (AMB > 2)', votes: 2, res: 'vereadores sem cracha riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C77.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MUTIRAO CULTURE DE MEIO DE', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa culture de meio de turno 77 brilhando no panfleto (C77.2).', promises: 1 },
            { lbl: 'PAGAR UMA MESA DE RECIBOS (FUND)', votes: 0, res: 'Nada explode, nada encanta; o Dataholle chama de empate com cara de protocolo (C77.3).', fund: -2 },
            { lbl: 'PASSAR CHAPEU DO CULTURE DE MEIO DE', votes: 0, res: 'A nota fica sem graça, mas segura o vazamento e devolve oxigênio ao comitê (C77.4).', scandal: -2, fund: 1 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], difficulty: 'hard', npc: 'crowd' }),

    ev('mc_78', 'RIVAL TROPEÇA EM PASTEL',
        'No bar do Pastel Soberano, o Dataholle espreme uma urna cenografica para explicar pastel. {name} encontra vereadores sem cracha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CRUZAR DADOS PASTEL (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do bar do Pastel Soberano, e donos de pet com Bolinha param de olhar para {rivalShort} por alguns minutos (C78.1).', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR {rivalShort} EM PASTEL', votes: 1, res: 'sindicalistas no modo sussurro riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C78.2).', scandal: 5, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE C78', votes: -4, res: 'A fuga deixa eco no terminal do Jardim Lento; até jornalistas do Dataholle completam a frase que {name} não quis dizer (C78.3).' },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd', topic: 'pastel' }),

    ev('mc_79', 'ATA DO CORETO C79',
        'No estacionamento do Dataholle, o Dataholle pendura um tripé emprestado para explicar scandal de meio de turno 79. {name} encontra sindicalistas no modo sussurro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ESFRIAR BOATO SCANDAL DE MEIO DE', votes: 2, res: 'O tom baixa no estacionamento do Dataholle, e a manchete sobre scandal de meio de turno 79 perde dentes antes do intervalo (C79.1).', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM TELÃO TORTO (FUND)', votes: 3, res: 'O caixa geme, mas cabos eleitorais roucos repetem a versão da campanha até o Dataholle atualizar o placar (C79.2).', fund: -1 },
            { lbl: 'ASSOPRAR FUMAÇA SCANDAL DE MEIO DE', votes: -5, res: 'O gesto vira clipe, o clipe vira cobrança, e scandal de meio de turno 79 ganha uma segunda crise no Dataholle (C79.3).', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd' }),

    ev('mc_80', 'DATAHOLLE ABRE DOSSIÊ C80',
        'No Coreto da Praca Onze, o Dataholle espreme um telão torto para explicar rival de meio de turno 80. {name} encontra fiscais de colete bege discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'CALCULAR ROTA RIVAL DE MEIO DE T (INT > 3)', votes: 4, res: 'A plateia no Coreto da Praca Onze compra a cena e transforma rival de meio de turno 80 em aplauso numerável pelo Dataholle (C80.1).', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER MUTIRAO RIVAL DE MEIO DE T', votes: 1, res: 'A promessa nasce grande, cabe em foto pequena e deixa rival de meio de turno 80 brilhando no panfleto (C80.2).', promises: 1 },
            { lbl: 'MIRAR {rivalShort} EM RIVAL DE MEIO DE T', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e rival de meio de turno 80 ganha uma segunda crise no Dataholle (C80.3).', scandal: 6, vsRival: true },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('mc_81', 'DATAHOLLE COBRA PLANO C81',
        'No mercado do Peixe Azul, o Dataholle pendura um microfone com adesivo velho para explicar Bolinha. {name} encontra professoras em greve de cafe discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'ASSOPRAR FUMAÇA BOLINHA', votes: 2, res: 'aposentados da primeira fila riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C81.1).', scandal: 3 },
            { lbl: 'MOSTRAR PLANILHA BOLINHA (HON > 2)', votes: 1, res: 'O tom baixa no ginasio da Vila Planilha, e a manchete sobre Bolinha perde dentes antes do intervalo (C81.2).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ENTREGAR PALANQUE BOLINHA', votes: -2, res: '{rivalShort} agradece em silêncio enquanto vereadores sem cracha transformam Bolinha em munição gratuita (C81.3).', opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'Bolinha' }),

    ev('mc_82', 'PASTELÓGRAFO MEDE CULTURE DE MEIO DE TU',
        'No terminal do Jardim Lento, o Dataholle espreme uma caixa de som chiando para explicar culture de meio de turno 82. {name} encontra donos de pet com Bolinha discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PUXAR PALMAS CULTURE DE MEIO DE (CAR > 2)', votes: 3, res: 'A resposta encaixa no barulho do terminal do Jardim Lento, e vereadores sem cracha param de olhar para {rivalShort} por alguns minutos (C82.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ENTREGAR PALANQUE CULTURE DE MEIO DE', votes: -5, res: '{rivalShort} agradece em silêncio enquanto influencers de bairro transformam culture de meio de turno 82 em munição gratuita (C82.2).', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'ASSOPRAR FUMAÇA CULTURE DE MEIO DE', votes: -1, res: 'O gesto vira clipe, o clipe vira cobrança, e culture de meio de turno 82 ganha uma segunda crise no Dataholle (C82.3).', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd' }),

    ev('mc_83', 'BOLINHA FISCALIZA PROMISE DE MEIO DE TU',
        'No ginasio da Vila Planilha, o Dataholle pendura uma urna cenografica para explicar promise de meio de turno 83. {name} encontra cabos eleitorais roucos discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PAGAR UM CAVALETE DE GRAFICO (FUND)', votes: 4, res: 'A plateia no ginasio da Vila Planilha compra a cena e transforma promise de meio de turno 83 em aplauso numerável pelo Dataholle (C83.1).', scandal: 2, fund: -1 },
            { lbl: 'FUGIR DO MICROFONE C83', votes: -2, res: 'A fuga deixa eco no feira da Rua das Emendas; até sindicalistas no modo sussurro completam a frase que {name} não quis dizer (C83.2).' },
            { lbl: 'ASSOPRAR FUMAÇA PROMISE DE MEIO DE', votes: 1, res: 'jornalistas do Dataholle riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C83.3).', scandal: 5 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd' }),

    ev('mc_84', 'PRINT ELEITORAL C84',
        'No radio comunitaria Boca de Urna, o Dataholle espreme um tripé emprestado para explicar Comic Sans. {name} encontra aposentados da primeira fila discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'PROMETER MUTIRAO COMIC SANS', votes: 5, res: 'A plateia no radio comunitaria Boca de Urna compra a cena e transforma Comic Sans em aplauso numerável pelo Dataholle (C84.1).', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR MAPA COMIC SANS (INT > 2)', votes: 2, res: 'A resposta encaixa no barulho do escadaria da Camara, e cabos eleitorais roucos param de olhar para {rivalShort} por alguns minutos (C84.2).', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('mc_85', 'PLENÁRIA DO RIVAL DE MEIO DE TURN',
        'No feira da Rua das Emendas, o Dataholle pendura um telão torto para explicar rival de meio de turno 85. {name} encontra influencers de bairro discutindo a manchete antes do comício começar. Quando {rivalShort} aparece no telão, até Bolinha late como se tivesse lido a ata.',
        [
            { lbl: 'SUBIR NO PALCO RIVAL DE MEIO DE T (AMB > 2)', votes: 2, res: 'fiscais de colete bege riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (C85.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UMA URNA CENOGRAFICA (FUND)', votes: 3, res: 'O caixa geme, mas motoboys curiosos repetem a versão da campanha até o Dataholle atualizar o placar (C85.2).', fund: -1 },
            { lbl: 'FUGIR DO MICROFONE C85', votes: -3, res: 'A fuga deixa eco no estacionamento do Dataholle; até aposentados da primeira fila completam a frase que {name} não quis dizer (C85.3).' },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent' }),

];
