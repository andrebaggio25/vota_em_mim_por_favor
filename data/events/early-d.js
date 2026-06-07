import { ev } from './helpers.js';

export const EARLY_D_EVENTS = [
    ev('ed_1', 'PROMETEU PIX E ENTREGOU PDF',
        'Viraliza áudio de {name} sobre hospitais — contexto ausente, indignação presente.',
        [
            { lbl: 'ABRAÇAR ABSURDO (CAR > 2)', votes: 4, res: 'Virou trend antes do jornal das 18h.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR AO VIVO (HON > 2)', votes: 1, res: 'Matou metade do hype, ganhou respeito técnico.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EVITAR COMENTÁRIO', votes: -2, res: 'Silêncio interpretado como culpa.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'hospitais' }),

    ev('ed_2', 'DANCINHA PATRIOTA CORTADA',
        'Aliado promete PIX "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'DOBRAR APOSTA (AMB > 2)', votes: 2, res: 'Audácia midiática. Assessor envelheceu 5 anos.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MAIS', votes: 2, res: 'Promessa empilhada na pilha de promessas.', promises: 1 },
            { lbl: 'CONTRATAR ADVOGADO (FUND)', votes: 0, res: 'Processo lento, meme rápido.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'PIX' }),

    ev('ed_3', 'GRÁFICO DE CABEÇA PARA BAIXO',
        '{rival} exibe gráfico de emendas invertido. Plateia aplaude o eixo errado.',
        [
            { lbl: 'NÚMEROS NA PLANILHA (INT > 2)', votes: 3, res: 'Único candidato com dado na mesa.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: 'Desvio funcionou por 20 minutos.', scandal: 5, vsRival: true },
            { lbl: 'SAIR CORRENDO', votes: -4, res: 'Foto do salto viraliza com legenda irônica.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'emendas' }),

    ev('ed_4', 'BOLINHA APROVA SEU PLANO',
        'Protesto simultâneo contra posição em agrotóxico. Helicóptero filma seu café.',
        [
            { lbl: 'POSICIONAMENTO SÓBRIO', votes: 2, res: 'Imprensa anota sem meme.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VISITAR VÍTIMAS', votes: 3, res: 'Foto forte no noticiário.', fund: -1 },
            { lbl: 'MINIMIZAR', votes: -5, res: 'Tom frio condenado em editorial.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('ed_5', 'CPI PEDE SENHA DO ZAP',
        'Fact-checker ao vivo questiona cifra de privatização. Assessor apaga slide.',
        [
            { lbl: 'PLANO EM 3 PONTOS (INT > 3)', votes: 4, res: 'Técnico e convincente — raro na campanha.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER INVESTIGAÇÃO', votes: 1, res: 'Cautela registrada.', promises: 1 },
            { lbl: 'PIVOT PARA RIVAL', votes: -2, res: 'Pareceu oportunista.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'privatização' }),

    ev('ed_6', 'EMENDA VIRA EMOJI DE FOGUETE',
        'Bolinha ladra durante entrevista sobre aposentadoria. Hashtag #CãoEconomista.',
        [
            { lbl: 'FAZER PIADA E SEGUIR', votes: 2, res: 'Risada nervosa. Metade indignada.', scandal: 3 },
            { lbl: 'PEDIR DESCULPAS (HON > 2)', votes: 1, res: 'Tom sério surpreendeu quem esperava meme.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'CULPAR INTERNET', votes: -2, res: 'Meme de desculpa nasce em 6 minutos.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aposentadoria' }),

    ev('ed_7', 'GREVE PARALISA CIDADE',
        'Apagão durante entrevista sobre combustível. Você fala no escuro; rival tem gerador.',
        [
            { lbl: 'ABRAÇO PLATÉIA (CAR > 2)', votes: 3, res: 'Calor humano — e suor compartilhado.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MEME ARRISCADO', votes: -5, res: 'Backfire total. Trending topic negativo.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário virou herói involuntário do Twitter.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'combustível' }),

    ev('ed_8', 'LIVE CAI, RIVAL BRILHA',
        'Mãe de {name} comenta aluguel no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'GRAVAR TIKTOK (FUND)', votes: 4, res: 'Algoritmo confuso, jovens curiosos.', scandal: 2, fund: -1 },
            { lbl: 'RECUSAR REDES', votes: -2, res: 'Classificado como tiozão digital.' },
            { lbl: 'MANDAR ASSESSOR DANÇAR', votes: 1, res: 'Assessor pediu demissão no intervalo.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aluguel' }),

    ev('ed_9', 'PASTA VAZIA VIROU METÁFORA',
        'TikTok corta fala sobre dengue em loop de 2 segundos. Soa como confissão.',
        [
            { lbl: 'PROMESSA IMPOSSÍVEL', votes: 5, res: 'Multidão em delírio. Especialistas em choque.', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', votes: 2, res: 'Verdade dita. Silêncio constrangedor.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'dengue' }),

    ev('ed_10', 'MANIFESTANTE PEDE SELFIE',
        'Dataholle estampa manchete: "enchente ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'ATACAR DATAHOLLE (AMB > 2)', votes: 2, res: 'Guerra com imprensa declarada.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'ENTREVISTA EXCLUSIVA', votes: 3, res: 'Manchete amigável por 24 horas.', fund: -1 },
            { lbl: 'SILÊNCIO ESTRATÉGICO', votes: -3, res: 'Vácuo preenchido por especulação.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'enchente' }),

    ev('ed_11', 'INFLUENCER EXIGE FILTRO',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de aplicativo.',
        [
            { lbl: 'ABRAÇAR BOLINHA', votes: 3, res: 'Pets e humanos divididos.', setFlag: 'bolinha_meme' },
            { lbl: 'EXIGIR DESCLASSIFICAÇÃO', votes: -2, res: 'Pareceu autoritário com cães.', scandal: 6, vsRival: true },
            { lbl: 'MINISTÉRIO PET', votes: 2, res: 'Donos de pets consideraram.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['economy'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aplicativo' }),

    ev('ed_12', 'TORCIDA ERRA SEU NÚMERO',
        'Comitê descobre planilha sobre influencer escrita em Comic Sans. Imprensa pede explicação em 8 minutos.',
        [
            { lbl: 'DEVOLVER DOAÇÃO (HON > 2)', votes: 1, res: 'Integridade reconhecida.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'NEGAR IRREGULARIDADE (MAN > 3)', votes: 2, res: 'Sobreviveu por hoje.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ATACAR VEÍCULO', votes: 3, res: 'Guerra aberta com redação.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('ed_13', 'DEEPFAKE DO SEU ABRAÇO',
        'Viraliza áudio de {name} sobre CPI — contexto ausente, indignação presente.',
        [
            { lbl: 'PRIORIZAR 3 PROMESSAS (INT > 3)', votes: 2, res: 'Adulto na sala.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'NOVAS PROMESSAS MAIORES', votes: 3, res: 'Problema adiado com estilo.', scandal: 5, promises: 2 },
            { lbl: 'CULPAR CONGRESSO (MAN > 2)', votes: 2, res: 'Clássico político em HD.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'CPI' }),

    ev('ed_14', 'ATAQUE A ESCOLA — POSICIONAMENTO',
        'Relatório sério sobre urna contradiz promessa da semana passada. CPI ameaça convocar.',
        [
            { lbl: 'POSIÇÃO TÉCNICA', votes: 2, res: 'Boa para quem ainda acredita em planilha.' },
            { lbl: 'POSIÇÃO EMOCIONAL (CAR > 3)', votes: 4, res: 'Lágrima opcional, impacto garantido.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'POSIÇÃO MEME', votes: -3, res: 'Virou áudio de WhatsApp.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'urna' }),

    ev('ed_15', 'PODCAST DE 4 HORAS',
        '{rival} exibe gráfico de cartório invertido. Plateia aplaude o eixo errado.',
        [
            { lbl: 'PROMETER COM DATA', votes: 2, res: 'Compromisso anotado na agenda de {name}.', promises: 1 },
            { lbl: 'EVITAR TEMA', votes: -2, res: 'Fugiu do assunto. Dataholle notou.' },
            { lbl: 'DETALHAR (INT > 2)', votes: 3, res: 'Planilha salvou a tarde.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'cartório' }),

    ev('ed_16', 'ENQUETE ERRADA NO AR',
        'Protesto simultâneo contra posição em sindicato. Helicóptero filma seu café.',
        [
            { lbl: 'PIADA (CAR > 2)', votes: 2, res: 'Timing salvou — metade riu, metade cruzou os braços.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: '{rivalShort} rebate no intervalo.', scandal: 3, vsRival: true },
            { lbl: 'PEDIR ADIAMENTO', votes: -3, res: 'Pareceu inseguro diante das câmeras.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('ed_17', 'CARTOLA SORRI NO SEU TURN',
        'Fact-checker ao vivo questiona cifra de igreja. Assessor apaga slide.',
        [
            { lbl: 'GASTAR CAIXA (FUND)', votes: 3, res: 'Anúncio caro no horário nobre.', fund: -2 },
            { lbl: 'NEGAR TUDO (MAN > 2)', votes: 1, res: 'Narrativa paralela no ar.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'ASSUMIR ERRO', votes: -1, res: 'Honesto e numericamente fraco.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'igreja' }),

    ev('ed_18', 'BRITO PROMETE PASTEL',
        'Bolinha ladra durante entrevista sobre torcida. Hashtag #CãoEconomista.',
        [
            { lbl: 'UNIR BASE', votes: 2, res: 'Discurso curto, aplauso moderado.' },
            { lbl: 'CULPAR GESTÃO ANTERIOR', votes: 1, res: 'Clássico que nunca envelhece mal.' },
            { lbl: 'MEME ARRISCADO', votes: -4, res: 'Backfire imediato nas redes.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'torcida' }),

    ev('ed_19', 'TREND ROUBA SUA FRASE',
        'Apagão interrompe live sobre manifestação. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'ABRAÇAR ABSURDO (CAR > 2)', votes: 4, res: 'Virou trend antes do jornal das 18h.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR AO VIVO (HON > 2)', votes: 1, res: 'Matou metade do hype, ganhou respeito técnico.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EVITAR COMENTÁRIO', votes: -2, res: 'Silêncio interpretado como culpa.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'manifestação' }),

    ev('ed_20', 'MEME SEM CONTEXTO',
        'Mãe de {name} comenta deepfake no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'DOBRAR APOSTA (AMB > 2)', votes: 2, res: 'Audácia midiática. Assessor envelheceu 5 anos.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MAIS', votes: 2, res: 'Promessa empilhada na pilha de promessas.', promises: 1 },
            { lbl: 'CONTRATAR ADVOGADO (FUND)', votes: 0, res: 'Processo lento, meme rápido.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'deepfake' }),

    ev('ed_21', 'DENÚNCIA SEM MEME',
        'Famílias afetadas por WhatsApp aparecem no comício. Silêncio na plateia.',
        [
            { lbl: 'NÚMEROS NA PLANILHA (INT > 2)', votes: 3, res: 'Único candidato com dado na mesa.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: 'Desvio funcionou por 20 minutos.', scandal: 5, vsRival: true },
            { lbl: 'SAIR CORRENDO', votes: -4, res: 'Foto do salto viraliza com legenda irônica.' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'WhatsApp' }),

    ev('ed_22', 'ASSESSOR CURTE RIVAL',
        'Dataholle estampa manchete: "TikTok ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'POSICIONAMENTO SÓBRIO', votes: 2, res: 'Imprensa anota sem meme.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VISITAR VÍTIMAS', votes: 3, res: 'Foto forte no noticiário.', fund: -1 },
            { lbl: 'MINIMIZAR', votes: -5, res: 'Tom frio condenado em editorial.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'TikTok' }),

    ev('ed_23', 'URNA TESTE APITA',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de podcast.',
        [
            { lbl: 'PLANO EM 3 PONTOS (INT > 3)', votes: 4, res: 'Técnico e convincente — raro na campanha.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER INVESTIGAÇÃO', votes: 1, res: 'Cautela registrada.', promises: 1 },
            { lbl: 'PIVOT PARA RIVAL', votes: -2, res: 'Pareceu oportunista.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'podcast' }),

    ev('ed_24', 'COMIC SANS NO OFÍCIO',
        'Comitê descobre planilha sobre enquete escrita em Comic Sans. Imprensa pede explicação em 8 minutos.',
        [
            { lbl: 'FAZER PIADA E SEGUIR', votes: 2, res: 'Risada nervosa. Metade indignada.', scandal: 3 },
            { lbl: 'PEDIR DESCULPAS (HON > 2)', votes: 1, res: 'Tom sério surpreendeu quem esperava meme.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'CULPAR INTERNET', votes: -2, res: 'Meme de desculpa nasce em 6 minutos.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('ed_25', 'LIXEIRA AZUL EM ALTA',
        'Viraliza áudio de {name} sobre inteligência artificial — contexto ausente, indignação presente.',
        [
            { lbl: 'ABRAÇO PLATÉIA (CAR > 2)', votes: 3, res: 'Calor humano — e suor compartilhado.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MEME ARRISCADO', votes: -5, res: 'Backfire total. Trending topic negativo.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário virou herói involuntário do Twitter.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'inteligência artificial' }),

    ev('ed_26', 'CAPivara NA ENQUETE',
        'Aliado promete 5G "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'GRAVAR TIKTOK (FUND)', votes: 4, res: 'Algoritmo confuso, jovens curiosos.', scandal: 2, fund: -1 },
            { lbl: 'RECUSAR REDES', votes: -2, res: 'Classificado como tiozão digital.' },
            { lbl: 'MANDAR ASSESSOR DANÇAR', votes: 1, res: 'Assessor pediu demissão no intervalo.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: '5G' }),

    ev('ed_27', 'FOGUETE NO ORÇAMENTO',
        '{rival} exibe gráfico de Uber invertido. Plateia aplaude o eixo errado.',
        [
            { lbl: 'PROMESSA IMPOSSÍVEL', votes: 5, res: 'Multidão em delírio. Especialistas em choque.', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', votes: 2, res: 'Verdade dita. Silêncio constrangedor.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Uber' }),

    ev('ed_28', 'FILA DE HOSPITAL AO VIVO',
        'Crise real em foguete. Jornalistas pedem posição sem piada. Assessor sussurra: "respire antes".',
        [
            { lbl: 'ATACAR DATAHOLLE (AMB > 2)', votes: 2, res: 'Guerra com imprensa declarada.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'ENTREVISTA EXCLUSIVA', votes: 3, res: 'Manchete amigável por 24 horas.', fund: -1 },
            { lbl: 'SILÊNCIO ESTRATÉGICO', votes: -3, res: 'Vácuo preenchido por especulação.' },
            { lbl: 'LEAK PROPOSITAL (MAN > 3)', votes: 1, res: 'Caos controlado — talvez.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 6 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('ed_29', 'ESTAGIÁRIO VIRou HERÓI',
        'Fact-checker ao vivo questiona cifra de teto de gastos. Assessor apaga slide.',
        [
            { lbl: 'ABRAÇAR BOLINHA', votes: 3, res: 'Pets e humanos divididos.', setFlag: 'bolinha_meme' },
            { lbl: 'EXIGIR DESCLASSIFICAÇÃO', votes: -2, res: 'Pareceu autoritário com cães.', scandal: 6, vsRival: true },
            { lbl: 'MINISTÉRIO PET', votes: 2, res: 'Donos de pets consideraram.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'teto de gastos' }),

    ev('ed_30', 'MICROFONE ABERTO NO CHURRASCO',
        'Bolinha ladra durante entrevista sobre auxílio. Hashtag #CãoEconomista.',
        [
            { lbl: 'DEVOLVER DOAÇÃO (HON > 2)', votes: 1, res: 'Integridade reconhecida.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'NEGAR IRREGULARIDADE (MAN > 3)', votes: 2, res: 'Sobreviveu por hoje.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ATACAR VEÍCULO', votes: 3, res: 'Guerra aberta com redação.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'auxílio' }),

    ev('ed_31', 'PROMETEU PIX E ENTREGOU PDF',
        'Apagão interrompe live sobre boiada. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'PRIORIZAR 3 PROMESSAS (INT > 3)', votes: 2, res: 'Adulto na sala.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'NOVAS PROMESSAS MAIORES', votes: 3, res: 'Problema adiado com estilo.', scandal: 5, promises: 2 },
            { lbl: 'CULPAR CONGRESSO (MAN > 2)', votes: 2, res: 'Clássico político em HD.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'boiada' }),

    ev('ed_32', 'DANCINHA PATRIOTA CORTADA',
        'Mãe de {name} comenta capivara no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'POSIÇÃO TÉCNICA', votes: 2, res: 'Boa para quem ainda acredita em planilha.' },
            { lbl: 'POSIÇÃO EMOCIONAL (CAR > 3)', votes: 4, res: 'Lágrima opcional, impacto garantido.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'POSIÇÃO MEME', votes: -3, res: 'Virou áudio de WhatsApp.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'capivara' }),

    ev('ed_33', 'GRÁFICO DE CABEÇA PARA BAIXO',
        'TikTok corta fala sobre metrô fantasma em loop de 2 segundos. Soa como confissão.',
        [
            { lbl: 'PROMETER COM DATA', votes: 2, res: 'Compromisso anotado na agenda de {name}.', promises: 1 },
            { lbl: 'EVITAR TEMA', votes: -2, res: 'Fugiu do assunto. Dataholle notou.' },
            { lbl: 'DETALHAR (INT > 2)', votes: 3, res: 'Planilha salvou a tarde.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['promise'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'metrô fantasma' }),

    ev('ed_34', 'BOLINHA APROVA SEU PLANO',
        'Dataholle estampa manchete: "pastel ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'PIADA (CAR > 2)', votes: 2, res: 'Timing salvou — metade riu, metade cruzou os braços.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: '{rivalShort} rebate no intervalo.', scandal: 3, vsRival: true },
            { lbl: 'PEDIR ADIAMENTO', votes: -3, res: 'Pareceu inseguro diante das câmeras.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'pastel' }),

    ev('ed_35', 'FAMÍLIA PEDE RESPOSTA',
        'Apagão durante entrevista sobre lixeira azul. Você fala no escuro; rival tem gerador.',
        [
            { lbl: 'GASTAR CAIXA (FUND)', votes: 3, res: 'Anúncio caro no horário nobre.', fund: -2 },
            { lbl: 'NEGAR TUDO (MAN > 2)', votes: 1, res: 'Narrativa paralela no ar.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'ASSUMIR ERRO', votes: -1, res: 'Honesto e numericamente fraco.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'lixeira azul' }),

    ev('ed_36', 'EMENDA VIRA EMOJI DE FOGUETE',
        'Comitê descobre planilha sobre Dataholle escrita em Comic Sans. Imprensa pede explicação em 8 minutos.',
        [
            { lbl: 'UNIR BASE', votes: 2, res: 'Discurso curto, aplauso moderado.' },
            { lbl: 'CULPAR GESTÃO ANTERIOR', votes: 1, res: 'Clássico que nunca envelhece mal.' },
            { lbl: 'MEME ARRISCADO', votes: -4, res: 'Backfire imediato nas redes.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('ed_37', 'FACT-CHECK EM TEMPO REAL',
        'Viraliza áudio de {name} sobre Bolinha — contexto ausente, indignação presente.',
        [
            { lbl: 'ABRAÇAR ABSURDO (CAR > 2)', votes: 4, res: 'Virou trend antes do jornal das 18h.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR AO VIVO (HON > 2)', votes: 1, res: 'Matou metade do hype, ganhou respeito técnico.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EVITAR COMENTÁRIO', votes: -2, res: 'Silêncio interpretado como culpa.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Bolinha' }),

    ev('ed_38', 'LIVE CAI, RIVAL BRILHA',
        'Aliado promete gerador elétrico "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'DOBRAR APOSTA (AMB > 2)', votes: 2, res: 'Audácia midiática. Assessor envelheceu 5 anos.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MAIS', votes: 2, res: 'Promessa empilhada na pilha de promessas.', promises: 1 },
            { lbl: 'CONTRATAR ADVOGADO (FUND)', votes: 0, res: 'Processo lento, meme rápido.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'gerador elétrico' }),

    ev('ed_39', 'PASTA VAZIA VIROU METÁFORA',
        '{rival} exibe gráfico de meme sem contexto invertido. Plateia aplaude o eixo errado.',
        [
            { lbl: 'NÚMEROS NA PLANILHA (INT > 2)', votes: 3, res: 'Único candidato com dado na mesa.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: 'Desvio funcionou por 20 minutos.', scandal: 5, vsRival: true },
            { lbl: 'SAIR CORRENDO', votes: -4, res: 'Foto do salto viraliza com legenda irônica.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'meme sem contexto' }),

    ev('ed_40', 'MANIFESTANTE PEDE SELFIE',
        'Protesto simultâneo contra posição em Comic Sans. Helicóptero filma seu café.',
        [
            { lbl: 'POSICIONAMENTO SÓBRIO', votes: 2, res: 'Imprensa anota sem meme.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VISITAR VÍTIMAS', votes: 3, res: 'Foto forte no noticiário.', fund: -1 },
            { lbl: 'MINIMIZAR', votes: -5, res: 'Tom frio condenado em editorial.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('ed_41', 'INFLUENCER EXIGE FILTRO',
        'Fact-checker ao vivo questiona cifra de estagiário. Assessor apaga slide.',
        [
            { lbl: 'PLANO EM 3 PONTOS (INT > 3)', votes: 4, res: 'Técnico e convincente — raro na campanha.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER INVESTIGAÇÃO', votes: 1, res: 'Cautela registrada.', promises: 1 },
            { lbl: 'PIVOT PARA RIVAL', votes: -2, res: 'Pareceu oportunista.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'estagiário' }),

    ev('ed_42', 'APAGÃO NACIONAL — CRISE',
        'Relatório sério sobre saneamento contradiz promessa da semana passada. CPI ameaça convocar.',
        [
            { lbl: 'FAZER PIADA E SEGUIR', votes: 2, res: 'Risada nervosa. Metade indignada.', scandal: 3 },
            { lbl: 'PEDIR DESCULPAS (HON > 2)', votes: 1, res: 'Tom sério surpreendeu quem esperava meme.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'CULPAR INTERNET', votes: -2, res: 'Meme de desculpa nasce em 6 minutos.', opponentGain: { op_media: 2 } },
            { lbl: 'PUBLICAR ESCLARECIMENTO', votes: 0, res: 'Nota técnica sem brilho, com credibilidade.', scandal: -2, fund: 1 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'saneamento' }),

    ev('ed_43', 'DEEPFAKE DO SEU ABRAÇO',
        'Apagão interrompe live sobre educação. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'ABRAÇO PLATÉIA (CAR > 2)', votes: 3, res: 'Calor humano — e suor compartilhado.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MEME ARRISCADO', votes: -5, res: 'Backfire total. Trending topic negativo.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário virou herói involuntário do Twitter.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'educação' }),

    ev('ed_44', 'WHATSAPP DA MÃE VAZOU',
        'Mãe de {name} comenta ônibus no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'GRAVAR TIKTOK (FUND)', votes: 4, res: 'Algoritmo confuso, jovens curiosos.', scandal: 2, fund: -1 },
            { lbl: 'RECUSAR REDES', votes: -2, res: 'Classificado como tiozão digital.' },
            { lbl: 'MANDAR ASSESSOR DANÇAR', votes: 1, res: 'Assessor pediu demissão no intervalo.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['scandal'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'ônibus' }),

    ev('ed_45', 'PODCAST DE 4 HORAS',
        'TikTok corta fala sobre hospitais em loop de 2 segundos. Soa como confissão.',
        [
            { lbl: 'PROMESSA IMPOSSÍVEL', votes: 5, res: 'Multidão em delírio. Especialistas em choque.', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', votes: 2, res: 'Verdade dita. Silêncio constrangedor.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'hospitais' }),

    ev('ed_46', 'ENQUETE ERRADA NO AR',
        'Dataholle estampa manchete: "PIX ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'ATACAR DATAHOLLE (AMB > 2)', votes: 2, res: 'Guerra com imprensa declarada.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'ENTREVISTA EXCLUSIVA', votes: 3, res: 'Manchete amigável por 24 horas.', fund: -1 },
            { lbl: 'SILÊNCIO ESTRATÉGICO', votes: -3, res: 'Vácuo preenchido por especulação.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'PIX' }),

    ev('ed_47', 'CARTOLA SORRI NO SEU TURN',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de emendas.',
        [
            { lbl: 'ABRAÇAR BOLINHA', votes: 3, res: 'Pets e humanos divididos.', setFlag: 'bolinha_meme' },
            { lbl: 'EXIGIR DESCLASSIFICAÇÃO', votes: -2, res: 'Pareceu autoritário com cães.', scandal: 6, vsRival: true },
            { lbl: 'MINISTÉRIO PET', votes: 2, res: 'Donos de pets consideraram.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'emendas' }),

    ev('ed_48', 'BRITO PROMETE PASTEL',
        'Comitê descobre planilha sobre agrotóxico escrita em Comic Sans. Imprensa pede explicação em 8 minutos.',
        [
            { lbl: 'DEVOLVER DOAÇÃO (HON > 2)', votes: 1, res: 'Integridade reconhecida.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'NEGAR IRREGULARIDADE (MAN > 3)', votes: 2, res: 'Sobreviveu por hoje.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ATACAR VEÍCULO', votes: 3, res: 'Guerra aberta com redação.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'agrotóxico' }),

    ev('ed_49', 'DENGUE EM ALTA — DEBATE',
        'Famílias afetadas por privatização aparecem no comício. Silêncio na plateia.',
        [
            { lbl: 'PRIORIZAR 3 PROMESSAS (INT > 3)', votes: 2, res: 'Adulto na sala.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'NOVAS PROMESSAS MAIORES', votes: 3, res: 'Problema adiado com estilo.', scandal: 5, promises: 2 },
            { lbl: 'CULPAR CONGRESSO (MAN > 2)', votes: 2, res: 'Clássico político em HD.', req: { s: 'MANIPULACAO', v: 2 } },
            { lbl: 'LISTAR SÓ AS FÁCEIS', votes: -1, res: 'Jornalista anota a omissão.', requiresPromisesGte: 4, hidden: true },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'privatização' }),

    ev('ed_50', 'MEME SEM CONTEXTO',
        'Aliado promete aposentadoria "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'POSIÇÃO TÉCNICA', votes: 2, res: 'Boa para quem ainda acredita em planilha.' },
            { lbl: 'POSIÇÃO EMOCIONAL (CAR > 3)', votes: 4, res: 'Lágrima opcional, impacto garantido.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'POSIÇÃO MEME', votes: -3, res: 'Virou áudio de WhatsApp.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'aposentadoria' }),

    ev('ed_51', 'AGENDA MOSTRA "DORMIR"',
        '{rival} exibe gráfico de combustível invertido. Plateia aplaude o eixo errado.',
        [
            { lbl: 'PROMETER COM DATA', votes: 2, res: 'Compromisso anotado na agenda de {name}.', promises: 1 },
            { lbl: 'EVITAR TEMA', votes: -2, res: 'Fugiu do assunto. Dataholle notou.' },
            { lbl: 'DETALHAR (INT > 2)', votes: 3, res: 'Planilha salvou a tarde.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'combustível' }),

    ev('ed_52', 'ASSESSOR CURTE RIVAL',
        'Protesto simultâneo contra posição em aluguel. Helicóptero filma seu café.',
        [
            { lbl: 'PIADA (CAR > 2)', votes: 2, res: 'Timing salvou — metade riu, metade cruzou os braços.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: '{rivalShort} rebate no intervalo.', scandal: 3, vsRival: true },
            { lbl: 'PEDIR ADIAMENTO', votes: -3, res: 'Pareceu inseguro diante das câmeras.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'aluguel' }),

    ev('ed_53', 'URNA TESTE APITA',
        'Fact-checker ao vivo questiona cifra de dengue. Assessor apaga slide.',
        [
            { lbl: 'GASTAR CAIXA (FUND)', votes: 3, res: 'Anúncio caro no horário nobre.', fund: -2 },
            { lbl: 'NEGAR TUDO (MAN > 2)', votes: 1, res: 'Narrativa paralela no ar.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'ASSUMIR ERRO', votes: -1, res: 'Honesto e numericamente fraco.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'dengue' }),

    ev('ed_54', 'COMIC SANS NO OFÍCIO',
        'Bolinha ladra durante entrevista sobre enchente. Hashtag #CãoEconomista.',
        [
            { lbl: 'UNIR BASE', votes: 2, res: 'Discurso curto, aplauso moderado.' },
            { lbl: 'CULPAR GESTÃO ANTERIOR', votes: 1, res: 'Clássico que nunca envelhece mal.' },
            { lbl: 'MEME ARRISCADO', votes: -4, res: 'Backfire imediato nas redes.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enchente' }),

    ev('ed_55', 'LIXEIRA AZUL EM ALTA',
        'Apagão interrompe live sobre aplicativo. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'ABRAÇAR ABSURDO (CAR > 2)', votes: 4, res: 'Virou trend antes do jornal das 18h.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR AO VIVO (HON > 2)', votes: 1, res: 'Matou metade do hype, ganhou respeito técnico.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EVITAR COMENTÁRIO', votes: -2, res: 'Silêncio interpretado como culpa.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'aplicativo' }),

    ev('ed_56', 'MORTE EM MANIFESTAÇÃO',
        'Crise real em influencer. Jornalistas pedem posição sem piada. Assessor sussurra: "respire antes".',
        [
            { lbl: 'DOBRAR APOSTA (AMB > 2)', votes: 2, res: 'Audácia midiática. Assessor envelheceu 5 anos.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MAIS', votes: 2, res: 'Promessa empilhada na pilha de promessas.', promises: 1 },
            { lbl: 'CONTRATAR ADVOGADO (FUND)', votes: 0, res: 'Processo lento, meme rápido.', fund: -2 },
            { lbl: 'TRANSPARÊNCIA RÁPIDA', votes: 0, res: 'Postou nota curta. Crise contida.', scandal: -2, fund: 1 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'influencer' }),

    ev('ed_57', 'FOGUETE NO ORÇAMENTO',
        'TikTok corta fala sobre CPI em loop de 2 segundos. Soa como confissão.',
        [
            { lbl: 'NÚMEROS NA PLANILHA (INT > 2)', votes: 3, res: 'Único candidato com dado na mesa.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: 'Desvio funcionou por 20 minutos.', scandal: 5, vsRival: true },
            { lbl: 'SAIR CORRENDO', votes: -4, res: 'Foto do salto viraliza com legenda irônica.' },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'CPI' }),

    ev('ed_58', 'IA ESCREVE DISCURSO',
        'Dataholle estampa manchete: "urna ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'POSICIONAMENTO SÓBRIO', votes: 2, res: 'Imprensa anota sem meme.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VISITAR VÍTIMAS', votes: 3, res: 'Foto forte no noticiário.', fund: -1 },
            { lbl: 'MINIMIZAR', votes: -5, res: 'Tom frio condenado em editorial.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'urna' }),

    ev('ed_59', 'ESTAGIÁRIO VIRou HERÓI',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de cartório.',
        [
            { lbl: 'PLANO EM 3 PONTOS (INT > 3)', votes: 4, res: 'Técnico e convincente — raro na campanha.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER INVESTIGAÇÃO', votes: 1, res: 'Cautela registrada.', promises: 1 },
            { lbl: 'PIVOT PARA RIVAL', votes: -2, res: 'Pareceu oportunista.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'cartório' }),

    ev('ed_60', 'MICROFONE ABERTO NO CHURRASCO',
        'Comitê descobre planilha sobre sindicato escrita em Comic Sans. Imprensa pede explicação em 8 minutos.',
        [
            { lbl: 'FAZER PIADA E SEGUIR', votes: 2, res: 'Risada nervosa. Metade indignada.', scandal: 3 },
            { lbl: 'PEDIR DESCULPAS (HON > 2)', votes: 1, res: 'Tom sério surpreendeu quem esperava meme.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'CULPAR INTERNET', votes: -2, res: 'Meme de desculpa nasce em 6 minutos.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'sindicato' }),

    ev('ed_61', 'PROMETEU PIX E ENTREGOU PDF',
        'Viraliza áudio de {name} sobre igreja — contexto ausente, indignação presente.',
        [
            { lbl: 'ABRAÇO PLATÉIA (CAR > 2)', votes: 3, res: 'Calor humano — e suor compartilhado.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MEME ARRISCADO', votes: -5, res: 'Backfire total. Trending topic negativo.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário virou herói involuntário do Twitter.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'igreja' }),

    ev('ed_62', 'DANCINHA PATRIOTA CORTADA',
        'Aliado promete torcida "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'GRAVAR TIKTOK (FUND)', votes: 4, res: 'Algoritmo confuso, jovens curiosos.', scandal: 2, fund: -1 },
            { lbl: 'RECUSAR REDES', votes: -2, res: 'Classificado como tiozão digital.' },
            { lbl: 'MANDAR ASSESSOR DANÇAR', votes: 1, res: 'Assessor pediu demissão no intervalo.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'torcida' }),

    ev('ed_63', 'INCÊNDIO NO ENTORNO',
        'Apagão durante entrevista sobre manifestação. Você fala no escuro; rival tem gerador.',
        [
            { lbl: 'PROMESSA IMPOSSÍVEL', votes: 5, res: 'Multidão em delírio. Especialistas em choque.', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', votes: 2, res: 'Verdade dita. Silêncio constrangedor.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'manifestação' }),

    ev('ed_64', 'BOLINHA APROVA SEU PLANO',
        'Protesto simultâneo contra posição em deepfake. Helicóptero filma seu café.',
        [
            { lbl: 'ATACAR DATAHOLLE (AMB > 2)', votes: 2, res: 'Guerra com imprensa declarada.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'ENTREVISTA EXCLUSIVA', votes: 3, res: 'Manchete amigável por 24 horas.', fund: -1 },
            { lbl: 'SILÊNCIO ESTRATÉGICO', votes: -3, res: 'Vácuo preenchido por especulação.' },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'deepfake' }),

    ev('ed_65', 'CPI PEDE SENHA DO ZAP',
        'Fact-checker ao vivo questiona cifra de WhatsApp. Assessor apaga slide.',
        [
            { lbl: 'ABRAÇAR BOLINHA', votes: 3, res: 'Pets e humanos divididos.', setFlag: 'bolinha_meme' },
            { lbl: 'EXIGIR DESCLASSIFICAÇÃO', votes: -2, res: 'Pareceu autoritário com cães.', scandal: 6, vsRival: true },
            { lbl: 'MINISTÉRIO PET', votes: 2, res: 'Donos de pets consideraram.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'WhatsApp' }),

    ev('ed_66', 'EMENDA VIRA EMOJI DE FOGUETE',
        'Bolinha ladra durante entrevista sobre TikTok. Hashtag #CãoEconomista.',
        [
            { lbl: 'DEVOLVER DOAÇÃO (HON > 2)', votes: 1, res: 'Integridade reconhecida.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'NEGAR IRREGULARIDADE (MAN > 3)', votes: 2, res: 'Sobreviveu por hoje.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ATACAR VEÍCULO', votes: 3, res: 'Guerra aberta com redação.', scandal: 6, attackOpponent: 'op_media' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['economy'], difficulty: 'hard', npc: 'crowd', runtime: { layer: 'v1' }, topic: 'TikTok' }),

    ev('ed_67', 'FACT-CHECK EM TEMPO REAL',
        'Apagão interrompe live sobre podcast. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'PRIORIZAR 3 PROMESSAS (INT > 3)', votes: 2, res: 'Adulto na sala.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'NOVAS PROMESSAS MAIORES', votes: 3, res: 'Problema adiado com estilo.', scandal: 5, promises: 2 },
            { lbl: 'CULPAR CONGRESSO (MAN > 2)', votes: 2, res: 'Clássico político em HD.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'podcast' }),

    ev('ed_68', 'LIVE CAI, RIVAL BRILHA',
        'Mãe de {name} comenta enquete no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'POSIÇÃO TÉCNICA', votes: 2, res: 'Boa para quem ainda acredita em planilha.' },
            { lbl: 'POSIÇÃO EMOCIONAL (CAR > 3)', votes: 4, res: 'Lágrima opcional, impacto garantido.', req: { s: 'CARISMA', v: 3 } },
            { lbl: 'POSIÇÃO MEME', votes: -3, res: 'Virou áudio de WhatsApp.', scandal: 7 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'enquete' }),

    ev('ed_69', 'PASTA VAZIA VIROU METÁFORA',
        'TikTok corta fala sobre inteligência artificial em loop de 2 segundos. Soa como confissão.',
        [
            { lbl: 'PROMETER COM DATA', votes: 2, res: 'Compromisso anotado na agenda de {name}.', promises: 1 },
            { lbl: 'EVITAR TEMA', votes: -2, res: 'Fugiu do assunto. Dataholle notou.' },
            { lbl: 'DETALHAR (INT > 2)', votes: 3, res: 'Planilha salvou a tarde.', req: { s: 'INTELIGENCIA', v: 2 }, statDelta: { INTELIGENCIA: 1 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'inteligência artificial' }),

    ev('ed_70', 'AUDITORIA SERIA NA CAIXA',
        'Relatório sério sobre 5G contradiz promessa da semana passada. CPI ameaça convocar.',
        [
            { lbl: 'PIADA (CAR > 2)', votes: 2, res: 'Timing salvou — metade riu, metade cruzou os braços.', req: { s: 'CARISMA', v: 2 }, statDelta: { CARISMA: 1 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: '{rivalShort} rebate no intervalo.', scandal: 3, vsRival: true },
            { lbl: 'PEDIR ADIAMENTO', votes: -3, res: 'Pareceu inseguro diante das câmeras.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['rival'], difficulty: 'hard', vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: '5G' }),

    ev('ed_71', 'INFLUENCER EXIGE FILTRO',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de Uber.',
        [
            { lbl: 'GASTAR CAIXA (FUND)', votes: 3, res: 'Anúncio caro no horário nobre.', fund: -2 },
            { lbl: 'NEGAR TUDO (MAN > 2)', votes: 1, res: 'Narrativa paralela no ar.', req: { s: 'MANIPULACAO', v: 2 }, scandal: 4, statDelta: { MANIPULACAO: 1 } },
            { lbl: 'ASSUMIR ERRO', votes: -1, res: 'Honesto e numericamente fraco.', scandal: -3, fund: 1, statDelta: { HONESTIDADE: 1 } },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Uber' }),

    ev('ed_72', 'TORCIDA ERRA SEU NÚMERO',
        'Comitê descobre planilha sobre foguete escrita em Comic Sans. Imprensa pede explicação em 8 minutos.',
        [
            { lbl: 'UNIR BASE', votes: 2, res: 'Discurso curto, aplauso moderado.' },
            { lbl: 'CULPAR GESTÃO ANTERIOR', votes: 1, res: 'Clássico que nunca envelhece mal.' },
            { lbl: 'MEME ARRISCADO', votes: -4, res: 'Backfire imediato nas redes.', scandal: 5, opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'foguete' }),

    ev('ed_73', 'DEEPFAKE DO SEU ABRAÇO',
        'Viraliza áudio de {name} sobre teto de gastos — contexto ausente, indignação presente.',
        [
            { lbl: 'ABRAÇAR ABSURDO (CAR > 2)', votes: 4, res: 'Virou trend antes do jornal das 18h.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'CORRIGIR AO VIVO (HON > 2)', votes: 1, res: 'Matou metade do hype, ganhou respeito técnico.', req: { s: 'HONESTIDADE', v: 2 }, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'EVITAR COMENTÁRIO', votes: -2, res: 'Silêncio interpretado como culpa.', scandal: 2 },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'teto de gastos' }),

    ev('ed_74', 'WHATSAPP DA MÃE VAZOU',
        'Aliado promete auxílio "pra ontem" em nome de {name}. Você não lembrava do compromisso.',
        [
            { lbl: 'DOBRAR APOSTA (AMB > 2)', votes: 2, res: 'Audácia midiática. Assessor envelheceu 5 anos.', req: { s: 'AMBICAO', v: 2 }, scandal: 4, statDelta: { AMBICAO: 1 } },
            { lbl: 'PROMETER MAIS', votes: 2, res: 'Promessa empilhada na pilha de promessas.', promises: 1 },
            { lbl: 'CONTRATAR ADVOGADO (FUND)', votes: 0, res: 'Processo lento, meme rápido.', fund: -2 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'auxílio' }),

    ev('ed_75', 'PODCAST DE 4 HORAS',
        '{rival} exibe gráfico de boiada invertido. Plateia aplaude o eixo errado.',
        [
            { lbl: 'NÚMEROS NA PLANILHA (INT > 2)', votes: 3, res: 'Único candidato com dado na mesa.', req: { s: 'INTELIGENCIA', v: 2 } },
            { lbl: 'ATAQUE AO RIVAL', votes: 1, res: 'Desvio funcionou por 20 minutos.', scandal: 5, vsRival: true },
            { lbl: 'SAIR CORRENDO', votes: -4, res: 'Foto do salto viraliza com legenda irônica.' },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'boiada' }),

    ev('ed_76', 'ENQUETE ERRADA NO AR',
        'Protesto simultâneo contra posição em capivara. Helicóptero filma seu café.',
        [
            { lbl: 'POSICIONAMENTO SÓBRIO', votes: 2, res: 'Imprensa anota sem meme.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'VISITAR VÍTIMAS', votes: 3, res: 'Foto forte no noticiário.', fund: -1 },
            { lbl: 'MINIMIZAR', votes: -5, res: 'Tom frio condenado em editorial.', scandal: 8 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'capivara' }),

    ev('ed_77', 'ACIDENTE NA ESTRADA',
        'Famílias afetadas por metrô fantasma aparecem no comício. Silêncio na plateia.',
        [
            { lbl: 'PLANO EM 3 PONTOS (INT > 3)', votes: 4, res: 'Técnico e convincente — raro na campanha.', req: { s: 'INTELIGENCIA', v: 3 } },
            { lbl: 'PROMETER INVESTIGAÇÃO', votes: 1, res: 'Cautela registrada.', promises: 1 },
            { lbl: 'PIVOT PARA RIVAL', votes: -2, res: 'Pareceu oportunista.', scandal: 6, vsRival: true },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'metrô fantasma' }),

    ev('ed_78', 'BRITO PROMETE PASTEL',
        'Bolinha ladra durante entrevista sobre pastel. Hashtag #CãoEconomista.',
        [
            { lbl: 'FAZER PIADA E SEGUIR', votes: 2, res: 'Risada nervosa. Metade indignada.', scandal: 3 },
            { lbl: 'PEDIR DESCULPAS (HON > 2)', votes: 1, res: 'Tom sério surpreendeu quem esperava meme.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -4, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'CULPAR INTERNET', votes: -2, res: 'Meme de desculpa nasce em 6 minutos.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'pastel' }),

    ev('ed_79', 'TREND ROUBA SUA FRASE',
        'Apagão interrompe live sobre lixeira azul. {rivalShort} aparece em canal rival iluminado.',
        [
            { lbl: 'ABRAÇO PLATÉIA (CAR > 2)', votes: 3, res: 'Calor humano — e suor compartilhado.', req: { s: 'CARISMA', v: 2 } },
            { lbl: 'MEME ARRISCADO', votes: -5, res: 'Backfire total. Trending topic negativo.', scandal: 7, opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário virou herói involuntário do Twitter.', scandal: 4 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['scandal'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'lixeira azul' }),

    ev('ed_80', 'MEME SEM CONTEXTO',
        'Mãe de {name} comenta Dataholle no grupo dos vereadores. Print circula antes do almoço.',
        [
            { lbl: 'GRAVAR TIKTOK (FUND)', votes: 4, res: 'Algoritmo confuso, jovens curiosos.', scandal: 2, fund: -1 },
            { lbl: 'RECUSAR REDES', votes: -2, res: 'Classificado como tiozão digital.' },
            { lbl: 'MANDAR ASSESSOR DANÇAR', votes: 1, res: 'Assessor pediu demissão no intervalo.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'Dataholle' }),

    ev('ed_81', 'AGENDA MOSTRA "DORMIR"',
        'TikTok corta fala sobre Bolinha em loop de 2 segundos. Soa como confissão.',
        [
            { lbl: 'PROMESSA IMPOSSÍVEL', votes: 5, res: 'Multidão em delírio. Especialistas em choque.', scandal: 4, promises: 2 },
            { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', votes: 2, res: 'Verdade dita. Silêncio constrangedor.', req: { s: 'INTELIGENCIA', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'Bolinha' }),

    ev('ed_82', 'ASSESSOR CURTE RIVAL',
        'Dataholle estampa manchete: "gerador elétrico ou pastel?" Enquete oficial errada no ar.',
        [
            { lbl: 'ATACAR DATAHOLLE (AMB > 2)', votes: 2, res: 'Guerra com imprensa declarada.', req: { s: 'AMBICAO', v: 2 }, scandal: 7, vsRival: true },
            { lbl: 'ENTREVISTA EXCLUSIVA', votes: 3, res: 'Manchete amigável por 24 horas.', fund: -1 },
            { lbl: 'SILÊNCIO ESTRATÉGICO', votes: -3, res: 'Vácuo preenchido por especulação.' },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['culture'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'gerador elétrico' }),

    ev('ed_83', 'URNA TESTE APITA',
        'Deepfake mostra {name} abraçando lixeira enquanto fala de meme sem contexto.',
        [
            { lbl: 'ABRAÇAR BOLINHA', votes: 3, res: 'Pets e humanos divididos.', setFlag: 'bolinha_meme' },
            { lbl: 'EXIGIR DESCLASSIFICAÇÃO', votes: -2, res: 'Pareceu autoritário com cães.', scandal: 6, vsRival: true },
            { lbl: 'MINISTÉRIO PET', votes: 2, res: 'Donos de pets consideraram.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' }, topic: 'meme sem contexto' }),

    ev('ed_84', 'PEDIDO DE DESCULPAS OBRIGATÓRIO',
        'Crise real em Comic Sans. Jornalistas pedem posição sem piada. Assessor sussurra: "respire antes".',
        [
            { lbl: 'DEVOLVER DOAÇÃO (HON > 2)', votes: 1, res: 'Integridade reconhecida.', req: { s: 'HONESTIDADE', v: 2 }, scandal: -5, fund: -2, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'NEGAR IRREGULARIDADE (MAN > 3)', votes: 2, res: 'Sobreviveu por hoje.', req: { s: 'MANIPULACAO', v: 3 }, scandal: 7 },
            { lbl: 'ATACAR VEÍCULO', votes: 3, res: 'Guerra aberta com redação.', scandal: 6, attackOpponent: 'op_media' },
            { lbl: 'PUBLICAR EXTRATO', votes: 0, res: 'Transparência parcial aplaudida.', scandal: -4, fund: 2 },
        ], { phase: ['early', 'mid'], minDay: 1, tags: ['crisis'], difficulty: 'hard', npc: 'journalist', runtime: { layer: 'v1' }, topic: 'Comic Sans' }),

    ev('ed_85', 'LIXEIRA AZUL EM ALTA',
        'Viraliza áudio de {name} sobre estagiário — contexto ausente, indignação presente.',
        [
            { lbl: 'PRIORIZAR 3 PROMESSAS (INT > 3)', votes: 2, res: 'Adulto na sala.', req: { s: 'INTELIGENCIA', v: 3 }, promisesDebt: true },
            { lbl: 'NOVAS PROMESSAS MAIORES', votes: 3, res: 'Problema adiado com estilo.', scandal: 5, promises: 2 },
            { lbl: 'CULPAR CONGRESSO (MAN > 2)', votes: 2, res: 'Clássico político em HD.', req: { s: 'MANIPULACAO', v: 2 } },
        ], { phase: ['early', 'mid'], minDay: 2, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' }, topic: 'estagiário' }),

];
