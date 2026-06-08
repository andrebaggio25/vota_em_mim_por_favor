import { ev } from './helpers.js';

export const MID_D_EVENTS = [
    ev('md_1', 'HOSPITAIS VIRA CARRO DE SOM',
        'A equipe chega ao rodoviaria do Bairro Grafico e descobre um púlpito de acrilico rachado apontado para hospitais. O Dataholle pendura os números enquanto torcedores com bandeira errada pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ABRAÇAR A FILA HOSPITAIS (CAR > 2)', votes: 4, res: 'A plateia no rodoviaria do Bairro Grafico compra a cena e transforma hospitais em aplauso numerável pelo Dataholle (D1.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MOSTRAR PLANILHA HOSPITAIS (HON > 2)', votes: 1, res: 'A resposta encaixa no barulho do galpao da Cooperativa do Meme, e torcedores com bandeira errada param de olhar para {rivalShort} por alguns minutos (D1.2).', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ASSOPRAR FUMAÇA HOSPITAIS', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e hospitais ganha uma segunda crise no Dataholle (D1.3).', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'hospitais' }),

    ev('md_2', 'PASTELÓGRAFO MEDE PIX',
        'A equipe chega ao colegio estadual Sem Wi-Fi e descobre uma sirene de enquete apontado para PIX. O Dataholle desarquiva os números enquanto moradores com balde na mão pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'APERTAR O CERCO PIX (AMB > 2)', votes: 2, res: 'servidores em fila dupla riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D2.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MUTIRAO PIX', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa PIX brilhando no panfleto (D2.2).', promises: 1 },
            { lbl: 'PAGAR UMA SIRENE DE ENQUETE (FUND)', votes: 0, res: 'Nada explode, nada encanta; o Dataholle chama de empate com cara de protocolo (D2.3).', fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'PIX' }),

    ev('md_3', 'BOLINHA FISCALIZA EMENDAS',
        'A equipe chega ao galpao da Cooperativa do Meme e descobre uma planilha laminada apontado para emendas. O Dataholle pendura os números enquanto seguranças do rival pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'DESENHAR CONTA EMENDAS (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do galpao da Cooperativa do Meme, e moradores com balde na mão param de olhar para {rivalShort} por alguns minutos (D3.1).', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR {rivalShort} EM EMENDAS', votes: 1, res: 'contadores de promessa riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D3.2).', scandal: 5, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE D3', votes: -4, res: 'A fuga deixa eco no shopping popular Onze Promessas; até repórteres de capa de chuva completam a frase que {name} não quis dizer (D3.3).' },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'emendas' }),

    ev('md_4', 'PRINT ELEITORAL D4',
        'A equipe chega ao laje da TV Dataholle e descobre uma caixa de protocolos apontado para agrotóxico. O Dataholle desarquiva os números enquanto pastores de microfone reserva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ESFRIAR BOATO AGROTÓXICO', votes: 2, res: 'O tom baixa no laje da TV Dataholle, e a manchete sobre agrotóxico perde dentes antes do intervalo (D4.1).', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM PROJETOR SEM FOCO (FUND)', votes: 3, res: 'O caixa geme, mas seguranças do rival repetem a versão da campanha até o Dataholle atualizar o placar (D4.2).', fund: -1 },
            { lbl: 'ASSOPRAR FUMAÇA AGROTÓXICO', votes: -5, res: 'O gesto vira clipe, o clipe vira cobrança, e agrotóxico ganha uma segunda crise no Dataholle (D4.3).', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('md_5', 'PLENÁRIA DO PRIVATIZAÇÃO',
        'A equipe chega ao auditorio do Sindicato do Pastel e descobre um painel de LED cansado apontado para privatização. O Dataholle pendura os números enquanto blogueiros de licitação pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'EXPLICAR MAPA PRIVATIZAÇÃO (INT > 3)', votes: 4, res: 'A plateia no auditorio do Sindicato do Pastel compra a cena e transforma privatização em aplauso numerável pelo Dataholle (D5.1).', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER MUTIRAO PRIVATIZAÇÃO', votes: 1, res: 'A promessa nasce grande, cabe em foto pequena e deixa privatização brilhando no panfleto (D5.2).', promises: 1 },
            { lbl: 'MIRAR {rivalShort} EM PRIVATIZAÇÃO', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e privatização ganha uma segunda crise no Dataholle (D5.3).', scandal: 6, vsRival: true },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'privatização' }),

    ev('md_6', 'ENQUETE TORTA D6',
        'A equipe chega ao cruzamento da Capivara e descobre um púlpito de acrilico rachado apontado para aposentadoria. O Dataholle desarquiva os números enquanto repórteres de capa de chuva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ASSOPRAR FUMAÇA APOSENTADORIA', votes: 2, res: 'pastores de microfone reserva riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D6.1).', scandal: 3 },
            { lbl: 'CORRIGIR O CARTAZ APOSENTADORIA (HON > 2)', votes: 1, res: 'O tom baixa no sala de imprensa do subsolo, e a manchete sobre aposentadoria perde dentes antes do intervalo (D6.2).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ENTREGAR PALANQUE APOSENTADORIA', votes: -2, res: '{rivalShort} agradece em silêncio enquanto servidores em fila dupla transformam aposentadoria em munição gratuita (D6.3).', opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aposentadoria' }),

    ev('md_7', 'RELATÓRIO DURO SOBRE COMBUSTÍVEL',
        'A equipe chega ao shopping popular Onze Promessas e descobre uma sirene de enquete apontado para combustível. O Dataholle pendura os números enquanto motoristas de aplicativo pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'RIR COM A FEIRA COMBUSTÍVEL (CAR > 2)', votes: 3, res: 'A resposta encaixa no barulho do shopping popular Onze Promessas, e servidores em fila dupla param de olhar para {rivalShort} por alguns minutos (D7.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ENTREGAR PALANQUE COMBUSTÍVEL', votes: -5, res: '{rivalShort} agradece em silêncio enquanto blogueiros de licitação transformam combustível em munição gratuita (D7.2).', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'ASSOPRAR FUMAÇA COMBUSTÍVEL', votes: -1, res: 'O gesto vira clipe, o clipe vira cobrança, e combustível ganha uma segunda crise no Dataholle (D7.3).', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'combustível' }),

    ev('md_8', 'RIVAL TROPEÇA EM ALUGUEL',
        'A equipe chega ao sala de imprensa do subsolo e descobre uma planilha laminada apontado para aluguel. O Dataholle desarquiva os números enquanto servidores em fila dupla pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PAGAR UMA CAIXA DE PROTOCOLOS (FUND)', votes: 4, res: 'A plateia no sala de imprensa do subsolo compra a cena e transforma aluguel em aplauso numerável pelo Dataholle (D8.1).', scandal: 2, fund: -1 },
            { lbl: 'FUGIR DO MICROFONE D8', votes: -2, res: 'A fuga deixa eco no estudio movel da Marginal Seca; até contadores de promessa completam a frase que {name} não quis dizer (D8.2).' },
            { lbl: 'ASSOPRAR FUMAÇA ALUGUEL', votes: 1, res: 'repórteres de capa de chuva riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D8.3).', scandal: 5 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aluguel' }),

    ev('md_9', 'ATA DO CORETO D9',
        'A equipe chega ao calçada do cartorio 24 horas e descobre uma caixa de protocolos apontado para dengue. O Dataholle pendura os números enquanto contadores de promessa pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PROMETER MUTIRAO DENGUE', votes: 5, res: 'A plateia no calçada do cartorio 24 horas compra a cena e transforma dengue em aplauso numerável pelo Dataholle (D9.1).', scandal: 4, promises: 2 },
            { lbl: 'CRUZAR DADOS DENGUE (INT > 2)', votes: 2, res: 'A resposta encaixa no barulho do rodoviaria do Bairro Grafico, e seguranças do rival param de olhar para {rivalShort} por alguns minutos (D9.2).', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'dengue' }),

    ev('md_10', 'DATAHOLLE ABRE DOSSIÊ D10',
        'A equipe chega ao estudio movel da Marginal Seca e descobre um painel de LED cansado apontado para enchente. O Dataholle desarquiva os números enquanto alunos em uniforme amassado pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'APERTAR O CERCO ENCHENTE (AMB > 2)', votes: 2, res: 'alunos em uniforme amassado riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D10.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UMA CAMERA DE SEGURANÇA AO VIVO (FUND)', votes: 3, res: 'O caixa geme, mas motoristas de aplicativo repetem a versão da campanha até o Dataholle atualizar o placar (D10.2).', fund: -1 },
            { lbl: 'FUGIR DO MICROFONE D10', votes: -3, res: 'A fuga deixa eco no laje da TV Dataholle; até pastores de microfone reserva completam a frase que {name} não quis dizer (D10.3).' },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'enchente' }),

    ev('md_11', 'RELATÓRIO DURO SOBRE APLICATIVO',
        'A equipe chega ao rodoviaria do Bairro Grafico e descobre um púlpito de acrilico rachado apontado para aplicativo. O Dataholle pendura os números enquanto torcedores com bandeira errada pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'BOTAR BOLINHA NO CASO D11', votes: 3, res: 'A resposta encaixa no barulho do rodoviaria do Bairro Grafico, e pastores de microfone reserva param de olhar para {rivalShort} por alguns minutos (D11.1).', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR {rivalShort} EM APLICATIVO', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e aplicativo ganha uma segunda crise no Dataholle (D11.2).', scandal: 6, vsRival: true },
            { lbl: 'PROMETER MUTIRAO APLICATIVO', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa aplicativo brilhando no panfleto (D11.3).', promises: 1 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['economy'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aplicativo' }),

    ev('md_12', 'PASTELÓGRAFO MEDE INFLUENCER',
        'A equipe chega ao colegio estadual Sem Wi-Fi e descobre uma sirene de enquete apontado para influencer. O Dataholle desarquiva os números enquanto moradores com balde na mão pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ABRIR RECIBOS INFLUENCER (HON > 2)', votes: 1, res: 'O tom baixa no colegio estadual Sem Wi-Fi, e a manchete sobre influencer perde dentes antes do intervalo (D12.1).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VIRAR A NARRATIVA INFLUENCER (MAN > 3)', votes: 2, res: 'blogueiros de licitação riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D12.2).', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'CUTUCAR REDACAO D12', votes: 3, res: 'moradores com balde na mão riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D12.3).', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('md_13', 'BOLINHA FISCALIZA CPI',
        'A equipe chega ao galpao da Cooperativa do Meme e descobre uma planilha laminada apontado para CPI. O Dataholle pendura os números enquanto seguranças do rival pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'EXPLICAR MAPA CPI (INT > 3)', votes: 2, res: 'A resposta encaixa no barulho do galpao da Cooperativa do Meme, e moradores com balde na mão param de olhar para {rivalShort} por alguns minutos (D13.1).', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER MUTIRAO CPI', votes: 3, res: 'contadores de promessa riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D13.2).', scandal: 5, promises: 2 },
            { lbl: 'DOBRAR A MANCHETE CPI (MAN > 2)', votes: 2, res: 'A resposta encaixa no barulho do shopping popular Onze Promessas, e repórteres de capa de chuva param de olhar para {rivalShort} por alguns minutos (D13.3).', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'CPI' }),

    ev('md_14', 'FAMÍLIAS PEDEM RESPOSTA D14',
        'A equipe chega ao laje da TV Dataholle e descobre uma caixa de protocolos apontado para urna. O Dataholle desarquiva os números enquanto pastores de microfone reserva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'OCUPAR PALCO URNA', votes: 2, res: 'A resposta encaixa no barulho do laje da TV Dataholle, e repórteres de capa de chuva param de olhar para {rivalShort} por alguns minutos (D14.1).' },
            { lbl: 'RIR COM A FEIRA URNA (CAR > 3)', votes: 4, res: 'A plateia no cruzamento da Capivara compra a cena e transforma urna em aplauso numerável pelo Dataholle (D14.2).', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'ASSOPRAR FUMAÇA URNA', votes: -3, res: 'O gesto vira clipe, o clipe vira cobrança, e urna ganha uma segunda crise no Dataholle (D14.3).', scandal: 7 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'urna' }),

    ev('md_15', 'PLENÁRIA DO CARTÓRIO',
        'A equipe chega ao auditorio do Sindicato do Pastel e descobre um painel de LED cansado apontado para cartório. O Dataholle pendura os números enquanto blogueiros de licitação pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PROMETER MUTIRAO CARTÓRIO', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa cartório brilhando no panfleto (D15.1).', promises: 1 },
            { lbl: 'FUGIR DO MICROFONE D15', votes: -2, res: 'A fuga deixa eco no shopping popular Onze Promessas; até motoristas de aplicativo completam a frase que {name} não quis dizer (D15.2).' },
            { lbl: 'EXPLICAR MAPA CARTÓRIO (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do calçada do cartorio 24 horas, e pastores de microfone reserva param de olhar para {rivalShort} por alguns minutos (D15.3).', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'cartório' }),

    ev('md_16', 'ENQUETE TORTA D16',
        'A equipe chega ao cruzamento da Capivara e descobre um púlpito de acrilico rachado apontado para sindicato. O Dataholle desarquiva os números enquanto repórteres de capa de chuva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'CONDUZIR CORO SINDICATO (CAR > 2)', votes: 2, res: 'A resposta encaixa no barulho do cruzamento da Capivara, e pastores de microfone reserva param de olhar para {rivalShort} por alguns minutos (D16.1).', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR {rivalShort} EM SINDICATO', votes: 1, res: 'torcedores com bandeira errada riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D16.2).', scandal: 3, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE D16', votes: -3, res: 'A fuga deixa eco no estudio movel da Marginal Seca; até servidores em fila dupla completam a frase que {name} não quis dizer (D16.3).' },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('md_17', 'COMITÊ REMENDA IGREJA',
        'A equipe chega ao shopping popular Onze Promessas e descobre uma sirene de enquete apontado para igreja. O Dataholle pendura os números enquanto motoristas de aplicativo pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PAGAR UM DRONE DE BRINQUEDO (FUND)', votes: 3, res: 'O caixa geme, mas servidores em fila dupla repetem a versão da campanha até o Dataholle atualizar o placar (D17.1).', fund: -2 },
            { lbl: 'PLANTAR CONTEXTO IGREJA (MAN > 2)', votes: 1, res: 'blogueiros de licitação riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D17.2).', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PASSAR CHAPEU DO IGREJA', votes: -1, res: 'A fuga deixa eco no rodoviaria do Bairro Grafico; até moradores com balde na mão completam a frase que {name} não quis dizer (D17.3).', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'igreja' }),

    ev('md_18', 'RIVAL TROPEÇA EM TORCIDA',
        'A equipe chega ao sala de imprensa do subsolo e descobre uma planilha laminada apontado para torcida. O Dataholle desarquiva os números enquanto servidores em fila dupla pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'RESPONDER NA SALA DE IMPRENSA DO SUBSOLO', votes: 2, res: 'A resposta encaixa no barulho do sala de imprensa do subsolo, e moradores com balde na mão param de olhar para {rivalShort} por alguns minutos (D18.1).' },
            { lbl: 'REPETIR MENSAGEM NO ESTÚDIO MÓVEL DA MARGINAL SECA', votes: 1, res: 'A resposta encaixa no barulho do estudio movel da Marginal Seca, e contadores de promessa param de olhar para {rivalShort} por alguns minutos (D18.2).' },
            { lbl: 'ENTREGAR PALANQUE TORCIDA', votes: -4, res: '{rivalShort} agradece em silêncio enquanto repórteres de capa de chuva transformam torcida em munição gratuita (D18.3).', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'torcida' }),

    ev('md_19', 'ATA DO CORETO D19',
        'A equipe chega ao calçada do cartorio 24 horas e descobre uma caixa de protocolos apontado para manifestação. O Dataholle pendura os números enquanto contadores de promessa pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'RIR COM A FEIRA MANIFESTAÇÃO (CAR > 2)', votes: 4, res: 'A plateia no calçada do cartorio 24 horas compra a cena e transforma manifestação em aplauso numerável pelo Dataholle (D19.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ABRIR RECIBOS MANIFESTAÇÃO (HON > 2)', votes: 1, res: 'A resposta encaixa no barulho do rodoviaria do Bairro Grafico, e seguranças do rival param de olhar para {rivalShort} por alguns minutos (D19.2).', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ASSOPRAR FUMAÇA MANIFESTAÇÃO', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e manifestação ganha uma segunda crise no Dataholle (D19.3).', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'manifestação' }),

    ev('md_20', 'DATAHOLLE ABRE DOSSIÊ D20',
        'A equipe chega ao estudio movel da Marginal Seca e descobre um painel de LED cansado apontado para deepfake. O Dataholle desarquiva os números enquanto alunos em uniforme amassado pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'COMPRAR BRIGA DEEPFAKE (AMB > 2)', votes: 2, res: 'alunos em uniforme amassado riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D20.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MUTIRAO DEEPFAKE', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa deepfake brilhando no panfleto (D20.2).', promises: 1 },
            { lbl: 'PAGAR UM PÚLPITO DE ACRILICO RACHADO (FUND)', votes: 0, res: 'Nada explode, nada encanta; o Dataholle chama de empate com cara de protocolo (D20.3).', fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'deepfake' }),

    ev('md_21', 'DATAHOLLE COBRA PLANO D21',
        'A equipe chega ao rodoviaria do Bairro Grafico e descobre um púlpito de acrilico rachado apontado para WhatsApp. O Dataholle pendura os números enquanto torcedores com bandeira errada pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'EXPLICAR MAPA WHATSAPP (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do rodoviaria do Bairro Grafico, e pastores de microfone reserva param de olhar para {rivalShort} por alguns minutos (D21.1).', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR {rivalShort} EM WHATSAPP', votes: 1, res: 'torcedores com bandeira errada riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D21.2).', scandal: 5, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE D21', votes: -4, res: 'A fuga deixa eco no auditorio do Sindicato do Pastel; até servidores em fila dupla completam a frase que {name} não quis dizer (D21.3).' },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'WhatsApp' }),

    ev('md_22', 'FAMÍLIAS PEDEM RESPOSTA D22',
        'A equipe chega ao colegio estadual Sem Wi-Fi e descobre uma sirene de enquete apontado para TikTok. O Dataholle desarquiva os números enquanto moradores com balde na mão pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ESFRIAR BOATO TIKTOK', votes: 2, res: 'O tom baixa no colegio estadual Sem Wi-Fi, e a manchete sobre TikTok perde dentes antes do intervalo (D22.1).', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM MAPA IMPRESSO EM BAIXA RESOLUÇÃO (FUND)', votes: 3, res: 'O caixa geme, mas blogueiros de licitação repetem a versão da campanha até o Dataholle atualizar o placar (D22.2).', fund: -1 },
            { lbl: 'ASSOPRAR FUMAÇA TIKTOK', votes: -5, res: 'O gesto vira clipe, o clipe vira cobrança, e TikTok ganha uma segunda crise no Dataholle (D22.3).', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'TikTok' }),

    ev('md_23', 'BOLINHA FISCALIZA PODCAST',
        'A equipe chega ao galpao da Cooperativa do Meme e descobre uma planilha laminada apontado para podcast. O Dataholle pendura os números enquanto seguranças do rival pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'DESENHAR CONTA PODCAST (INT > 3)', votes: 4, res: 'A plateia no galpao da Cooperativa do Meme compra a cena e transforma podcast em aplauso numerável pelo Dataholle (D23.1).', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER MUTIRAO PODCAST', votes: 1, res: 'A promessa nasce grande, cabe em foto pequena e deixa podcast brilhando no panfleto (D23.2).', promises: 1 },
            { lbl: 'MIRAR {rivalShort} EM PODCAST', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e podcast ganha uma segunda crise no Dataholle (D23.3).', scandal: 6, vsRival: true },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'podcast' }),

    ev('md_24', 'PRINT ELEITORAL D24',
        'A equipe chega ao laje da TV Dataholle e descobre uma caixa de protocolos apontado para enquete. O Dataholle desarquiva os números enquanto pastores de microfone reserva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ASSOPRAR FUMAÇA ENQUETE', votes: 2, res: 'repórteres de capa de chuva riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D24.1).', scandal: 3 },
            { lbl: 'ASSUMIR A ATA ENQUETE (HON > 2)', votes: 1, res: 'O tom baixa no cruzamento da Capivara, e a manchete sobre enquete perde dentes antes do intervalo (D24.2).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ENTREGAR PALANQUE ENQUETE', votes: -2, res: '{rivalShort} agradece em silêncio enquanto alunos em uniforme amassado transformam enquete em munição gratuita (D24.3).', opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('md_25', 'PLENÁRIA DO INTELIGÊNCIA ARTIFICI',
        'A equipe chega ao auditorio do Sindicato do Pastel e descobre um painel de LED cansado apontado para inteligência artificial. O Dataholle pendura os números enquanto blogueiros de licitação pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ABRAÇAR A FILA INTELIGÊNCIA ARTIF (CAR > 2)', votes: 3, res: 'A resposta encaixa no barulho do auditorio do Sindicato do Pastel, e alunos em uniforme amassado param de olhar para {rivalShort} por alguns minutos (D25.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ENTREGAR PALANQUE INTELIGÊNCIA ARTIF', votes: -5, res: '{rivalShort} agradece em silêncio enquanto motoristas de aplicativo transformam inteligência artificial em munição gratuita (D25.2).', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'ASSOPRAR FUMAÇA INTELIGÊNCIA ARTIF', votes: -1, res: 'O gesto vira clipe, o clipe vira cobrança, e inteligência artificial ganha uma segunda crise no Dataholle (D25.3).', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'inteligência artificial' }),

    ev('md_26', 'ENQUETE TORTA D26',
        'A equipe chega ao cruzamento da Capivara e descobre um púlpito de acrilico rachado apontado para 5G. O Dataholle desarquiva os números enquanto repórteres de capa de chuva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PAGAR UMA PLANILHA LAMINADA (FUND)', votes: 4, res: 'A plateia no cruzamento da Capivara compra a cena e transforma 5G em aplauso numerável pelo Dataholle (D26.1).', scandal: 2, fund: -1 },
            { lbl: 'FUGIR DO MICROFONE D26', votes: -2, res: 'A fuga deixa eco no sala de imprensa do subsolo; até torcedores com bandeira errada completam a frase que {name} não quis dizer (D26.2).' },
            { lbl: 'ASSOPRAR FUMAÇA 5G', votes: 1, res: 'servidores em fila dupla riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D26.3).', scandal: 5 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: '5G' }),

    ev('md_27', 'COMITÊ REMENDA UBER',
        'A equipe chega ao shopping popular Onze Promessas e descobre uma sirene de enquete apontado para Uber. O Dataholle pendura os números enquanto motoristas de aplicativo pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PROMETER MUTIRAO UBER', votes: 5, res: 'A plateia no shopping popular Onze Promessas compra a cena e transforma Uber em aplauso numerável pelo Dataholle (D27.1).', scandal: 4, promises: 2 },
            { lbl: 'CALCULAR ROTA UBER (INT > 2)', votes: 2, res: 'A resposta encaixa no barulho do calçada do cartorio 24 horas, e blogueiros de licitação param de olhar para {rivalShort} por alguns minutos (D27.2).', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Uber' }),

    ev('md_28', 'CRISE LOCAL D28: FOGUETE',
        'A equipe chega ao sala de imprensa do subsolo e descobre uma planilha laminada apontado para foguete. O Dataholle desarquiva os números enquanto servidores em fila dupla pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'COMPRAR BRIGA FOGUETE (AMB > 2)', votes: 2, res: 'moradores com balde na mão riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D28.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM RING LIGHT MUNICIPAL (FUND)', votes: 3, res: 'O caixa geme, mas contadores de promessa repetem a versão da campanha até o Dataholle atualizar o placar (D28.2).', fund: -1 },
            { lbl: 'FUGIR DO MICROFONE D28', votes: -3, res: 'A fuga deixa eco no colegio estadual Sem Wi-Fi; até repórteres de capa de chuva completam a frase que {name} não quis dizer (D28.3).' },
            { lbl: 'DOBRAR A MANCHETE FOGUETE (MAN > 3)', votes: 1, res: 'seguranças do rival riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D28.4).', req: { s: 'MANIPULACAO', v: 3 }, scandal: 6 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('md_29', 'ATA DO CORETO D29',
        'A equipe chega ao calçada do cartorio 24 horas e descobre uma caixa de protocolos apontado para teto de gastos. O Dataholle pendura os números enquanto contadores de promessa pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'BOTAR BOLINHA NO CASO D29', votes: 3, res: 'A resposta encaixa no barulho do calçada do cartorio 24 horas, e repórteres de capa de chuva param de olhar para {rivalShort} por alguns minutos (D29.1).', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR {rivalShort} EM TETO DE GASTOS', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e teto de gastos ganha uma segunda crise no Dataholle (D29.2).', scandal: 6, vsRival: true },
            { lbl: 'PROMETER MUTIRAO TETO DE GASTOS', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa teto de gastos brilhando no panfleto (D29.3).', promises: 1 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'teto de gastos' }),

    ev('md_30', 'DATAHOLLE ABRE DOSSIÊ D30',
        'A equipe chega ao estudio movel da Marginal Seca e descobre um painel de LED cansado apontado para auxílio. O Dataholle desarquiva os números enquanto alunos em uniforme amassado pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'MOSTRAR PLANILHA AUXÍLIO (HON > 2)', votes: 1, res: 'O tom baixa no estudio movel da Marginal Seca, e a manchete sobre auxílio perde dentes antes do intervalo (D30.1).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DOBRAR A MANCHETE AUXÍLIO (MAN > 3)', votes: 2, res: 'motoristas de aplicativo riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D30.2).', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'CUTUCAR REDACAO D30', votes: 3, res: 'pastores de microfone reserva riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D30.3).', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'auxílio' }),

    ev('md_31', 'BOIADA VIRA CARRO DE SOM',
        'A equipe chega ao rodoviaria do Bairro Grafico e descobre um púlpito de acrilico rachado apontado para boiada. O Dataholle pendura os números enquanto torcedores com bandeira errada pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'DESENHAR CONTA BOIADA (INT > 3)', votes: 2, res: 'A resposta encaixa no barulho do rodoviaria do Bairro Grafico, e pastores de microfone reserva param de olhar para {rivalShort} por alguns minutos (D31.1).', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER MUTIRAO BOIADA', votes: 3, res: 'torcedores com bandeira errada riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D31.2).', scandal: 5, promises: 2 },
            { lbl: 'VIRAR A NARRATIVA BOIADA (MAN > 2)', votes: 2, res: 'A resposta encaixa no barulho do auditorio do Sindicato do Pastel, e servidores em fila dupla param de olhar para {rivalShort} por alguns minutos (D31.3).', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'boiada' }),

    ev('md_32', 'PASTELÓGRAFO MEDE CAPIVARA',
        'A equipe chega ao colegio estadual Sem Wi-Fi e descobre uma sirene de enquete apontado para capivara. O Dataholle desarquiva os números enquanto moradores com balde na mão pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'OCUPAR PALCO CAPIVARA', votes: 2, res: 'A resposta encaixa no barulho do colegio estadual Sem Wi-Fi, e servidores em fila dupla param de olhar para {rivalShort} por alguns minutos (D32.1).' },
            { lbl: 'ABRAÇAR A FILA CAPIVARA (CAR > 3)', votes: 4, res: 'A plateia no laje da TV Dataholle compra a cena e transforma capivara em aplauso numerável pelo Dataholle (D32.2).', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'ASSOPRAR FUMAÇA CAPIVARA', votes: -3, res: 'O gesto vira clipe, o clipe vira cobrança, e capivara ganha uma segunda crise no Dataholle (D32.3).', scandal: 7 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'capivara' }),

    ev('md_33', 'DATAHOLLE COBRA PLANO D33',
        'A equipe chega ao galpao da Cooperativa do Meme e descobre uma planilha laminada apontado para metrô fantasma. O Dataholle pendura os números enquanto seguranças do rival pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PROMETER MUTIRAO METRÔ FANTASMA', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa metrô fantasma brilhando no panfleto (D33.1).', promises: 1 },
            { lbl: 'FUGIR DO MICROFONE D33', votes: -2, res: 'A fuga deixa eco no auditorio do Sindicato do Pastel; até contadores de promessa completam a frase que {name} não quis dizer (D33.2).' },
            { lbl: 'DESENHAR CONTA METRÔ FANTASMA (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do shopping popular Onze Promessas, e repórteres de capa de chuva param de olhar para {rivalShort} por alguns minutos (D33.3).', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['promise'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'metrô fantasma' }),

    ev('md_34', 'PRINT ELEITORAL D34',
        'A equipe chega ao laje da TV Dataholle e descobre uma caixa de protocolos apontado para pastel. O Dataholle desarquiva os números enquanto pastores de microfone reserva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PUXAR PALMAS PASTEL (CAR > 2)', votes: 2, res: 'A resposta encaixa no barulho do laje da TV Dataholle, e repórteres de capa de chuva param de olhar para {rivalShort} por alguns minutos (D34.1).', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR {rivalShort} EM PASTEL', votes: 1, res: 'seguranças do rival riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D34.2).', scandal: 3, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE D34', votes: -3, res: 'A fuga deixa eco no sala de imprensa do subsolo; até alunos em uniforme amassado completam a frase que {name} não quis dizer (D34.3).' },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'pastel' }),

    ev('md_35', 'RELATÓRIO DURO SOBRE LIXEIRA AZUL',
        'A equipe chega ao auditorio do Sindicato do Pastel e descobre um painel de LED cansado apontado para lixeira azul. O Dataholle pendura os números enquanto blogueiros de licitação pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PAGAR UM PROJETOR SEM FOCO (FUND)', votes: 3, res: 'O caixa geme, mas alunos em uniforme amassado repetem a versão da campanha até o Dataholle atualizar o placar (D35.1).', fund: -2 },
            { lbl: 'RENOMEAR CRISE LIXEIRA AZUL (MAN > 2)', votes: 1, res: 'motoristas de aplicativo riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D35.2).', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PASSAR CHAPEU DO LIXEIRA AZUL', votes: -1, res: 'A fuga deixa eco no calçada do cartorio 24 horas; até pastores de microfone reserva completam a frase que {name} não quis dizer (D35.3).', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'lixeira azul' }),

    ev('md_36', 'ENQUETE TORTA D36',
        'A equipe chega ao cruzamento da Capivara e descobre um púlpito de acrilico rachado apontado para Dataholle. O Dataholle desarquiva os números enquanto repórteres de capa de chuva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'RESPONDER NO CRUZAMENTO DA CAPIVARA', votes: 2, res: 'A resposta encaixa no barulho do cruzamento da Capivara, e pastores de microfone reserva param de olhar para {rivalShort} por alguns minutos (D36.1).' },
            { lbl: 'DISCIPLINAR PLATEIA NA SALA DE IMPRENSA', votes: 1, res: 'A resposta encaixa no barulho do sala de imprensa do subsolo, e torcedores com bandeira errada param de olhar para {rivalShort} por alguns minutos (D36.2).' },
            { lbl: 'ENTREGAR PALANQUE DATAHOLLE', votes: -4, res: '{rivalShort} agradece em silêncio enquanto servidores em fila dupla transformam Dataholle em munição gratuita (D36.3).', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('md_37', 'COMITÊ REMENDA BOLINHA',
        'A equipe chega ao shopping popular Onze Promessas e descobre uma sirene de enquete apontado para Bolinha. O Dataholle pendura os números enquanto motoristas de aplicativo pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ABRAÇAR A FILA BOLINHA (CAR > 2)', votes: 4, res: 'A plateia no shopping popular Onze Promessas compra a cena e transforma Bolinha em aplauso numerável pelo Dataholle (D37.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MOSTRAR PLANILHA BOLINHA (HON > 2)', votes: 1, res: 'A resposta encaixa no barulho do calçada do cartorio 24 horas, e blogueiros de licitação param de olhar para {rivalShort} por alguns minutos (D37.2).', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ASSOPRAR FUMAÇA BOLINHA', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e Bolinha ganha uma segunda crise no Dataholle (D37.3).', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Bolinha' }),

    ev('md_38', 'RIVAL TROPEÇA EM GERADOR ELÉTRICO',
        'A equipe chega ao sala de imprensa do subsolo e descobre uma planilha laminada apontado para gerador elétrico. O Dataholle desarquiva os números enquanto servidores em fila dupla pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'APERTAR O CERCO GERADOR ELÉTRICO (AMB > 2)', votes: 2, res: 'moradores com balde na mão riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D38.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MUTIRAO GERADOR ELÉTRICO', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa gerador elétrico brilhando no panfleto (D38.2).', promises: 1 },
            { lbl: 'PAGAR UM PAINEL DE LED CANSADO (FUND)', votes: 0, res: 'Nada explode, nada encanta; o Dataholle chama de empate com cara de protocolo (D38.3).', fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'gerador elétrico' }),

    ev('md_39', 'ATA DO CORETO D39',
        'A equipe chega ao calçada do cartorio 24 horas e descobre uma caixa de protocolos apontado para meme sem contexto. O Dataholle pendura os números enquanto contadores de promessa pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'DESENHAR CONTA MEME SEM CONTEXTO (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do calçada do cartorio 24 horas, e repórteres de capa de chuva param de olhar para {rivalShort} por alguns minutos (D39.1).', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR {rivalShort} EM MEME SEM CONTEXTO', votes: 1, res: 'seguranças do rival riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D39.2).', scandal: 5, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE D39', votes: -4, res: 'A fuga deixa eco no galpao da Cooperativa do Meme; até alunos em uniforme amassado completam a frase que {name} não quis dizer (D39.3).' },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'meme sem contexto' }),

    ev('md_40', 'DATAHOLLE ABRE DOSSIÊ D40',
        'A equipe chega ao estudio movel da Marginal Seca e descobre um painel de LED cansado apontado para Comic Sans. O Dataholle desarquiva os números enquanto alunos em uniforme amassado pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ESFRIAR BOATO COMIC SANS', votes: 2, res: 'O tom baixa no estudio movel da Marginal Seca, e a manchete sobre Comic Sans perde dentes antes do intervalo (D40.1).', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UMA CAMERA DE SEGURANÇA AO VIVO (FUND)', votes: 3, res: 'O caixa geme, mas motoristas de aplicativo repetem a versão da campanha até o Dataholle atualizar o placar (D40.2).', fund: -1 },
            { lbl: 'ASSOPRAR FUMAÇA COMIC SANS', votes: -5, res: 'O gesto vira clipe, o clipe vira cobrança, e Comic Sans ganha uma segunda crise no Dataholle (D40.3).', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('md_41', 'ESTAGIÁRIO VIRA CARRO DE SOM',
        'A equipe chega ao rodoviaria do Bairro Grafico e descobre um púlpito de acrilico rachado apontado para estagiário. O Dataholle pendura os números enquanto torcedores com bandeira errada pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'EXPLICAR MAPA ESTAGIÁRIO (INT > 3)', votes: 4, res: 'A plateia no rodoviaria do Bairro Grafico compra a cena e transforma estagiário em aplauso numerável pelo Dataholle (D41.1).', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER MUTIRAO ESTAGIÁRIO', votes: 1, res: 'A promessa nasce grande, cabe em foto pequena e deixa estagiário brilhando no panfleto (D41.2).', promises: 1 },
            { lbl: 'MIRAR {rivalShort} EM ESTAGIÁRIO', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e estagiário ganha uma segunda crise no Dataholle (D41.3).', scandal: 6, vsRival: true },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'estagiário' }),

    ev('md_42', 'FAMÍLIAS PEDEM RESPOSTA D42',
        'A equipe chega ao colegio estadual Sem Wi-Fi e descobre uma sirene de enquete apontado para saneamento. O Dataholle desarquiva os números enquanto moradores com balde na mão pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ASSOPRAR FUMAÇA SANEAMENTO', votes: 2, res: 'servidores em fila dupla riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D42.1).', scandal: 3 },
            { lbl: 'CORRIGIR O CARTAZ SANEAMENTO (HON > 2)', votes: 1, res: 'O tom baixa no laje da TV Dataholle, e a manchete sobre saneamento perde dentes antes do intervalo (D42.2).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ENTREGAR PALANQUE SANEAMENTO', votes: -2, res: '{rivalShort} agradece em silêncio enquanto moradores com balde na mão transformam saneamento em munição gratuita (D42.3).', opponentGain: { op_media: 2 } },
            { lbl: 'PASSAR CHAPEU DO SANEAMENTO', votes: 0, res: 'A nota fica sem graça, mas segura o vazamento e devolve oxigênio ao comitê (D42.4).', scandal: -2, fund: 1 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'saneamento' }),

    ev('md_43', 'BOLINHA FISCALIZA EDUCAÇÃO',
        'A equipe chega ao galpao da Cooperativa do Meme e descobre uma planilha laminada apontado para educação. O Dataholle pendura os números enquanto seguranças do rival pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'RIR COM A FEIRA EDUCAÇÃO (CAR > 2)', votes: 3, res: 'A resposta encaixa no barulho do galpao da Cooperativa do Meme, e moradores com balde na mão param de olhar para {rivalShort} por alguns minutos (D43.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ENTREGAR PALANQUE EDUCAÇÃO', votes: -5, res: '{rivalShort} agradece em silêncio enquanto contadores de promessa transformam educação em munição gratuita (D43.2).', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'ASSOPRAR FUMAÇA EDUCAÇÃO', votes: -1, res: 'O gesto vira clipe, o clipe vira cobrança, e educação ganha uma segunda crise no Dataholle (D43.3).', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'educação' }),

    ev('md_44', 'CRISE LOCAL D44: ÔNIBUS',
        'A equipe chega ao laje da TV Dataholle e descobre uma caixa de protocolos apontado para ônibus. O Dataholle desarquiva os números enquanto pastores de microfone reserva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PAGAR UMA SIRENE DE ENQUETE (FUND)', votes: 4, res: 'A plateia no laje da TV Dataholle compra a cena e transforma ônibus em aplauso numerável pelo Dataholle (D44.1).', scandal: 2, fund: -1 },
            { lbl: 'FUGIR DO MICROFONE D44', votes: -2, res: 'A fuga deixa eco no cruzamento da Capivara; até seguranças do rival completam a frase que {name} não quis dizer (D44.2).' },
            { lbl: 'ASSOPRAR FUMAÇA ÔNIBUS', votes: 1, res: 'alunos em uniforme amassado riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D44.3).', scandal: 5 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['scandal'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'ônibus' }),

    ev('md_45', 'PLENÁRIA DO HOSPITAIS',
        'A equipe chega ao auditorio do Sindicato do Pastel e descobre um painel de LED cansado apontado para hospitais. O Dataholle pendura os números enquanto blogueiros de licitação pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PROMETER MUTIRAO HOSPITAIS', votes: 5, res: 'A plateia no auditorio do Sindicato do Pastel compra a cena e transforma hospitais em aplauso numerável pelo Dataholle (D45.1).', scandal: 4, promises: 2 },
            { lbl: 'CRUZAR DADOS HOSPITAIS (INT > 2)', votes: 2, res: 'A resposta encaixa no barulho do shopping popular Onze Promessas, e motoristas de aplicativo param de olhar para {rivalShort} por alguns minutos (D45.2).', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'hospitais' }),

    ev('md_46', 'ENQUETE TORTA D46',
        'A equipe chega ao cruzamento da Capivara e descobre um púlpito de acrilico rachado apontado para PIX. O Dataholle desarquiva os números enquanto repórteres de capa de chuva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'APERTAR O CERCO PIX (AMB > 2)', votes: 2, res: 'pastores de microfone reserva riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D46.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM DRONE DE BRINQUEDO (FUND)', votes: 3, res: 'O caixa geme, mas torcedores com bandeira errada repetem a versão da campanha até o Dataholle atualizar o placar (D46.2).', fund: -1 },
            { lbl: 'FUGIR DO MICROFONE D46', votes: -3, res: 'A fuga deixa eco no estudio movel da Marginal Seca; até servidores em fila dupla completam a frase que {name} não quis dizer (D46.3).' },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'PIX' }),

    ev('md_47', 'COMITÊ REMENDA EMENDAS',
        'A equipe chega ao shopping popular Onze Promessas e descobre uma sirene de enquete apontado para emendas. O Dataholle pendura os números enquanto motoristas de aplicativo pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'BOTAR BOLINHA NO CASO D47', votes: 3, res: 'A resposta encaixa no barulho do shopping popular Onze Promessas, e servidores em fila dupla param de olhar para {rivalShort} por alguns minutos (D47.1).', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR {rivalShort} EM EMENDAS', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e emendas ganha uma segunda crise no Dataholle (D47.2).', scandal: 6, vsRival: true },
            { lbl: 'PROMETER MUTIRAO EMENDAS', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa emendas brilhando no panfleto (D47.3).', promises: 1 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'emendas' }),

    ev('md_48', 'RIVAL TROPEÇA EM AGROTÓXICO',
        'A equipe chega ao sala de imprensa do subsolo e descobre uma planilha laminada apontado para agrotóxico. O Dataholle desarquiva os números enquanto servidores em fila dupla pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ABRIR RECIBOS AGROTÓXICO (HON > 2)', votes: 1, res: 'O tom baixa no sala de imprensa do subsolo, e a manchete sobre agrotóxico perde dentes antes do intervalo (D48.1).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VIRAR A NARRATIVA AGROTÓXICO (MAN > 3)', votes: 2, res: 'contadores de promessa riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D48.2).', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'CUTUCAR REDACAO D48', votes: 3, res: 'repórteres de capa de chuva riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D48.3).', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('md_49', 'DATAHOLLE COBRA PLANO D49',
        'A equipe chega ao calçada do cartorio 24 horas e descobre uma caixa de protocolos apontado para privatização. O Dataholle pendura os números enquanto contadores de promessa pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'EXPLICAR MAPA PRIVATIZAÇÃO (INT > 3)', votes: 2, res: 'A resposta encaixa no barulho do calçada do cartorio 24 horas, e repórteres de capa de chuva param de olhar para {rivalShort} por alguns minutos (D49.1).', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER MUTIRAO PRIVATIZAÇÃO', votes: 3, res: 'seguranças do rival riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D49.2).', scandal: 5, promises: 2 },
            { lbl: 'DOBRAR A MANCHETE PRIVATIZAÇÃO (MAN > 2)', votes: 2, res: 'A resposta encaixa no barulho do galpao da Cooperativa do Meme, e alunos em uniforme amassado param de olhar para {rivalShort} por alguns minutos (D49.3).', req: { s: 'MANIPULACAO', v: 2 } },
            { lbl: 'ESCONDER RODAPE D49', votes: -1, res: 'A fuga deixa eco no auditorio do Sindicato do Pastel; até motoristas de aplicativo completam a frase que {name} não quis dizer (D49.4).', requiresPromisesGte: 4, hidden: true },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'privatização' }),

    ev('md_50', 'DATAHOLLE ABRE DOSSIÊ D50',
        'A equipe chega ao estudio movel da Marginal Seca e descobre um painel de LED cansado apontado para aposentadoria. O Dataholle desarquiva os números enquanto alunos em uniforme amassado pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'OCUPAR PALCO APOSENTADORIA', votes: 2, res: 'A resposta encaixa no barulho do estudio movel da Marginal Seca, e alunos em uniforme amassado param de olhar para {rivalShort} por alguns minutos (D50.1).' },
            { lbl: 'RIR COM A FEIRA APOSENTADORIA (CAR > 3)', votes: 4, res: 'A plateia no colegio estadual Sem Wi-Fi compra a cena e transforma aposentadoria em aplauso numerável pelo Dataholle (D50.2).', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'ASSOPRAR FUMAÇA APOSENTADORIA', votes: -3, res: 'O gesto vira clipe, o clipe vira cobrança, e aposentadoria ganha uma segunda crise no Dataholle (D50.3).', scandal: 7 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'aposentadoria' }),

    ev('md_51', 'COMBUSTÍVEL VIRA CARRO DE SOM',
        'A equipe chega ao rodoviaria do Bairro Grafico e descobre um púlpito de acrilico rachado apontado para combustível. O Dataholle pendura os números enquanto torcedores com bandeira errada pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PROMETER MUTIRAO COMBUSTÍVEL', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa combustível brilhando no panfleto (D51.1).', promises: 1 },
            { lbl: 'FUGIR DO MICROFONE D51', votes: -2, res: 'A fuga deixa eco no galpao da Cooperativa do Meme; até torcedores com bandeira errada completam a frase que {name} não quis dizer (D51.2).' },
            { lbl: 'EXPLICAR MAPA COMBUSTÍVEL (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do auditorio do Sindicato do Pastel, e servidores em fila dupla param de olhar para {rivalShort} por alguns minutos (D51.3).', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'combustível' }),

    ev('md_52', 'PASTELÓGRAFO MEDE ALUGUEL',
        'A equipe chega ao colegio estadual Sem Wi-Fi e descobre uma sirene de enquete apontado para aluguel. O Dataholle desarquiva os números enquanto moradores com balde na mão pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'CONDUZIR CORO ALUGUEL (CAR > 2)', votes: 2, res: 'A resposta encaixa no barulho do colegio estadual Sem Wi-Fi, e servidores em fila dupla param de olhar para {rivalShort} por alguns minutos (D52.1).', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR {rivalShort} EM ALUGUEL', votes: 1, res: 'blogueiros de licitação riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D52.2).', scandal: 3, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE D52', votes: -3, res: 'A fuga deixa eco no cruzamento da Capivara; até moradores com balde na mão completam a frase que {name} não quis dizer (D52.3).' },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aluguel' }),

    ev('md_53', 'BOLINHA FISCALIZA DENGUE',
        'A equipe chega ao galpao da Cooperativa do Meme e descobre uma planilha laminada apontado para dengue. O Dataholle pendura os números enquanto seguranças do rival pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PAGAR UM MAPA IMPRESSO EM BAIXA RESOLUÇÃO (FUND)', votes: 3, res: 'O caixa geme, mas moradores com balde na mão repetem a versão da campanha até o Dataholle atualizar o placar (D53.1).', fund: -2 },
            { lbl: 'PLANTAR CONTEXTO DENGUE (MAN > 2)', votes: 1, res: 'contadores de promessa riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D53.2).', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PASSAR CHAPEU DO DENGUE', votes: -1, res: 'A fuga deixa eco no shopping popular Onze Promessas; até repórteres de capa de chuva completam a frase que {name} não quis dizer (D53.3).', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'dengue' }),

    ev('md_54', 'PRINT ELEITORAL D54',
        'A equipe chega ao laje da TV Dataholle e descobre uma caixa de protocolos apontado para enchente. O Dataholle desarquiva os números enquanto pastores de microfone reserva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'RESPONDER NA LAJE DA TV DATAHOLLE', votes: 2, res: 'A resposta encaixa no barulho do laje da TV Dataholle, e repórteres de capa de chuva param de olhar para {rivalShort} por alguns minutos (D54.1).' },
            { lbl: 'REPETIR MENSAGEM NO CRUZAMENTO DA CAPIVARA', votes: 1, res: 'A resposta encaixa no barulho do cruzamento da Capivara, e seguranças do rival param de olhar para {rivalShort} por alguns minutos (D54.2).' },
            { lbl: 'ENTREGAR PALANQUE ENCHENTE', votes: -4, res: '{rivalShort} agradece em silêncio enquanto alunos em uniforme amassado transformam enchente em munição gratuita (D54.3).', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enchente' }),

    ev('md_55', 'RELATÓRIO DURO SOBRE APLICATIVO',
        'A equipe chega ao auditorio do Sindicato do Pastel e descobre um painel de LED cansado apontado para aplicativo. O Dataholle pendura os números enquanto blogueiros de licitação pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'RIR COM A FEIRA APLICATIVO (CAR > 2)', votes: 4, res: 'A plateia no auditorio do Sindicato do Pastel compra a cena e transforma aplicativo em aplauso numerável pelo Dataholle (D55.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ABRIR RECIBOS APLICATIVO (HON > 2)', votes: 1, res: 'A resposta encaixa no barulho do shopping popular Onze Promessas, e motoristas de aplicativo param de olhar para {rivalShort} por alguns minutos (D55.2).', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ASSOPRAR FUMAÇA APLICATIVO', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e aplicativo ganha uma segunda crise no Dataholle (D55.3).', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'aplicativo' }),

    ev('md_56', 'CRISE LOCAL D56: INFLUENCER',
        'A equipe chega ao cruzamento da Capivara e descobre um púlpito de acrilico rachado apontado para influencer. O Dataholle desarquiva os números enquanto repórteres de capa de chuva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'COMPRAR BRIGA INFLUENCER (AMB > 2)', votes: 2, res: 'pastores de microfone reserva riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D56.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MUTIRAO INFLUENCER', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa influencer brilhando no panfleto (D56.2).', promises: 1 },
            { lbl: 'PAGAR UMA CAIXA DE PROTOCOLOS (FUND)', votes: 0, res: 'Nada explode, nada encanta; o Dataholle chama de empate com cara de protocolo (D56.3).', fund: -2 },
            { lbl: 'PASSAR CHAPEU DO INFLUENCER', votes: 0, res: 'A nota fica sem graça, mas segura o vazamento e devolve oxigênio ao comitê (D56.4).', scandal: -2, fund: 1 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('md_57', 'COMITÊ REMENDA CPI',
        'A equipe chega ao shopping popular Onze Promessas e descobre uma sirene de enquete apontado para CPI. O Dataholle pendura os números enquanto motoristas de aplicativo pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'EXPLICAR MAPA CPI (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do shopping popular Onze Promessas, e servidores em fila dupla param de olhar para {rivalShort} por alguns minutos (D57.1).', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR {rivalShort} EM CPI', votes: 1, res: 'blogueiros de licitação riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D57.2).', scandal: 5, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE D57', votes: -4, res: 'A fuga deixa eco no rodoviaria do Bairro Grafico; até moradores com balde na mão completam a frase que {name} não quis dizer (D57.3).' },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'CPI' }),

    ev('md_58', 'RIVAL TROPEÇA EM URNA',
        'A equipe chega ao sala de imprensa do subsolo e descobre uma planilha laminada apontado para urna. O Dataholle desarquiva os números enquanto servidores em fila dupla pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ESFRIAR BOATO URNA', votes: 2, res: 'O tom baixa no sala de imprensa do subsolo, e a manchete sobre urna perde dentes antes do intervalo (D58.1).', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM RING LIGHT MUNICIPAL (FUND)', votes: 3, res: 'O caixa geme, mas contadores de promessa repetem a versão da campanha até o Dataholle atualizar o placar (D58.2).', fund: -1 },
            { lbl: 'ASSOPRAR FUMAÇA URNA', votes: -5, res: 'O gesto vira clipe, o clipe vira cobrança, e urna ganha uma segunda crise no Dataholle (D58.3).', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'urna' }),

    ev('md_59', 'ATA DO CORETO D59',
        'A equipe chega ao calçada do cartorio 24 horas e descobre uma caixa de protocolos apontado para cartório. O Dataholle pendura os números enquanto contadores de promessa pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'DESENHAR CONTA CARTÓRIO (INT > 3)', votes: 4, res: 'A plateia no calçada do cartorio 24 horas compra a cena e transforma cartório em aplauso numerável pelo Dataholle (D59.1).', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER MUTIRAO CARTÓRIO', votes: 1, res: 'A promessa nasce grande, cabe em foto pequena e deixa cartório brilhando no panfleto (D59.2).', promises: 1 },
            { lbl: 'MIRAR {rivalShort} EM CARTÓRIO', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e cartório ganha uma segunda crise no Dataholle (D59.3).', scandal: 6, vsRival: true },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'cartório' }),

    ev('md_60', 'DATAHOLLE ABRE DOSSIÊ D60',
        'A equipe chega ao estudio movel da Marginal Seca e descobre um painel de LED cansado apontado para sindicato. O Dataholle desarquiva os números enquanto alunos em uniforme amassado pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ASSOPRAR FUMAÇA SINDICATO', votes: 2, res: 'alunos em uniforme amassado riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D60.1).', scandal: 3 },
            { lbl: 'ASSUMIR A ATA SINDICATO (HON > 2)', votes: 1, res: 'O tom baixa no colegio estadual Sem Wi-Fi, e a manchete sobre sindicato perde dentes antes do intervalo (D60.2).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ENTREGAR PALANQUE SINDICATO', votes: -2, res: '{rivalShort} agradece em silêncio enquanto pastores de microfone reserva transformam sindicato em munição gratuita (D60.3).', opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('md_61', 'IGREJA VIRA CARRO DE SOM',
        'A equipe chega ao rodoviaria do Bairro Grafico e descobre um púlpito de acrilico rachado apontado para igreja. O Dataholle pendura os números enquanto torcedores com bandeira errada pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ABRAÇAR A FILA IGREJA (CAR > 2)', votes: 3, res: 'A resposta encaixa no barulho do rodoviaria do Bairro Grafico, e pastores de microfone reserva param de olhar para {rivalShort} por alguns minutos (D61.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ENTREGAR PALANQUE IGREJA', votes: -5, res: '{rivalShort} agradece em silêncio enquanto torcedores com bandeira errada transformam igreja em munição gratuita (D61.2).', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'ASSOPRAR FUMAÇA IGREJA', votes: -1, res: 'O gesto vira clipe, o clipe vira cobrança, e igreja ganha uma segunda crise no Dataholle (D61.3).', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'igreja' }),

    ev('md_62', 'PASTELÓGRAFO MEDE TORCIDA',
        'A equipe chega ao colegio estadual Sem Wi-Fi e descobre uma sirene de enquete apontado para torcida. O Dataholle desarquiva os números enquanto moradores com balde na mão pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PAGAR UM PÚLPITO DE ACRILICO RACHADO (FUND)', votes: 4, res: 'A plateia no colegio estadual Sem Wi-Fi compra a cena e transforma torcida em aplauso numerável pelo Dataholle (D62.1).', scandal: 2, fund: -1 },
            { lbl: 'FUGIR DO MICROFONE D62', votes: -2, res: 'A fuga deixa eco no laje da TV Dataholle; até blogueiros de licitação completam a frase que {name} não quis dizer (D62.2).' },
            { lbl: 'ASSOPRAR FUMAÇA TORCIDA', votes: 1, res: 'moradores com balde na mão riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D62.3).', scandal: 5 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'torcida' }),

    ev('md_63', 'RELATÓRIO DURO SOBRE MANIFESTAÇÃO',
        'A equipe chega ao galpao da Cooperativa do Meme e descobre uma planilha laminada apontado para manifestação. O Dataholle pendura os números enquanto seguranças do rival pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PROMETER MUTIRAO MANIFESTAÇÃO', votes: 5, res: 'A plateia no galpao da Cooperativa do Meme compra a cena e transforma manifestação em aplauso numerável pelo Dataholle (D63.1).', scandal: 4, promises: 2 },
            { lbl: 'CALCULAR ROTA MANIFESTAÇÃO (INT > 2)', votes: 2, res: 'A resposta encaixa no barulho do auditorio do Sindicato do Pastel, e contadores de promessa param de olhar para {rivalShort} por alguns minutos (D63.2).', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'manifestação' }),

    ev('md_64', 'PRINT ELEITORAL D64',
        'A equipe chega ao laje da TV Dataholle e descobre uma caixa de protocolos apontado para deepfake. O Dataholle desarquiva os números enquanto pastores de microfone reserva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'COMPRAR BRIGA DEEPFAKE (AMB > 2)', votes: 2, res: 'repórteres de capa de chuva riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D64.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM PROJETOR SEM FOCO (FUND)', votes: 3, res: 'O caixa geme, mas seguranças do rival repetem a versão da campanha até o Dataholle atualizar o placar (D64.2).', fund: -1 },
            { lbl: 'FUGIR DO MICROFONE D64', votes: -3, res: 'A fuga deixa eco no sala de imprensa do subsolo; até alunos em uniforme amassado completam a frase que {name} não quis dizer (D64.3).' },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'deepfake' }),

    ev('md_65', 'PLENÁRIA DO WHATSAPP',
        'A equipe chega ao auditorio do Sindicato do Pastel e descobre um painel de LED cansado apontado para WhatsApp. O Dataholle pendura os números enquanto blogueiros de licitação pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'BOTAR BOLINHA NO CASO D65', votes: 3, res: 'A resposta encaixa no barulho do auditorio do Sindicato do Pastel, e alunos em uniforme amassado param de olhar para {rivalShort} por alguns minutos (D65.1).', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR {rivalShort} EM WHATSAPP', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e WhatsApp ganha uma segunda crise no Dataholle (D65.2).', scandal: 6, vsRival: true },
            { lbl: 'PROMETER MUTIRAO WHATSAPP', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa WhatsApp brilhando no panfleto (D65.3).', promises: 1 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'WhatsApp' }),

    ev('md_66', 'FAMÍLIAS PEDEM RESPOSTA D66',
        'A equipe chega ao cruzamento da Capivara e descobre um púlpito de acrilico rachado apontado para TikTok. O Dataholle desarquiva os números enquanto repórteres de capa de chuva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'MOSTRAR PLANILHA TIKTOK (HON > 2)', votes: 1, res: 'O tom baixa no cruzamento da Capivara, e a manchete sobre TikTok perde dentes antes do intervalo (D66.1).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DOBRAR A MANCHETE TIKTOK (MAN > 3)', votes: 2, res: 'torcedores com bandeira errada riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D66.2).', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'CUTUCAR REDACAO D66', votes: 3, res: 'servidores em fila dupla riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D66.3).', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['economy'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'TikTok' }),

    ev('md_67', 'COMITÊ REMENDA PODCAST',
        'A equipe chega ao shopping popular Onze Promessas e descobre uma sirene de enquete apontado para podcast. O Dataholle pendura os números enquanto motoristas de aplicativo pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'DESENHAR CONTA PODCAST (INT > 3)', votes: 2, res: 'A resposta encaixa no barulho do shopping popular Onze Promessas, e servidores em fila dupla param de olhar para {rivalShort} por alguns minutos (D67.1).', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER MUTIRAO PODCAST', votes: 3, res: 'blogueiros de licitação riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D67.2).', scandal: 5, promises: 2 },
            { lbl: 'VIRAR A NARRATIVA PODCAST (MAN > 2)', votes: 2, res: 'A resposta encaixa no barulho do rodoviaria do Bairro Grafico, e moradores com balde na mão param de olhar para {rivalShort} por alguns minutos (D67.3).', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'podcast' }),

    ev('md_68', 'RIVAL TROPEÇA EM ENQUETE',
        'A equipe chega ao sala de imprensa do subsolo e descobre uma planilha laminada apontado para enquete. O Dataholle desarquiva os números enquanto servidores em fila dupla pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'OCUPAR PALCO ENQUETE', votes: 2, res: 'A resposta encaixa no barulho do sala de imprensa do subsolo, e moradores com balde na mão param de olhar para {rivalShort} por alguns minutos (D68.1).' },
            { lbl: 'ABRAÇAR A FILA ENQUETE (CAR > 3)', votes: 4, res: 'A plateia no estudio movel da Marginal Seca compra a cena e transforma enquete em aplauso numerável pelo Dataholle (D68.2).', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'ASSOPRAR FUMAÇA ENQUETE', votes: -3, res: 'O gesto vira clipe, o clipe vira cobrança, e enquete ganha uma segunda crise no Dataholle (D68.3).', scandal: 7 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('md_69', 'ATA DO CORETO D69',
        'A equipe chega ao calçada do cartorio 24 horas e descobre uma caixa de protocolos apontado para inteligência artificial. O Dataholle pendura os números enquanto contadores de promessa pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PROMETER MUTIRAO INTELIGÊNCIA ARTIF', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa inteligência artificial brilhando no panfleto (D69.1).', promises: 1 },
            { lbl: 'FUGIR DO MICROFONE D69', votes: -2, res: 'A fuga deixa eco no rodoviaria do Bairro Grafico; até seguranças do rival completam a frase que {name} não quis dizer (D69.2).' },
            { lbl: 'DESENHAR CONTA INTELIGÊNCIA ARTIF (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do galpao da Cooperativa do Meme, e alunos em uniforme amassado param de olhar para {rivalShort} por alguns minutos (D69.3).', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'inteligência artificial' }),

    ev('md_70', 'FAMÍLIAS PEDEM RESPOSTA D70',
        'A equipe chega ao estudio movel da Marginal Seca e descobre um painel de LED cansado apontado para 5G. O Dataholle desarquiva os números enquanto alunos em uniforme amassado pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PUXAR PALMAS 5G (CAR > 2)', votes: 2, res: 'A resposta encaixa no barulho do estudio movel da Marginal Seca, e alunos em uniforme amassado param de olhar para {rivalShort} por alguns minutos (D70.1).', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MIRAR {rivalShort} EM 5G', votes: 1, res: 'motoristas de aplicativo riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D70.2).', scandal: 3, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE D70', votes: -3, res: 'A fuga deixa eco no laje da TV Dataholle; até pastores de microfone reserva completam a frase que {name} não quis dizer (D70.3).' },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: '5G' }),

    ev('md_71', 'UBER VIRA CARRO DE SOM',
        'A equipe chega ao rodoviaria do Bairro Grafico e descobre um púlpito de acrilico rachado apontado para Uber. O Dataholle pendura os números enquanto torcedores com bandeira errada pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PAGAR UMA CAMERA DE SEGURANÇA AO VIVO (FUND)', votes: 3, res: 'O caixa geme, mas pastores de microfone reserva repetem a versão da campanha até o Dataholle atualizar o placar (D71.1).', fund: -2 },
            { lbl: 'RENOMEAR CRISE UBER (MAN > 2)', votes: 1, res: 'torcedores com bandeira errada riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D71.2).', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PASSAR CHAPEU DO UBER', votes: -1, res: 'A fuga deixa eco no auditorio do Sindicato do Pastel; até servidores em fila dupla completam a frase que {name} não quis dizer (D71.3).', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Uber' }),

    ev('md_72', 'PASTELÓGRAFO MEDE FOGUETE',
        'A equipe chega ao colegio estadual Sem Wi-Fi e descobre uma sirene de enquete apontado para foguete. O Dataholle desarquiva os números enquanto moradores com balde na mão pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'RESPONDER NO COLÉGIO ESTADUAL SEM WI-FI', votes: 2, res: 'A resposta encaixa no barulho do colegio estadual Sem Wi-Fi, e servidores em fila dupla param de olhar para {rivalShort} por alguns minutos (D72.1).' },
            { lbl: 'DISCIPLINAR PLATEIA NA LAJE DA TV DATAHOLLE', votes: 1, res: 'A resposta encaixa no barulho do laje da TV Dataholle, e blogueiros de licitação param de olhar para {rivalShort} por alguns minutos (D72.2).' },
            { lbl: 'ENTREGAR PALANQUE FOGUETE', votes: -4, res: '{rivalShort} agradece em silêncio enquanto moradores com balde na mão transformam foguete em munição gratuita (D72.3).', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('md_73', 'BOLINHA FISCALIZA TETO DE GASTOS',
        'A equipe chega ao galpao da Cooperativa do Meme e descobre uma planilha laminada apontado para teto de gastos. O Dataholle pendura os números enquanto seguranças do rival pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ABRAÇAR A FILA TETO DE GASTOS (CAR > 2)', votes: 4, res: 'A plateia no galpao da Cooperativa do Meme compra a cena e transforma teto de gastos em aplauso numerável pelo Dataholle (D73.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MOSTRAR PLANILHA TETO DE GASTOS (HON > 2)', votes: 1, res: 'A resposta encaixa no barulho do auditorio do Sindicato do Pastel, e contadores de promessa param de olhar para {rivalShort} por alguns minutos (D73.2).', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ASSOPRAR FUMAÇA TETO DE GASTOS', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e teto de gastos ganha uma segunda crise no Dataholle (D73.3).', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'teto de gastos' }),

    ev('md_74', 'PRINT ELEITORAL D74',
        'A equipe chega ao laje da TV Dataholle e descobre uma caixa de protocolos apontado para auxílio. O Dataholle desarquiva os números enquanto pastores de microfone reserva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'APERTAR O CERCO AUXÍLIO (AMB > 2)', votes: 2, res: 'repórteres de capa de chuva riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D74.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MUTIRAO AUXÍLIO', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa auxílio brilhando no panfleto (D74.2).', promises: 1 },
            { lbl: 'PAGAR UMA PLANILHA LAMINADA (FUND)', votes: 0, res: 'Nada explode, nada encanta; o Dataholle chama de empate com cara de protocolo (D74.3).', fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'auxílio' }),

    ev('md_75', 'PLENÁRIA DO BOIADA',
        'A equipe chega ao auditorio do Sindicato do Pastel e descobre um painel de LED cansado apontado para boiada. O Dataholle pendura os números enquanto blogueiros de licitação pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'DESENHAR CONTA BOIADA (INT > 2)', votes: 3, res: 'A resposta encaixa no barulho do auditorio do Sindicato do Pastel, e alunos em uniforme amassado param de olhar para {rivalShort} por alguns minutos (D75.1).', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MIRAR {rivalShort} EM BOIADA', votes: 1, res: 'motoristas de aplicativo riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D75.2).', scandal: 5, vsRival: true },
            { lbl: 'FUGIR DO MICROFONE D75', votes: -4, res: 'A fuga deixa eco no calçada do cartorio 24 horas; até pastores de microfone reserva completam a frase que {name} não quis dizer (D75.3).' },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'boiada' }),

    ev('md_76', 'ENQUETE TORTA D76',
        'A equipe chega ao cruzamento da Capivara e descobre um púlpito de acrilico rachado apontado para capivara. O Dataholle desarquiva os números enquanto repórteres de capa de chuva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ESFRIAR BOATO CAPIVARA', votes: 2, res: 'O tom baixa no cruzamento da Capivara, e a manchete sobre capivara perde dentes antes do intervalo (D76.1).', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'PAGAR UM DRONE DE BRINQUEDO (FUND)', votes: 3, res: 'O caixa geme, mas torcedores com bandeira errada repetem a versão da campanha até o Dataholle atualizar o placar (D76.2).', fund: -1 },
            { lbl: 'ASSOPRAR FUMAÇA CAPIVARA', votes: -5, res: 'O gesto vira clipe, o clipe vira cobrança, e capivara ganha uma segunda crise no Dataholle (D76.3).', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'capivara' }),

    ev('md_77', 'DATAHOLLE COBRA PLANO D77',
        'A equipe chega ao shopping popular Onze Promessas e descobre uma sirene de enquete apontado para metrô fantasma. O Dataholle pendura os números enquanto motoristas de aplicativo pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'EXPLICAR MAPA METRÔ FANTASMA (INT > 3)', votes: 4, res: 'A plateia no shopping popular Onze Promessas compra a cena e transforma metrô fantasma em aplauso numerável pelo Dataholle (D77.1).', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER MUTIRAO METRÔ FANTASMA', votes: 1, res: 'A promessa nasce grande, cabe em foto pequena e deixa metrô fantasma brilhando no panfleto (D77.2).', promises: 1 },
            { lbl: 'MIRAR {rivalShort} EM METRÔ FANTASMA', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e metrô fantasma ganha uma segunda crise no Dataholle (D77.3).', scandal: 6, vsRival: true },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'metrô fantasma' }),

    ev('md_78', 'RIVAL TROPEÇA EM PASTEL',
        'A equipe chega ao sala de imprensa do subsolo e descobre uma planilha laminada apontado para pastel. O Dataholle desarquiva os números enquanto servidores em fila dupla pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ASSOPRAR FUMAÇA PASTEL', votes: 2, res: 'moradores com balde na mão riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D78.1).', scandal: 3 },
            { lbl: 'CORRIGIR O CARTAZ PASTEL (HON > 2)', votes: 1, res: 'O tom baixa no estudio movel da Marginal Seca, e a manchete sobre pastel perde dentes antes do intervalo (D78.2).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'ENTREGAR PALANQUE PASTEL', votes: -2, res: '{rivalShort} agradece em silêncio enquanto repórteres de capa de chuva transformam pastel em munição gratuita (D78.3).', opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'pastel' }),

    ev('md_79', 'ATA DO CORETO D79',
        'A equipe chega ao calçada do cartorio 24 horas e descobre uma caixa de protocolos apontado para lixeira azul. O Dataholle pendura os números enquanto contadores de promessa pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'RIR COM A FEIRA LIXEIRA AZUL (CAR > 2)', votes: 3, res: 'A resposta encaixa no barulho do calçada do cartorio 24 horas, e repórteres de capa de chuva param de olhar para {rivalShort} por alguns minutos (D79.1).', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ENTREGAR PALANQUE LIXEIRA AZUL', votes: -5, res: '{rivalShort} agradece em silêncio enquanto seguranças do rival transformam lixeira azul em munição gratuita (D79.2).', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'ASSOPRAR FUMAÇA LIXEIRA AZUL', votes: -1, res: 'O gesto vira clipe, o clipe vira cobrança, e lixeira azul ganha uma segunda crise no Dataholle (D79.3).', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'lixeira azul' }),

    ev('md_80', 'DATAHOLLE ABRE DOSSIÊ D80',
        'A equipe chega ao estudio movel da Marginal Seca e descobre um painel de LED cansado apontado para Dataholle. O Dataholle desarquiva os números enquanto alunos em uniforme amassado pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PAGAR UM PAINEL DE LED CANSADO (FUND)', votes: 4, res: 'A plateia no estudio movel da Marginal Seca compra a cena e transforma Dataholle em aplauso numerável pelo Dataholle (D80.1).', scandal: 2, fund: -1 },
            { lbl: 'FUGIR DO MICROFONE D80', votes: -2, res: 'A fuga deixa eco no colegio estadual Sem Wi-Fi; até motoristas de aplicativo completam a frase que {name} não quis dizer (D80.2).' },
            { lbl: 'ASSOPRAR FUMAÇA DATAHOLLE', votes: 1, res: 'pastores de microfone reserva riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D80.3).', scandal: 5 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('md_81', 'BOLINHA VIRA CARRO DE SOM',
        'A equipe chega ao rodoviaria do Bairro Grafico e descobre um púlpito de acrilico rachado apontado para Bolinha. O Dataholle pendura os números enquanto torcedores com bandeira errada pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'PROMETER MUTIRAO BOLINHA', votes: 5, res: 'A plateia no rodoviaria do Bairro Grafico compra a cena e transforma Bolinha em aplauso numerável pelo Dataholle (D81.1).', scandal: 4, promises: 2 },
            { lbl: 'CRUZAR DADOS BOLINHA (INT > 2)', votes: 2, res: 'A resposta encaixa no barulho do galpao da Cooperativa do Meme, e torcedores com bandeira errada param de olhar para {rivalShort} por alguns minutos (D81.2).', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Bolinha' }),

    ev('md_82', 'PASTELÓGRAFO MEDE GERADOR ELÉTRICO',
        'A equipe chega ao colegio estadual Sem Wi-Fi e descobre uma sirene de enquete apontado para gerador elétrico. O Dataholle desarquiva os números enquanto moradores com balde na mão pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'APERTAR O CERCO GERADOR ELÉTRICO (AMB > 2)', votes: 2, res: 'servidores em fila dupla riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D82.1).', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'PAGAR UM MAPA IMPRESSO EM BAIXA RESOLUÇÃO (FUND)', votes: 3, res: 'O caixa geme, mas blogueiros de licitação repetem a versão da campanha até o Dataholle atualizar o placar (D82.2).', fund: -1 },
            { lbl: 'FUGIR DO MICROFONE D82', votes: -3, res: 'A fuga deixa eco no cruzamento da Capivara; até moradores com balde na mão completam a frase que {name} não quis dizer (D82.3).' },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'gerador elétrico' }),

    ev('md_83', 'BOLINHA FISCALIZA MEME SEM CONTEXTO',
        'A equipe chega ao galpao da Cooperativa do Meme e descobre uma planilha laminada apontado para meme sem contexto. O Dataholle pendura os números enquanto seguranças do rival pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'BOTAR BOLINHA NO CASO D83', votes: 3, res: 'A resposta encaixa no barulho do galpao da Cooperativa do Meme, e moradores com balde na mão param de olhar para {rivalShort} por alguns minutos (D83.1).', setFlag: 'bolinha_meme' },
            { lbl: 'MIRAR {rivalShort} EM MEME SEM CONTEXTO', votes: -2, res: 'O gesto vira clipe, o clipe vira cobrança, e meme sem contexto ganha uma segunda crise no Dataholle (D83.2).', scandal: 6, vsRival: true },
            { lbl: 'PROMETER MUTIRAO MEME SEM CONTEXTO', votes: 2, res: 'A promessa nasce grande, cabe em foto pequena e deixa meme sem contexto brilhando no panfleto (D83.3).', promises: 1 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'meme sem contexto' }),

    ev('md_84', 'CRISE LOCAL D84: COMIC SANS',
        'A equipe chega ao laje da TV Dataholle e descobre uma caixa de protocolos apontado para Comic Sans. O Dataholle desarquiva os números enquanto pastores de microfone reserva pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'ABRIR RECIBOS COMIC SANS (HON > 2)', votes: 1, res: 'O tom baixa no laje da TV Dataholle, e a manchete sobre Comic Sans perde dentes antes do intervalo (D84.1).', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VIRAR A NARRATIVA COMIC SANS (MAN > 3)', votes: 2, res: 'seguranças do rival riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D84.2).', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'CUTUCAR REDACAO D84', votes: 3, res: 'alunos em uniforme amassado riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D84.3).', scandal: 6, attackOpponent: 'op_media' },
            { lbl: 'PASSAR CHAPEU DO COMIC SANS', votes: 0, res: 'A nota fica sem graça, mas segura o vazamento e devolve oxigênio ao comitê (D84.4).', scandal: -4, fund: 2 },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('md_85', 'PLENÁRIA DO ESTAGIÁRIO',
        'A equipe chega ao auditorio do Sindicato do Pastel e descobre um painel de LED cansado apontado para estagiário. O Dataholle pendura os números enquanto blogueiros de licitação pedem uma resposta que caiba em quinze segundos. {rivalShort} manda um assessor sorrir no fundo da transmissão.',
        [
            { lbl: 'EXPLICAR MAPA ESTAGIÁRIO (INT > 3)', votes: 2, res: 'A resposta encaixa no barulho do auditorio do Sindicato do Pastel, e alunos em uniforme amassado param de olhar para {rivalShort} por alguns minutos (D85.1).', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER MUTIRAO ESTAGIÁRIO', votes: 3, res: 'motoristas de aplicativo riem primeiro, depois percebem o cheiro de crise; o ganho vem com fumaça no rodapé (D85.2).', scandal: 5, promises: 2 },
            { lbl: 'DOBRAR A MANCHETE ESTAGIÁRIO (MAN > 2)', votes: 2, res: 'A resposta encaixa no barulho do calçada do cartorio 24 horas, e pastores de microfone reserva param de olhar para {rivalShort} por alguns minutos (D85.3).', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'estagiário' }),

];
