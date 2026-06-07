import { ev } from './helpers.js';

export const HARD_EVENTS = [
    ev('hard_auditoria_total', 'AUDITORIA TOTAL DA CAMPANHA',
        'Ministério Público abre auditoria simultânea em caixa, redes e contratos de marketing. Tudo ao mesmo tempo.',
        [
            { lbl: 'COLABORAR INTEGRALMENTE (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: -1, res: 'Verdade dita. Notícia dura.', scandal: -8 },
            { lbl: 'ATACAR INSTITUIÇÕES (AMB > 4)', req: { s: 'AMBICAO', v: 4 }, votes: 1, res: 'Base radicalizou. Centro fugiu.', scandal: 10, opponentGain: { op_establishment: 2 } },
            { lbl: 'CONTRATAR EXÉRCITO DE ADVOGADOS', votes: -4, res: 'Processo eterno, imagem pior.', fund: -4, opponentGain: { op_media: 2 }, requiresFundGte: 4, hidden: true },
            { lbl: 'SOLICITAR PRAZO PARA DOCUMENTOS', votes: -2, res: 'Comprou dias. Imprensa impaciente.', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_factcheck_debate', 'FACT-CHECK AO VIVO NO DEBATE',
        'Moderador projeta checkmarks vermelhos a cada frase sua. Plateia vê o placar subir como placar de futebol.',
        [],
        { phase: ['mid', 'late'], minDay: 16, tags: ['debate'], npc: 'rival', vsRival: true, difficulty: 'hard', debate: { themeId: 'fake_news_trial' } }),

    ev('hard_aliado_traidor_dossie', 'ALIADO ENTREGA DOSSIÊ',
        'Aliado de primeira hora entrega dossiê à imprensa com e-mails, áudios e planilha titulada "Planos Reais".',
        [
            { lbl: 'NEGOCIAR SILÊNCIO (MAN > 4)', req: { s: 'MANIPULACAO', v: 4 }, votes: 0, res: 'Caro e temporário.', fund: -4, scandal: 8 },
            { lbl: 'CONTRA-ATACAR COM DOSSIÊ (AMB > 4)', req: { s: 'AMBICAO', v: 4 }, votes: 2, res: 'Guerra de pastas.', scandal: 14, vsRival: true },
            { lbl: 'ASSUMIR PARTE DOS FATOS (HON > 4)', req: { s: 'HONESTIDADE', v: 4 }, votes: -2, res: 'Honesto e sangrento.', scandal: -5, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'FALAR COM ADVOGADO E ADIAR', votes: -3, res: 'Comprou tempo. Imprensa não perdoou.', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 18, tags: ['rival'], npc: 'rival', vsRival: true, difficulty: 'hard' }),

    ev('hard_cpi_midnight', 'CPI DE MADRUGADA',
        'Comissão convoca sessão extraordinária às 2h da manhã. Transmissão obrigatória. Café não incluso.',
        [
            { lbl: 'COMPARECER EXAUSTO', votes: -3, res: 'Respostas confusas viraram compilado.', scandal: 5 },
            { lbl: 'MANDAR ADVOGADO NO LUGAR', votes: -5, res: 'Manchete: "Candidato dorme, país acorda".', opponentGain: { op_establishment: 3, op_media: 2 } },
            { lbl: 'VIRAR SHOW (CAR > 4)', req: { s: 'CARISMA', v: 4 }, votes: 2, res: 'Audiência de insônia engajada.' },
        ], { phase: ['mid', 'late'], minDay: 17, tags: ['scandal'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_deepfake_voce', 'DEEPFAKE SEU CIRCULA',
        'Vídeo falso mostra você prometendo "imposto zero e pizza obrigatória". Milhões de views antes da desmentida.',
        [
            { lbl: 'DESMENTIR COM PERÍCIA (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 1, res: 'Metade já tinha acreditado.' },
            { lbl: 'RIR E MOSTRAR ORIGINAL (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 2, res: 'Controle parcial da narrativa.' },
            { lbl: 'PROCESSAR PLATAFORMA', votes: -4, res: 'Processo lento, meme rápido.', opponentGain: { op_media: 3, op_spoiler: 2 } },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['media'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_vazamento_financeiro', 'VAZAMENTO FINANCEIRO COMPLETO',
        'Planilha com todos os gastos vaza. Linha "miscelânea" soma mais que saúde e educação juntas.',
        [
            { lbl: 'PUBLICAR RETIFICAÇÃO', votes: -2, res: 'Transparência tardia.', scandal: -8, fund: -2 },
            { lbl: 'DIZER QUE É MONTAGEM (MAN > 4)', req: { s: 'MANIPULACAO', v: 4 }, votes: -3, res: 'Peritos confirmaram autenticidade.', scandal: 15, opponentGain: { op_establishment: 2 } },
            { lbl: 'CULPAR HACKERS', votes: -5, res: 'Ninguém acreditou.', opponentGain: { op_media: 3 } },
        ], { phase: ['mid', 'late'], minDay: 19, tags: ['scandal'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_greve_geral_assessores', 'GREVE GERAL DOS ASSESSORES',
        'Equipe inteira para. Redes sociais, imprensa e logística congelam. Rival posta "bom dia" a cada hora.',
        [
            { lbl: 'RENEGociar URGENTE (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 1, res: 'Volta parcial.', fund: -3 },
            { lbl: 'OPERAR SOZINHO', votes: -4, res: 'Tweet com typo virou política externa.', opponentGain: { op_populist: 3, op_media: 2 } },
            { lbl: 'DEMITIR TODOS E RECONTRATAR', votes: -3, res: 'Novatos com senha errada.', fund: -2, scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 16, tags: ['campaign'], npc: 'crowd', difficulty: 'hard' }),

    ev('hard_entrevista_armadilha', 'ENTREVISTA-ARMADILHA',
        'Jornalista promete "conversa leve" e abre com 47 perguntas sobre contratos, promessas e aquele áudio de 2019.',
        [
            { lbl: 'RESPONDER TUDO (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 3, res: 'Sobreviveu por preparo.' },
            { lbl: 'PERDER A PACIÊNCIA (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: -3, res: 'Tom agressivo clipado.', scandal: 10, opponentGain: { op_media: 2 } },
            { lbl: 'SAIR NO MEIO', votes: -6, res: 'Cadeira vazia virou símbolo.', opponentGain: { op_establishment: 3, op_populist: 2 } },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['media'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_coalizao_exige_cabeca', 'COALIZÃO EXIGE SUA CABEÇA',
        'Partidos aliados ameaçam retirar apoio se você não substituir três promessas por "agenda realista".',
        [
            { lbl: 'ACEITAR AGENDA REALISTA (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: -1, res: 'Menos brilho, mais crível.' },
            { lbl: 'PROMETER MAIS PARA CALAR (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 2, res: 'Curto prazo salvo.', promises: 2, scandal: 8 },
            { lbl: 'MANDAR EMBORA ALIANÇA', votes: -4, res: 'Isolamento perigoso.', opponentGain: { op_establishment: 3 } },
        ], { phase: ['mid', 'late'], minDay: 20, tags: ['economy'], npc: 'crowd', difficulty: 'hard' }),

    ev('hard_hack_redes', 'HACK NAS REDES OFICIAIS',
        'Contas oficiais postam "desisto, beijos" por 17 minutos. Screenshots já são história nacional.',
        [
            { lbl: 'EXPLICAR COM HUMOR (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 1, res: 'Crise parcialmente controlada.' },
            { lbl: 'PROCESSAR HACKERS', votes: -2, res: 'Investigação lenta, meme eterno.' },
            { lbl: 'DESATIVAR TUDO', votes: -5, res: 'Silêncio suspeito.', opponentGain: { op_media: 3, op_populist: 2 } },
        ], { phase: ['mid', 'late'], minDay: 17, tags: ['media'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_pesquisa_fake_vira_real', 'FAKE VIRA REAL',
        'Pesquisa falsa que você divulgou sem querer é confirmada por instituto independente. Ironia não salva.',
        [
            { lbl: 'ASSUMIR ERRO (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: -2, res: 'Honesto e abalado.', scandal: -5 },
            { lbl: 'DIZER QUE SEMPRE SOUBE (MAN > 4)', req: { s: 'MANIPULACAO', v: 4 }, votes: -4, res: 'Ninguém acreditou.', scandal: 12, opponentGain: { op_media: 2 } },
            { lbl: 'CULPAR ASSESSOR', votes: -3, res: 'Assessor deu entrevista reveladora.', opponentGain: { op_establishment: 2 } },
        ], { phase: ['mid', 'late'], minDay: 18, tags: ['campaign'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_rival_uniao', 'RIVAIS UNEM ATAQUE',
        'Dois rivais fazem coletiva conjunta só para listar suas contradições. Passam slides como TED Talk hostil.',
        [
            { lbl: 'RESPONDER COM DADOS (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 2, res: 'Contra-ataque técnico.', vsRival: true },
            { lbl: 'ATACAR OS DOIS (AMB > 4)', req: { s: 'AMBICAO', v: 4 }, votes: 1, res: 'Guerra tripla.', scandal: 10, vsRival: true },
            { lbl: 'IGNORAR', votes: -5, res: 'Slides viralizaram sem resposta.', opponentGain: { op_establishment: 3, op_populist: 3 } },
        ], { phase: ['mid', 'late'], minDay: 21, tags: ['rival'], npc: 'rival', vsRival: true, difficulty: 'hard' }),

    ev('hard_microfone_hot', 'HOT MIC NACIONAL',
        'Microfone aberto captura você dizendo "depois a gente explica isso" sobre proposta de imposto. Áudio em loop.',
        [
            { lbl: 'EXPLICAR CONTEXTO (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 0, res: 'Metade convenceu.' },
            { lbl: 'DIZER QUE É MONTAGEM', votes: -4, res: 'Perícia confirmou voz.', scandal: 12, opponentGain: { op_media: 3 } },
            { lbl: 'PEDIR DESCULPAS', votes: -2, res: 'Sincero e fraco.', scandal: -3 },
        ], { phase: ['mid', 'late'], minDay: 16, tags: ['media'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_protesto_bloqueio', 'PROTESTO BLOQUEIA COMÍCIO',
        'Manifestantes bloqueiam acesso ao comício. TV mostra você parado no trânsito enquanto rival fala ao vivo.',
        [
            { lbl: 'DESCER E DIALOGAR (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: 2, res: 'Improviso corajoso.' },
            { lbl: 'MANDAR SEGURANÇA', votes: -4, res: 'Imagem autoritária.', scandal: 15, opponentGain: { op_populist: 3 } },
            { lbl: 'CANCELAR', votes: -5, res: 'Rival ganhou prime time.', opponentGain: { op_establishment: 2, op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 19, tags: ['culture'], npc: 'crowd', difficulty: 'hard' }),

    ev('hard_delacao_bomb', 'BOMBA DE DELAÇÃO',
        'Delator anonimamente entrega gravação à imprensa. Qualidade ruim, conteúdo devastador.',
        [
            { lbl: 'NEGOCIAR ANTECIPADO (MAN > 4)', req: { s: 'MANIPULACAO', v: 4 }, votes: 0, res: 'Acordo caro.', fund: -4, scandal: 5 },
            { lbl: 'DESAFIAR PROVA (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: -3, res: 'Perícia confirmou trechos.', scandal: 10, opponentGain: { op_establishment: 3 } },
            { lbl: 'ASSUMIR E PEDIR PERDÃO (HON > 4)', req: { s: 'HONESTIDADE', v: 4 }, votes: -2, res: 'Raro e doloroso.', scandal: -8, statDelta: { HONESTIDADE: 1 } },
            { lbl: 'SOLICITAR PERÍCIA INDEPENDENTE', votes: -1, res: 'Processo lento, pânico contido.', scandal: 2 },
        ], { phase: ['mid', 'late'], minDay: 22, tags: ['scandal', 'recovery'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_ia_contradiz', 'IA CONTRADIZ SEU DISCURSO',
        'Assessor lança bot de campanha que responde eleitores. Bot contradiz suas promessas oficiais em 200 threads.',
        [
            { lbl: 'DESLIGAR BOT IMEDIATAMENTE', votes: -2, res: 'Caos contido tarde.', scandal: 5 },
            { lbl: 'DIZER QUE BOT É INDEPENDENTE', votes: -5, res: 'Ninguém comprou.', opponentGain: { op_media: 3 } },
            { lbl: 'VIRAR PIADA (CAR > 4)', req: { s: 'CARISMA', v: 4 }, votes: 2, res: 'Bot virou mascote involuntário.' },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['media'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_doador_preso', 'DOADOR PRESO EM CANAL DE TV',
        'Doador milionário preso pede para "não ser associado à campanha" ao vivo. Apresentador mostra seu nome no cheque.',
        [
            { lbl: 'DEVOLVER DOAÇÃO', votes: 0, res: 'Integridade cara.', fund: -3, scandal: -10 },
            { lbl: 'DIZER QUE NÃO CONHECE', votes: -4, res: 'Foto juntos em 4K.', scandal: 15, opponentGain: { op_establishment: 2, op_media: 2 } },
            { lbl: 'ATACAR APRESENTADOR (AMB > 4)', req: { s: 'AMBICAO', v: 4 }, votes: -3, res: 'Vitimismo não colou.', scandal: 10 },
        ], { phase: ['mid', 'late'], minDay: 20, tags: ['scandal'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_escandalo_familia', 'ESCÂNDALO NA FAMÍLIA',
        'Parente próximo envolvido em confusão financeira. Imprensa pergunta se "valores familiares" incluem planilhas.',
        [
            { lbl: 'DISTANCIAR PUBLICAMENTE', votes: -1, res: 'Duro e necessário.', scandal: -5 },
            { lbl: 'DEFENDER FAMÍLIA (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: -3, res: 'Associação persistiu.', scandal: 10, opponentGain: { op_media: 2 } },
            { lbl: 'NÃO COMENTAR', votes: -5, res: 'Silêncio condenou.', opponentGain: { op_establishment: 2, op_populist: 2 } },
        ], { phase: ['mid', 'late'], minDay: 18, tags: ['scandal'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_debate_killer', 'PERGUNTA MATADORA NO DEBATE',
        'Moderador pergunta: "Nome três programas do seu plano e quanto custam." Teleprompter trava de propósito.',
        [],
        { phase: ['mid', 'late'], minDay: 17, tags: ['debate'], npc: 'rival', vsRival: true, difficulty: 'hard', debate: { themeId: 'corruption_hearing' } }),

    ev('hard_imprensa_boicote', 'BOICOTE DA IMPRENSA',
        'Três veículos grandes boicotam suas coletivas após acusação de agressão verbal a repórter.',
        [
            { lbl: 'PEDIR DESCULPAS PÚBLICAS (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: 0, res: 'Relação parcialmente restaurada.', scandal: -8 },
            { lbl: 'ATACAR IMPRENSA (AMB > 4)', req: { s: 'AMBICAO', v: 4 }, votes: -2, res: 'Base aplaudiu. País preocupado.', scandal: 12, opponentGain: { op_media: 3 } },
            { lbl: 'SÓ REDES SOCIAIS', votes: -4, res: 'Bolha fechada.', opponentGain: { op_populist: 2, op_establishment: 2 } },
        ], { phase: ['mid', 'late'], minDay: 19, tags: ['media'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_promessa_impossivel_volta', 'PROMESSA IMPOSSÍVEL VOLTA',
        'Vídeo de 2019 mostra você prometendo exatamente o oposto do que diz hoje. Edição side-by-side viral.',
        [
            { lbl: 'EXPLICAR MUDANÇA DE CONTEXTO (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 1, res: 'Argumento aceito por alguns.' },
            { lbl: 'DIZER QUE É DEEPFAKE', votes: -4, res: 'Metadados provaram autenticidade.', opponentGain: { op_media: 3 } },
            { lbl: 'ASSUMIR EVOLUÇÃO (HON > 4)', req: { s: 'HONESTIDADE', v: 4 }, votes: 0, res: 'Consistência questionada, honestidade notada.' },
        ], { phase: ['mid', 'late'], minDay: 16, tags: ['promise'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_espiao_comite', 'ESPIÃO NO COMITÊ',
        'Descobre-se que estagiário era infiltrado do comitê rival. Vazou estratégia de três semanas.',
        [
            { lbl: 'MUDAR TUDO URGENTE', votes: -1, res: 'Caos tático.', fund: -2 },
            { lbl: 'ARMADILHA REVERSA (MAN > 4)', req: { s: 'MANIPULACAO', v: 4 }, votes: 2, res: 'Rival caiu em fake strategy.', vsRival: true },
            { lbl: 'EXPULSAR SEM PLANO', votes: -4, res: 'Rival já tinha lido tudo.', opponentGain: { op_establishment: 3, op_populist: 2 } },
        ], { phase: ['mid', 'late'], minDay: 18, tags: ['rival'], npc: 'rival', vsRival: true, difficulty: 'hard' }),

    ev('hard_apuracao_prematura', 'APURAÇÃO PREMATURA SIMULADA',
        'Site simula apuração com você em quarto. Mesmo sendo fake, pânico na base é real.',
        [
            { lbl: 'ACALMAR BASE (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 1, res: 'Parcialmente eficaz.' },
            { lbl: 'PROCESSAR SITE', votes: -2, res: 'Notícia maior que simulação.' },
            { lbl: 'ENTRAR EM PÂNICO PÚBLICO', votes: -6, res: 'Autopropaganda negativa.', opponentGain: { op_populist: 3, op_media: 2, op_establishment: 2 } },
        ], { phase: ['mid', 'late'], minDay: 24, tags: ['campaign'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_live_treta', 'LIVE COM CONVIDADO HOSTIL',
        'Podcast convida você e, sem avisar, coloca comentarista que leu todos os seus tweets de 2014.',
        [
            { lbl: 'DEBATER COM CALMA (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 2, res: 'Sobreviveu ao arquivo.' },
            { lbl: 'SAIR DA LIVE', votes: -5, res: 'Tela vazia viralizou.', opponentGain: { op_media: 3 } },
            { lbl: 'ATACAR CONVIDADO (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: -3, res: 'Tom agressivo clipado.', scandal: 10 },
        ], { phase: ['mid', 'late'], minDay: 17, tags: ['media'], npc: 'journalist', difficulty: 'hard' }),

    ev('hard_caixa_zero', 'CAIXA ZERADA',
        'Contador informa: caixa zerada em 48 horas sem aporte. Bancos não atendem ligação.',
        [
            { lbl: 'PIX EMERGENCIAL', votes: 0, res: 'Base respondeu pouco.', fund: 2 },
            { lbl: 'VENDER AGENDA DE COMÍCIOS', votes: -3, res: 'Rivais preencheram ruas.', opponentGain: { op_establishment: 3, op_populist: 2 } },
            { lbl: 'EMPRÉSTIMO DE ÚLTIMA HORA', votes: 1, res: 'Salvo com juros de campanha.', fund: 3, scandal: 12, setFlag: 'caixa_zero' },
        ], { phase: ['mid', 'late'], minDay: 22, tags: ['economy'], npc: 'crowd', difficulty: 'hard' }),

    ev('hard_ultimo_dossie_rival', 'DOSSIÊ SECRETO DO RIVAL',
        'Assessor encontra dossiê comprometedor do rival. Usar agora pode ser ilegal, esperar pode ser tarde demais.',
        [
            { lbl: 'ENTREGAR À IMPRENSA (AMB > 4)', req: { s: 'AMBICAO', v: 4 }, votes: 3, res: 'Guerra suja aberta.', scandal: 12, vsRival: true },
            { lbl: 'GUARDAR PARA DEPOIS (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 1, res: 'Paciência estratégica.' },
            { lbl: 'DESTRUIR (HON > 4)', req: { s: 'HONESTIDADE', v: 4 }, votes: -1, res: 'Ético e frustrante.' },
            { lbl: 'CONSULTAR ADVOCACIA DA CAMPANHA', votes: -2, res: 'Legalismo venceu o instinto.', scandal: 1 },
        ], { phase: ['mid', 'late'], minDay: 23, tags: ['rival'], npc: 'rival', vsRival: true, difficulty: 'hard' }),

    ev('hard_todo_mundo_deserta', 'EVERYBODY DESERTA',
        'Em 24 horas: um aliado, um influencer e um economista renomado abandonam barco publicamente.',
        [
            { lbl: 'DISCURSO DE UNIDADE (CAR > 4)', req: { s: 'CARISMA', v: 4 }, votes: 2, res: 'Estancou hemorragia parcial.' },
            { lbl: 'ATACAR DESERTORES (AMB > 4)', req: { s: 'AMBICAO', v: 4 }, votes: -2, res: 'Tom vingativo.', scandal: 10, opponentGain: { op_media: 2 } },
            { lbl: 'SUMIR DA AGENDA', votes: -6, res: 'Vácuo preenchido pelos rivais.', opponentGain: { op_establishment: 3, op_populist: 3, op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 25, tags: ['campaign'], npc: 'crowd', difficulty: 'hard' }),

    ev('hard_recontagem_midia', 'RECONTAGEM MIDIÁTICA',
        'Canal faz "recontagem simbólica" de promessas cumpridas. Resultado: 0,3%. Gráfico é uma linha reta no chão.',
        [
            { lbl: 'ACEITAR E APRESENTAR PLANO (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 2, res: 'Adulto na sala, tarde demais.' },
            { lbl: 'ATACAR CANAL (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: -3, res: 'Perseguição midiática?', scandal: 10, opponentGain: { op_media: 3 } },
            { lbl: 'IGNORAR', votes: -5, res: 'Gráfico virou meme nacional.', opponentGain: { op_establishment: 2, op_populist: 2 } },
        ], { phase: ['mid', 'late'], minDay: 20, tags: ['promise'], npc: 'journalist', difficulty: 'hard' }),
];
