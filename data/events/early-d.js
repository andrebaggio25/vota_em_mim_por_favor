import { ev } from './helpers.js';

export const EARLY_D_EVENTS = [
    ev('ed_1', 'HOSPITAIS: CORTE VERTICAL D-1',
        'Atrás do camarim improvisado no ginásio, um story tremido coloca hospitais no colo de {name} antes do café esfriar, marcado como D-1. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o chat exige resposta em caps lock e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE HOSPITAIS (CAR > 2)', votes: 4, res: 'O corte vertical D-1.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de hospitais.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CONFESSAR O RUÍDO DE HOSPITAIS (HON > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-1.2; ninguém entende tudo, mas parece comando.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DESVIAR DO MICROFONE DE HOSPITAIS', votes: -2, res: 'O silêncio rende zoom constrangedor D-1.3; a Dataholle transforma hospitais em termômetro de vergonha.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'hospitais' }),

    ev('ed_2', 'PIX: CORTE VERTICAL D-2',
        'Atrás do beco atrás do trio elétrico, uma notificação gigante coloca PIX no colo de {name} antes do café esfriar, marcado como D-2. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o coordenador aponta para o cronômetro e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SUBIR A APOSTA EM PIX (AMB > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-2.1; ninguém entende tudo, mas parece comando.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR CARTAZ DE PIX', votes: 2, res: 'A promessa sobre PIX sobe no telão D-2.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'IMPULSIONAR CORTE SOBRE PIX', votes: 0, res: 'O anúncio compra alguns segundos de respiro no feed D-2.3; a tesouraria reclama olhando o saldo.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'PIX' }),

    ev('ed_3', 'EMENDAS: {rivalShort} NO TELÃO D-3',
        'Atrás do coworking com café frio, um placar de live coloca emendas no colo de {name} antes do café esfriar, marcado como D-3. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a militância quer uma frase de camiseta e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE EMENDAS (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-3.1; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE EMENDAS', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-3.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 5, vsRival: true },
            { lbl: 'SAIR PELO FUNDO DO EMENDAS', votes: -4, res: 'O silêncio rende zoom constrangedor D-3.3; a Dataholle transforma emendas em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'emendas' }),

    ev('ed_4', 'AGROTÓXICO: CORTE VERTICAL D-4',
        'Atrás do laje onde a live pega sinal, um corte vertical coloca agrotóxico no colo de {name} antes do café esfriar, marcado como D-4. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque a câmera reserva já está no ar e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE AGROTÓXICO', votes: 2, res: 'A nota entra no ar com carimbo Dataholle D-4.1; a crise de agrotóxico baixa o volume, mas não some.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'IMPULSIONAR CORTE SOBRE AGROTÓXICO', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-4.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'SAIR PELO FUNDO DO AGROTÓXICO', votes: -5, res: 'O silêncio rende zoom constrangedor D-4.3; a Dataholle transforma agrotóxico em termômetro de vergonha.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('ed_5', 'PRIVATIZAÇÃO: {rivalShort} NO TELÃO D-5',
        'Atrás do hall do hotel barato, uma legenda automática coloca privatização no colo de {name} antes do café esfriar, marcado como D-5. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o segurança pergunta se é para correr e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE PRIVATIZAÇÃO (INT > 3)', votes: 4, res: 'O corte vertical D-5.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de privatização.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR CARTAZ DE PRIVATIZAÇÃO', votes: 1, res: 'A promessa sobre privatização sobe no telão D-5.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE PRIVATIZAÇÃO', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-5.3; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'privatização' }),

    ev('ed_6', 'APOSENTADORIA: CORTE VERTICAL D-6',
        'Atrás do saguão do shopping popular, um painel de memes coloca aposentadoria no colo de {name} antes do café esfriar, marcado como D-6. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o locutor promete reprise no intervalo e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE APOSENTADORIA', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-6.1; ninguém entende tudo, mas parece comando.', scandal: 3 },
            { lbl: 'CONFESSAR O RUÍDO DE APOSENTADORIA (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle D-6.2; a crise de aposentadoria baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SOLTAR MEME DE APOSENTADORIA', votes: -2, res: '{rivalShort} ganha corte pronto no bloco D-6.3; o assunto aposentadoria vira munição de sticker.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aposentadoria' }),

    ev('ed_7', 'COMBUSTÍVEL: COLETIVA NO CELULAR D-7',
        'Atrás do posto de gasolina sem preço, um ranking da Dataholle coloca combustível no colo de {name} antes do café esfriar, marcado como D-7. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a tela do celular está cheia de sirenes e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE COMBUSTÍVEL (CAR > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-7.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'SOLTAR MEME DE COMBUSTÍVEL', votes: -5, res: '{rivalShort} ganha corte pronto no bloco D-7.2; o assunto combustível vira munição de sticker.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'DESVIAR DO MICROFONE DE COMBUSTÍVEL', votes: -1, res: 'O silêncio rende zoom constrangedor D-7.3; a Dataholle transforma combustível em termômetro de vergonha.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'combustível' }),

    ev('ed_8', 'ALUGUEL: CORTE VERTICAL D-8',
        'Atrás do mesa dobrável da militância, um chat passando rápido coloca aluguel no colo de {name} antes do café esfriar, marcado como D-8. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o fiscal da praça ameaça desligar o som e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'IMPULSIONAR CORTE SOBRE ALUGUEL', votes: 4, res: 'O anúncio compra alguns segundos de respiro no feed D-8.1; a tesouraria reclama olhando o saldo.', scandal: 2, fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE ALUGUEL', votes: -2, res: 'O silêncio rende zoom constrangedor D-8.2; a Dataholle transforma aluguel em termômetro de vergonha.' },
            { lbl: 'SEGURAR NOTA DE ALUGUEL', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-8.3; ninguém entende tudo, mas parece comando.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aluguel' }),

    ev('ed_9', 'DENGUE: CORTE VERTICAL D-9',
        'Atrás do entrada do mercadão, uma foto granulada coloca dengue no colo de {name} antes do café esfriar, marcado como D-9. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o chat exige resposta em caps lock e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PROMETER DENGUE EM DOBRO', votes: 5, res: 'A promessa sobre dengue sobe no telão D-9.1; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 4, promises: 2 },
            { lbl: 'VIRAR A PLANILHA DE DENGUE (INT > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-9.2; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'dengue' }),

    ev('ed_10', 'ENCHENTE: {rivalShort} NO TELÃO D-10',
        'Atrás do sala de reunião com ring light, um alerta de fact-check coloca enchente no colo de {name} antes do café esfriar, marcado como D-10. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o coordenador aponta para o cronômetro e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SUBIR A APOSTA EM ENCHENTE (AMB > 2)', votes: 2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-10.1; a plateia gosta do duelo e esquece parte do tema.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'IMPULSIONAR CORTE SOBRE ENCHENTE', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-10.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE ENCHENTE', votes: -3, res: 'O silêncio rende zoom constrangedor D-10.3; a Dataholle transforma enchente em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'enchente' }),

    ev('ed_11', 'APLICATIVO: {rivalShort} NO TELÃO D-11',
        'Atrás do palanque molhado de garoa, um story tremido coloca aplicativo no colo de {name} antes do café esfriar, marcado como D-11. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a militância quer uma frase de camiseta e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'LEVAR BOLINHA AO MICROFONE DE APLICATIVO', votes: 3, res: 'Bolinha aparece no enquadramento D-11.1; metade da praça late junto e a outra metade filma.', setFlag: 'bolinha_meme' },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE APLICATIVO', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-11.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR CARTAZ DE APLICATIVO', votes: 2, res: 'A promessa sobre aplicativo sobe no telão D-11.3; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['economy'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aplicativo' }),

    ev('ed_12', 'INFLUENCER: CORTE VERTICAL D-12',
        'Atrás do ônibus de campanha parado, uma notificação gigante coloca influencer no colo de {name} antes do café esfriar, marcado como D-12. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque a câmera reserva já está no ar e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'CONFESSAR O RUÍDO DE INFLUENCER (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle D-12.1; a crise de influencer baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EMBALAR A CRISE DE INFLUENCER (MAN > 3)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-12.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'NOMEAR A REDAÇÃO DO CASO INFLUENCER', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-12.3; ninguém entende tudo, mas parece comando.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('ed_13', 'CPI: CORTE VERTICAL D-13',
        'Atrás do boteco com wi-fi aberto, um placar de live coloca CPI no colo de {name} antes do café esfriar, marcado como D-13. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o segurança pergunta se é para correr e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE CPI (INT > 3)', votes: 2, res: 'A promessa sobre CPI sobe no telão D-13.1; especialistas suspiram, mas a arquibancada salva o aplauso.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER CPI EM DOBRO', votes: 3, res: 'A promessa sobre CPI sobe no telão D-13.2; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 5, promises: 2 },
            { lbl: 'EMBALAR A CRISE DE CPI (MAN > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-13.3; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'CPI' }),

    ev('ed_14', 'URNA: COLETIVA NO CELULAR D-14',
        'Atrás do corredor da emissora local, um corte vertical coloca urna no colo de {name} antes do café esfriar, marcado como D-14. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o locutor promete reprise no intervalo e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE URNA', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-14.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SORRIR PARA O CORTE DE URNA (CAR > 3)', votes: 4, res: 'O corte vertical D-14.2 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de urna.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'DESVIAR DO MICROFONE DE URNA', votes: -3, res: 'O silêncio rende zoom constrangedor D-14.3; a Dataholle transforma urna em termômetro de vergonha.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'urna' }),

    ev('ed_15', 'CARTÓRIO: {rivalShort} NO TELÃO D-15',
        'Atrás do tenda azul na praça, uma legenda automática coloca cartório no colo de {name} antes do café esfriar, marcado como D-15. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a tela do celular está cheia de sirenes e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'ASSINAR CARTAZ DE CARTÓRIO', votes: 2, res: 'A promessa sobre cartório sobe no telão D-15.1; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'DESVIAR DO MICROFONE DE CARTÓRIO', votes: -2, res: 'O silêncio rende zoom constrangedor D-15.2; a Dataholle transforma cartório em termômetro de vergonha.' },
            { lbl: 'VIRAR A PLANILHA DE CARTÓRIO (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-15.3; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'cartório' }),

    ev('ed_16', 'SINDICATO: {rivalShort} NO TELÃO D-16',
        'Atrás do varanda da associação de bairro, um painel de memes coloca sindicato no colo de {name} antes do café esfriar, marcado como D-16. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o fiscal da praça ameaça desligar o som e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE SINDICATO (CAR > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-16.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE SINDICATO', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-16.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 3, vsRival: true },
            { lbl: 'DESVIAR DO MICROFONE DE SINDICATO', votes: -3, res: 'O silêncio rende zoom constrangedor D-16.3; a Dataholle transforma sindicato em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('ed_17', 'IGREJA: CORTE VERTICAL D-17',
        'Atrás do garagem cheia de santinho, um ranking da Dataholle coloca igreja no colo de {name} antes do café esfriar, marcado como D-17. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o chat exige resposta em caps lock e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'IMPULSIONAR CORTE SOBRE IGREJA', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-17.1; a tesouraria reclama olhando o saldo.', fund: -2 },
            { lbl: 'EMBALAR A CRISE DE IGREJA (MAN > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-17.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PUBLICAR EXTRATO DE IGREJA', votes: -1, res: 'A nota entra no ar com carimbo Dataholle D-17.3; a crise de igreja baixa o volume, mas não some.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'igreja' }),

    ev('ed_18', 'TORCIDA: CORTE VERTICAL D-18',
        'Atrás do banca de jornal fechando, um chat passando rápido coloca torcida no colo de {name} antes do café esfriar, marcado como D-18. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o coordenador aponta para o cronômetro e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE TORCIDA', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-18.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SEGURAR NOTA DE TORCIDA', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-18.2; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SOLTAR MEME DE TORCIDA', votes: -4, res: '{rivalShort} ganha corte pronto no bloco D-18.3; o assunto torcida vira munição de sticker.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'torcida' }),

    ev('ed_19', 'MANIFESTAÇÃO: CORTE VERTICAL D-19',
        'Atrás do camarim improvisado no ginásio, uma foto granulada coloca manifestação no colo de {name} antes do café esfriar, marcado como D-19. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a militância quer uma frase de camiseta e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE MANIFESTAÇÃO (CAR > 2)', votes: 4, res: 'O corte vertical D-19.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de manifestação.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CONFESSAR O RUÍDO DE MANIFESTAÇÃO (HON > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-19.2; ninguém entende tudo, mas parece comando.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DESVIAR DO MICROFONE DE MANIFESTAÇÃO', votes: -2, res: 'O silêncio rende zoom constrangedor D-19.3; a Dataholle transforma manifestação em termômetro de vergonha.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'manifestação' }),

    ev('ed_20', 'DEEPFAKE: {rivalShort} NO TELÃO D-20',
        'Atrás do beco atrás do trio elétrico, um alerta de fact-check coloca deepfake no colo de {name} antes do café esfriar, marcado como D-20. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a câmera reserva já está no ar e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SUBIR A APOSTA EM DEEPFAKE (AMB > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-20.1; ninguém entende tudo, mas parece comando.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR CARTAZ DE DEEPFAKE', votes: 2, res: 'A promessa sobre deepfake sobe no telão D-20.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'IMPULSIONAR CORTE SOBRE DEEPFAKE', votes: 0, res: 'O anúncio compra alguns segundos de respiro no feed D-20.3; a tesouraria reclama olhando o saldo.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'deepfake' }),

    ev('ed_21', 'WHATSAPP: COLETIVA NO CELULAR D-21',
        'Atrás do coworking com café frio, um story tremido coloca WhatsApp no colo de {name} antes do café esfriar, marcado como D-21. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o segurança pergunta se é para correr e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE WHATSAPP (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-21.1; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE WHATSAPP', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-21.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 5, vsRival: true },
            { lbl: 'SAIR PELO FUNDO DO WHATSAPP', votes: -4, res: 'O silêncio rende zoom constrangedor D-21.3; a Dataholle transforma WhatsApp em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'WhatsApp' }),

    ev('ed_22', 'TIKTOK: CORTE VERTICAL D-22',
        'Atrás do laje onde a live pega sinal, uma notificação gigante coloca TikTok no colo de {name} antes do café esfriar, marcado como D-22. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o locutor promete reprise no intervalo e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE TIKTOK', votes: 2, res: 'A nota entra no ar com carimbo Dataholle D-22.1; a crise de TikTok baixa o volume, mas não some.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'IMPULSIONAR CORTE SOBRE TIKTOK', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-22.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'SAIR PELO FUNDO DO TIKTOK', votes: -5, res: 'O silêncio rende zoom constrangedor D-22.3; a Dataholle transforma TikTok em termômetro de vergonha.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'TikTok' }),

    ev('ed_23', 'PODCAST: {rivalShort} NO TELÃO D-23',
        'Atrás do hall do hotel barato, um placar de live coloca podcast no colo de {name} antes do café esfriar, marcado como D-23. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a tela do celular está cheia de sirenes e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE PODCAST (INT > 3)', votes: 4, res: 'O corte vertical D-23.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de podcast.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR CARTAZ DE PODCAST', votes: 1, res: 'A promessa sobre podcast sobe no telão D-23.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE PODCAST', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-23.3; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'podcast' }),

    ev('ed_24', 'ENQUETE: CORTE VERTICAL D-24',
        'Atrás do saguão do shopping popular, um corte vertical coloca enquete no colo de {name} antes do café esfriar, marcado como D-24. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o fiscal da praça ameaça desligar o som e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE ENQUETE', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-24.1; ninguém entende tudo, mas parece comando.', scandal: 3 },
            { lbl: 'CONFESSAR O RUÍDO DE ENQUETE (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle D-24.2; a crise de enquete baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SOLTAR MEME DE ENQUETE', votes: -2, res: '{rivalShort} ganha corte pronto no bloco D-24.3; o assunto enquete vira munição de sticker.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('ed_25', 'INTELIGÊNCIA ARTIFICIAL: {rivalShort} NO TELÃO D-25',
        'Atrás do posto de gasolina sem preço, uma legenda automática coloca inteligência artificial no colo de {name} antes do café esfriar, marcado como D-25. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o chat exige resposta em caps lock e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE INTELIGÊNCIA ARTIFICIAL (CAR > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-25.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'SOLTAR MEME DE INTELIGÊNCIA ARTIFICIAL', votes: -5, res: '{rivalShort} ganha corte pronto no bloco D-25.2; o assunto inteligência artificial vira munição de sticker.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'DESVIAR DO MICROFONE DE INTELIGÊNCIA ARTIFICIAL', votes: -1, res: 'O silêncio rende zoom constrangedor D-25.3; a Dataholle transforma inteligência artificial em termômetro de vergonha.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'inteligência artificial' }),

    ev('ed_26', '5G: CORTE VERTICAL D-26',
        'Atrás do mesa dobrável da militância, um painel de memes coloca 5G no colo de {name} antes do café esfriar, marcado como D-26. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o coordenador aponta para o cronômetro e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'IMPULSIONAR CORTE SOBRE 5G', votes: 4, res: 'O anúncio compra alguns segundos de respiro no feed D-26.1; a tesouraria reclama olhando o saldo.', scandal: 2, fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE 5G', votes: -2, res: 'O silêncio rende zoom constrangedor D-26.2; a Dataholle transforma 5G em termômetro de vergonha.' },
            { lbl: 'SEGURAR NOTA DE 5G', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-26.3; ninguém entende tudo, mas parece comando.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: '5G' }),

    ev('ed_27', 'UBER: CORTE VERTICAL D-27',
        'Atrás do entrada do mercadão, um ranking da Dataholle coloca Uber no colo de {name} antes do café esfriar, marcado como D-27. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a militância quer uma frase de camiseta e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PROMETER UBER EM DOBRO', votes: 5, res: 'A promessa sobre Uber sobe no telão D-27.1; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 4, promises: 2 },
            { lbl: 'VIRAR A PLANILHA DE UBER (INT > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-27.2; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Uber' }),

    ev('ed_28', 'FOGUETE: COLETIVA NO CELULAR D-28',
        'Atrás do sala de reunião com ring light, um chat passando rápido coloca foguete no colo de {name} antes do café esfriar, marcado como D-28. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a câmera reserva já está no ar e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SUBIR A APOSTA EM FOGUETE (AMB > 2)', votes: 2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-28.1; a plateia gosta do duelo e esquece parte do tema.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'IMPULSIONAR CORTE SOBRE FOGUETE', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-28.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE FOGUETE', votes: -3, res: 'O silêncio rende zoom constrangedor D-28.3; a Dataholle transforma foguete em termômetro de vergonha.' },
            { lbl: 'EMBALAR A CRISE DE FOGUETE (MAN > 3)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-28.4; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 6 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('ed_29', 'TETO DE GASTOS: {rivalShort} NO TELÃO D-29',
        'Atrás do palanque molhado de garoa, uma foto granulada coloca teto de gastos no colo de {name} antes do café esfriar, marcado como D-29. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o segurança pergunta se é para correr e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'LEVAR BOLINHA AO MICROFONE DE TETO DE GASTOS', votes: 3, res: 'Bolinha aparece no enquadramento D-29.1; metade da praça late junto e a outra metade filma.', setFlag: 'bolinha_meme' },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE TETO DE GASTOS', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-29.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR CARTAZ DE TETO DE GASTOS', votes: 2, res: 'A promessa sobre teto de gastos sobe no telão D-29.3; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'teto de gastos' }),

    ev('ed_30', 'AUXÍLIO: {rivalShort} NO TELÃO D-30',
        'Atrás do ônibus de campanha parado, um alerta de fact-check coloca auxílio no colo de {name} antes do café esfriar, marcado como D-30. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o locutor promete reprise no intervalo e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'CONFESSAR O RUÍDO DE AUXÍLIO (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle D-30.1; a crise de auxílio baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EMBALAR A CRISE DE AUXÍLIO (MAN > 3)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-30.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'NOMEAR A REDAÇÃO DO CASO AUXÍLIO', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-30.3; ninguém entende tudo, mas parece comando.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'auxílio' }),

    ev('ed_31', 'BOIADA: CORTE VERTICAL D-31',
        'Atrás do boteco com wi-fi aberto, um story tremido coloca boiada no colo de {name} antes do café esfriar, marcado como D-31. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a tela do celular está cheia de sirenes e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE BOIADA (INT > 3)', votes: 2, res: 'A promessa sobre boiada sobe no telão D-31.1; especialistas suspiram, mas a arquibancada salva o aplauso.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER BOIADA EM DOBRO', votes: 3, res: 'A promessa sobre boiada sobe no telão D-31.2; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 5, promises: 2 },
            { lbl: 'EMBALAR A CRISE DE BOIADA (MAN > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-31.3; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'boiada' }),

    ev('ed_32', 'CAPIVARA: CORTE VERTICAL D-32',
        'Atrás do corredor da emissora local, uma notificação gigante coloca capivara no colo de {name} antes do café esfriar, marcado como D-32. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o fiscal da praça ameaça desligar o som e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE CAPIVARA', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-32.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SORRIR PARA O CORTE DE CAPIVARA (CAR > 3)', votes: 4, res: 'O corte vertical D-32.2 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de capivara.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'DESVIAR DO MICROFONE DE CAPIVARA', votes: -3, res: 'O silêncio rende zoom constrangedor D-32.3; a Dataholle transforma capivara em termômetro de vergonha.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'capivara' }),

    ev('ed_33', 'METRÔ FANTASMA: CORTE VERTICAL D-33',
        'Atrás do tenda azul na praça, um placar de live coloca metrô fantasma no colo de {name} antes do café esfriar, marcado como D-33. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o chat exige resposta em caps lock e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'ASSINAR CARTAZ DE METRÔ FANTASMA', votes: 2, res: 'A promessa sobre metrô fantasma sobe no telão D-33.1; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'DESVIAR DO MICROFONE DE METRÔ FANTASMA', votes: -2, res: 'O silêncio rende zoom constrangedor D-33.2; a Dataholle transforma metrô fantasma em termômetro de vergonha.' },
            { lbl: 'VIRAR A PLANILHA DE METRÔ FANTASMA (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-33.3; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['promise'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'metrô fantasma' }),

    ev('ed_34', 'PASTEL: {rivalShort} NO TELÃO D-34',
        'Atrás do varanda da associação de bairro, um corte vertical coloca pastel no colo de {name} antes do café esfriar, marcado como D-34. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o coordenador aponta para o cronômetro e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE PASTEL (CAR > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-34.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE PASTEL', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-34.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 3, vsRival: true },
            { lbl: 'DESVIAR DO MICROFONE DE PASTEL', votes: -3, res: 'O silêncio rende zoom constrangedor D-34.3; a Dataholle transforma pastel em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'pastel' }),

    ev('ed_35', 'LIXEIRA AZUL: {rivalShort} NO TELÃO D-35',
        'Atrás do garagem cheia de santinho, uma legenda automática coloca lixeira azul no colo de {name} antes do café esfriar, marcado como D-35. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a militância quer uma frase de camiseta e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'IMPULSIONAR CORTE SOBRE LIXEIRA AZUL', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-35.1; a tesouraria reclama olhando o saldo.', fund: -2 },
            { lbl: 'EMBALAR A CRISE DE LIXEIRA AZUL (MAN > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-35.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PUBLICAR EXTRATO DE LIXEIRA AZUL', votes: -1, res: 'A nota entra no ar com carimbo Dataholle D-35.3; a crise de lixeira azul baixa o volume, mas não some.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'lixeira azul' }),

    ev('ed_36', 'DATAHOLLE: CORTE VERTICAL D-36',
        'Atrás do banca de jornal fechando, um painel de memes coloca Dataholle no colo de {name} antes do café esfriar, marcado como D-36. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a câmera reserva já está no ar e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE DATAHOLLE', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-36.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SEGURAR NOTA DE DATAHOLLE', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-36.2; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SOLTAR MEME DE DATAHOLLE', votes: -4, res: '{rivalShort} ganha corte pronto no bloco D-36.3; o assunto Dataholle vira munição de sticker.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('ed_37', 'BOLINHA: CORTE VERTICAL D-37',
        'Atrás do camarim improvisado no ginásio, um ranking da Dataholle coloca Bolinha no colo de {name} antes do café esfriar, marcado como D-37. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o segurança pergunta se é para correr e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE BOLINHA (CAR > 2)', votes: 4, res: 'O corte vertical D-37.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de Bolinha.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CONFESSAR O RUÍDO DE BOLINHA (HON > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-37.2; ninguém entende tudo, mas parece comando.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DESVIAR DO MICROFONE DE BOLINHA', votes: -2, res: 'O silêncio rende zoom constrangedor D-37.3; a Dataholle transforma Bolinha em termômetro de vergonha.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Bolinha' }),

    ev('ed_38', 'GERADOR ELÉTRICO: CORTE VERTICAL D-38',
        'Atrás do beco atrás do trio elétrico, um chat passando rápido coloca gerador elétrico no colo de {name} antes do café esfriar, marcado como D-38. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o locutor promete reprise no intervalo e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SUBIR A APOSTA EM GERADOR ELÉTRICO (AMB > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-38.1; ninguém entende tudo, mas parece comando.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR CARTAZ DE GERADOR ELÉTRICO', votes: 2, res: 'A promessa sobre gerador elétrico sobe no telão D-38.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'IMPULSIONAR CORTE SOBRE GERADOR ELÉTRICO', votes: 0, res: 'O anúncio compra alguns segundos de respiro no feed D-38.3; a tesouraria reclama olhando o saldo.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'gerador elétrico' }),

    ev('ed_39', 'MEME SEM CONTEXTO: {rivalShort} NO TELÃO D-39',
        'Atrás do coworking com café frio, uma foto granulada coloca meme sem contexto no colo de {name} antes do café esfriar, marcado como D-39. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a tela do celular está cheia de sirenes e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE MEME SEM CONTEXTO (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-39.1; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE MEME SEM CONTEXTO', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-39.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 5, vsRival: true },
            { lbl: 'SAIR PELO FUNDO DO MEME SEM CONTEXTO', votes: -4, res: 'O silêncio rende zoom constrangedor D-39.3; a Dataholle transforma meme sem contexto em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'meme sem contexto' }),

    ev('ed_40', 'COMIC SANS: {rivalShort} NO TELÃO D-40',
        'Atrás do laje onde a live pega sinal, um alerta de fact-check coloca Comic Sans no colo de {name} antes do café esfriar, marcado como D-40. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o fiscal da praça ameaça desligar o som e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE COMIC SANS', votes: 2, res: 'A nota entra no ar com carimbo Dataholle D-40.1; a crise de Comic Sans baixa o volume, mas não some.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'IMPULSIONAR CORTE SOBRE COMIC SANS', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-40.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'SAIR PELO FUNDO DO COMIC SANS', votes: -5, res: 'O silêncio rende zoom constrangedor D-40.3; a Dataholle transforma Comic Sans em termômetro de vergonha.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('ed_41', 'ESTAGIÁRIO: {rivalShort} NO TELÃO D-41',
        'Atrás do hall do hotel barato, um story tremido coloca estagiário no colo de {name} antes do café esfriar, marcado como D-41. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o chat exige resposta em caps lock e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE ESTAGIÁRIO (INT > 3)', votes: 4, res: 'O corte vertical D-41.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de estagiário.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR CARTAZ DE ESTAGIÁRIO', votes: 1, res: 'A promessa sobre estagiário sobe no telão D-41.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE ESTAGIÁRIO', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-41.3; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'estagiário' }),

    ev('ed_42', 'SANEAMENTO: COLETIVA NO CELULAR D-42',
        'Atrás do saguão do shopping popular, uma notificação gigante coloca saneamento no colo de {name} antes do café esfriar, marcado como D-42. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o coordenador aponta para o cronômetro e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE SANEAMENTO', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-42.1; ninguém entende tudo, mas parece comando.', scandal: 3 },
            { lbl: 'CONFESSAR O RUÍDO DE SANEAMENTO (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle D-42.2; a crise de saneamento baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SOLTAR MEME DE SANEAMENTO', votes: -2, res: '{rivalShort} ganha corte pronto no bloco D-42.3; o assunto saneamento vira munição de sticker.', opponentGain: { op_media: 2 } },
            { lbl: 'PUBLICAR EXTRATO DE SANEAMENTO', votes: 0, res: 'A nota entra no ar com carimbo Dataholle D-42.4; a crise de saneamento baixa o volume, mas não some.', scandal: -2, fund: 1 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'saneamento' }),

    ev('ed_43', 'EDUCAÇÃO: CORTE VERTICAL D-43',
        'Atrás do posto de gasolina sem preço, um placar de live coloca educação no colo de {name} antes do café esfriar, marcado como D-43. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a militância quer uma frase de camiseta e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE EDUCAÇÃO (CAR > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-43.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'SOLTAR MEME DE EDUCAÇÃO', votes: -5, res: '{rivalShort} ganha corte pronto no bloco D-43.2; o assunto educação vira munição de sticker.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'DESVIAR DO MICROFONE DE EDUCAÇÃO', votes: -1, res: 'O silêncio rende zoom constrangedor D-43.3; a Dataholle transforma educação em termômetro de vergonha.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'educação' }),

    ev('ed_44', 'ÔNIBUS: CORTE VERTICAL D-44',
        'Atrás do mesa dobrável da militância, um corte vertical coloca ônibus no colo de {name} antes do café esfriar, marcado como D-44. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque a câmera reserva já está no ar e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'IMPULSIONAR CORTE SOBRE ÔNIBUS', votes: 4, res: 'O anúncio compra alguns segundos de respiro no feed D-44.1; a tesouraria reclama olhando o saldo.', scandal: 2, fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE ÔNIBUS', votes: -2, res: 'O silêncio rende zoom constrangedor D-44.2; a Dataholle transforma ônibus em termômetro de vergonha.' },
            { lbl: 'SEGURAR NOTA DE ÔNIBUS', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-44.3; ninguém entende tudo, mas parece comando.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['scandal'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'ônibus' }),

    ev('ed_45', 'HOSPITAIS: {rivalShort} NO TELÃO D-45',
        'Atrás do entrada do mercadão, uma legenda automática coloca hospitais no colo de {name} antes do café esfriar, marcado como D-45. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o segurança pergunta se é para correr e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PROMETER HOSPITAIS EM DOBRO', votes: 5, res: 'A promessa sobre hospitais sobe no telão D-45.1; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 4, promises: 2 },
            { lbl: 'VIRAR A PLANILHA DE HOSPITAIS (INT > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-45.2; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'hospitais' }),

    ev('ed_46', 'PIX: {rivalShort} NO TELÃO D-46',
        'Atrás do sala de reunião com ring light, um painel de memes coloca PIX no colo de {name} antes do café esfriar, marcado como D-46. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o locutor promete reprise no intervalo e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SUBIR A APOSTA EM PIX (AMB > 2)', votes: 2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-46.1; a plateia gosta do duelo e esquece parte do tema.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'IMPULSIONAR CORTE SOBRE PIX', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-46.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE PIX', votes: -3, res: 'O silêncio rende zoom constrangedor D-46.3; a Dataholle transforma PIX em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'PIX' }),

    ev('ed_47', 'EMENDAS: {rivalShort} NO TELÃO D-47',
        'Atrás do palanque molhado de garoa, um ranking da Dataholle coloca emendas no colo de {name} antes do café esfriar, marcado como D-47. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a tela do celular está cheia de sirenes e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'LEVAR BOLINHA AO MICROFONE DE EMENDAS', votes: 3, res: 'Bolinha aparece no enquadramento D-47.1; metade da praça late junto e a outra metade filma.', setFlag: 'bolinha_meme' },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE EMENDAS', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-47.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR CARTAZ DE EMENDAS', votes: 2, res: 'A promessa sobre emendas sobe no telão D-47.3; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'emendas' }),

    ev('ed_48', 'AGROTÓXICO: CORTE VERTICAL D-48',
        'Atrás do ônibus de campanha parado, um chat passando rápido coloca agrotóxico no colo de {name} antes do café esfriar, marcado como D-48. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o fiscal da praça ameaça desligar o som e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'CONFESSAR O RUÍDO DE AGROTÓXICO (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle D-48.1; a crise de agrotóxico baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EMBALAR A CRISE DE AGROTÓXICO (MAN > 3)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-48.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'NOMEAR A REDAÇÃO DO CASO AGROTÓXICO', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-48.3; ninguém entende tudo, mas parece comando.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('ed_49', 'PRIVATIZAÇÃO: COLETIVA NO CELULAR D-49',
        'Atrás do boteco com wi-fi aberto, uma foto granulada coloca privatização no colo de {name} antes do café esfriar, marcado como D-49. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o chat exige resposta em caps lock e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE PRIVATIZAÇÃO (INT > 3)', votes: 2, res: 'A promessa sobre privatização sobe no telão D-49.1; especialistas suspiram, mas a arquibancada salva o aplauso.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER PRIVATIZAÇÃO EM DOBRO', votes: 3, res: 'A promessa sobre privatização sobe no telão D-49.2; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 5, promises: 2 },
            { lbl: 'EMBALAR A CRISE DE PRIVATIZAÇÃO (MAN > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-49.3; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 } },
            { lbl: 'MOSTRAR SÓ O RODAPÉ DE PRIVATIZAÇÃO', votes: -1, res: 'O silêncio rende zoom constrangedor D-49.4; a Dataholle transforma privatização em termômetro de vergonha.', requiresPromisesGte: 4, hidden: true },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'privatização' }),

    ev('ed_50', 'APOSENTADORIA: {rivalShort} NO TELÃO D-50',
        'Atrás do corredor da emissora local, um alerta de fact-check coloca aposentadoria no colo de {name} antes do café esfriar, marcado como D-50. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o coordenador aponta para o cronômetro e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE APOSENTADORIA', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-50.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SORRIR PARA O CORTE DE APOSENTADORIA (CAR > 3)', votes: 4, res: 'O corte vertical D-50.2 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de aposentadoria.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'DESVIAR DO MICROFONE DE APOSENTADORIA', votes: -3, res: 'O silêncio rende zoom constrangedor D-50.3; a Dataholle transforma aposentadoria em termômetro de vergonha.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'aposentadoria' }),

    ev('ed_51', 'COMBUSTÍVEL: CORTE VERTICAL D-51',
        'Atrás do tenda azul na praça, um story tremido coloca combustível no colo de {name} antes do café esfriar, marcado como D-51. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a militância quer uma frase de camiseta e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'ASSINAR CARTAZ DE COMBUSTÍVEL', votes: 2, res: 'A promessa sobre combustível sobe no telão D-51.1; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'DESVIAR DO MICROFONE DE COMBUSTÍVEL', votes: -2, res: 'O silêncio rende zoom constrangedor D-51.2; a Dataholle transforma combustível em termômetro de vergonha.' },
            { lbl: 'VIRAR A PLANILHA DE COMBUSTÍVEL (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-51.3; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'combustível' }),

    ev('ed_52', 'ALUGUEL: {rivalShort} NO TELÃO D-52',
        'Atrás do varanda da associação de bairro, uma notificação gigante coloca aluguel no colo de {name} antes do café esfriar, marcado como D-52. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a câmera reserva já está no ar e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE ALUGUEL (CAR > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-52.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE ALUGUEL', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-52.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 3, vsRival: true },
            { lbl: 'DESVIAR DO MICROFONE DE ALUGUEL', votes: -3, res: 'O silêncio rende zoom constrangedor D-52.3; a Dataholle transforma aluguel em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aluguel' }),

    ev('ed_53', 'DENGUE: CORTE VERTICAL D-53',
        'Atrás do garagem cheia de santinho, um placar de live coloca dengue no colo de {name} antes do café esfriar, marcado como D-53. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o segurança pergunta se é para correr e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'IMPULSIONAR CORTE SOBRE DENGUE', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-53.1; a tesouraria reclama olhando o saldo.', fund: -2 },
            { lbl: 'EMBALAR A CRISE DE DENGUE (MAN > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-53.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PUBLICAR EXTRATO DE DENGUE', votes: -1, res: 'A nota entra no ar com carimbo Dataholle D-53.3; a crise de dengue baixa o volume, mas não some.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'dengue' }),

    ev('ed_54', 'ENCHENTE: CORTE VERTICAL D-54',
        'Atrás do banca de jornal fechando, um corte vertical coloca enchente no colo de {name} antes do café esfriar, marcado como D-54. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o locutor promete reprise no intervalo e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE ENCHENTE', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-54.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SEGURAR NOTA DE ENCHENTE', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-54.2; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SOLTAR MEME DE ENCHENTE', votes: -4, res: '{rivalShort} ganha corte pronto no bloco D-54.3; o assunto enchente vira munição de sticker.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enchente' }),

    ev('ed_55', 'APLICATIVO: {rivalShort} NO TELÃO D-55',
        'Atrás do camarim improvisado no ginásio, uma legenda automática coloca aplicativo no colo de {name} antes do café esfriar, marcado como D-55. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a tela do celular está cheia de sirenes e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE APLICATIVO (CAR > 2)', votes: 4, res: 'O corte vertical D-55.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de aplicativo.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CONFESSAR O RUÍDO DE APLICATIVO (HON > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-55.2; ninguém entende tudo, mas parece comando.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DESVIAR DO MICROFONE DE APLICATIVO', votes: -2, res: 'O silêncio rende zoom constrangedor D-55.3; a Dataholle transforma aplicativo em termômetro de vergonha.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'aplicativo' }),

    ev('ed_56', 'INFLUENCER: COLETIVA NO CELULAR D-56',
        'Atrás do beco atrás do trio elétrico, um painel de memes coloca influencer no colo de {name} antes do café esfriar, marcado como D-56. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o fiscal da praça ameaça desligar o som e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SUBIR A APOSTA EM INFLUENCER (AMB > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-56.1; ninguém entende tudo, mas parece comando.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR CARTAZ DE INFLUENCER', votes: 2, res: 'A promessa sobre influencer sobe no telão D-56.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'IMPULSIONAR CORTE SOBRE INFLUENCER', votes: 0, res: 'O anúncio compra alguns segundos de respiro no feed D-56.3; a tesouraria reclama olhando o saldo.', fund: -2 },
            { lbl: 'PUBLICAR EXTRATO DE INFLUENCER', votes: 0, res: 'A nota entra no ar com carimbo Dataholle D-56.4; a crise de influencer baixa o volume, mas não some.', scandal: -2, fund: 1 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('ed_57', 'CPI: {rivalShort} NO TELÃO D-57',
        'Atrás do coworking com café frio, um ranking da Dataholle coloca CPI no colo de {name} antes do café esfriar, marcado como D-57. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o chat exige resposta em caps lock e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE CPI (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-57.1; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE CPI', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-57.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 5, vsRival: true },
            { lbl: 'SAIR PELO FUNDO DO CPI', votes: -4, res: 'O silêncio rende zoom constrangedor D-57.3; a Dataholle transforma CPI em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'CPI' }),

    ev('ed_58', 'URNA: CORTE VERTICAL D-58',
        'Atrás do laje onde a live pega sinal, um chat passando rápido coloca urna no colo de {name} antes do café esfriar, marcado como D-58. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o coordenador aponta para o cronômetro e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE URNA', votes: 2, res: 'A nota entra no ar com carimbo Dataholle D-58.1; a crise de urna baixa o volume, mas não some.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'IMPULSIONAR CORTE SOBRE URNA', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-58.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'SAIR PELO FUNDO DO URNA', votes: -5, res: 'O silêncio rende zoom constrangedor D-58.3; a Dataholle transforma urna em termômetro de vergonha.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'urna' }),

    ev('ed_59', 'CARTÓRIO: {rivalShort} NO TELÃO D-59',
        'Atrás do hall do hotel barato, uma foto granulada coloca cartório no colo de {name} antes do café esfriar, marcado como D-59. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a militância quer uma frase de camiseta e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE CARTÓRIO (INT > 3)', votes: 4, res: 'O corte vertical D-59.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de cartório.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR CARTAZ DE CARTÓRIO', votes: 1, res: 'A promessa sobre cartório sobe no telão D-59.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE CARTÓRIO', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-59.3; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'cartório' }),

    ev('ed_60', 'SINDICATO: {rivalShort} NO TELÃO D-60',
        'Atrás do saguão do shopping popular, um alerta de fact-check coloca sindicato no colo de {name} antes do café esfriar, marcado como D-60. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a câmera reserva já está no ar e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE SINDICATO', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-60.1; ninguém entende tudo, mas parece comando.', scandal: 3 },
            { lbl: 'CONFESSAR O RUÍDO DE SINDICATO (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle D-60.2; a crise de sindicato baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SOLTAR MEME DE SINDICATO', votes: -2, res: '{rivalShort} ganha corte pronto no bloco D-60.3; o assunto sindicato vira munição de sticker.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('ed_61', 'IGREJA: CORTE VERTICAL D-61',
        'Atrás do posto de gasolina sem preço, um story tremido coloca igreja no colo de {name} antes do café esfriar, marcado como D-61. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o segurança pergunta se é para correr e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE IGREJA (CAR > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-61.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'SOLTAR MEME DE IGREJA', votes: -5, res: '{rivalShort} ganha corte pronto no bloco D-61.2; o assunto igreja vira munição de sticker.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'DESVIAR DO MICROFONE DE IGREJA', votes: -1, res: 'O silêncio rende zoom constrangedor D-61.3; a Dataholle transforma igreja em termômetro de vergonha.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'igreja' }),

    ev('ed_62', 'TORCIDA: CORTE VERTICAL D-62',
        'Atrás do mesa dobrável da militância, uma notificação gigante coloca torcida no colo de {name} antes do café esfriar, marcado como D-62. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o locutor promete reprise no intervalo e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'IMPULSIONAR CORTE SOBRE TORCIDA', votes: 4, res: 'O anúncio compra alguns segundos de respiro no feed D-62.1; a tesouraria reclama olhando o saldo.', scandal: 2, fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE TORCIDA', votes: -2, res: 'O silêncio rende zoom constrangedor D-62.2; a Dataholle transforma torcida em termômetro de vergonha.' },
            { lbl: 'SEGURAR NOTA DE TORCIDA', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-62.3; ninguém entende tudo, mas parece comando.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'torcida' }),

    ev('ed_63', 'MANIFESTAÇÃO: COLETIVA NO CELULAR D-63',
        'Atrás do entrada do mercadão, um placar de live coloca manifestação no colo de {name} antes do café esfriar, marcado como D-63. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque a tela do celular está cheia de sirenes e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PROMETER MANIFESTAÇÃO EM DOBRO', votes: 5, res: 'A promessa sobre manifestação sobe no telão D-63.1; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 4, promises: 2 },
            { lbl: 'VIRAR A PLANILHA DE MANIFESTAÇÃO (INT > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-63.2; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'manifestação' }),

    ev('ed_64', 'DEEPFAKE: {rivalShort} NO TELÃO D-64',
        'Atrás do sala de reunião com ring light, um corte vertical coloca deepfake no colo de {name} antes do café esfriar, marcado como D-64. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o fiscal da praça ameaça desligar o som e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SUBIR A APOSTA EM DEEPFAKE (AMB > 2)', votes: 2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-64.1; a plateia gosta do duelo e esquece parte do tema.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'IMPULSIONAR CORTE SOBRE DEEPFAKE', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-64.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE DEEPFAKE', votes: -3, res: 'O silêncio rende zoom constrangedor D-64.3; a Dataholle transforma deepfake em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'deepfake' }),

    ev('ed_65', 'WHATSAPP: {rivalShort} NO TELÃO D-65',
        'Atrás do palanque molhado de garoa, uma legenda automática coloca WhatsApp no colo de {name} antes do café esfriar, marcado como D-65. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o chat exige resposta em caps lock e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'LEVAR BOLINHA AO MICROFONE DE WHATSAPP', votes: 3, res: 'Bolinha aparece no enquadramento D-65.1; metade da praça late junto e a outra metade filma.', setFlag: 'bolinha_meme' },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE WHATSAPP', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-65.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR CARTAZ DE WHATSAPP', votes: 2, res: 'A promessa sobre WhatsApp sobe no telão D-65.3; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'WhatsApp' }),

    ev('ed_66', 'TIKTOK: CORTE VERTICAL D-66',
        'Atrás do ônibus de campanha parado, um painel de memes coloca TikTok no colo de {name} antes do café esfriar, marcado como D-66. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o coordenador aponta para o cronômetro e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'CONFESSAR O RUÍDO DE TIKTOK (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle D-66.1; a crise de TikTok baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EMBALAR A CRISE DE TIKTOK (MAN > 3)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-66.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'NOMEAR A REDAÇÃO DO CASO TIKTOK', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-66.3; ninguém entende tudo, mas parece comando.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['economy'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'TikTok' }),

    ev('ed_67', 'PODCAST: CORTE VERTICAL D-67',
        'Atrás do boteco com wi-fi aberto, um ranking da Dataholle coloca podcast no colo de {name} antes do café esfriar, marcado como D-67. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a militância quer uma frase de camiseta e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE PODCAST (INT > 3)', votes: 2, res: 'A promessa sobre podcast sobe no telão D-67.1; especialistas suspiram, mas a arquibancada salva o aplauso.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER PODCAST EM DOBRO', votes: 3, res: 'A promessa sobre podcast sobe no telão D-67.2; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 5, promises: 2 },
            { lbl: 'EMBALAR A CRISE DE PODCAST (MAN > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-67.3; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'podcast' }),

    ev('ed_68', 'ENQUETE: CORTE VERTICAL D-68',
        'Atrás do corredor da emissora local, um chat passando rápido coloca enquete no colo de {name} antes do café esfriar, marcado como D-68. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque a câmera reserva já está no ar e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE ENQUETE', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-68.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SORRIR PARA O CORTE DE ENQUETE (CAR > 3)', votes: 4, res: 'O corte vertical D-68.2 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de enquete.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'DESVIAR DO MICROFONE DE ENQUETE', votes: -3, res: 'O silêncio rende zoom constrangedor D-68.3; a Dataholle transforma enquete em termômetro de vergonha.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('ed_69', 'INTELIGÊNCIA ARTIFICIAL: CORTE VERTICAL D-69',
        'Atrás do tenda azul na praça, uma foto granulada coloca inteligência artificial no colo de {name} antes do café esfriar, marcado como D-69. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o segurança pergunta se é para correr e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'ASSINAR CARTAZ DE INTELIGÊNCIA ARTIFICIAL', votes: 2, res: 'A promessa sobre inteligência artificial sobe no telão D-69.1; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'DESVIAR DO MICROFONE DE INTELIGÊNCIA ARTIFICIAL', votes: -2, res: 'O silêncio rende zoom constrangedor D-69.2; a Dataholle transforma inteligência artificial em termômetro de vergonha.' },
            { lbl: 'VIRAR A PLANILHA DE INTELIGÊNCIA ARTIFICIAL (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-69.3; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'inteligência artificial' }),

    ev('ed_70', '5G: {rivalShort} NO TELÃO D-70',
        'Atrás do varanda da associação de bairro, um alerta de fact-check coloca 5G no colo de {name} antes do café esfriar, marcado como D-70. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o locutor promete reprise no intervalo e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE 5G (CAR > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-70.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE 5G', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-70.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 3, vsRival: true },
            { lbl: 'DESVIAR DO MICROFONE DE 5G', votes: -3, res: 'O silêncio rende zoom constrangedor D-70.3; a Dataholle transforma 5G em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: '5G' }),

    ev('ed_71', 'UBER: CORTE VERTICAL D-71',
        'Atrás do garagem cheia de santinho, um story tremido coloca Uber no colo de {name} antes do café esfriar, marcado como D-71. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque a tela do celular está cheia de sirenes e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'IMPULSIONAR CORTE SOBRE UBER', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-71.1; a tesouraria reclama olhando o saldo.', fund: -2 },
            { lbl: 'EMBALAR A CRISE DE UBER (MAN > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-71.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'PUBLICAR EXTRATO DE UBER', votes: -1, res: 'A nota entra no ar com carimbo Dataholle D-71.3; a crise de Uber baixa o volume, mas não some.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Uber' }),

    ev('ed_72', 'FOGUETE: CORTE VERTICAL D-72',
        'Atrás do banca de jornal fechando, uma notificação gigante coloca foguete no colo de {name} antes do café esfriar, marcado como D-72. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o fiscal da praça ameaça desligar o som e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE FOGUETE', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-72.1; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SEGURAR NOTA DE FOGUETE', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-72.2; ninguém entende tudo, mas parece comando.' },
            { lbl: 'SOLTAR MEME DE FOGUETE', votes: -4, res: '{rivalShort} ganha corte pronto no bloco D-72.3; o assunto foguete vira munição de sticker.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('ed_73', 'TETO DE GASTOS: CORTE VERTICAL D-73',
        'Atrás do camarim improvisado no ginásio, um placar de live coloca teto de gastos no colo de {name} antes do café esfriar, marcado como D-73. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o chat exige resposta em caps lock e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE TETO DE GASTOS (CAR > 2)', votes: 4, res: 'O corte vertical D-73.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de teto de gastos.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CONFESSAR O RUÍDO DE TETO DE GASTOS (HON > 2)', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-73.2; ninguém entende tudo, mas parece comando.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'DESVIAR DO MICROFONE DE TETO DE GASTOS', votes: -2, res: 'O silêncio rende zoom constrangedor D-73.3; a Dataholle transforma teto de gastos em termômetro de vergonha.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'teto de gastos' }),

    ev('ed_74', 'AUXÍLIO: CORTE VERTICAL D-74',
        'Atrás do beco atrás do trio elétrico, um corte vertical coloca auxílio no colo de {name} antes do café esfriar, marcado como D-74. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o coordenador aponta para o cronômetro e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SUBIR A APOSTA EM AUXÍLIO (AMB > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-74.1; ninguém entende tudo, mas parece comando.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'ASSINAR CARTAZ DE AUXÍLIO', votes: 2, res: 'A promessa sobre auxílio sobe no telão D-74.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'IMPULSIONAR CORTE SOBRE AUXÍLIO', votes: 0, res: 'O anúncio compra alguns segundos de respiro no feed D-74.3; a tesouraria reclama olhando o saldo.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'auxílio' }),

    ev('ed_75', 'BOIADA: {rivalShort} NO TELÃO D-75',
        'Atrás do coworking com café frio, uma legenda automática coloca boiada no colo de {name} antes do café esfriar, marcado como D-75. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a militância quer uma frase de camiseta e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE BOIADA (INT > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-75.1; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE BOIADA', votes: 1, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-75.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 5, vsRival: true },
            { lbl: 'SAIR PELO FUNDO DO BOIADA', votes: -4, res: 'O silêncio rende zoom constrangedor D-75.3; a Dataholle transforma boiada em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'boiada' }),

    ev('ed_76', 'CAPIVARA: CORTE VERTICAL D-76',
        'Atrás do laje onde a live pega sinal, um painel de memes coloca capivara no colo de {name} antes do café esfriar, marcado como D-76. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque a câmera reserva já está no ar e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE CAPIVARA', votes: 2, res: 'A nota entra no ar com carimbo Dataholle D-76.1; a crise de capivara baixa o volume, mas não some.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'IMPULSIONAR CORTE SOBRE CAPIVARA', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-76.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'SAIR PELO FUNDO DO CAPIVARA', votes: -5, res: 'O silêncio rende zoom constrangedor D-76.3; a Dataholle transforma capivara em termômetro de vergonha.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'capivara' }),

    ev('ed_77', 'METRÔ FANTASMA: COLETIVA NO CELULAR D-77',
        'Atrás do hall do hotel barato, um ranking da Dataholle coloca metrô fantasma no colo de {name} antes do café esfriar, marcado como D-77. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o segurança pergunta se é para correr e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE METRÔ FANTASMA (INT > 3)', votes: 4, res: 'O corte vertical D-77.1 fica bom demais para a oposição ignorar; Dataholle chama de milagre estatístico de metrô fantasma.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'ASSINAR CARTAZ DE METRÔ FANTASMA', votes: 1, res: 'A promessa sobre metrô fantasma sobe no telão D-77.2; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE METRÔ FANTASMA', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-77.3; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'metrô fantasma' }),

    ev('ed_78', 'PASTEL: CORTE VERTICAL D-78',
        'Atrás do saguão do shopping popular, um chat passando rápido coloca pastel no colo de {name} antes do café esfriar, marcado como D-78. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o locutor promete reprise no intervalo e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PUXAR RODA DE PASTEL', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-78.1; ninguém entende tudo, mas parece comando.', scandal: 3 },
            { lbl: 'CONFESSAR O RUÍDO DE PASTEL (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle D-78.2; a crise de pastel baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SOLTAR MEME DE PASTEL', votes: -2, res: '{rivalShort} ganha corte pronto no bloco D-78.3; o assunto pastel vira munição de sticker.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'pastel' }),

    ev('ed_79', 'LIXEIRA AZUL: CORTE VERTICAL D-79',
        'Atrás do posto de gasolina sem preço, uma foto granulada coloca lixeira azul no colo de {name} antes do café esfriar, marcado como D-79. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a tela do celular está cheia de sirenes e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SORRIR PARA O CORTE DE LIXEIRA AZUL (CAR > 2)', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-79.1; ninguém entende tudo, mas parece comando.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'SOLTAR MEME DE LIXEIRA AZUL', votes: -5, res: '{rivalShort} ganha corte pronto no bloco D-79.2; o assunto lixeira azul vira munição de sticker.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'DESVIAR DO MICROFONE DE LIXEIRA AZUL', votes: -1, res: 'O silêncio rende zoom constrangedor D-79.3; a Dataholle transforma lixeira azul em termômetro de vergonha.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'lixeira azul' }),

    ev('ed_80', 'DATAHOLLE: {rivalShort} NO TELÃO D-80',
        'Atrás do mesa dobrável da militância, um alerta de fact-check coloca Dataholle no colo de {name} antes do café esfriar, marcado como D-80. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o fiscal da praça ameaça desligar o som e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'IMPULSIONAR CORTE SOBRE DATAHOLLE', votes: 4, res: 'O anúncio compra alguns segundos de respiro no feed D-80.1; a tesouraria reclama olhando o saldo.', scandal: 2, fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE DATAHOLLE', votes: -2, res: 'O silêncio rende zoom constrangedor D-80.2; a Dataholle transforma Dataholle em termômetro de vergonha.' },
            { lbl: 'SEGURAR NOTA DE DATAHOLLE', votes: 1, res: 'A resposta cabe na tela e circula no grupo do bairro D-80.3; ninguém entende tudo, mas parece comando.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('ed_81', 'BOLINHA: CORTE VERTICAL D-81',
        'Atrás do entrada do mercadão, um story tremido coloca Bolinha no colo de {name} antes do café esfriar, marcado como D-81. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque o chat exige resposta em caps lock e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'PROMETER BOLINHA EM DOBRO', votes: 5, res: 'A promessa sobre Bolinha sobe no telão D-81.1; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 4, promises: 2 },
            { lbl: 'VIRAR A PLANILHA DE BOLINHA (INT > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-81.2; ninguém entende tudo, mas parece comando.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Bolinha' }),

    ev('ed_82', 'GERADOR ELÉTRICO: {rivalShort} NO TELÃO D-82',
        'Atrás do sala de reunião com ring light, uma notificação gigante coloca gerador elétrico no colo de {name} antes do café esfriar, marcado como D-82. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o coordenador aponta para o cronômetro e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'SUBIR A APOSTA EM GERADOR ELÉTRICO (AMB > 2)', votes: 2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-82.1; a plateia gosta do duelo e esquece parte do tema.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'IMPULSIONAR CORTE SOBRE GERADOR ELÉTRICO', votes: 3, res: 'O anúncio compra alguns segundos de respiro no feed D-82.2; a tesouraria reclama olhando o saldo.', fund: -1 },
            { lbl: 'DESVIAR DO MICROFONE DE GERADOR ELÉTRICO', votes: -3, res: 'O silêncio rende zoom constrangedor D-82.3; a Dataholle transforma gerador elétrico em termômetro de vergonha.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'gerador elétrico' }),

    ev('ed_83', 'MEME SEM CONTEXTO: {rivalShort} NO TELÃO D-83',
        'Atrás do palanque molhado de garoa, um placar de live coloca meme sem contexto no colo de {name} antes do café esfriar, marcado como D-83. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque a militância quer uma frase de camiseta e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'LEVAR BOLINHA AO MICROFONE DE MEME SEM CONTEXTO', votes: 3, res: 'Bolinha aparece no enquadramento D-83.1; metade da praça late junto e a outra metade filma.', setFlag: 'bolinha_meme' },
            { lbl: 'MOSTRAR PRINT DE {rivalShort} SOBRE MEME SEM CONTEXTO', votes: -2, res: 'A alfinetada chega em {rivalShort} antes do intervalo D-83.2; a plateia gosta do duelo e esquece parte do tema.', scandal: 6, vsRival: true },
            { lbl: 'ASSINAR CARTAZ DE MEME SEM CONTEXTO', votes: 2, res: 'A promessa sobre meme sem contexto sobe no telão D-83.3; especialistas suspiram, mas a arquibancada salva o aplauso.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'meme sem contexto' }),

    ev('ed_84', 'COMIC SANS: COLETIVA NO CELULAR D-84',
        'Atrás do ônibus de campanha parado, um corte vertical coloca Comic Sans no colo de {name} antes do café esfriar, marcado como D-84. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de a oposição inteira. A equipe pede uma frase curta porque a câmera reserva já está no ar e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'CONFESSAR O RUÍDO DE COMIC SANS (HON > 2)', votes: 1, res: 'A nota entra no ar com carimbo Dataholle D-84.1; a crise de Comic Sans baixa o volume, mas não some.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EMBALAR A CRISE DE COMIC SANS (MAN > 3)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-84.2; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'NOMEAR A REDAÇÃO DO CASO COMIC SANS', votes: 3, res: 'A resposta cabe na tela e circula no grupo do bairro D-84.3; ninguém entende tudo, mas parece comando.', scandal: 6, attackOpponent: 'op_media' },
            { lbl: 'PUBLICAR EXTRATO DE COMIC SANS', votes: 0, res: 'A nota entra no ar com carimbo Dataholle D-84.4; a crise de Comic Sans baixa o volume, mas não some.', scandal: -4, fund: 2 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('ed_85', 'ESTAGIÁRIO: {rivalShort} NO TELÃO D-85',
        'Atrás do boteco com wi-fi aberto, uma legenda automática coloca estagiário no colo de {name} antes do café esfriar, marcado como D-85. O monitor da Dataholle alterna emoji de sirene, comentário indignado e uma provocação de {rival}. A equipe pede uma frase curta porque o segurança pergunta se é para correr e o eleitor está vendo tudo na vertical.',
        [
            { lbl: 'VIRAR A PLANILHA DE ESTAGIÁRIO (INT > 3)', votes: 2, res: 'A promessa sobre estagiário sobe no telão D-85.1; especialistas suspiram, mas a arquibancada salva o aplauso.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'PROMETER ESTAGIÁRIO EM DOBRO', votes: 3, res: 'A promessa sobre estagiário sobe no telão D-85.2; especialistas suspiram, mas a arquibancada salva o aplauso.', scandal: 5, promises: 2 },
            { lbl: 'EMBALAR A CRISE DE ESTAGIÁRIO (MAN > 2)', votes: 2, res: 'A resposta cabe na tela e circula no grupo do bairro D-85.3; ninguém entende tudo, mas parece comando.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'estagiário' }),

];
