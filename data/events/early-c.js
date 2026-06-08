import { ev } from './helpers.js';

export const EARLY_C_EVENTS = [
    ev('ec_1', 'HOSPITAIS: {rivalShort} NO TELÃO C-1',
        'No padaria com TV chiando, um print ampliado liga {name} a hospitais com seta vermelha, pastel pixelado e selo C-1. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a fila começou a vaiar e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE HOSPITAIS (CAR > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-1.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE HOSPITAIS', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-1.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 3, vsRival: true },
            { lbl: 'DESVIAR DO MICROFONE DE HOSPITAIS', votes: -3, res: 'O silêncio rende zoom constrangedor C-1.3; a Dataholle transforma hospitais em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_2', 'CONTEXTO: CORTE VERTICAL C-2',
        'No terminal de ônibus lotado, um mapa de calor torto liga {name} a contexto com seta vermelha, pastel pixelado e selo C-2. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o vereador do fundo pediu aparte e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'COMPRAR CORTE SOBRE CONTEXTO', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-2.1; a tesouraria reclama olhando o saldo.', fund: -2 },
            { lbl: 'RENOMEAR A CRISE DE CONTEXTO (MAN > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-2.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PUBLICAR EXTRATO DE CONTEXTO', votes: -1, res: 'A nota entra no ar com carimbo Dataholle C-2.3; a crise de contexto baixa o volume, mas não some.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_3', 'EMENDAS: CORTE VERTICAL C-3',
        'No barbearia da esquina, uma enquete piscando liga {name} a emendas com seta vermelha, pastel pixelado e selo C-3. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o apresentador cortou a trilha e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE EMENDAS', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-3.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SEGURAR NOTA DE EMENDAS', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-3.2; ninguém entende tudo, mas parece comando.' },
            { lbl: 'FORÇAR MEME DE EMENDAS', votes: -4, res: '{rivalShort} ganha corte pronto no bloco C-3.3; o assunto emendas vira munição de sticker.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', topic: 'emendas' }),

    ev('ec_4', 'AGROTÓXICO: CORTE VERTICAL C-4',
        'No feira livre de domingo, um vídeo em 9:16 liga {name} a agrotóxico com seta vermelha, pastel pixelado e selo C-4. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o grupo da família já recebeu o link e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE AGROTÓXICO (CAR > 2)', votes: 4, res: 'O corte vertical C-4.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de agrotóxico.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ASSUMIR O RUÍDO DE AGROTÓXICO (HON > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-4.2; ninguém entende tudo, mas parece comando.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DESVIAR DO MICROFONE DE AGROTÓXICO', votes: -2, res: 'O silêncio rende zoom constrangedor C-4.3; a Dataholle transforma agrotóxico em termômetro de vergonha.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_5', 'PRIVATIZAÇÃO: {rivalShort} NO TELÃO C-5',
        'No estúdio apertado da rádio, um áudio legendado liga {name} a privatização com seta vermelha, pastel pixelado e selo C-5. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o drone da imprensa ficou baixo demais e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'DOBRAR A APOSTA EM PRIVATIZAÇÃO (AMB > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-5.1; ninguém entende tudo, mas parece comando.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR CARTAZ DE PRIVATIZAÇÃO', votes: 2, res: 'A promessa sobre privatização sobe no telão C-5.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'COMPRAR CORTE SOBRE PRIVATIZAÇÃO', votes: 0, res: 'O anúncio compra alguns segundos de respiro no feed C-5.3; a tesouraria reclama olhando o saldo.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_6', 'APOSENTADORIA: {rivalShort} NO TELÃO C-6',
        'No escadaria da câmara municipal, um gráfico com seta vermelha liga {name} a aposentadoria com seta vermelha, pastel pixelado e selo C-6. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a oposição abriu uma live paralela e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE APOSENTADORIA (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-6.1; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE APOSENTADORIA', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-6.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 5, vsRival: true },
            { lbl: 'CORRER PELO FUNDO DO APOSENTADORIA', votes: -4, res: 'O silêncio rende zoom constrangedor C-6.3; a Dataholle transforma aposentadoria em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', topic: 'aposentadoria' }),

    ev('ec_7', 'COMBUSTÍVEL: CORTE VERTICAL C-7',
        'No quadra coberta da escola, um card da Dataholle liga {name} a combustível com seta vermelha, pastel pixelado e selo C-7. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a plateia levantou cartazes de pastel e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE COMBUSTÍVEL', votes: 2, res: 'A nota entra no ar com carimbo Dataholle C-7.1; a crise de combustível baixa o volume, mas não some.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'COMPRAR CORTE SOBRE COMBUSTÍVEL', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-7.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'CORRER PELO FUNDO DO COMBUSTÍVEL', votes: -5, res: 'O silêncio rende zoom constrangedor C-7.3; a Dataholle transforma combustível em termômetro de vergonha.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_8', 'ALUGUEL: {rivalShort} NO TELÃO C-8',
        'No fila do posto de saúde, um close de comentário liga {name} a aluguel com seta vermelha, pastel pixelado e selo C-8. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o assessor perdeu a senha do perfil e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE ALUGUEL (INT > 3)', votes: 4, res: 'O corte vertical C-8.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de aluguel.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR CARTAZ DE ALUGUEL', votes: 1, res: 'A promessa sobre aluguel sobe no telão C-8.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE ALUGUEL', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-8.3; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_9', 'DENGUE: COLETIVA NO CELULAR C-9',
        'No calçadão com caixa de som, uma planilha vazada liga {name} a dengue com seta vermelha, pastel pixelado e selo C-9. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a fila começou a vaiar e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE DENGUE', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-9.1; ninguém entende tudo, mas parece comando.', scandal: 3 },
            { lbl: 'ASSUMIR O RUÍDO DE DENGUE (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle C-9.2; a crise de dengue baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FORÇAR MEME DE DENGUE', votes: -2, res: '{rivalShort} ganha corte pronto no bloco C-9.3; o assunto dengue vira munição de sticker.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'dengue' }),

    ev('ec_10', 'ENCHENTE: {rivalShort} NO TELÃO C-10',
        'No sala de imprensa sem ar, um QR code suspeito liga {name} a enchente com seta vermelha, pastel pixelado e selo C-10. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o vereador do fundo pediu aparte e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE ENCHENTE (CAR > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-10.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'FORÇAR MEME DE ENCHENTE', votes: -5, res: '{rivalShort} ganha corte pronto no bloco C-10.2; o assunto enchente vira munição de sticker.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'DESVIAR DO MICROFONE DE ENCHENTE', votes: -1, res: 'O silêncio rende zoom constrangedor C-10.3; a Dataholle transforma enchente em termômetro de vergonha.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_11', 'APLICATIVO: CORTE VERTICAL C-11',
        'No comitê com banner torto, um print ampliado liga {name} a aplicativo com seta vermelha, pastel pixelado e selo C-11. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o apresentador cortou a trilha e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'COMPRAR CORTE SOBRE APLICATIVO', votes: 4, res: 'O anúncio compra alguns segundos de respiro no feed C-11.1; a tesouraria reclama olhando o saldo.', scandal: 2, fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE APLICATIVO', votes: -2, res: 'O silêncio rende zoom constrangedor C-11.2; a Dataholle transforma aplicativo em termômetro de vergonha.' },
            { lbl: 'SEGURAR NOTA DE APLICATIVO', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-11.3; ninguém entende tudo, mas parece comando.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], difficulty: 'hard', npc: 'crowd' }),

    ev('ec_12', 'INFLUENCER: CORTE VERTICAL C-12',
        'No praça onde o drone caiu, um mapa de calor torto liga {name} a influencer com seta vermelha, pastel pixelado e selo C-12. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o grupo da família já recebeu o link e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PROMETER INFLUENCER EM DOBRO', votes: 5, res: 'A promessa sobre influencer sobe no telão C-12.1; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 4, promises: 2 },
            { lbl: 'ABRIR A PLANILHA DE INFLUENCER (INT > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-12.2; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('ec_13', 'CPI: {rivalShort} NO TELÃO C-13',
        'No van adesivada no sinal, uma enquete piscando liga {name} a cpi com seta vermelha, pastel pixelado e selo C-13. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o drone da imprensa ficou baixo demais e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'DOBRAR A APOSTA EM CPI (AMB > 2)', votes: 2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-13.1; a plateia gosta do duelo e esquece parte do tema.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'COMPRAR CORTE SOBRE CPI', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-13.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE CPI', votes: -3, res: 'O silêncio rende zoom constrangedor C-13.3; a Dataholle transforma cpi em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_14', 'URNA: {rivalShort} NO TELÃO C-14',
        'No mercado popular em liquidação, um vídeo em 9:16 liga {name} a urna com seta vermelha, pastel pixelado e selo C-14. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a oposição abriu uma live paralela e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'BOTAR BOLINHA AO MICROFONE DE URNA', votes: 3, res: 'Bolinha aparece no enquadramento C-14.1; metade da praça late junto e a outra metade filma.', setFlag: 'bolinha_meme' },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE URNA', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-14.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR CARTAZ DE URNA', votes: 2, res: 'A promessa sobre urna sobe no telão C-14.3; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_15', 'CARTÓRIO: {rivalShort} NO TELÃO C-15',
        'No auditório do sindicato, um áudio legendado liga {name} a cartório com seta vermelha, pastel pixelado e selo C-15. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a plateia levantou cartazes de pastel e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ASSUMIR O RUÍDO DE CARTÓRIO (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle C-15.1; a crise de cartório baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'RENOMEAR A CRISE DE CARTÓRIO (MAN > 3)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-15.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'NOMEAR A REDAÇÃO DO CASO CARTÓRIO', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-15.3; ninguém entende tudo, mas parece comando.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'cartório' }),

    ev('ec_16', 'SINDICATO: CORTE VERTICAL C-16',
        'No pastelaria atrás do palco, um gráfico com seta vermelha liga {name} a sindicato com seta vermelha, pastel pixelado e selo C-16. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o assessor perdeu a senha do perfil e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE SINDICATO (INT > 3)', votes: 2, res: 'A promessa sobre sindicato sobe no telão C-16.1; especialistas suspiram, mas a arquibancada salva o aplauso.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER SINDICATO EM DOBRO', votes: 3, res: 'A promessa sobre sindicato sobe no telão C-16.2; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 5, promises: 2 },
            { lbl: 'RENOMEAR A CRISE DE SINDICATO (MAN > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-16.3; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_17', 'IGREJA: CORTE VERTICAL C-17',
        'No ponto de mototáxi, um card da Dataholle liga {name} a igreja com seta vermelha, pastel pixelado e selo C-17. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque a fila começou a vaiar e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE IGREJA', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-17.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'CONTAR CAUSO DE IGREJA (CAR > 3)', votes: 4, res: 'O corte vertical C-17.2 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de igreja.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'DESVIAR DO MICROFONE DE IGREJA', votes: -3, res: 'O silêncio rende zoom constrangedor C-17.3; a Dataholle transforma igreja em termômetro de vergonha.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_18', 'TORCIDA: COLETIVA NO CELULAR C-18',
        'No corredor do cartório, um close de comentário liga {name} a torcida com seta vermelha, pastel pixelado e selo C-18. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o vereador do fundo pediu aparte e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ASSINAR CARTAZ DE TORCIDA', votes: 2, res: 'A promessa sobre torcida sobe no telão C-18.1; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'DESVIAR DO MICROFONE DE TORCIDA', votes: -2, res: 'O silêncio rende zoom constrangedor C-18.2; a Dataholle transforma torcida em termômetro de vergonha.' },
            { lbl: 'ABRIR A PLANILHA DE TORCIDA (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-18.3; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'torcida' }),

    ev('ec_19', 'MANIFESTAÇ: {rivalShort} NO TELÃO C-19',
        'No padaria com TV chiando, uma planilha vazada liga {name} a manifestaç com seta vermelha, pastel pixelado e selo C-19. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o apresentador cortou a trilha e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE MANIFESTAÇ (CAR > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-19.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE MANIFESTAÇ', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-19.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 3, vsRival: true },
            { lbl: 'DESVIAR DO MICROFONE DE MANIFESTAÇ', votes: -3, res: 'O silêncio rende zoom constrangedor C-19.3; a Dataholle transforma manifestaç em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_20', 'DEEPFAKE: {rivalShort} NO TELÃO C-20',
        'No terminal de ônibus lotado, um QR code suspeito liga {name} a deepfake com seta vermelha, pastel pixelado e selo C-20. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o grupo da família já recebeu o link e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'COMPRAR CORTE SOBRE DEEPFAKE', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-20.1; a tesouraria reclama olhando o saldo.', fund: -2 },
            { lbl: 'RENOMEAR A CRISE DE DEEPFAKE (MAN > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-20.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PUBLICAR EXTRATO DE DEEPFAKE', votes: -1, res: 'A nota entra no ar com carimbo Dataholle C-20.3; a crise de deepfake baixa o volume, mas não some.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('ec_21', 'WHATSAPP: CORTE VERTICAL C-21',
        'No barbearia da esquina, um print ampliado liga {name} a WhatsApp com seta vermelha, pastel pixelado e selo C-21. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o drone da imprensa ficou baixo demais e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE WHATSAPP', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-21.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SEGURAR NOTA DE WHATSAPP', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-21.2; ninguém entende tudo, mas parece comando.' },
            { lbl: 'FORÇAR MEME DE WHATSAPP', votes: -4, res: '{rivalShort} ganha corte pronto no bloco C-21.3; o assunto WhatsApp vira munição de sticker.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', topic: 'WhatsApp' }),

    ev('ec_22', 'CONTEXTO: CORTE VERTICAL C-22',
        'No feira livre de domingo, um mapa de calor torto liga {name} a contexto com seta vermelha, pastel pixelado e selo C-22. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque a oposição abriu uma live paralela e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE CONTEXTO (CAR > 2)', votes: 4, res: 'O corte vertical C-22.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de contexto.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ASSUMIR O RUÍDO DE CONTEXTO (HON > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-22.2; ninguém entende tudo, mas parece comando.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DESVIAR DO MICROFONE DE CONTEXTO', votes: -2, res: 'O silêncio rende zoom constrangedor C-22.3; a Dataholle transforma contexto em termômetro de vergonha.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], difficulty: 'hard', npc: 'crowd' }),

    ev('ec_23', 'PODCAST: CORTE VERTICAL C-23',
        'No estúdio apertado da rádio, uma enquete piscando liga {name} a podcast com seta vermelha, pastel pixelado e selo C-23. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque a plateia levantou cartazes de pastel e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'DOBRAR A APOSTA EM PODCAST (AMB > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-23.1; ninguém entende tudo, mas parece comando.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR CARTAZ DE PODCAST', votes: 2, res: 'A promessa sobre podcast sobe no telão C-23.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'COMPRAR CORTE SOBRE PODCAST', votes: 0, res: 'O anúncio compra alguns segundos de respiro no feed C-23.3; a tesouraria reclama olhando o saldo.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_24', 'ENQUETE: {rivalShort} NO TELÃO C-24',
        'No escadaria da câmara municipal, um vídeo em 9:16 liga {name} a enquete com seta vermelha, pastel pixelado e selo C-24. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o assessor perdeu a senha do perfil e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE ENQUETE (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-24.1; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE ENQUETE', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-24.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 5, vsRival: true },
            { lbl: 'CORRER PELO FUNDO DO ENQUETE', votes: -4, res: 'O silêncio rende zoom constrangedor C-24.3; a Dataholle transforma enquete em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('ec_25', 'INTELIGÊNCIA A: {rivalShort} NO TELÃO C-25',
        'No quadra coberta da escola, um áudio legendado liga {name} a inteligência a com seta vermelha, pastel pixelado e selo C-25. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a fila começou a vaiar e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE INTELIGÊNCIA A', votes: 2, res: 'A nota entra no ar com carimbo Dataholle C-25.1; a crise de inteligência a baixa o volume, mas não some.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'COMPRAR CORTE SOBRE INTELIGÊNCIA A', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-25.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'CORRER PELO FUNDO DO INTELIGÊNCIA A', votes: -5, res: 'O silêncio rende zoom constrangedor C-25.3; a Dataholle transforma inteligência a em termômetro de vergonha.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_26', '5G: {rivalShort} NO TELÃO C-26',
        'No fila do posto de saúde, um gráfico com seta vermelha liga {name} a 5g com seta vermelha, pastel pixelado e selo C-26. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o vereador do fundo pediu aparte e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE 5G (INT > 3)', votes: 4, res: 'O corte vertical C-26.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de 5g.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR CARTAZ DE 5G', votes: 1, res: 'A promessa sobre 5g sobe no telão C-26.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE 5G', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-26.3; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_27', 'UBER: COLETIVA NO CELULAR C-27',
        'No calçadão com caixa de som, um card da Dataholle liga {name} a Uber com seta vermelha, pastel pixelado e selo C-27. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o apresentador cortou a trilha e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE UBER', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-27.1; ninguém entende tudo, mas parece comando.', scandal: 3 },
            { lbl: 'ASSUMIR O RUÍDO DE UBER (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle C-27.2; a crise de Uber baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FORÇAR MEME DE UBER', votes: -2, res: '{rivalShort} ganha corte pronto no bloco C-27.3; o assunto Uber vira munição de sticker.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'Uber' }),

    ev('ec_28', 'FOGUETE: CORTE VERTICAL C-28',
        'No sala de imprensa sem ar, um close de comentário liga {name} a foguete com seta vermelha, pastel pixelado e selo C-28. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o grupo da família já recebeu o link e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE FOGUETE (CAR > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-28.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'FORÇAR MEME DE FOGUETE', votes: -5, res: '{rivalShort} ganha corte pronto no bloco C-28.2; o assunto foguete vira munição de sticker.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'DESVIAR DO MICROFONE DE FOGUETE', votes: -1, res: 'O silêncio rende zoom constrangedor C-28.3; a Dataholle transforma foguete em termômetro de vergonha.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_29', 'TETO DE GA: CORTE VERTICAL C-29',
        'No comitê com banner torto, uma planilha vazada liga {name} a teto de ga com seta vermelha, pastel pixelado e selo C-29. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o drone da imprensa ficou baixo demais e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'COMPRAR CORTE SOBRE TETO DE GA', votes: 4, res: 'O anúncio compra alguns segundos de respiro no feed C-29.1; a tesouraria reclama olhando o saldo.', scandal: 2, fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE TETO DE GA', votes: -2, res: 'O silêncio rende zoom constrangedor C-29.2; a Dataholle transforma teto de ga em termômetro de vergonha.' },
            { lbl: 'SEGURAR NOTA DE TETO DE GA', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-29.3; ninguém entende tudo, mas parece comando.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_30', 'AUXÍLIO: {rivalShort} NO TELÃO C-30',
        'No praça onde o drone caiu, um QR code suspeito liga {name} a auxílio com seta vermelha, pastel pixelado e selo C-30. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a oposição abriu uma live paralela e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PROMETER AUXÍLIO EM DOBRO', votes: 5, res: 'A promessa sobre auxílio sobe no telão C-30.1; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 4, promises: 2 },
            { lbl: 'ABRIR A PLANILHA DE AUXÍLIO (INT > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-30.2; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'auxílio' }),

    ev('ec_31', 'BOIADA: {rivalShort} NO TELÃO C-31',
        'No van adesivada no sinal, um print ampliado liga {name} a boiada com seta vermelha, pastel pixelado e selo C-31. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a plateia levantou cartazes de pastel e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'DOBRAR A APOSTA EM BOIADA (AMB > 2)', votes: 2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-31.1; a plateia gosta do duelo e esquece parte do tema.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'COMPRAR CORTE SOBRE BOIADA', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-31.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE BOIADA', votes: -3, res: 'O silêncio rende zoom constrangedor C-31.3; a Dataholle transforma boiada em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_32', 'CONTEXTO: {rivalShort} NO TELÃO C-32',
        'No mercado popular em liquidação, um mapa de calor torto liga {name} a contexto com seta vermelha, pastel pixelado e selo C-32. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o assessor perdeu a senha do perfil e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'BOTAR BOLINHA AO MICROFONE DE CONTEXTO', votes: 3, res: 'Bolinha aparece no enquadramento C-32.1; metade da praça late junto e a outra metade filma.', setFlag: 'bolinha_meme' },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE CONTEXTO', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-32.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR CARTAZ DE CONTEXTO', votes: 2, res: 'A promessa sobre contexto sobe no telão C-32.3; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_33', 'METRÔ FANTASMA: CORTE VERTICAL C-33',
        'No auditório do sindicato, uma enquete piscando liga {name} a metrô fantasma com seta vermelha, pastel pixelado e selo C-33. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque a fila começou a vaiar e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ASSUMIR O RUÍDO DE METRÔ FANTASMA (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle C-33.1; a crise de metrô fantasma baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'RENOMEAR A CRISE DE METRÔ FANTASMA (MAN > 3)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-33.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'NOMEAR A REDAÇÃO DO CASO METRÔ FANTASMA', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-33.3; ninguém entende tudo, mas parece comando.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], difficulty: 'hard', npc: 'crowd', topic: 'metrô fantasma' }),

    ev('ec_34', 'PASTEL: CORTE VERTICAL C-34',
        'No pastelaria atrás do palco, um vídeo em 9:16 liga {name} a pastel com seta vermelha, pastel pixelado e selo C-34. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o vereador do fundo pediu aparte e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE PASTEL (INT > 3)', votes: 2, res: 'A promessa sobre pastel sobe no telão C-34.1; especialistas suspiram, mas a arquibancada salva o aplauso.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER PASTEL EM DOBRO', votes: 3, res: 'A promessa sobre pastel sobe no telão C-34.2; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 5, promises: 2 },
            { lbl: 'RENOMEAR A CRISE DE PASTEL (MAN > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-34.3; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_35', 'LIXEIRA AZUL: {rivalShort} NO TELÃO C-35',
        'No ponto de mototáxi, um áudio legendado liga {name} a lixeira azul com seta vermelha, pastel pixelado e selo C-35. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o apresentador cortou a trilha e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE LIXEIRA AZUL', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-35.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'CONTAR CAUSO DE LIXEIRA AZUL (CAR > 3)', votes: 4, res: 'O corte vertical C-35.2 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de lixeira azul.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'DESVIAR DO MICROFONE DE LIXEIRA AZUL', votes: -3, res: 'O silêncio rende zoom constrangedor C-35.3; a Dataholle transforma lixeira azul em termômetro de vergonha.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_36', 'DATAHOLLE: COLETIVA NO CELULAR C-36',
        'No corredor do cartório, um gráfico com seta vermelha liga {name} a Dataholle com seta vermelha, pastel pixelado e selo C-36. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o grupo da família já recebeu o link e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ASSINAR CARTAZ DE DATAHOLLE', votes: 2, res: 'A promessa sobre Dataholle sobe no telão C-36.1; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'DESVIAR DO MICROFONE DE DATAHOLLE', votes: -2, res: 'O silêncio rende zoom constrangedor C-36.2; a Dataholle transforma Dataholle em termômetro de vergonha.' },
            { lbl: 'ABRIR A PLANILHA DE DATAHOLLE (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-36.3; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('ec_37', 'BOLINHA: {rivalShort} NO TELÃO C-37',
        'No padaria com TV chiando, um card da Dataholle liga {name} a bolinha com seta vermelha, pastel pixelado e selo C-37. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o drone da imprensa ficou baixo demais e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE BOLINHA (CAR > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-37.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE BOLINHA', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-37.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 3, vsRival: true },
            { lbl: 'DESVIAR DO MICROFONE DE BOLINHA', votes: -3, res: 'O silêncio rende zoom constrangedor C-37.3; a Dataholle transforma bolinha em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_38', 'GERADOR ELÉT: CORTE VERTICAL C-38',
        'No terminal de ônibus lotado, um close de comentário liga {name} a gerador elét com seta vermelha, pastel pixelado e selo C-38. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque a oposição abriu uma live paralela e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'COMPRAR CORTE SOBRE GERADOR ELÉT', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-38.1; a tesouraria reclama olhando o saldo.', fund: -2 },
            { lbl: 'RENOMEAR A CRISE DE GERADOR ELÉT (MAN > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-38.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PUBLICAR EXTRATO DE GERADOR ELÉT', votes: -1, res: 'A nota entra no ar com carimbo Dataholle C-38.3; a crise de gerador elét baixa o volume, mas não some.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_39', 'MEME SEM CONTEXTO: CORTE VERTICAL C-39',
        'No barbearia da esquina, uma planilha vazada liga {name} a meme sem contexto com seta vermelha, pastel pixelado e selo C-39. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a plateia levantou cartazes de pastel e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE MEME SEM CONTEXTO', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-39.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SEGURAR NOTA DE MEME SEM CONTEXTO', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-39.2; ninguém entende tudo, mas parece comando.' },
            { lbl: 'FORÇAR MEME DE MEME SEM CONTEXTO', votes: -4, res: '{rivalShort} ganha corte pronto no bloco C-39.3; o assunto meme sem contexto vira munição de sticker.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', topic: 'meme sem contexto' }),

    ev('ec_40', 'COMIC SANS: {rivalShort} NO TELÃO C-40',
        'No feira livre de domingo, um QR code suspeito liga {name} a comic sans com seta vermelha, pastel pixelado e selo C-40. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o assessor perdeu a senha do perfil e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE COMIC SANS (CAR > 2)', votes: 4, res: 'O corte vertical C-40.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de comic sans.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ASSUMIR O RUÍDO DE COMIC SANS (HON > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-40.2; ninguém entende tudo, mas parece comando.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DESVIAR DO MICROFONE DE COMIC SANS', votes: -2, res: 'O silêncio rende zoom constrangedor C-40.3; a Dataholle transforma comic sans em termômetro de vergonha.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('ec_41', 'ESTAGIÁRIO: CORTE VERTICAL C-41',
        'No estúdio apertado da rádio, um print ampliado liga {name} a estagiário com seta vermelha, pastel pixelado e selo C-41. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque a fila começou a vaiar e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'DOBRAR A APOSTA EM ESTAGIÁRIO (AMB > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-41.1; ninguém entende tudo, mas parece comando.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR CARTAZ DE ESTAGIÁRIO', votes: 2, res: 'A promessa sobre estagiário sobe no telão C-41.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'COMPRAR CORTE SOBRE ESTAGIÁRIO', votes: 0, res: 'O anúncio compra alguns segundos de respiro no feed C-41.3; a tesouraria reclama olhando o saldo.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_42', 'SANEAMENTO: {rivalShort} NO TELÃO C-42',
        'No escadaria da câmara municipal, um mapa de calor torto liga {name} a saneamento com seta vermelha, pastel pixelado e selo C-42. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o vereador do fundo pediu aparte e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE SANEAMENTO (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-42.1; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE SANEAMENTO', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-42.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 5, vsRival: true },
            { lbl: 'CORRER PELO FUNDO DO SANEAMENTO', votes: -4, res: 'O silêncio rende zoom constrangedor C-42.3; a Dataholle transforma saneamento em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', topic: 'saneamento' }),

    ev('ec_43', 'EDUCAÇÃO: CORTE VERTICAL C-43',
        'No quadra coberta da escola, uma enquete piscando liga {name} a educação com seta vermelha, pastel pixelado e selo C-43. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o apresentador cortou a trilha e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE EDUCAÇÃO', votes: 2, res: 'A nota entra no ar com carimbo Dataholle C-43.1; a crise de educação baixa o volume, mas não some.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'COMPRAR CORTE SOBRE EDUCAÇÃO', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-43.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'CORRER PELO FUNDO DO EDUCAÇÃO', votes: -5, res: 'O silêncio rende zoom constrangedor C-43.3; a Dataholle transforma educação em termômetro de vergonha.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_44', 'ÔNIBUS: {rivalShort} NO TELÃO C-44',
        'No fila do posto de saúde, um vídeo em 9:16 liga {name} a ônibus com seta vermelha, pastel pixelado e selo C-44. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o grupo da família já recebeu o link e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE ÔNIBUS (INT > 3)', votes: 4, res: 'O corte vertical C-44.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de ônibus.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR CARTAZ DE ÔNIBUS', votes: 1, res: 'A promessa sobre ônibus sobe no telão C-44.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE ÔNIBUS', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-44.3; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_45', 'HOSPITAIS: {rivalShort} NO TELÃO C-45',
        'No calçadão com caixa de som, um áudio legendado liga {name} a hospitais com seta vermelha, pastel pixelado e selo C-45. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o drone da imprensa ficou baixo demais e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE HOSPITAIS', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-45.1; ninguém entende tudo, mas parece comando.', scandal: 3 },
            { lbl: 'ASSUMIR O RUÍDO DE HOSPITAIS (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle C-45.2; a crise de hospitais baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FORÇAR MEME DE HOSPITAIS', votes: -2, res: '{rivalShort} ganha corte pronto no bloco C-45.3; o assunto hospitais vira munição de sticker.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', topic: 'hospitais' }),

    ev('ec_46', 'PIX: CORTE VERTICAL C-46',
        'No sala de imprensa sem ar, um gráfico com seta vermelha liga {name} a pix com seta vermelha, pastel pixelado e selo C-46. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a oposição abriu uma live paralela e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE PIX (CAR > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-46.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'FORÇAR MEME DE PIX', votes: -5, res: '{rivalShort} ganha corte pronto no bloco C-46.2; o assunto pix vira munição de sticker.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'DESVIAR DO MICROFONE DE PIX', votes: -1, res: 'O silêncio rende zoom constrangedor C-46.3; a Dataholle transforma pix em termômetro de vergonha.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_47', 'EMENDAS: CORTE VERTICAL C-47',
        'No comitê com banner torto, um card da Dataholle liga {name} a emendas com seta vermelha, pastel pixelado e selo C-47. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque a plateia levantou cartazes de pastel e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'COMPRAR CORTE SOBRE EMENDAS', votes: 4, res: 'O anúncio compra alguns segundos de respiro no feed C-47.1; a tesouraria reclama olhando o saldo.', scandal: 2, fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE EMENDAS', votes: -2, res: 'O silêncio rende zoom constrangedor C-47.2; a Dataholle transforma emendas em termômetro de vergonha.' },
            { lbl: 'SEGURAR NOTA DE EMENDAS', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-47.3; ninguém entende tudo, mas parece comando.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_48', 'AGROTÓXICO: CORTE VERTICAL C-48',
        'No praça onde o drone caiu, um close de comentário liga {name} a agrotóxico com seta vermelha, pastel pixelado e selo C-48. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o assessor perdeu a senha do perfil e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PROMETER AGROTÓXICO EM DOBRO', votes: 5, res: 'A promessa sobre agrotóxico sobe no telão C-48.1; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 4, promises: 2 },
            { lbl: 'ABRIR A PLANILHA DE AGROTÓXICO (INT > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-48.2; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('ec_49', 'PRIVATIZAÇ: {rivalShort} NO TELÃO C-49',
        'No van adesivada no sinal, uma planilha vazada liga {name} a privatizaç com seta vermelha, pastel pixelado e selo C-49. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a fila começou a vaiar e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'DOBRAR A APOSTA EM PRIVATIZAÇ (AMB > 2)', votes: 2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-49.1; a plateia gosta do duelo e esquece parte do tema.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'COMPRAR CORTE SOBRE PRIVATIZAÇ', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-49.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE PRIVATIZAÇ', votes: -3, res: 'O silêncio rende zoom constrangedor C-49.3; a Dataholle transforma privatizaç em termômetro de vergonha.' },
            { lbl: 'RENOMEAR A CRISE DE PRIVATIZAÇ (MAN > 3)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-49.4; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 6 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_50', 'APOSENTADORIA: {rivalShort} NO TELÃO C-50',
        'No mercado popular em liquidação, um QR code suspeito liga {name} a aposentadoria com seta vermelha, pastel pixelado e selo C-50. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o vereador do fundo pediu aparte e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'BOTAR BOLINHA AO MICROFONE DE APOSENTADORIA', votes: 3, res: 'Bolinha aparece no enquadramento C-50.1; metade da praça late junto e a outra metade filma.', setFlag: 'bolinha_meme' },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE APOSENTADORIA', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-50.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR CARTAZ DE APOSENTADORIA', votes: 2, res: 'A promessa sobre aposentadoria sobe no telão C-50.3; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_51', 'COMBUSTÍVEL: CORTE VERTICAL C-51',
        'No auditório do sindicato, um print ampliado liga {name} a combustível com seta vermelha, pastel pixelado e selo C-51. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o apresentador cortou a trilha e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ASSUMIR O RUÍDO DE COMBUSTÍVEL (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle C-51.1; a crise de combustível baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'RENOMEAR A CRISE DE COMBUSTÍVEL (MAN > 3)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-51.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'NOMEAR A REDAÇÃO DO CASO COMBUSTÍVEL', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-51.3; ninguém entende tudo, mas parece comando.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', topic: 'combustível' }),

    ev('ec_52', 'CONTEXTO: CORTE VERTICAL C-52',
        'No pastelaria atrás do palco, um mapa de calor torto liga {name} a contexto com seta vermelha, pastel pixelado e selo C-52. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o grupo da família já recebeu o link e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE CONTEXTO (INT > 3)', votes: 2, res: 'A promessa sobre contexto sobe no telão C-52.1; especialistas suspiram, mas a arquibancada salva o aplauso.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER CONTEXTO EM DOBRO', votes: 3, res: 'A promessa sobre contexto sobe no telão C-52.2; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 5, promises: 2 },
            { lbl: 'RENOMEAR A CRISE DE CONTEXTO (MAN > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-52.3; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_53', 'DENGUE: CORTE VERTICAL C-53',
        'No ponto de mototáxi, uma enquete piscando liga {name} a dengue com seta vermelha, pastel pixelado e selo C-53. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o drone da imprensa ficou baixo demais e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE DENGUE', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-53.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'CONTAR CAUSO DE DENGUE (CAR > 3)', votes: 4, res: 'O corte vertical C-53.2 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de dengue.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'DESVIAR DO MICROFONE DE DENGUE', votes: -3, res: 'O silêncio rende zoom constrangedor C-53.3; a Dataholle transforma dengue em termômetro de vergonha.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_54', 'ENCHENTE: COLETIVA NO CELULAR C-54',
        'No corredor do cartório, um vídeo em 9:16 liga {name} a enchente com seta vermelha, pastel pixelado e selo C-54. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque a oposição abriu uma live paralela e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ASSINAR CARTAZ DE ENCHENTE', votes: 2, res: 'A promessa sobre enchente sobe no telão C-54.1; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'DESVIAR DO MICROFONE DE ENCHENTE', votes: -2, res: 'O silêncio rende zoom constrangedor C-54.2; a Dataholle transforma enchente em termômetro de vergonha.' },
            { lbl: 'ABRIR A PLANILHA DE ENCHENTE (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-54.3; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'enchente' }),

    ev('ec_55', 'APLICATIVO: {rivalShort} NO TELÃO C-55',
        'No padaria com TV chiando, um áudio legendado liga {name} a aplicativo com seta vermelha, pastel pixelado e selo C-55. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a plateia levantou cartazes de pastel e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE APLICATIVO (CAR > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-55.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE APLICATIVO', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-55.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 3, vsRival: true },
            { lbl: 'DESVIAR DO MICROFONE DE APLICATIVO', votes: -3, res: 'O silêncio rende zoom constrangedor C-55.3; a Dataholle transforma aplicativo em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent' }),

    ev('ec_56', 'INFLUENCER: CORTE VERTICAL C-56',
        'No terminal de ônibus lotado, um gráfico com seta vermelha liga {name} a influencer com seta vermelha, pastel pixelado e selo C-56. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o assessor perdeu a senha do perfil e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'COMPRAR CORTE SOBRE INFLUENCER', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-56.1; a tesouraria reclama olhando o saldo.', fund: -2 },
            { lbl: 'RENOMEAR A CRISE DE INFLUENCER (MAN > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-56.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PUBLICAR EXTRATO DE INFLUENCER', votes: -1, res: 'A nota entra no ar com carimbo Dataholle C-56.3; a crise de influencer baixa o volume, mas não some.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_57', 'CPI: CORTE VERTICAL C-57',
        'No barbearia da esquina, um card da Dataholle liga {name} a CPI com seta vermelha, pastel pixelado e selo C-57. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a fila começou a vaiar e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE CPI', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-57.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SEGURAR NOTA DE CPI', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-57.2; ninguém entende tudo, mas parece comando.' },
            { lbl: 'FORÇAR MEME DE CPI', votes: -4, res: '{rivalShort} ganha corte pronto no bloco C-57.3; o assunto CPI vira munição de sticker.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', topic: 'CPI' }),

    ev('ec_58', 'URNA: CORTE VERTICAL C-58',
        'No feira livre de domingo, um close de comentário liga {name} a urna com seta vermelha, pastel pixelado e selo C-58. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o vereador do fundo pediu aparte e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE URNA (CAR > 2)', votes: 4, res: 'O corte vertical C-58.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de urna.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ASSUMIR O RUÍDO DE URNA (HON > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-58.2; ninguém entende tudo, mas parece comando.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DESVIAR DO MICROFONE DE URNA', votes: -2, res: 'O silêncio rende zoom constrangedor C-58.3; a Dataholle transforma urna em termômetro de vergonha.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_59', 'CARTÓRIO: CORTE VERTICAL C-59',
        'No estúdio apertado da rádio, uma planilha vazada liga {name} a cartório com seta vermelha, pastel pixelado e selo C-59. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o apresentador cortou a trilha e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'DOBRAR A APOSTA EM CARTÓRIO (AMB > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-59.1; ninguém entende tudo, mas parece comando.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR CARTAZ DE CARTÓRIO', votes: 2, res: 'A promessa sobre cartório sobe no telão C-59.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'COMPRAR CORTE SOBRE CARTÓRIO', votes: 0, res: 'O anúncio compra alguns segundos de respiro no feed C-59.3; a tesouraria reclama olhando o saldo.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_60', 'SINDICATO: {rivalShort} NO TELÃO C-60',
        'No escadaria da câmara municipal, um QR code suspeito liga {name} a sindicato com seta vermelha, pastel pixelado e selo C-60. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o grupo da família já recebeu o link e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE SINDICATO (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-60.1; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE SINDICATO', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-60.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 5, vsRival: true },
            { lbl: 'CORRER PELO FUNDO DO SINDICATO', votes: -4, res: 'O silêncio rende zoom constrangedor C-60.3; a Dataholle transforma sindicato em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('ec_61', 'IGREJA: CORTE VERTICAL C-61',
        'No quadra coberta da escola, um print ampliado liga {name} a igreja com seta vermelha, pastel pixelado e selo C-61. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o drone da imprensa ficou baixo demais e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE IGREJA', votes: 2, res: 'A nota entra no ar com carimbo Dataholle C-61.1; a crise de igreja baixa o volume, mas não some.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'COMPRAR CORTE SOBRE IGREJA', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-61.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'CORRER PELO FUNDO DO IGREJA', votes: -5, res: 'O silêncio rende zoom constrangedor C-61.3; a Dataholle transforma igreja em termômetro de vergonha.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_62', 'CONTEXTO: {rivalShort} NO TELÃO C-62',
        'No fila do posto de saúde, um mapa de calor torto liga {name} a contexto com seta vermelha, pastel pixelado e selo C-62. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a oposição abriu uma live paralela e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE CONTEXTO (INT > 3)', votes: 4, res: 'O corte vertical C-62.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de contexto.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR CARTAZ DE CONTEXTO', votes: 1, res: 'A promessa sobre contexto sobe no telão C-62.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE CONTEXTO', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-62.3; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_63', 'MANIFESTAÇÃO: COLETIVA NO CELULAR C-63',
        'No calçadão com caixa de som, uma enquete piscando liga {name} a manifestação com seta vermelha, pastel pixelado e selo C-63. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a plateia levantou cartazes de pastel e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE MANIFESTAÇÃO', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-63.1; ninguém entende tudo, mas parece comando.', scandal: 3 },
            { lbl: 'ASSUMIR O RUÍDO DE MANIFESTAÇÃO (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle C-63.2; a crise de manifestação baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FORÇAR MEME DE MANIFESTAÇÃO', votes: -2, res: '{rivalShort} ganha corte pronto no bloco C-63.3; o assunto manifestação vira munição de sticker.', opponentGain: { op_media: 2 } },
            { lbl: 'PUBLICAR EXTRATO DE MANIFESTAÇÃO', votes: 0, res: 'A nota entra no ar com carimbo Dataholle C-63.4; a crise de manifestação baixa o volume, mas não some.', scandal: -2, fund: 1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'manifestação' }),

    ev('ec_64', 'DEEPFAKE: CORTE VERTICAL C-64',
        'No sala de imprensa sem ar, um vídeo em 9:16 liga {name} a deepfake com seta vermelha, pastel pixelado e selo C-64. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o assessor perdeu a senha do perfil e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE DEEPFAKE (CAR > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-64.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'FORÇAR MEME DE DEEPFAKE', votes: -5, res: '{rivalShort} ganha corte pronto no bloco C-64.2; o assunto deepfake vira munição de sticker.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'DESVIAR DO MICROFONE DE DEEPFAKE', votes: -1, res: 'O silêncio rende zoom constrangedor C-64.3; a Dataholle transforma deepfake em termômetro de vergonha.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_65', 'WHATSAPP: {rivalShort} NO TELÃO C-65',
        'No comitê com banner torto, um áudio legendado liga {name} a whatsapp com seta vermelha, pastel pixelado e selo C-65. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a fila começou a vaiar e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'COMPRAR CORTE SOBRE WHATSAPP', votes: 4, res: 'O anúncio compra alguns segundos de respiro no feed C-65.1; a tesouraria reclama olhando o saldo.', scandal: 2, fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE WHATSAPP', votes: -2, res: 'O silêncio rende zoom constrangedor C-65.2; a Dataholle transforma whatsapp em termômetro de vergonha.' },
            { lbl: 'SEGURAR NOTA DE WHATSAPP', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-65.3; ninguém entende tudo, mas parece comando.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_66', 'TIKTOK: CORTE VERTICAL C-66',
        'No praça onde o drone caiu, um gráfico com seta vermelha liga {name} a TikTok com seta vermelha, pastel pixelado e selo C-66. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o vereador do fundo pediu aparte e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PROMETER TIKTOK EM DOBRO', votes: 5, res: 'A promessa sobre TikTok sobe no telão C-66.1; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 4, promises: 2 },
            { lbl: 'ABRIR A PLANILHA DE TIKTOK (INT > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-66.2; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], difficulty: 'hard', npc: 'crowd', topic: 'TikTok' }),

    ev('ec_67', 'PODCAST: {rivalShort} NO TELÃO C-67',
        'No van adesivada no sinal, um card da Dataholle liga {name} a podcast com seta vermelha, pastel pixelado e selo C-67. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o apresentador cortou a trilha e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'DOBRAR A APOSTA EM PODCAST (AMB > 2)', votes: 2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-67.1; a plateia gosta do duelo e esquece parte do tema.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'COMPRAR CORTE SOBRE PODCAST', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-67.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE PODCAST', votes: -3, res: 'O silêncio rende zoom constrangedor C-67.3; a Dataholle transforma podcast em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_68', 'ENQUETE: {rivalShort} NO TELÃO C-68',
        'No mercado popular em liquidação, um close de comentário liga {name} a enquete com seta vermelha, pastel pixelado e selo C-68. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o grupo da família já recebeu o link e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'BOTAR BOLINHA AO MICROFONE DE ENQUETE', votes: 3, res: 'Bolinha aparece no enquadramento C-68.1; metade da praça late junto e a outra metade filma.', setFlag: 'bolinha_meme' },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE ENQUETE', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-68.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR CARTAZ DE ENQUETE', votes: 2, res: 'A promessa sobre enquete sobe no telão C-68.3; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_69', 'INTELIGÊNCIA ARTIFICIAL: CORTE VERTICAL C-69',
        'No auditório do sindicato, uma planilha vazada liga {name} a inteligência artificial com seta vermelha, pastel pixelado e selo C-69. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o drone da imprensa ficou baixo demais e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ASSUMIR O RUÍDO DE INTELIGÊNCIA ARTIFICIAL (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle C-69.1; a crise de inteligência artificial baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'RENOMEAR A CRISE DE INTELIGÊNCIA ARTIFICIAL (MAN > 3)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-69.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'NOMEAR A REDAÇÃO DO CASO INTELIGÊNCIA ARTIFICIAL', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-69.3; ninguém entende tudo, mas parece comando.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', topic: 'inteligência artificial' }),

    ev('ec_70', '5G: {rivalShort} NO TELÃO C-70',
        'No pastelaria atrás do palco, um QR code suspeito liga {name} a 5g com seta vermelha, pastel pixelado e selo C-70. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a oposição abriu uma live paralela e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE 5G (INT > 3)', votes: 2, res: 'A promessa sobre 5g sobe no telão C-70.1; especialistas suspiram, mas a arquibancada salva o aplauso.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER 5G EM DOBRO', votes: 3, res: 'A promessa sobre 5g sobe no telão C-70.2; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 5, promises: 2 },
            { lbl: 'RENOMEAR A CRISE DE 5G (MAN > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-70.3; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 } },
            { lbl: 'MOSTRAR SÓ O RODAPÉ DE 5G', votes: -1, res: 'O silêncio rende zoom constrangedor C-70.4; a Dataholle transforma 5g em termômetro de vergonha.', requiresPromisesGte: 4, hidden: true },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_71', 'UBER: CORTE VERTICAL C-71',
        'No ponto de mototáxi, um print ampliado liga {name} a uber com seta vermelha, pastel pixelado e selo C-71. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque a plateia levantou cartazes de pastel e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE UBER', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-71.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'CONTAR CAUSO DE UBER (CAR > 3)', votes: 4, res: 'O corte vertical C-71.2 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de uber.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'DESVIAR DO MICROFONE DE UBER', votes: -3, res: 'O silêncio rende zoom constrangedor C-71.3; a Dataholle transforma uber em termômetro de vergonha.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_72', 'FOGUETE: COLETIVA NO CELULAR C-72',
        'No corredor do cartório, um mapa de calor torto liga {name} a foguete com seta vermelha, pastel pixelado e selo C-72. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o assessor perdeu a senha do perfil e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ASSINAR CARTAZ DE FOGUETE', votes: 2, res: 'A promessa sobre foguete sobe no telão C-72.1; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'DESVIAR DO MICROFONE DE FOGUETE', votes: -2, res: 'O silêncio rende zoom constrangedor C-72.2; a Dataholle transforma foguete em termômetro de vergonha.' },
            { lbl: 'ABRIR A PLANILHA DE FOGUETE (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-72.3; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('ec_73', 'TETO DE GASTOS: {rivalShort} NO TELÃO C-73',
        'No padaria com TV chiando, uma enquete piscando liga {name} a teto de gastos com seta vermelha, pastel pixelado e selo C-73. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a fila começou a vaiar e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE TETO DE GASTOS (CAR > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-73.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE TETO DE GASTOS', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-73.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 3, vsRival: true },
            { lbl: 'DESVIAR DO MICROFONE DE TETO DE GASTOS', votes: -3, res: 'O silêncio rende zoom constrangedor C-73.3; a Dataholle transforma teto de gastos em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_74', 'AUXÍLIO: CORTE VERTICAL C-74',
        'No terminal de ônibus lotado, um vídeo em 9:16 liga {name} a auxílio com seta vermelha, pastel pixelado e selo C-74. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o vereador do fundo pediu aparte e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'COMPRAR CORTE SOBRE AUXÍLIO', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-74.1; a tesouraria reclama olhando o saldo.', fund: -2 },
            { lbl: 'RENOMEAR A CRISE DE AUXÍLIO (MAN > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-74.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PUBLICAR EXTRATO DE AUXÍLIO', votes: -1, res: 'A nota entra no ar com carimbo Dataholle C-74.3; a crise de auxílio baixa o volume, mas não some.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_75', 'BOIADA: {rivalShort} NO TELÃO C-75',
        'No barbearia da esquina, um áudio legendado liga {name} a boiada com seta vermelha, pastel pixelado e selo C-75. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o apresentador cortou a trilha e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE BOIADA', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-75.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SEGURAR NOTA DE BOIADA', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-75.2; ninguém entende tudo, mas parece comando.' },
            { lbl: 'FORÇAR MEME DE BOIADA', votes: -4, res: '{rivalShort} ganha corte pronto no bloco C-75.3; o assunto boiada vira munição de sticker.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'boiada' }),

    ev('ec_76', 'CAPIVARA: CORTE VERTICAL C-76',
        'No feira livre de domingo, um gráfico com seta vermelha liga {name} a capivara com seta vermelha, pastel pixelado e selo C-76. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o grupo da família já recebeu o link e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE CAPIVARA (CAR > 2)', votes: 4, res: 'O corte vertical C-76.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de capivara.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'ASSUMIR O RUÍDO DE CAPIVARA (HON > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-76.2; ninguém entende tudo, mas parece comando.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DESVIAR DO MICROFONE DE CAPIVARA', votes: -2, res: 'O silêncio rende zoom constrangedor C-76.3; a Dataholle transforma capivara em termômetro de vergonha.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_77', 'METRÔ FANTASMA: CORTE VERTICAL C-77',
        'No estúdio apertado da rádio, um card da Dataholle liga {name} a metrô fantasma com seta vermelha, pastel pixelado e selo C-77. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o drone da imprensa ficou baixo demais e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'DOBRAR A APOSTA EM METRÔ FANTASMA (AMB > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-77.1; ninguém entende tudo, mas parece comando.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR CARTAZ DE METRÔ FANTASMA', votes: 2, res: 'A promessa sobre metrô fantasma sobe no telão C-77.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'COMPRAR CORTE SOBRE METRÔ FANTASMA', votes: 0, res: 'O anúncio compra alguns segundos de respiro no feed C-77.3; a tesouraria reclama olhando o saldo.', fund: -2 },
            { lbl: 'PUBLICAR EXTRATO DE METRÔ FANTASMA', votes: 0, res: 'A nota entra no ar com carimbo Dataholle C-77.4; a crise de metrô fantasma baixa o volume, mas não some.', scandal: -2, fund: 1 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], difficulty: 'hard', npc: 'crowd' }),

    ev('ec_78', 'PASTEL: {rivalShort} NO TELÃO C-78',
        'No escadaria da câmara municipal, um close de comentário liga {name} a pastel com seta vermelha, pastel pixelado e selo C-78. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a oposição abriu uma live paralela e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE PASTEL (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-78.1; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE PASTEL', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-78.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 5, vsRival: true },
            { lbl: 'CORRER PELO FUNDO DO PASTEL', votes: -4, res: 'O silêncio rende zoom constrangedor C-78.3; a Dataholle transforma pastel em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', topic: 'pastel' }),

    ev('ec_79', 'LIXEIRA AZ: CORTE VERTICAL C-79',
        'No quadra coberta da escola, uma planilha vazada liga {name} a lixeira az com seta vermelha, pastel pixelado e selo C-79. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a plateia levantou cartazes de pastel e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE LIXEIRA AZ', votes: 2, res: 'A nota entra no ar com carimbo Dataholle C-79.1; a crise de lixeira az baixa o volume, mas não some.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'COMPRAR CORTE SOBRE LIXEIRA AZ', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-79.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'CORRER PELO FUNDO DO LIXEIRA AZ', votes: -5, res: 'O silêncio rende zoom constrangedor C-79.3; a Dataholle transforma lixeira az em termômetro de vergonha.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_80', 'DATAHOLLE: {rivalShort} NO TELÃO C-80',
        'No fila do posto de saúde, um QR code suspeito liga {name} a dataholle com seta vermelha, pastel pixelado e selo C-80. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o assessor perdeu a senha do perfil e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'ABRIR A PLANILHA DE DATAHOLLE (INT > 3)', votes: 4, res: 'O corte vertical C-80.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de dataholle.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR CARTAZ DE DATAHOLLE', votes: 1, res: 'A promessa sobre dataholle sobe no telão C-80.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE DATAHOLLE', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-80.3; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('ec_81', 'BOLINHA: COLETIVA NO CELULAR C-81',
        'No calçadão com caixa de som, um print ampliado liga {name} a Bolinha com seta vermelha, pastel pixelado e selo C-81. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque a fila começou a vaiar e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PUXAR RODA DE BOLINHA', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-81.1; ninguém entende tudo, mas parece comando.', scandal: 3 },
            { lbl: 'ASSUMIR O RUÍDO DE BOLINHA (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle C-81.2; a crise de Bolinha baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FORÇAR MEME DE BOLINHA', votes: -2, res: '{rivalShort} ganha corte pronto no bloco C-81.3; o assunto Bolinha vira munição de sticker.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'Bolinha' }),

    ev('ec_82', 'CONTEXTO: CORTE VERTICAL C-82',
        'No sala de imprensa sem ar, um mapa de calor torto liga {name} a contexto com seta vermelha, pastel pixelado e selo C-82. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o vereador do fundo pediu aparte e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'CONTAR CAUSO DE CONTEXTO (CAR > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro C-82.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'FORÇAR MEME DE CONTEXTO', votes: -5, res: '{rivalShort} ganha corte pronto no bloco C-82.2; o assunto contexto vira munição de sticker.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'DESVIAR DO MICROFONE DE CONTEXTO', votes: -1, res: 'O silêncio rende zoom constrangedor C-82.3; a Dataholle transforma contexto em termômetro de vergonha.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_83', 'MEME SEM CONTE: CORTE VERTICAL C-83',
        'No comitê com banner torto, uma enquete piscando liga {name} a meme sem conte com seta vermelha, pastel pixelado e selo C-83. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o apresentador cortou a trilha e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'COMPRAR CORTE SOBRE MEME SEM CONTE', votes: 4, res: 'O anúncio compra alguns segundos de respiro no feed C-83.1; a tesouraria reclama olhando o saldo.', scandal: 2, fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE MEME SEM CONTE', votes: -2, res: 'O silêncio rende zoom constrangedor C-83.2; a Dataholle transforma meme sem conte em termômetro de vergonha.' },
            { lbl: 'SEGURAR NOTA DE MEME SEM CONTE', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro C-83.3; ninguém entende tudo, mas parece comando.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_84', 'COMIC SANS: CORTE VERTICAL C-84',
        'No praça onde o drone caiu, um vídeo em 9:16 liga {name} a Comic Sans com seta vermelha, pastel pixelado e selo C-84. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro o rival de plantão já cobra explicação. O assessor empurra o roteiro de bolso porque o grupo da família já recebeu o link e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'PROMETER COMIC SANS EM DOBRO', votes: 5, res: 'A promessa sobre Comic Sans sobe no telão C-84.1; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 4, promises: 2 },
            { lbl: 'ABRIR A PLANILHA DE COMIC SANS (INT > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro C-84.2; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('ec_85', 'ESTAGIÁRIO: {rivalShort} NO TELÃO C-85',
        'No van adesivada no sinal, um áudio legendado liga {name} a estagiário com seta vermelha, pastel pixelado e selo C-85. A repórter da Dataholle segura dois celulares: em um está a fala cortada, no outro {rivalShort} já cobra explicação. O assessor empurra o roteiro de bolso porque o drone da imprensa ficou baixo demais e a resposta precisa caber na tela do celular.',
        [
            { lbl: 'DOBRAR A APOSTA EM ESTAGIÁRIO (AMB > 2)', votes: 2, res: 'A alfinetada chega em {rivalShort} antes do intervalo C-85.1; a plateia gosta do duelo e esquece parte do tema.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'COMPRAR CORTE SOBRE ESTAGIÁRIO', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed C-85.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE ESTAGIÁRIO', votes: -3, res: 'O silêncio rende zoom constrangedor C-85.3; a Dataholle transforma estagiário em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

];
