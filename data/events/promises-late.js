import { ev } from './helpers.js';

export const PROMISES_LATE_EVENTS = [
    ev('pl_cobranca_comicio', 'COMÍCIO COM CARTAZ DE COBRANÇA',
        'No meio do comício, a primeira fileira levanta um cartaz com promessas numeradas, prazos vencidos e setas em marca-texto. O microfone sem fio chega à sua mão antes que o assessor consiga sorrir. A plateia espera uma resposta que caiba no alto-falante rachado.',
        [
            { lbl: 'RESOLVER UMA PROMESSA NO PALCO (FUND)', votes: 2, res: 'O gesto é simbólico, caro e filmado de todos os ângulos.', fund: -2, promises: -1 },
            { lbl: 'PEDIR MAIS 30 DIAS NO GRITO', votes: -3, res: 'O prazo novo chega fraco e sai vaiado pela lateral.', promises: 1 },
            { lbl: 'TRANSFORMAR COBRANÇA EM PIADA (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 1, res: 'A risada vem misturada com cobrança, mas pelo menos vem.' },
        ], { phase: ['late'], minDay: 22, minPromises: 4, tags: ['crisis'], npc: 'crowd' }),

    ev('pl_debate_promessas', 'DEBATE COM TELÃO DA DÍVIDA',
        'O moderador projeta oito promessas suas em fonte grande, com datas piscando em vermelho. O rival sorri como quem veio só assistir à auditoria. A câmera fecha no seu rosto antes da primeira pergunta terminar.',
        [
            { lbl: 'ESCOLHER TRÊS PRIORIDADES (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 3, res: 'O foco não apaga a dívida, mas impede o incêndio total.', promisesDebt: true },
            { lbl: 'DIZER QUE ALGUMAS NÃO ERAM PROMESSAS', votes: -4, res: 'A incoerência ganha replay, legenda e risada do rival.', scandal: 8, promisesDebt: true },
            { lbl: 'PUXAR O HISTÓRICO DO RIVAL', votes: 1, res: 'O desvio funciona por alguns minutos e suja o telão adversário.', vsRival: true, attackOpponent: 'op_establishment' },
        ], { phase: ['late'], minDay: 23, minPromises: 5, tags: ['debate_lore'], npc: 'opponent', vsRival: true }),

    ev('pl_live_promessas', 'LIVE INVADIDA PELO "CADÊ?"',
        'A live começa com música leve, mas o chat só repete "cadê o que prometeu?" em variações cada vez mais criativas. O ring light esquenta, o social media perde a cor e a moderação vira peneira furada. Até os emojis parecem cobradores.',
        [
            { lbl: 'FICAR 4H CUMPRINDO AO VIVO', votes: 2, res: 'A exaustão parece heroica, embora a tesouraria chore no fundo.', fund: -1, promises: -2 },
            { lbl: 'BANIR A PALAVRA "PROMESSA"', votes: -5, res: 'A censura vira meme antes do moderador terminar de clicar.', scandal: 10 },
            { lbl: 'POSTAR MEME AUTOIRÔNICO', votes: 1, res: 'A Gen Z divide o voto entre cringe, gênio e socorro.', scandal: 3 },
        ], { phase: ['late'], minDay: 24, minPromises: 3, tags: ['media'], npc: 'journalist' }),

    ev('pl_cpi_promessas', 'CPI TRANSFORMA PROMESSA EM PROVA',
        'A comissão lê suas promessas em voz alta por vinte minutos, com tom de novela das nove e pausa antes de cada número. Assessores tentam identificar quais frases vieram de comício, live ou impulso. O relator pergunta se "até o fim do ano" era calendário ou poesia.',
        [
            { lbl: 'ASSINAR CRONOGRAMA DIANTE DAS CÂMERAS', votes: 2, res: 'A seriedade chega tarde, mas chega com caneta azul.', scandal: -3, promises: -1 },
            { lbl: 'ALEGAR QUE TUDO ERA METÁFORA', votes: -6, res: 'A sala entende como desastre, não como literatura.', scandal: 12, promisesDebt: true },
            { lbl: 'TENTAR UMA PIADA DE ALÍVIO (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: -2, res: 'O timing erra a curva e bate no decoro.', scandal: 6 },
        ], { phase: ['late'], minDay: 25, minPromises: 6, tags: ['crisis'], difficulty: 'hard', npc: 'journalist' }),

    ev('pl_jornal_capa', 'CAPA DE REVISTA: PROMETEU DEMAIS',
        'A revista de domingo estampa suas frases em letras garrafais, sem contexto e com foto escolhida por inimigos do ângulo. Na banca, aposentados debatem cada promessa como se fosse cláusula de contrato. A chamada diz que seu programa cabe numa fábula fiscal.',
        [
            { lbl: 'DAR ENTREVISTA DE SEIS HORAS', votes: 1, res: 'A explicação vira maratona; alguns sobrevivem até o bloco final.' },
            { lbl: 'ACIONAR A REVISTA NA JUSTIÇA', votes: 0, res: 'Advogados aparecem felizes, leitores nem tanto.' },
            { lbl: 'ASSUMIR EXCESSO E RESUMIR (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: 3, res: 'A franqueza rende respeito e corta uma dívida do mural.', scandal: -4, promises: -1 },
        ], { phase: ['late'], minDay: 22, minPromises: 4, tags: ['media'], npc: 'journalist' }),

    ev('pl_aliado_promete', 'VICE PROMETE POR CONTA PRÓPRIA',
        'O vice sobe no palanque e promete hospital em cada esquina, inclusive onde não há esquina. Você não autorizou, mas o público aplaude antes de perceber o detalhe geográfico. O comitê descobre uma promessa nova pelo áudio ambiente.',
        [
            { lbl: 'ASSINAR EMBAIXO DO EXAGERO', votes: 2, res: 'As promessas dobram e o vice sorri como fundador de problema.', promises: 2 },
            { lbl: 'DESAUTORIZAR O VICE NO MICROFONE', votes: -1, res: 'O caos interno ganha transmissão estéreo.', scandal: 5 },
            { lbl: 'CORTAR O VICE DA AGENDA', votes: -3, res: 'A disciplina parece dura, cara e improvisada.', fund: -1 },
        ], { phase: ['late'], minDay: 26, minPromises: 5, tags: ['media'], npc: 'journalist' }),

    ev('pl_calculadora', 'ECONOMISTA ABRE A CALCULADORA',
        'Um economista convidado soma suas promessas ao vivo e compara o custo ao PIB de um país fictício, mas plausível. A calculadora científica trava no terceiro bloco. O apresentador pergunta se o orçamento também é uma figura de linguagem.',
        [
            { lbl: 'ABRIR SUA PRÓPRIA PLANILHA (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 4, res: 'O técnico vence o teatral por margem apertada.', promisesDebt: true },
            { lbl: 'ACUSAR O ECONOMISTA DE PESSIMISMO', votes: -3, res: 'O clássico funciona com a base e irrita quem sabe multiplicar.', scandal: 5 },
            { lbl: 'PROMETER UMA COMPENSAÇÃO EXTRA', votes: -4, res: 'A piada fica triste quando vira linha de orçamento.', promises: 1, scandal: 6 },
        ], { phase: ['late'], minDay: 27, minPromises: 5, tags: ['economy'], npc: 'journalist' }),

    ev('pl_final_promessas', 'RETA FINAL DA COBRANÇA TOTAL',
        'O debate final deixa de ser debate e vira leitura pública das suas promessas, com trilha séria e chat fazendo sátira em tempo real. Cada frase antiga volta como boleto emocional. Faltam horas para a urna e sobram compromissos sem endereço.',
        [
            { lbl: 'LANÇAR PACOTE REALISTA', votes: 3, res: 'Indecisos enxergam governo possível, mesmo com conta salgada.', promises: -2, fund: -2 },
            { lbl: 'QUEIMAR ANOTAÇÕES NO PALCO', votes: -5, res: 'O simbolismo é extremo; o corpo de bombeiros discorda.', scandal: 8 },
            { lbl: 'CULPAR OS RIVAIS PELO ATRASO', votes: 0, res: 'O desvio compra segundos e entrega munição ao populista.', vsRival: true, opponentGain: { op_populist: 2 } },
        ], { phase: ['late'], minDay: 28, minPromises: 7, tags: ['debate_lore'], difficulty: 'hard', npc: 'opponent' }),
];
