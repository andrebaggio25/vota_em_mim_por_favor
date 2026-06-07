/**
 * Listas e helpers compartilhados entre generate-pool-c.mjs e generate-pool-d.mjs
 */

export const TOPICS = [
    'saneamento', 'educação', 'ônibus', 'hospitais', 'PIX', 'emendas', 'agrotóxico',
    'privatização', 'aposentadoria', 'combustível', 'aluguel', 'dengue', 'enchente',
    'aplicativo', 'influencer', 'CPI', 'urna', 'cartório', 'sindicato', 'igreja',
    'torcida', 'manifestação', 'deepfake', 'WhatsApp', 'TikTok', 'podcast', 'enquete',
    'inteligência artificial', '5G', 'Uber', 'foguete', 'teto de gastos', 'auxílio',
    'boiada', 'capivara', 'metrô fantasma', 'pastel', 'lixeira azul', 'Dataholle',
    'Bolinha', 'gerador elétrico', 'meme sem contexto', 'Comic Sans', 'estagiário',
];

export const SATIRE_TITLE_TEMPLATES = [
    (t) => `DATAHOLLE FLAGRA ${t.toUpperCase().slice(0, 18)}`,
    (t) => `BOLINHA OPINA SOBRE ${t.toUpperCase().slice(0, 14)}`,
    (t) => `MEME DE ${t.toUpperCase().slice(0, 16)} SEM CONTEXTO`,
    (t) => `PROMESSA DE ${t.toUpperCase().slice(0, 14)} VIRA PDF`,
    (t) => `LIXEIRA AZUL VS ${t.toUpperCase().slice(0, 12)}`,
    (t) => `PASTEL OU ${t.toUpperCase().slice(0, 14)}?`,
    (t) => `ZAP DA MÃE SOBRE ${t.toUpperCase().slice(0, 12)}`,
    (t) => `FACT-CHECK AO VIVO: ${t.toUpperCase().slice(0, 14)}`,
    (t) => `TREND ROUBA FRASE DE ${t.toUpperCase().slice(0, 12)}`,
    (t) => `COMIC SANS NO OFÍCIO DE ${t.toUpperCase().slice(0, 10)}`,
];

export const SERIOUS_TITLE_TEMPLATES = [
    (t) => `CRISE EM ${t.toUpperCase().slice(0, 16)}`,
    (t) => `FAMÍLIAS COBRAM ${t.toUpperCase().slice(0, 14)}`,
    (t) => `CPI LÊ RELATÓRIO DE ${t.toUpperCase().slice(0, 12)}`,
    (t) => `APAGÃO DURANTE DEBATE DE ${t.toUpperCase().slice(0, 10)}`,
];

export const HOOKS_SATIRE = [
    (t) => `Comitê descobre planilha sobre ${t} escrita em Comic Sans. Imprensa pede explicação em 8 minutos.`,
    (t) => `Viraliza áudio de {name} sobre ${t} — contexto ausente, indignação presente.`,
    (t) => `Aliado promete ${t} "pra ontem" em nome de {name}. Você não lembrava do compromisso.`,
    (t) => `{rival} exibe gráfico de ${t} invertido. Plateia aplaude o eixo errado.`,
    (t) => `Protesto simultâneo contra posição em ${t}. Helicóptero filma seu café.`,
    (t) => `Fact-checker ao vivo questiona cifra de ${t}. Assessor apaga slide.`,
    (t) => `Bolinha ladra durante entrevista sobre ${t}. Hashtag #CãoEconomista.`,
    (t) => `Apagão interrompe live sobre ${t}. {rivalShort} aparece em canal rival iluminado.`,
    (t) => `Mãe de {name} comenta ${t} no grupo dos vereadores. Print circula antes do almoço.`,
    (t) => `TikTok corta fala sobre ${t} em loop de 2 segundos. Soa como confissão.`,
    (t) => `Dataholle estampa manchete: "${t} ou pastel?" Enquete oficial errada no ar.`,
    (t) => `Deepfake mostra {name} abraçando lixeira enquanto fala de ${t}.`,
];

export const HOOKS_SERIOUS = [
    (t) => `Crise real em ${t}. Jornalistas pedem posição sem piada. Assessor sussurra: "respire antes".`,
    (t) => `Famílias afetadas por ${t} aparecem no comício. Silêncio na plateia.`,
    (t) => `Relatório sério sobre ${t} contradiz promessa da semana passada. CPI ameaça convocar.`,
    (t) => `Apagão durante entrevista sobre ${t}. Você fala no escuro; rival tem gerador.`,
];

/** 18 padrões de opções — satire, crisis, economy, rival, absurd */
export const OPT_PATTERNS = [
    [
        { lbl: 'PROMETER COM DATA', votes: 2, res: 'Compromisso anotado na agenda de {name}.', promises: 1 },
        { lbl: 'EVITAR TEMA', votes: -2, res: 'Fugiu do assunto. Dataholle notou.' },
        { lbl: 'DETALHAR (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 3, res: 'Planilha salvou a tarde.', statDelta: { INTELIGENCIA: 1 } },
    ],
    [
        { lbl: 'PIADA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 2, res: 'Timing salvou — metade riu, metade cruzou os braços.', statDelta: { CARISMA: 1 } },
        { lbl: 'ATAQUE AO RIVAL', votes: 1, res: '{rivalShort} rebate no intervalo.', scandal: 3, vsRival: true },
        { lbl: 'PEDIR ADIAMENTO', votes: -3, res: 'Pareceu inseguro diante das câmeras.' },
    ],
    [
        { lbl: 'GASTAR CAIXA (FUND)', votes: 3, res: 'Anúncio caro no horário nobre.', fund: -2 },
        { lbl: 'NEGAR TUDO (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 1, res: 'Narrativa paralela no ar.', scandal: 4, statDelta: { MANIPULACAO: 1 } },
        { lbl: 'ASSUMIR ERRO', votes: -1, res: 'Honesto e numericamente fraco.', scandal: -3, statDelta: { HONESTIDADE: 1 }, fund: 1 },
    ],
    [
        { lbl: 'UNIR BASE', votes: 2, res: 'Discurso curto, aplauso moderado.' },
        { lbl: 'CULPAR GESTÃO ANTERIOR', votes: 1, res: 'Clássico que nunca envelhece mal.' },
        { lbl: 'MEME ARRISCADO', votes: -4, res: 'Backfire imediato nas redes.', scandal: 5, opponentGain: { op_media: 2 } },
    ],
    [
        { lbl: 'ABRAÇAR ABSURDO (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'Virou trend antes do jornal das 18h.' },
        { lbl: 'CORRIGIR AO VIVO (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 1, res: 'Matou metade do hype, ganhou respeito técnico.', statDelta: { HONESTIDADE: 1 } },
        { lbl: 'EVITAR COMENTÁRIO', votes: -2, res: 'Silêncio interpretado como culpa.', scandal: 2 },
    ],
    [
        { lbl: 'DOBRAR APOSTA (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 2, res: 'Audácia midiática. Assessor envelheceu 5 anos.', scandal: 4, statDelta: { AMBICAO: 1 } },
        { lbl: 'PROMETER MAIS', votes: 2, res: 'Promessa empilhada na pilha de promessas.', promises: 1 },
        { lbl: 'CONTRATAR ADVOGADO (FUND)', votes: 0, res: 'Processo lento, meme rápido.', fund: -2 },
        { lbl: 'TRANSPARÊNCIA RÁPIDA', votes: 0, res: 'Postou nota curta. Crise contida.', scandal: -2, fund: 1 },
    ],
    [
        { lbl: 'NÚMEROS NA PLANILHA (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 3, res: 'Único candidato com dado na mesa.' },
        { lbl: 'ATAQUE AO RIVAL', votes: 1, res: 'Desvio funcionou por 20 minutos.', vsRival: true, scandal: 5 },
        { lbl: 'SAIR CORRENDO', votes: -4, res: 'Foto do salto viraliza com legenda irônica.' },
    ],
    [
        { lbl: 'POSICIONAMENTO SÓBRIO', votes: 2, res: 'Imprensa anota sem meme.', scandal: -3, statDelta: { HONESTIDADE: 1 } },
        { lbl: 'VISITAR VÍTIMAS', votes: 3, res: 'Foto forte no noticiário.', fund: -1 },
        { lbl: 'MINIMIZAR', votes: -5, res: 'Tom frio condenado em editorial.', scandal: 8 },
    ],
    [
        { lbl: 'PLANO EM 3 PONTOS (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 4, res: 'Técnico e convincente — raro na campanha.' },
        { lbl: 'PROMETER INVESTIGAÇÃO', votes: 1, res: 'Cautela registrada.', promises: 1 },
        { lbl: 'PIVOT PARA RIVAL', votes: -2, res: 'Pareceu oportunista.', vsRival: true, scandal: 6 },
    ],
    [
        { lbl: 'FAZER PIADA E SEGUIR', votes: 2, res: 'Risada nervosa. Metade indignada.', scandal: 3 },
        { lbl: 'PEDIR DESCULPAS (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 1, res: 'Tom sério surpreendeu quem esperava meme.', scandal: -4, statDelta: { HONESTIDADE: 1 } },
        { lbl: 'CULPAR INTERNET', votes: -2, res: 'Meme de desculpa nasce em 6 minutos.', opponentGain: { op_media: 2 } },
        { lbl: 'PUBLICAR ESCLARECIMENTO', votes: 0, res: 'Nota técnica sem brilho, com credibilidade.', scandal: -2, fund: 1 },
    ],
    [
        { lbl: 'ABRAÇO PLATÉIA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'Calor humano — e suor compartilhado.' },
        { lbl: 'MEME ARRISCADO', votes: -5, res: 'Backfire total. Trending topic negativo.', scandal: 7, opponentGain: { op_populist: 2 } },
        { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário virou herói involuntário do Twitter.', scandal: 4 },
    ],
    [
        { lbl: 'GRAVAR TIKTOK (FUND)', votes: 4, res: 'Algoritmo confuso, jovens curiosos.', fund: -1, scandal: 2 },
        { lbl: 'RECUSAR REDES', votes: -2, res: 'Classificado como tiozão digital.' },
        { lbl: 'MANDAR ASSESSOR DANÇAR', votes: 1, res: 'Assessor pediu demissão no intervalo.', scandal: 5 },
    ],
    [
        { lbl: 'PROMESSA IMPOSSÍVEL', votes: 5, res: 'Multidão em delírio. Especialistas em choque.', promises: 2, scandal: 4 },
        { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 2, res: 'Verdade dita. Silêncio constrangedor.' },
    ],
    [
        { lbl: 'ATACAR DATAHOLLE (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 2, res: 'Guerra com imprensa declarada.', scandal: 7, vsRival: true },
        { lbl: 'ENTREVISTA EXCLUSIVA', votes: 3, res: 'Manchete amigável por 24 horas.', fund: -1 },
        { lbl: 'SILÊNCIO ESTRATÉGICO', votes: -3, res: 'Vácuo preenchido por especulação.' },
        { lbl: 'LEAK PROPOSITAL (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 1, res: 'Caos controlado — talvez.', scandal: 6 },
    ],
    [
        { lbl: 'ABRAÇAR BOLINHA', votes: 3, res: 'Pets e humanos divididos.', setFlag: 'bolinha_meme' },
        { lbl: 'EXIGIR DESCLASSIFICAÇÃO', votes: -2, res: 'Pareceu autoritário com cães.', scandal: 6, vsRival: true },
        { lbl: 'MINISTÉRIO PET', votes: 2, res: 'Donos de pets consideraram.', promises: 1 },
    ],
    [
        { lbl: 'DEVOLVER DOAÇÃO (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 1, res: 'Integridade reconhecida.', fund: -2, scandal: -5, statDelta: { HONESTIDADE: 1 } },
        { lbl: 'NEGAR IRREGULARIDADE (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 2, res: 'Sobreviveu por hoje.', scandal: 7 },
        { lbl: 'ATACAR VEÍCULO', votes: 3, res: 'Guerra aberta com redação.', scandal: 6, attackOpponent: 'op_media' },
        { lbl: 'PUBLICAR EXTRATO', votes: 0, res: 'Transparência parcial aplaudida.', scandal: -4, fund: 2 },
    ],
    [
        { lbl: 'PRIORIZAR 3 PROMESSAS (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 2, res: 'Adulto na sala.', promisesDebt: true },
        { lbl: 'NOVAS PROMESSAS MAIORES', votes: 3, res: 'Problema adiado com estilo.', promises: 2, scandal: 5 },
        { lbl: 'CULPAR CONGRESSO (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'Clássico político em HD.' },
        { lbl: 'LISTAR SÓ AS FÁCEIS', votes: -1, res: 'Jornalista anota a omissão.', requiresPromisesGte: 4, hidden: true },
    ],
    [
        { lbl: 'POSIÇÃO TÉCNICA', votes: 2, res: 'Boa para quem ainda acredita em planilha.' },
        { lbl: 'POSIÇÃO EMOCIONAL (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 4, res: 'Lágrima opcional, impacto garantido.' },
        { lbl: 'POSIÇÃO MEME', votes: -3, res: 'Virou áudio de WhatsApp.', scandal: 7 },
    ],
];

export function pick(arr, i) {
    return arr[i % arr.length];
}

export function esc(s) {
    return String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

export function optCountFor(n) {
    if (n % 13 === 0) return 3;
    if (n % 7 === 0) return 4;
    return 3;
}

export function tagsFor(n, serious) {
    if (n % 5 === 0) return `, tags: ['rival']`;
    if (serious) return `, tags: ['crisis']`;
    const tagPool = ['media', 'economy', 'culture', 'promise', 'scandal'];
    return `, tags: ['${pick(tagPool, n)}']`;
}

export function writeOptLines(opts, lines) {
    opts.forEach((o) => {
        const parts = [`lbl: '${esc(o.lbl)}'`, `votes: ${o.votes}`, `res: '${esc(o.res)}'`];
        if (o.req) parts.push(`req: { s: '${o.req.s}', v: ${o.req.v} }`);
        if (o.scandal) parts.push(`scandal: ${o.scandal}`);
        if (o.fund) parts.push(`fund: ${o.fund}`);
        if (o.promises) parts.push(`promises: ${o.promises}`);
        if (o.vsRival) parts.push('vsRival: true');
        if (o.setFlag) parts.push(`setFlag: '${o.setFlag}'`);
        if (o.attackOpponent) parts.push(`attackOpponent: '${o.attackOpponent}'`);
        if (o.promisesDebt) parts.push('promisesDebt: true');
        if (o.opponentGain) {
            const og = Object.entries(o.opponentGain).map(([k, v]) => `${k}: ${v}`).join(', ');
            parts.push(`opponentGain: { ${og} }`);
        }
        if (o.statDelta) {
            const sd = Object.entries(o.statDelta).map(([k, v]) => `${k}: ${v}`).join(', ');
            parts.push(`statDelta: { ${sd} }`);
        }
        if (o.requiresFlag) parts.push(`requiresFlag: '${o.requiresFlag}'`);
        if (o.requiresPromisesGte != null) parts.push(`requiresPromisesGte: ${o.requiresPromisesGte}`);
        if (o.hidden) parts.push('hidden: true');
        lines.push(`            { ${parts.join(', ')} },`);
    });
}
