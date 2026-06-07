import { ev } from './helpers.js';

export const EARLY_C_EVENTS = [
    ev('ec_1', 'BOLINHA OPINA SOBRE HOSPITAIS',
        'Viraliza áudio de {name} sobre hospitais — contexto ausente, indignação presente.',
        [
            { lbl: 'PIADA (CAR > 2)', votes: 2, res: 'Timing salvou — metade riu, metade cruzou os braços.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: '{rivalShort} rebate no intervalo.', scandal: 3, vsRival: true },
            { lbl: 'PEDIR ADIAMENTO', votes: -3, res: 'Pareceu inseguro diante das câmeras.' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_2', 'MEME DE PIX SEM CONTEXTO',
        'Aliado promete PIX "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'GASTAR CAIXA (FUND)', votes: 3, res: 'Anúncio caro no horário nobre.', fund: -2 },
            { lbl: 'NEGAR TUDO (MAN > 2)', votes: 1, res: 'Narrativa paralela no ar.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'ASSUMIR ERRO', votes: -1, res: 'Honesto e numericamente fraco.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_3', 'PROMESSA DE EMENDAS VIRA PDF',
        '{rival} exibe gráfico de emendas invertido. Plateia aplaude o eixo errado.',
        [
            { lbl: 'UNIR BASE', votes: 2, res: 'Discurso curto, aplauso moderado.' },
            { lbl: 'CULPAR GESTÃO ANTERIOR', votes: 1, res: 'Clássico que nunca envelhece mal.' },
            { lbl: 'MEME ARRISCADO', votes: -4, res: 'Backfire imediato nas redes.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', topic: 'emendas' }),

    ev('ec_4', 'LIXEIRA AZUL VS AGROTÓXICO',
        'Protesto simultâneo contra posição em agrotóxico. Helicóptero filma seu café.',
        [
            { lbl: 'ABRAÇAR ABSURDO (CAR > 2)', votes: 4, res: 'Virou trend antes do jornal das 18h.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR AO VIVO (HON > 2)', votes: 1, res: 'Matou metade do hype, ganhou respeito técnico.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EVITAR COMENTÁRIO', votes: -2, res: 'Silêncio interpretado como culpa.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_5', 'PASTEL OU PRIVATIZAÇÃO?',
        'Fact-checker ao vivo questiona cifra de privatização. Assessor apaga slide.',
        [
            { lbl: 'DOBRAR APOSTA (AMB > 2)', votes: 2, res: 'Audácia midiática. Assessor envelheceu 5 anos.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MAIS', votes: 2, res: 'Promessa empilhada na pilha de promessas.', promises: 1 },
            { lbl: 'CONTRATAR ADVOGADO (FUND)', votes: 0, res: 'Processo lento, meme rápido.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_6', 'ZAP DA MÃE SOBRE APOSENTADORI',
        'Bolinha ladra durante entrevista sobre aposentadoria. Hashtag #CãoEconomista.',
        [
            { lbl: 'NÚMEROS NA PLANILHA (INT > 2)', votes: 3, res: 'Único candidato com dado na mesa.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: 'Desvio funcionou por 20 minutos.', scandal: 5, vsRival: true },
            { lbl: 'SAIR CORRENDO', votes: -4, res: 'Foto do salto viraliza com legenda irônica.' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', topic: 'aposentadoria' }),

    ev('ec_7', 'FACT-CHECK AO VIVO: COMBUSTÍVEL',
        'Apagão interrompe live sobre combustível. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'POSICIONAMENTO SÓBRIO', votes: 2, res: 'Imprensa anota sem meme.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VISITAR VÍTIMAS', votes: 3, res: 'Foto forte no noticiário.', fund: -1 },
            { lbl: 'MINIMIZAR', votes: -5, res: 'Tom frio condenado em editorial.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_8', 'TREND ROUBA FRASE DE ALUGUEL',
        'Mãe de {name} comenta aluguel no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'PLANO EM 3 PONTOS (INT > 3)', votes: 4, res: 'Técnico e convincente — raro na campanha.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER INVESTIGAÇÃO', votes: 1, res: 'Cautela registrada.', promises: 1 },
            { lbl: 'PIVOT PARA RIVAL', votes: -2, res: 'Pareceu oportunista.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_9', 'FAMÍLIAS COBRAM DENGUE',
        'Famílias afetadas por dengue aparecem no comício. Silêncio na plateia.',
        [
            { lbl: 'FAZER PIADA E SEGUIR', votes: 2, res: 'Risada nervosa. Metade indignada.', scandal: 3 },
            { lbl: 'PEDIR DESCULPAS (HON > 2)', votes: 1, res: 'Tom sério surpreendeu quem esperava meme.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'CULPAR INTERNET', votes: -2, res: 'Meme de desculpa nasce em 6 minutos.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'dengue' }),

    ev('ec_10', 'DATAHOLLE FLAGRA ENCHENTE',
        'Dataholle estampa manchete: "enchente ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'ABRAÇO PLATÉIA (CAR > 2)', votes: 3, res: 'Calor humano — e suor compartilhado.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MEME ARRISCADO', votes: -5, res: 'Backfire total. Trending topic negativo.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário virou herói involuntário do Twitter.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_11', 'BOLINHA OPINA SOBRE APLICATIVO',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de aplicativo.',
        [
            { lbl: 'GRAVAR TIKTOK (FUND)', votes: 4, res: 'Algoritmo confuso, jovens curiosos.', scandal: 2, fund: -1 },
            { lbl: 'RECUSAR REDES', votes: -2, res: 'Classificado como tiozão digital.' },
            { lbl: 'MANDAR ASSESSOR DANÇAR', votes: 1, res: 'Assessor pediu demissão no intervalo.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], difficulty: 'hard', npc: 'crowd' }),

    ev('ec_12', 'MEME DE INFLUENCER SEM CONTEXTO',
        'Comitê descobre planilha sobre influencer escrita em Comic Sans. Imprensa pede explicação em 8 minutos.',
        [
            { lbl: 'PROMESSA IMPOSSÍVEL', votes: 5, res: 'Multidão em delírio. Especialistas em choque.', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', votes: 2, res: 'Verdade dita. Silêncio constrangedor.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('ec_13', 'PROMESSA DE CPI VIRA PDF',
        'Viraliza áudio de {name} sobre CPI — contexto ausente, indignação presente.',
        [
            { lbl: 'ATACAR DATAHOLLE (AMB > 2)', votes: 2, res: 'Guerra com imprensa declarada.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'ENTREVISTA EXCLUSIVA', votes: 3, res: 'Manchete amigável por 24 horas.', fund: -1 },
            { lbl: 'SILÊNCIO ESTRATÉGICO', votes: -3, res: 'Vácuo preenchido por especulação.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_14', 'LIXEIRA AZUL VS URNA',
        'Aliado promete urna "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'ABRAÇAR BOLINHA', votes: 3, res: 'Pets e humanos divididos.', setFlag: 'bolinha_meme' },
            { lbl: 'EXIGIR DESCLASSIFICAÇÃO', votes: -2, res: 'Pareceu autoritário com cães.', scandal: 6, vsRival: true },
            { lbl: 'MINISTÉRIO PET', votes: 2, res: 'Donos de pets consideraram.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_15', 'PASTEL OU CARTÓRIO?',
        '{rival} exibe gráfico de cartório invertido. Plateia aplaude o eixo errado.',
        [
            { lbl: 'DEVOLVER DOAÇÃO (HON > 2)', votes: 1, res: 'Integridade reconhecida.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'NEGAR IRREGULARIDADE (MAN > 3)', votes: 2, res: 'Sobreviveu por hoje.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ATACAR VEÍCULO', votes: 3, res: 'Guerra aberta com redação.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'cartório' }),

    ev('ec_16', 'ZAP DA MÃE SOBRE SINDICATO',
        'Protesto simultâneo contra posição em sindicato. Helicóptero filma seu café.',
        [
            { lbl: 'PRIORIZAR 3 PROMESSAS (INT > 3)', votes: 2, res: 'Adulto na sala.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'NOVAS PROMESSAS MAIORES', votes: 3, res: 'Problema adiado com estilo.', scandal: 5, promises: 2 },
            { lbl: 'CULPAR CONGRESSO (MAN > 2)', votes: 2, res: 'Clássico político em HD.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_17', 'FACT-CHECK AO VIVO: IGREJA',
        'Fact-checker ao vivo questiona cifra de igreja. Assessor apaga slide.',
        [
            { lbl: 'POSIÇÃO TÉCNICA', votes: 2, res: 'Boa para quem ainda acredita em planilha.' },
            { lbl: 'POSIÇÃO EMOCIONAL (CAR > 3)', votes: 4, res: 'Lágrima opcional, impacto garantido.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'POSIÇÃO MEME', votes: -3, res: 'Virou áudio de WhatsApp.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_18', 'CPI LÊ RELATÓRIO DE TORCIDA',
        'Relatório sério sobre torcida contradiz promessa da semana passada. CPI ameaça convocar.',
        [
            { lbl: 'PROMETER COM DATA', votes: 2, res: 'Compromisso anotado na agenda de {name}.', promises: 1 },
            { lbl: 'EVITAR TEMA', votes: -2, res: 'Fugiu do assunto. Dataholle notou.' },
            { lbl: 'DETALHAR (INT > 2)', votes: 3, res: 'Planilha salvou a tarde.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'torcida' }),

    ev('ec_19', 'COMIC SANS NO OFÍCIO DE MANIFESTAÇ',
        'Apagão interrompe live sobre manifestação. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'PIADA (CAR > 2)', votes: 2, res: 'Timing salvou — metade riu, metade cruzou os braços.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: '{rivalShort} rebate no intervalo.', scandal: 3, vsRival: true },
            { lbl: 'PEDIR ADIAMENTO', votes: -3, res: 'Pareceu inseguro diante das câmeras.' },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_20', 'DATAHOLLE FLAGRA DEEPFAKE',
        'Mãe de {name} comenta deepfake no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'GASTAR CAIXA (FUND)', votes: 3, res: 'Anúncio caro no horário nobre.', fund: -2 },
            { lbl: 'NEGAR TUDO (MAN > 2)', votes: 1, res: 'Narrativa paralela no ar.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'ASSUMIR ERRO', votes: -1, res: 'Honesto e numericamente fraco.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('ec_21', 'BOLINHA OPINA SOBRE WHATSAPP',
        'TikTok corta fala sobre WhatsApp em loop de 2 segundos. Soa como confissão.',
        [
            { lbl: 'UNIR BASE', votes: 2, res: 'Discurso curto, aplauso moderado.' },
            { lbl: 'CULPAR GESTÃO ANTERIOR', votes: 1, res: 'Clássico que nunca envelhece mal.' },
            { lbl: 'MEME ARRISCADO', votes: -4, res: 'Backfire imediato nas redes.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', topic: 'WhatsApp' }),

    ev('ec_22', 'MEME DE TIKTOK SEM CONTEXTO',
        'Dataholle estampa manchete: "TikTok ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'ABRAÇAR ABSURDO (CAR > 2)', votes: 4, res: 'Virou trend antes do jornal das 18h.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR AO VIVO (HON > 2)', votes: 1, res: 'Matou metade do hype, ganhou respeito técnico.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EVITAR COMENTÁRIO', votes: -2, res: 'Silêncio interpretado como culpa.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], difficulty: 'hard', npc: 'crowd' }),

    ev('ec_23', 'PROMESSA DE PODCAST VIRA PDF',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de podcast.',
        [
            { lbl: 'DOBRAR APOSTA (AMB > 2)', votes: 2, res: 'Audácia midiática. Assessor envelheceu 5 anos.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MAIS', votes: 2, res: 'Promessa empilhada na pilha de promessas.', promises: 1 },
            { lbl: 'CONTRATAR ADVOGADO (FUND)', votes: 0, res: 'Processo lento, meme rápido.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_24', 'LIXEIRA AZUL VS ENQUETE',
        'Comitê descobre planilha sobre enquete escrita em Comic Sans. Imprensa pede explicação em 8 minutos.',
        [
            { lbl: 'NÚMEROS NA PLANILHA (INT > 2)', votes: 3, res: 'Único candidato com dado na mesa.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: 'Desvio funcionou por 20 minutos.', scandal: 5, vsRival: true },
            { lbl: 'SAIR CORRENDO', votes: -4, res: 'Foto do salto viraliza com legenda irônica.' },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('ec_25', 'PASTEL OU INTELIGÊNCIA A?',
        'Viraliza áudio de {name} sobre inteligência artificial — contexto ausente, indignação presente.',
        [
            { lbl: 'POSICIONAMENTO SÓBRIO', votes: 2, res: 'Imprensa anota sem meme.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VISITAR VÍTIMAS', votes: 3, res: 'Foto forte no noticiário.', fund: -1 },
            { lbl: 'MINIMIZAR', votes: -5, res: 'Tom frio condenado em editorial.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_26', 'ZAP DA MÃE SOBRE 5G',
        'Aliado promete 5G "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'PLANO EM 3 PONTOS (INT > 3)', votes: 4, res: 'Técnico e convincente — raro na campanha.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER INVESTIGAÇÃO', votes: 1, res: 'Cautela registrada.', promises: 1 },
            { lbl: 'PIVOT PARA RIVAL', votes: -2, res: 'Pareceu oportunista.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_27', 'APAGÃO DURANTE DEBATE DE UBER',
        'Apagão durante entrevista sobre Uber. Você fala no escuro; rival tem gerador.',
        [
            { lbl: 'FAZER PIADA E SEGUIR', votes: 2, res: 'Risada nervosa. Metade indignada.', scandal: 3 },
            { lbl: 'PEDIR DESCULPAS (HON > 2)', votes: 1, res: 'Tom sério surpreendeu quem esperava meme.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'CULPAR INTERNET', votes: -2, res: 'Meme de desculpa nasce em 6 minutos.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'Uber' }),

    ev('ec_28', 'TREND ROUBA FRASE DE FOGUETE',
        'Protesto simultâneo contra posição em foguete. Helicóptero filma seu café.',
        [
            { lbl: 'ABRAÇO PLATÉIA (CAR > 2)', votes: 3, res: 'Calor humano — e suor compartilhado.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MEME ARRISCADO', votes: -5, res: 'Backfire total. Trending topic negativo.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário virou herói involuntário do Twitter.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_29', 'COMIC SANS NO OFÍCIO DE TETO DE GA',
        'Fact-checker ao vivo questiona cifra de teto de gastos. Assessor apaga slide.',
        [
            { lbl: 'GRAVAR TIKTOK (FUND)', votes: 4, res: 'Algoritmo confuso, jovens curiosos.', scandal: 2, fund: -1 },
            { lbl: 'RECUSAR REDES', votes: -2, res: 'Classificado como tiozão digital.' },
            { lbl: 'MANDAR ASSESSOR DANÇAR', votes: 1, res: 'Assessor pediu demissão no intervalo.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_30', 'DATAHOLLE FLAGRA AUXÍLIO',
        'Bolinha ladra durante entrevista sobre auxílio. Hashtag #CãoEconomista.',
        [
            { lbl: 'PROMESSA IMPOSSÍVEL', votes: 5, res: 'Multidão em delírio. Especialistas em choque.', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', votes: 2, res: 'Verdade dita. Silêncio constrangedor.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'auxílio' }),

    ev('ec_31', 'BOLINHA OPINA SOBRE BOIADA',
        'Apagão interrompe live sobre boiada. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'ATACAR DATAHOLLE (AMB > 2)', votes: 2, res: 'Guerra com imprensa declarada.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'ENTREVISTA EXCLUSIVA', votes: 3, res: 'Manchete amigável por 24 horas.', fund: -1 },
            { lbl: 'SILÊNCIO ESTRATÉGICO', votes: -3, res: 'Vácuo preenchido por especulação.' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_32', 'MEME DE CAPIVARA SEM CONTEXTO',
        'Mãe de {name} comenta capivara no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'ABRAÇAR BOLINHA', votes: 3, res: 'Pets e humanos divididos.', setFlag: 'bolinha_meme' },
            { lbl: 'EXIGIR DESCLASSIFICAÇÃO', votes: -2, res: 'Pareceu autoritário com cães.', scandal: 6, vsRival: true },
            { lbl: 'MINISTÉRIO PET', votes: 2, res: 'Donos de pets consideraram.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_33', 'PROMESSA DE METRÔ FANTASMA VIRA PDF',
        'TikTok corta fala sobre metrô fantasma em loop de 2 segundos. Soa como confissão.',
        [
            { lbl: 'DEVOLVER DOAÇÃO (HON > 2)', votes: 1, res: 'Integridade reconhecida.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'NEGAR IRREGULARIDADE (MAN > 3)', votes: 2, res: 'Sobreviveu por hoje.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ATACAR VEÍCULO', votes: 3, res: 'Guerra aberta com redação.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], difficulty: 'hard', npc: 'crowd', topic: 'metrô fantasma' }),

    ev('ec_34', 'LIXEIRA AZUL VS PASTEL',
        'Dataholle estampa manchete: "pastel ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'PRIORIZAR 3 PROMESSAS (INT > 3)', votes: 2, res: 'Adulto na sala.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'NOVAS PROMESSAS MAIORES', votes: 3, res: 'Problema adiado com estilo.', scandal: 5, promises: 2 },
            { lbl: 'CULPAR CONGRESSO (MAN > 2)', votes: 2, res: 'Clássico político em HD.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_35', 'PASTEL OU LIXEIRA AZUL?',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de lixeira azul.',
        [
            { lbl: 'POSIÇÃO TÉCNICA', votes: 2, res: 'Boa para quem ainda acredita em planilha.' },
            { lbl: 'POSIÇÃO EMOCIONAL (CAR > 3)', votes: 4, res: 'Lágrima opcional, impacto garantido.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'POSIÇÃO MEME', votes: -3, res: 'Virou áudio de WhatsApp.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_36', 'CRISE EM DATAHOLLE',
        'Crise real em Dataholle. Jornalistas pedem posição sem piada. Assessor sussurra: "respire antes".',
        [
            { lbl: 'PROMETER COM DATA', votes: 2, res: 'Compromisso anotado na agenda de {name}.', promises: 1 },
            { lbl: 'EVITAR TEMA', votes: -2, res: 'Fugiu do assunto. Dataholle notou.' },
            { lbl: 'DETALHAR (INT > 2)', votes: 3, res: 'Planilha salvou a tarde.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('ec_37', 'FACT-CHECK AO VIVO: BOLINHA',
        'Viraliza áudio de {name} sobre Bolinha — contexto ausente, indignação presente.',
        [
            { lbl: 'PIADA (CAR > 2)', votes: 2, res: 'Timing salvou — metade riu, metade cruzou os braços.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: '{rivalShort} rebate no intervalo.', scandal: 3, vsRival: true },
            { lbl: 'PEDIR ADIAMENTO', votes: -3, res: 'Pareceu inseguro diante das câmeras.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_38', 'TREND ROUBA FRASE DE GERADOR ELÉT',
        'Aliado promete gerador elétrico "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'GASTAR CAIXA (FUND)', votes: 3, res: 'Anúncio caro no horário nobre.', fund: -2 },
            { lbl: 'NEGAR TUDO (MAN > 2)', votes: 1, res: 'Narrativa paralela no ar.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'ASSUMIR ERRO', votes: -1, res: 'Honesto e numericamente fraco.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_39', 'COMIC SANS NO OFÍCIO DE MEME SEM C',
        '{rival} exibe gráfico de meme sem contexto invertido. Plateia aplaude o eixo errado.',
        [
            { lbl: 'UNIR BASE', votes: 2, res: 'Discurso curto, aplauso moderado.' },
            { lbl: 'CULPAR GESTÃO ANTERIOR', votes: 1, res: 'Clássico que nunca envelhece mal.' },
            { lbl: 'MEME ARRISCADO', votes: -4, res: 'Backfire imediato nas redes.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', topic: 'meme sem contexto' }),

    ev('ec_40', 'DATAHOLLE FLAGRA COMIC SANS',
        'Protesto simultâneo contra posição em Comic Sans. Helicóptero filma seu café.',
        [
            { lbl: 'ABRAÇAR ABSURDO (CAR > 2)', votes: 4, res: 'Virou trend antes do jornal das 18h.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR AO VIVO (HON > 2)', votes: 1, res: 'Matou metade do hype, ganhou respeito técnico.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EVITAR COMENTÁRIO', votes: -2, res: 'Silêncio interpretado como culpa.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('ec_41', 'BOLINHA OPINA SOBRE ESTAGIÁRIO',
        'Fact-checker ao vivo questiona cifra de estagiário. Assessor apaga slide.',
        [
            { lbl: 'DOBRAR APOSTA (AMB > 2)', votes: 2, res: 'Audácia midiática. Assessor envelheceu 5 anos.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MAIS', votes: 2, res: 'Promessa empilhada na pilha de promessas.', promises: 1 },
            { lbl: 'CONTRATAR ADVOGADO (FUND)', votes: 0, res: 'Processo lento, meme rápido.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_42', 'MEME DE SANEAMENTO SEM CONTEXTO',
        'Bolinha ladra durante entrevista sobre saneamento. Hashtag #CãoEconomista.',
        [
            { lbl: 'NÚMEROS NA PLANILHA (INT > 2)', votes: 3, res: 'Único candidato com dado na mesa.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: 'Desvio funcionou por 20 minutos.', scandal: 5, vsRival: true },
            { lbl: 'SAIR CORRENDO', votes: -4, res: 'Foto do salto viraliza com legenda irônica.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', topic: 'saneamento' }),

    ev('ec_43', 'PROMESSA DE EDUCAÇÃO VIRA PDF',
        'Apagão interrompe live sobre educação. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'POSICIONAMENTO SÓBRIO', votes: 2, res: 'Imprensa anota sem meme.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VISITAR VÍTIMAS', votes: 3, res: 'Foto forte no noticiário.', fund: -1 },
            { lbl: 'MINIMIZAR', votes: -5, res: 'Tom frio condenado em editorial.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_44', 'LIXEIRA AZUL VS ÔNIBUS',
        'Mãe de {name} comenta ônibus no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'PLANO EM 3 PONTOS (INT > 3)', votes: 4, res: 'Técnico e convincente — raro na campanha.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER INVESTIGAÇÃO', votes: 1, res: 'Cautela registrada.', promises: 1 },
            { lbl: 'PIVOT PARA RIVAL', votes: -2, res: 'Pareceu oportunista.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_45', 'FAMÍLIAS COBRAM HOSPITAIS',
        'Famílias afetadas por hospitais aparecem no comício. Silêncio na plateia.',
        [
            { lbl: 'FAZER PIADA E SEGUIR', votes: 2, res: 'Risada nervosa. Metade indignada.', scandal: 3 },
            { lbl: 'PEDIR DESCULPAS (HON > 2)', votes: 1, res: 'Tom sério surpreendeu quem esperava meme.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'CULPAR INTERNET', votes: -2, res: 'Meme de desculpa nasce em 6 minutos.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', topic: 'hospitais' }),

    ev('ec_46', 'ZAP DA MÃE SOBRE PIX',
        'Dataholle estampa manchete: "PIX ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'ABRAÇO PLATÉIA (CAR > 2)', votes: 3, res: 'Calor humano — e suor compartilhado.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MEME ARRISCADO', votes: -5, res: 'Backfire total. Trending topic negativo.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário virou herói involuntário do Twitter.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_47', 'FACT-CHECK AO VIVO: EMENDAS',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de emendas.',
        [
            { lbl: 'GRAVAR TIKTOK (FUND)', votes: 4, res: 'Algoritmo confuso, jovens curiosos.', scandal: 2, fund: -1 },
            { lbl: 'RECUSAR REDES', votes: -2, res: 'Classificado como tiozão digital.' },
            { lbl: 'MANDAR ASSESSOR DANÇAR', votes: 1, res: 'Assessor pediu demissão no intervalo.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_48', 'TREND ROUBA FRASE DE AGROTÓXICO',
        'Comitê descobre planilha sobre agrotóxico escrita em Comic Sans. Imprensa pede explicação em 8 minutos.',
        [
            { lbl: 'PROMESSA IMPOSSÍVEL', votes: 5, res: 'Multidão em delírio. Especialistas em choque.', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', votes: 2, res: 'Verdade dita. Silêncio constrangedor.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('ec_49', 'COMIC SANS NO OFÍCIO DE PRIVATIZAÇ',
        'Viraliza áudio de {name} sobre privatização — contexto ausente, indignação presente.',
        [
            { lbl: 'ATACAR DATAHOLLE (AMB > 2)', votes: 2, res: 'Guerra com imprensa declarada.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'ENTREVISTA EXCLUSIVA', votes: 3, res: 'Manchete amigável por 24 horas.', fund: -1 },
            { lbl: 'SILÊNCIO ESTRATÉGICO', votes: -3, res: 'Vácuo preenchido por especulação.' },
            { lbl: 'LEAK PROPOSITAL (MAN > 3)', votes: 1, res: 'Caos controlado — talvez.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 6 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_50', 'DATAHOLLE FLAGRA APOSENTADORIA',
        'Aliado promete aposentadoria "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'ABRAÇAR BOLINHA', votes: 3, res: 'Pets e humanos divididos.', setFlag: 'bolinha_meme' },
            { lbl: 'EXIGIR DESCLASSIFICAÇÃO', votes: -2, res: 'Pareceu autoritário com cães.', scandal: 6, vsRival: true },
            { lbl: 'MINISTÉRIO PET', votes: 2, res: 'Donos de pets consideraram.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_51', 'BOLINHA OPINA SOBRE COMBUSTÍVEL',
        '{rival} exibe gráfico de combustível invertido. Plateia aplaude o eixo errado.',
        [
            { lbl: 'DEVOLVER DOAÇÃO (HON > 2)', votes: 1, res: 'Integridade reconhecida.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'NEGAR IRREGULARIDADE (MAN > 3)', votes: 2, res: 'Sobreviveu por hoje.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ATACAR VEÍCULO', votes: 3, res: 'Guerra aberta com redação.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', topic: 'combustível' }),

    ev('ec_52', 'MEME DE ALUGUEL SEM CONTEXTO',
        'Protesto simultâneo contra posição em aluguel. Helicóptero filma seu café.',
        [
            { lbl: 'PRIORIZAR 3 PROMESSAS (INT > 3)', votes: 2, res: 'Adulto na sala.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'NOVAS PROMESSAS MAIORES', votes: 3, res: 'Problema adiado com estilo.', scandal: 5, promises: 2 },
            { lbl: 'CULPAR CONGRESSO (MAN > 2)', votes: 2, res: 'Clássico político em HD.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_53', 'PROMESSA DE DENGUE VIRA PDF',
        'Fact-checker ao vivo questiona cifra de dengue. Assessor apaga slide.',
        [
            { lbl: 'POSIÇÃO TÉCNICA', votes: 2, res: 'Boa para quem ainda acredita em planilha.' },
            { lbl: 'POSIÇÃO EMOCIONAL (CAR > 3)', votes: 4, res: 'Lágrima opcional, impacto garantido.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'POSIÇÃO MEME', votes: -3, res: 'Virou áudio de WhatsApp.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_54', 'CPI LÊ RELATÓRIO DE ENCHENTE',
        'Relatório sério sobre enchente contradiz promessa da semana passada. CPI ameaça convocar.',
        [
            { lbl: 'PROMETER COM DATA', votes: 2, res: 'Compromisso anotado na agenda de {name}.', promises: 1 },
            { lbl: 'EVITAR TEMA', votes: -2, res: 'Fugiu do assunto. Dataholle notou.' },
            { lbl: 'DETALHAR (INT > 2)', votes: 3, res: 'Planilha salvou a tarde.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'enchente' }),

    ev('ec_55', 'PASTEL OU APLICATIVO?',
        'Apagão interrompe live sobre aplicativo. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'PIADA (CAR > 2)', votes: 2, res: 'Timing salvou — metade riu, metade cruzou os braços.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: '{rivalShort} rebate no intervalo.', scandal: 3, vsRival: true },
            { lbl: 'PEDIR ADIAMENTO', votes: -3, res: 'Pareceu inseguro diante das câmeras.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent' }),

    ev('ec_56', 'ZAP DA MÃE SOBRE INFLUENCER',
        'Mãe de {name} comenta influencer no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'GASTAR CAIXA (FUND)', votes: 3, res: 'Anúncio caro no horário nobre.', fund: -2 },
            { lbl: 'NEGAR TUDO (MAN > 2)', votes: 1, res: 'Narrativa paralela no ar.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'ASSUMIR ERRO', votes: -1, res: 'Honesto e numericamente fraco.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_57', 'FACT-CHECK AO VIVO: CPI',
        'TikTok corta fala sobre CPI em loop de 2 segundos. Soa como confissão.',
        [
            { lbl: 'UNIR BASE', votes: 2, res: 'Discurso curto, aplauso moderado.' },
            { lbl: 'CULPAR GESTÃO ANTERIOR', votes: 1, res: 'Clássico que nunca envelhece mal.' },
            { lbl: 'MEME ARRISCADO', votes: -4, res: 'Backfire imediato nas redes.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', topic: 'CPI' }),

    ev('ec_58', 'TREND ROUBA FRASE DE URNA',
        'Dataholle estampa manchete: "urna ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'ABRAÇAR ABSURDO (CAR > 2)', votes: 4, res: 'Virou trend antes do jornal das 18h.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR AO VIVO (HON > 2)', votes: 1, res: 'Matou metade do hype, ganhou respeito técnico.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EVITAR COMENTÁRIO', votes: -2, res: 'Silêncio interpretado como culpa.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_59', 'COMIC SANS NO OFÍCIO DE CARTÓRIO',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de cartório.',
        [
            { lbl: 'DOBRAR APOSTA (AMB > 2)', votes: 2, res: 'Audácia midiática. Assessor envelheceu 5 anos.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MAIS', votes: 2, res: 'Promessa empilhada na pilha de promessas.', promises: 1 },
            { lbl: 'CONTRATAR ADVOGADO (FUND)', votes: 0, res: 'Processo lento, meme rápido.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_60', 'DATAHOLLE FLAGRA SINDICATO',
        'Comitê descobre planilha sobre sindicato escrita em Comic Sans. Imprensa pede explicação em 8 minutos.',
        [
            { lbl: 'NÚMEROS NA PLANILHA (INT > 2)', votes: 3, res: 'Único candidato com dado na mesa.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: 'Desvio funcionou por 20 minutos.', scandal: 5, vsRival: true },
            { lbl: 'SAIR CORRENDO', votes: -4, res: 'Foto do salto viraliza com legenda irônica.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('ec_61', 'BOLINHA OPINA SOBRE IGREJA',
        'Viraliza áudio de {name} sobre igreja — contexto ausente, indignação presente.',
        [
            { lbl: 'POSICIONAMENTO SÓBRIO', votes: 2, res: 'Imprensa anota sem meme.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VISITAR VÍTIMAS', votes: 3, res: 'Foto forte no noticiário.', fund: -1 },
            { lbl: 'MINIMIZAR', votes: -5, res: 'Tom frio condenado em editorial.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_62', 'MEME DE TORCIDA SEM CONTEXTO',
        'Aliado promete torcida "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'PLANO EM 3 PONTOS (INT > 3)', votes: 4, res: 'Técnico e convincente — raro na campanha.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER INVESTIGAÇÃO', votes: 1, res: 'Cautela registrada.', promises: 1 },
            { lbl: 'PIVOT PARA RIVAL', votes: -2, res: 'Pareceu oportunista.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_63', 'APAGÃO DURANTE DEBATE DE MANIFESTAÇ',
        'Apagão durante entrevista sobre manifestação. Você fala no escuro; rival tem gerador.',
        [
            { lbl: 'FAZER PIADA E SEGUIR', votes: 2, res: 'Risada nervosa. Metade indignada.', scandal: 3 },
            { lbl: 'PEDIR DESCULPAS (HON > 2)', votes: 1, res: 'Tom sério surpreendeu quem esperava meme.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'CULPAR INTERNET', votes: -2, res: 'Meme de desculpa nasce em 6 minutos.', opponentGain: { op_media: 2 } },
            { lbl: 'PUBLICAR ESCLARECIMENTO', votes: 0, res: 'Nota técnica sem brilho, com credibilidade.', scandal: -2, fund: 1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'manifestação' }),

    ev('ec_64', 'LIXEIRA AZUL VS DEEPFAKE',
        'Protesto simultâneo contra posição em deepfake. Helicóptero filma seu café.',
        [
            { lbl: 'ABRAÇO PLATÉIA (CAR > 2)', votes: 3, res: 'Calor humano — e suor compartilhado.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MEME ARRISCADO', votes: -5, res: 'Backfire total. Trending topic negativo.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário virou herói involuntário do Twitter.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_65', 'PASTEL OU WHATSAPP?',
        'Fact-checker ao vivo questiona cifra de WhatsApp. Assessor apaga slide.',
        [
            { lbl: 'GRAVAR TIKTOK (FUND)', votes: 4, res: 'Algoritmo confuso, jovens curiosos.', scandal: 2, fund: -1 },
            { lbl: 'RECUSAR REDES', votes: -2, res: 'Classificado como tiozão digital.' },
            { lbl: 'MANDAR ASSESSOR DANÇAR', votes: 1, res: 'Assessor pediu demissão no intervalo.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_66', 'ZAP DA MÃE SOBRE TIKTOK',
        'Bolinha ladra durante entrevista sobre TikTok. Hashtag #CãoEconomista.',
        [
            { lbl: 'PROMESSA IMPOSSÍVEL', votes: 5, res: 'Multidão em delírio. Especialistas em choque.', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', votes: 2, res: 'Verdade dita. Silêncio constrangedor.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], difficulty: 'hard', npc: 'crowd', topic: 'TikTok' }),

    ev('ec_67', 'FACT-CHECK AO VIVO: PODCAST',
        'Apagão interrompe live sobre podcast. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'ATACAR DATAHOLLE (AMB > 2)', votes: 2, res: 'Guerra com imprensa declarada.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'ENTREVISTA EXCLUSIVA', votes: 3, res: 'Manchete amigável por 24 horas.', fund: -1 },
            { lbl: 'SILÊNCIO ESTRATÉGICO', votes: -3, res: 'Vácuo preenchido por especulação.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_68', 'TREND ROUBA FRASE DE ENQUETE',
        'Mãe de {name} comenta enquete no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'ABRAÇAR BOLINHA', votes: 3, res: 'Pets e humanos divididos.', setFlag: 'bolinha_meme' },
            { lbl: 'EXIGIR DESCLASSIFICAÇÃO', votes: -2, res: 'Pareceu autoritário com cães.', scandal: 6, vsRival: true },
            { lbl: 'MINISTÉRIO PET', votes: 2, res: 'Donos de pets consideraram.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_69', 'COMIC SANS NO OFÍCIO DE INTELIGÊNC',
        'TikTok corta fala sobre inteligência artificial em loop de 2 segundos. Soa como confissão.',
        [
            { lbl: 'DEVOLVER DOAÇÃO (HON > 2)', votes: 1, res: 'Integridade reconhecida.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'NEGAR IRREGULARIDADE (MAN > 3)', votes: 2, res: 'Sobreviveu por hoje.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ATACAR VEÍCULO', votes: 3, res: 'Guerra aberta com redação.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', topic: 'inteligência artificial' }),

    ev('ec_70', 'DATAHOLLE FLAGRA 5G',
        'Dataholle estampa manchete: "5G ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'PRIORIZAR 3 PROMESSAS (INT > 3)', votes: 2, res: 'Adulto na sala.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'NOVAS PROMESSAS MAIORES', votes: 3, res: 'Problema adiado com estilo.', scandal: 5, promises: 2 },
            { lbl: 'CULPAR CONGRESSO (MAN > 2)', votes: 2, res: 'Clássico político em HD.', req: { s: 'MANIPULACAO', v: 2 } },
            { lbl: 'LISTAR SÓ AS FÁCEIS', votes: -1, res: 'Jornalista anota a omissão.', requiresPromisesGte: 4, hidden: true },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

    ev('ec_71', 'BOLINHA OPINA SOBRE UBER',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de Uber.',
        [
            { lbl: 'POSIÇÃO TÉCNICA', votes: 2, res: 'Boa para quem ainda acredita em planilha.' },
            { lbl: 'POSIÇÃO EMOCIONAL (CAR > 3)', votes: 4, res: 'Lágrima opcional, impacto garantido.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'POSIÇÃO MEME', votes: -3, res: 'Virou áudio de WhatsApp.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd' }),

    ev('ec_72', 'CRISE EM FOGUETE',
        'Crise real em foguete. Jornalistas pedem posição sem piada. Assessor sussurra: "respire antes".',
        [
            { lbl: 'PROMETER COM DATA', votes: 2, res: 'Compromisso anotado na agenda de {name}.', promises: 1 },
            { lbl: 'EVITAR TEMA', votes: -2, res: 'Fugiu do assunto. Dataholle notou.' },
            { lbl: 'DETALHAR (INT > 2)', votes: 3, res: 'Planilha salvou a tarde.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('ec_73', 'PROMESSA DE TETO DE GASTOS VIRA PDF',
        'Viraliza áudio de {name} sobre teto de gastos — contexto ausente, indignação presente.',
        [
            { lbl: 'PIADA (CAR > 2)', votes: 2, res: 'Timing salvou — metade riu, metade cruzou os braços.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: '{rivalShort} rebate no intervalo.', scandal: 3, vsRival: true },
            { lbl: 'PEDIR ADIAMENTO', votes: -3, res: 'Pareceu inseguro diante das câmeras.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_74', 'LIXEIRA AZUL VS AUXÍLIO',
        'Aliado promete auxílio "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'GASTAR CAIXA (FUND)', votes: 3, res: 'Anúncio caro no horário nobre.', fund: -2 },
            { lbl: 'NEGAR TUDO (MAN > 2)', votes: 1, res: 'Narrativa paralela no ar.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'ASSUMIR ERRO', votes: -1, res: 'Honesto e numericamente fraco.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_75', 'PASTEL OU BOIADA?',
        '{rival} exibe gráfico de boiada invertido. Plateia aplaude o eixo errado.',
        [
            { lbl: 'UNIR BASE', votes: 2, res: 'Discurso curto, aplauso moderado.' },
            { lbl: 'CULPAR GESTÃO ANTERIOR', votes: 1, res: 'Clássico que nunca envelhece mal.' },
            { lbl: 'MEME ARRISCADO', votes: -4, res: 'Backfire imediato nas redes.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', topic: 'boiada' }),

    ev('ec_76', 'ZAP DA MÃE SOBRE CAPIVARA',
        'Protesto simultâneo contra posição em capivara. Helicóptero filma seu café.',
        [
            { lbl: 'ABRAÇAR ABSURDO (CAR > 2)', votes: 4, res: 'Virou trend antes do jornal das 18h.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR AO VIVO (HON > 2)', votes: 1, res: 'Matou metade do hype, ganhou respeito técnico.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EVITAR COMENTÁRIO', votes: -2, res: 'Silêncio interpretado como culpa.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ec_77', 'FACT-CHECK AO VIVO: METRÔ FANTASMA',
        'Fact-checker ao vivo questiona cifra de metrô fantasma. Assessor apaga slide.',
        [
            { lbl: 'DOBRAR APOSTA (AMB > 2)', votes: 2, res: 'Audácia midiática. Assessor envelheceu 5 anos.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MAIS', votes: 2, res: 'Promessa empilhada na pilha de promessas.', promises: 1 },
            { lbl: 'CONTRATAR ADVOGADO (FUND)', votes: 0, res: 'Processo lento, meme rápido.', fund: -2 },
            { lbl: 'TRANSPARÊNCIA RÁPIDA', votes: 0, res: 'Postou nota curta. Crise contida.', scandal: -2, fund: 1 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], difficulty: 'hard', npc: 'crowd' }),

    ev('ec_78', 'TREND ROUBA FRASE DE PASTEL',
        'Bolinha ladra durante entrevista sobre pastel. Hashtag #CãoEconomista.',
        [
            { lbl: 'NÚMEROS NA PLANILHA (INT > 2)', votes: 3, res: 'Único candidato com dado na mesa.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: 'Desvio funcionou por 20 minutos.', scandal: 5, vsRival: true },
            { lbl: 'SAIR CORRENDO', votes: -4, res: 'Foto do salto viraliza com legenda irônica.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', topic: 'pastel' }),

    ev('ec_79', 'COMIC SANS NO OFÍCIO DE LIXEIRA AZ',
        'Apagão interrompe live sobre lixeira azul. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'POSICIONAMENTO SÓBRIO', votes: 2, res: 'Imprensa anota sem meme.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VISITAR VÍTIMAS', votes: 3, res: 'Foto forte no noticiário.', fund: -1 },
            { lbl: 'MINIMIZAR', votes: -5, res: 'Tom frio condenado em editorial.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd' }),

    ev('ec_80', 'DATAHOLLE FLAGRA DATAHOLLE',
        'Mãe de {name} comenta Dataholle no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'PLANO EM 3 PONTOS (INT > 3)', votes: 4, res: 'Técnico e convincente — raro na campanha.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER INVESTIGAÇÃO', votes: 1, res: 'Cautela registrada.', promises: 1 },
            { lbl: 'PIVOT PARA RIVAL', votes: -2, res: 'Pareceu oportunista.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('ec_81', 'FAMÍLIAS COBRAM BOLINHA',
        'Famílias afetadas por Bolinha aparecem no comício. Silêncio na plateia.',
        [
            { lbl: 'FAZER PIADA E SEGUIR', votes: 2, res: 'Risada nervosa. Metade indignada.', scandal: 3 },
            { lbl: 'PEDIR DESCULPAS (HON > 2)', votes: 1, res: 'Tom sério surpreendeu quem esperava meme.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'CULPAR INTERNET', votes: -2, res: 'Meme de desculpa nasce em 6 minutos.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', topic: 'Bolinha' }),

    ev('ec_82', 'MEME DE GERADOR ELÉTRICO SEM CONTEXTO',
        'Dataholle estampa manchete: "gerador elétrico ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'ABRAÇO PLATÉIA (CAR > 2)', votes: 3, res: 'Calor humano — e suor compartilhado.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MEME ARRISCADO', votes: -5, res: 'Backfire total. Trending topic negativo.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário virou herói involuntário do Twitter.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd' }),

    ev('ec_83', 'PROMESSA DE MEME SEM CONTE VIRA PDF',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de meme sem contexto.',
        [
            { lbl: 'GRAVAR TIKTOK (FUND)', votes: 4, res: 'Algoritmo confuso, jovens curiosos.', scandal: 2, fund: -1 },
            { lbl: 'RECUSAR REDES', votes: -2, res: 'Classificado como tiozão digital.' },
            { lbl: 'MANDAR ASSESSOR DANÇAR', votes: 1, res: 'Assessor pediu demissão no intervalo.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd' }),

    ev('ec_84', 'LIXEIRA AZUL VS COMIC SANS',
        'Comitê descobre planilha sobre Comic Sans escrita em Comic Sans. Imprensa pede explicação em 8 minutos.',
        [
            { lbl: 'PROMESSA IMPOSSÍVEL', votes: 5, res: 'Multidão em delírio. Especialistas em choque.', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', votes: 2, res: 'Verdade dita. Silêncio constrangedor.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('ec_85', 'PASTEL OU ESTAGIÁRIO?',
        'Viraliza áudio de {name} sobre estagiário — contexto ausente, indignação presente.',
        [
            { lbl: 'ATACAR DATAHOLLE (AMB > 2)', votes: 2, res: 'Guerra com imprensa declarada.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'ENTREVISTA EXCLUSIVA', votes: 3, res: 'Manchete amigável por 24 horas.', fund: -1 },
            { lbl: 'SILÊNCIO ESTRATÉGICO', votes: -3, res: 'Vácuo preenchido por especulação.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent' }),

];
