import { ev } from './helpers.js';

export const LATE_EVENTS = [
    ev('cobranca_promessas', 'PLANILHA DAS PROMESSAS IMPOSSÍVEIS',
        'No estúdio da Dataholle, uma jornalista abre uma planilha com promessas feitas em palanque, live e churrasco de bairro. Cada linha tem prazo, custo estimado e um emoji de sirene. Ela pergunta qual delas ainda existe fora do PowerPoint.',
        [
            { lbl: 'ANUNCIAR UMA META AINDA MAIOR', votes: 3, res: 'A manchete troca cobrança por espetáculo; a fatura cresce em silêncio.', promises: 2, scandal: 5 },
            { lbl: 'APRESENTAR TRANSIÇÃO COM DATAS (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 4, res: 'O estúdio respira aliviado ao ver um cronograma que não parece guardanapo.' },
            { lbl: 'EMPURRAR A CONTA PARA O CONGRESSO (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'A culpa ganha endereço institucional e carimbo de tradição.' },
        ], { phase: ['late'], minDay: 21, tags: ['promise'], npc: 'journalist' }),

    ev('cpi_rapida', 'CPI COM CAFÉ AINDA QUENTE',
        'O escândalo sobe antes do almoço e a comissão já aparece com placa, microfone e relator de sobrancelha arqueada. A convocação chega no celular do comitê junto com pedido de marmita. A Dataholle chama de "eficiência seletiva".',
        [
            { lbl: 'CHEGAR CERCADO DE ADVOGADOS', votes: -2, res: 'A transmissão dura horas; pelo menos as respostas vêm com capa dura.', scandal: -5 },
            { lbl: 'FALTAR E MANDAR NOTA FRIA', votes: -5, res: 'A cadeira vazia rende enquadramento dramático e manchete com verbo forte.', scandal: 10 },
            { lbl: 'VIRAR AUDIÊNCIA EM PROGRAMA DE PALCO (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 3, res: 'Deputados se perdem no roteiro, mas a audiência sobe como escândalo em fim de semana.' },
        ], { phase: ['late'], minDay: 22, tags: ['scandal'], npc: 'journalist' }),

    ev('doacao_suspeita', 'CHEQUE DA EMPRESA DE ÔNIBUS',
        'Uma reportagem liga a doação da empresa de ônibus a contratos públicos, fotos de inauguração e três coincidências muito pontuais. O repórter fala em "rota circular do dinheiro". No comitê, todo mundo descobre que transporte coletivo também transporta crise.',
        [
            { lbl: 'DEVOLVER O CHEQUE EM PÚBLICO', votes: 1, res: 'A cena custa caro, mas a palavra integridade volta a respirar.', fund: -3, scandal: -10, requiresFundGte: 3, hidden: true },
            { lbl: 'SOLTAR NOTA COM ANEXOS', votes: 0, res: 'A transparência vem em PDF pesado; parte da imprensa aceita abrir.', scandal: -3, fund: 1 },
            { lbl: 'NEGAR QUALQUER DESVIO (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 2, res: 'A base repete a frase; os auditores repetem as perguntas.', scandal: 8 },
            { lbl: 'ACUSAR O JORNAL DE PEDALAR FATOS (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 3, res: 'A guerra com a imprensa ganha buzina, adesivo e rota própria.', scandal: 6 },
        ], { phase: ['late'], tags: ['scandal'], npc: 'journalist' }),

    ev('filho_viral', 'HERDEIRO ABRE CANAL DE ANÁLISE',
        'Seu filho lança "Política Explicada por Quem Mora em Casa" e estreia corrigindo sua pronúncia de déficit. O vídeo tem ring light, pijama caro e uma frase sobre meritocracia doméstica. A família descobre a crise pelo grupo dos tios.',
        [
            { lbl: 'ENDOSSAR O CANAL DA FAMÍLIA', votes: 4, res: 'A Gen Z chama de cringe útil e compartilha mesmo assim.' },
            { lbl: 'PEDIR QUE ELE APAGUE TUDO', votes: -2, res: 'A discussão doméstica vira thread com prints de aniversário.' },
            { lbl: 'NOMEAR COMO ASSESSOR DIGITAL', votes: 2, res: 'Nepotismo ganha filtro, vinheta e sala no comitê.', scandal: 5 },
        ], { phase: ['late'], tags: ['media'], npc: 'crowd' }),

    ev('tiktok_dance', 'COREOGRAFIA DE ÚLTIMA HORA',
        'A equipe encontra uma trend de 12 segundos que promete "humanizar liderança". O rival já postou versão com passinho sincronizado e cachorro no final. Seu comitê só tem uma caixa de som falhando e um assessor contando tempo errado.',
        [
            { lbl: 'ENSAIAR ATÉ DOER A DIGNIDADE', votes: 5, res: 'O algoritmo reconhece esforço; o joelho, não.', fund: -1 },
            { lbl: 'POSTAR A PRIMEIRA TOMADA', votes: 2, res: 'A autenticidade parece acidente, mas rende simpatia.' },
            { lbl: 'CHAMAR A TREND DE DECADÊNCIA', votes: 0, res: 'O tom tiozão fecha questão e o rival dança no vazio deixado.', vsRival: true },
        ], { phase: ['late'], tags: ['media'], npc: 'rival', vsRival: true }),

    ev('enquete_errada', 'CMS FAZ PERGUNTA PROIBIDA',
        'O site oficial publica a enquete "Devemos acabar com a democracia?" por erro de CMS e falta de sono. Duzentos mil votos entram antes de alguém achar o botão de desligar. A Dataholle abre plantão sobre democracia em beta.',
        [
            { lbl: 'EMPURRAR PARA O ESTAGIÁRIO', votes: -3, res: 'O estagiário ganha torcida, vaquinha e entrevista.' },
            { lbl: 'EXPLICAR O BUG RINDO (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'A crise vira meme auditável antes de virar inquérito.' },
            { lbl: 'FICAR EM SILÊNCIO INSTITUCIONAL', votes: -4, res: 'Os prints se tornam patrimônio imaterial do Zap.' },
        ], { phase: ['late'], tags: ['media'], npc: 'journalist' }),

    ev('blackout_debate', 'ESTÚDIO NO ESCURO',
        'A luz cai no meio de uma entrevista decisiva, bem quando o assunto chega ao orçamento. Técnicos correm, produtores sussurram e a plateia liga lanternas de celular. O rival posta "energia renovável" antes da energia voltar.',
        [
            { lbl: 'DISCURSAR SOB LUZ DE CELULAR (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 6, res: 'A imagem sai granulada, épica e convenientemente patriótica.' },
            { lbl: 'PEDIR NOVA DATA AO VIVO', votes: -1, res: 'A prudência parece fuga com iluminação ruim.' },
            { lbl: 'PUXAR O ROTEIRO DO CELULAR (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 3, res: 'O preparo aparece no brilho mínimo da tela.' },
        ], { phase: ['late'], tags: ['media'], npc: 'journalist' }),

    ev('comicio_pago', 'PALANQUE PREMIUM OU BUZINA',
        'O comitê encontra uma praça premium com palco, drone e som que não chia. A alternativa é uma carreata gratuita atrás de um trio elétrico emprestado. A tesouraria pergunta se empolgação também parcela.',
        [
            { lbl: 'ALUGAR A PRAÇA COM DRONE (CUSTO)', votes: 5, res: 'A multidão parece maior, o caixa parece menor.', fund: -3 },
            { lbl: 'FAZER CARREATA DE GUERRILHA', votes: 3, res: 'Buzinas, bandeiras e esperança fazendo curva.' },
            { lbl: 'TROCAR PALCO POR PESQUISA (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 2, res: 'Os números brilham no release; as ruas seguem vazias.', fund: -2 },
        ], { phase: ['late'], tags: ['campaign'], npc: 'crowd' }),

    ev('aliado_traidor', 'ALIADO MUDA DE PALANQUE',
        'Um aliado regional convoca coletiva surpresa e aparece ao lado do rival, sorrindo como quem esqueceu três anos de foto conjunta. Ele chama a mudança de "amadurecimento programático". Seu mapa eleitoral perde uma cor inteira.',
        [
            { lbl: 'OFERECER UM CARGO MAIS ALTO (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 3, res: 'A lealdade volta com recibo, custo e cheiro de barganha.', fund: -2, scandal: 8 },
            { lbl: 'VAZAR AS CONVERSAS ANTIGAS (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 4, res: 'A guerra suja entra em modo ata notarial.', scandal: 15 },
            { lbl: 'ENGOLIR A PERDA EM PÚBLICO', votes: -2, res: 'A dignidade fica intacta; o palanque, menor.' },
        ], { phase: ['late'], tags: ['rival'], npc: 'rival', vsRival: true }),

    ev('fake_pastel', 'BOATO DA TAXA DO PASTEL',
        'Circula a notícia falsa de que seu plano cria imposto sobre pastel de feira. A associação de bares convoca assembleia emergencial ao lado da fritadeira. A Dataholle mede rejeição em guardanapos engordurados.',
        [
            { lbl: 'DECLARAR AMOR ETERNO AO PASTEL', votes: 5, res: 'A paz com a fritura volta envolta em papel pardo.' },
            { lbl: 'MOSTRAR A MONTAGEM ORIGINAL', votes: 2, res: 'Metade acredita; a outra pede molho de prova.' },
            { lbl: 'IGNORAR A FRITADEIRA SOCIAL', votes: -3, res: 'Pastelarias ameaçam greve e colocam sua foto no balcão.' },
        ], { phase: ['late'], tags: ['culture'], npc: 'crowd' }),

    ev('semana_tres_dias', 'SEMANA DE TRÊS DIAS ÚTEIS',
        'Um corte antigo ressuscita sua promessa de semana laboral de três dias para todos os setores, inclusive os que funcionam no sábado. Sindicatos comemoram, empresários somem do grupo e especialistas procuram a planilha. O comitê chama de "ousadia calibrável".',
        [
            { lbl: 'CONFIRMAR PARA TODO MUNDO', votes: 6, res: 'Trabalhadores fazem festa; empresários praticam silêncio de sobrevivência.', promises: 2 },
            { lbl: 'LIMITAR AO SETOR PÚBLICO', votes: 3, res: 'A promessa encolhe, mas ainda cabe no banner.' },
            { lbl: 'RETIRAR COM SINCERIDADE (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: -2, res: 'A honestidade ganha elogio editorial e perde voto na fila do ponto.' },
        ], { phase: ['late'], tags: ['promise'], npc: 'journalist' }),

    ev('ultimo_debate_interno', 'WAR ROOM DAS 48 HORAS',
        'Na sala sem janela do comitê, três grupos gritam planos incompatíveis para as últimas 48 horas. Um quer ataque frontal ao rival, outro quer proposta positiva e o social media só mostra memes com legenda pronta. O café acabou antes do consenso.',
        [
            { lbl: 'LIBERAR ATAQUE TOTAL (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 3, res: 'O tom fica agressivo, eficiente e difícil de lavar depois.', scandal: 4, vsRival: true },
            { lbl: 'FECHAR MENSAGEM POSITIVA (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 4, res: 'Por algumas horas, a campanha parece conhecer a palavra futuro.' },
            { lbl: 'ENTREGAR TUDO AOS MEMES (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 5, res: 'O caos ganha calendário editorial e identidade visual.' },
            { lbl: 'MISTURAR PROPOSTA COM ALFINETADA', votes: 2, res: 'O comitê sai dividido, mas pelo menos sai da sala.' },
        ], { phase: ['late'], minDay: 27, tags: ['campaign'], npc: 'crowd' }),
];
