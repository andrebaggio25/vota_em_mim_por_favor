import { ev } from './helpers.js';

export const MID_B_EVENTS = [
    ev('mb_coalizao_partidos', 'A FEIRA DAS 17 SIGLAS',
        "Dezessete partidos entram na sala de negociação carregando planilhas, bandeiras e exigências incompatíveis. Uma sigla quer o Ministério do Churrasco; outra exige a Secretaria do Meme Oficial com verba de inovação. {name} precisa montar maioria sem transformar o futuro governo em condomínio de favores.",
        [
            { lbl: 'ACEITAR TODOS OS CARGOS PEDIDOS PELAS SIGLAS', votes: 3, res: 'O governo imaginário nasceu grande, caro e cheio de porta sem sala.', promises: 1, fund: -2 },
            { lbl: 'NEGOCIAR METADE DOS PEDIDOS (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'Ninguém saiu feliz, mas todos posaram para a foto.' },
            { lbl: 'RECUSAR A COALIZÃO DAS 17 LEGENDAS', votes: -4, res: 'Dezessete siglas descobriram afinidade imediata com seus inimigos.', opponentGain: { op_establishment: 3 } },
        ], { phase: ['mid'], tags: ['economy'], npc: 'crowd' }),

    ev('mb_debate_mudo', 'O MÍMICO DO DEBATE',
        "O debate nacional começa e o microfone de {name} fica mudo por oito minutos, justo na pergunta sobre liderança. Você gesticula, aponta para gráficos invisíveis e sorri como quem acredita em suporte técnico. A produção demora, os rivais falam, e a mímica vira política pública involuntária.",
        [
            { lbl: 'IMPROVISAR MÍMICA POLÍTICA (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 4, res: 'A performance foi inexplicavelmente elogiada por quem desistiu do áudio.' },
            { lbl: 'BATER NO MICROFONE DIANTE DAS CÂMERAS', votes: -3, res: 'Você pareceu agressivo com equipamento de baixa renda.' },
            { lbl: 'SAIR DO PALCO EM PROTESTO', votes: -5, res: 'Os rivais falaram sozinhos por 52 minutos e agradeceram seu silêncio.', opponentGain: { op_populist: 2, op_media: 1 } },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('mb_cartola_jantar', 'JANTAR SEM CÂMERAS, COM FLASH',
        "O Sen. Cartola convida {name} para um jantar 'sem câmeras' num restaurante onde a entrada parece feita para paparazzi. A imprensa fotografa você antes da sobremesa existir, e {rivalShort} já fala em acordo de bastidor. A decisão é recusar, negociar no escuro ou denunciar armadilha sem parecer roteirista.",
        [
            { lbl: 'RECUSAR O JANTAR PUBLICAMENTE', votes: 2, res: 'A base aplaudiu a independência com fome de bastidor.' },
            { lbl: 'IR AO JANTAR E NEGOCIAR (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 3, res: 'O acordo opaco foi celebrado com guardanapo dobrado.', scandal: 8 },
            { lbl: 'DENUNCIAR QUE O JANTAR ERA ARMADILHA', votes: -3, res: 'A tese pareceu paranoica demais, e Cartola ainda pediu sobremesa.', vsRival: true, opponentId: 'op_establishment' },
        ], { phase: ['mid', 'late'], tags: ['rival'], npc: 'opponent', vsRival: true, opponentId: 'op_establishment' }),

    ev('mb_brito_comicio', 'BRITO E O MEGAFONE',
        "Coronel Brito aparece no comício de {name} com megafone próprio, tropa de apoiadores e certeza de que palco é conceito flexível. A multidão se divide entre seu palanque e o improviso militarizado do outro lado da praça. Você pode duelar, compartilhar holofote ou chamar segurança e entregar a cena para ele.",
        [
            { lbl: 'DESAFIAR BRITO PARA DUELO DE DISCURSOS (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 3, res: 'O duelo terminou em empate técnico e caos auditivo.', vsRival: true },
            { lbl: 'COMPARTILHAR O PALCO COM O CORONEL', votes: 1, res: 'A civilidade surpreendeu até quem veio para vaiar.' },
            { lbl: 'CHAMAR SEGURANÇA PARA RETIRAR BRITO', votes: -4, res: 'A imagem autoritária fixou melhor que o som do megafone.', scandal: 10, opponentGain: { op_populist: 3 } },
        ], { phase: ['mid'], tags: ['rival'], npc: 'opponent', vsRival: true, opponentId: 'op_populist' }),

    ev('mb_trend_podcast', 'DOUTORA TREND NÃO PISCOU',
        "No podcast da Doutora Trend, a apresentadora pergunta qual influencer representa {name} e fica imóvel esperando um nome. Você responde 'todos', e ela corta a frase com olhar de fact-checker treinado em publi disfarçada. A saída precisa agradar algoritmo, juventude e uma entrevistadora que fareja generalidade.",
        [
            { lbl: 'CITAR TRÊS INFLUENCERS REAIS E NEUTROS', votes: 2, res: 'A resposta foi segura, esquecível e livre de cancelamento imediato.' },
            { lbl: 'CRITICAR INFLUENCERS COMO CATEGORIA', votes: -3, res: 'O algoritmo virou inimigo e trouxe amigos.', opponentGain: { op_media: 2 } },
            { lbl: 'PROPOR UM DEBATE COM IA AO VIVO (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 3, res: 'Doutora Trend considerou interessante, que é quase aplauso.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist', opponentId: 'op_media' }),

    ev('mb_cpi_fantasma', 'A CPI DO EMOJI',
        "A oposição anuncia CPI sobre 'uso irregular de emoji na campanha', com coletiva, banner e indignação ensaiada. A televisão cobre o caso como crise nacional, alternando juristas sérios e prints com foguetes. {name} precisa decidir se coopera com o teatro, ridiculariza a peça ou ataca o diretor errado.",
        [
            { lbl: 'COLABORAR COM A CPI DO EMOJI', votes: 1, res: 'A transparência foi cansativa e cheia de anexos coloridos.' },
            { lbl: 'RIDICULARIZAR A CPI EM TOM CERTO (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'O absurdo virou meme a seu favor antes de virar relatório.' },
            { lbl: 'ATACAR O PRESIDENTE DA CPI', votes: -5, res: 'A guerra institucional ficou desfavorável e com print anexado.', scandal: 12, opponentGain: { op_establishment: 2 } },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['scandal'], npc: 'journalist' }),

    ev('mb_emenda_relampago', 'A EMENDA DA PRAIA ACADÊMICA',
        "Vaza uma emenda milionária ligada a {name} para um projeto de 'estudos de praia', expressão que ninguém consegue explicar sem parecer bronzeado. Você jura desconhecimento, mas o documento tem seu nome em fonte bem legível. A crise pede ética cara, burocracia nebulosa ou um assessor com vocação sacrificial.",
        [
            { lbl: 'DEVOLVER A VERBA PUBLICAMENTE', votes: 2, res: 'A postura ética foi rara, cara e fotografada em três ângulos.', scandal: -5, fund: -3 },
            { lbl: 'EXPLICAR COMO ERRO BUROCRÁTICO', votes: -3, res: 'Ninguém entendeu a burocracia, o que não ajudou e nem surpreendeu.', scandal: 8 },
            { lbl: 'CULPAR UM ASSESSOR PELA EMENDA (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 1, res: 'O culpado designado aceitou a função com cara de praia chuvosa.', scandal: 6 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['scandal'], npc: 'journalist' }),

    ev('mb_whatsapp_business', 'MEU QUERIDO VOTANTE 8472',
        "Vaza a lista de transmissão do WhatsApp Business da campanha, com mensagens carinhosas para 'meu querido votante 8472'. Eleitores descobrem que a intimidade era planilha com saudação automática. {name} precisa assumir a máquina, culpar hackers ou gastar dinheiro para fingir que conhece gente de verdade.",
        [
            { lbl: 'ASSUMIR A ESTRATÉGIA DIGITAL AUTOMATIZADA', votes: 1, res: 'Foi robótico, mas ao menos não tentou abraçar o robô.' },
            { lbl: 'DIZER QUE A LISTA FOI OBRA DE HACKER', votes: -4, res: 'O perito confirmou origem interna e vergonha externa.', scandal: 11 },
            { lbl: 'PERSONALIZAR AS MENSAGENS DE VERDADE (FUND)', votes: 3, res: 'A equipe escreveu 40 mil mensagens e aprendeu a odiar nomes compostos.', fund: -2 },
        ], { phase: ['mid'], tags: ['scandal'], npc: 'journalist' }),

    ev('mb_aeroporto_congelado', 'O AEROPORTO VOLTOU PARA POUSAR',
        "Uma jornalista resgata a gravação em que {name} prometeu aeroporto internacional para uma cidade de 12 mil habitantes. O vídeo tem três meses, mas a vergonha está novinha. Agora você precisa confirmar a pista imaginária, chamar de metáfora ou atacar quem trouxe o avião de volta.",
        [
            { lbl: 'CONFIRMAR O AEROPORTO INTERNACIONAL', votes: 2, res: 'Engenheiros pediram aposentadoria antes do estudo de solo.', promises: 1 },
            { lbl: 'DIZER QUE O AEROPORTO ERA METÁFORA', votes: -4, res: 'A metáfora não decolou, nem fez check-in.', scandal: 7 },
            { lbl: 'ATACAR A JORNALISTA QUE PERGUNTOU (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: -3, res: 'O tom agressivo viralizou pior que a promessa original.', scandal: 9 },
        ], { phase: ['mid', 'late'], tags: ['promise'], npc: 'journalist' }),

    ev('mb_greve_categoria', '48 HORAS DE CAOS ORGANIZADO',
        "Uma categoria essencial ameaça parar o país por 48 horas e entrega manifesto com a expressão 'caos organizado' sublinhada. Pedem encontro em 24 horas, café forte e compromisso que caiba em manchete. {name} precisa escolher entre adiar incêndio, apresentar plano ou criminalizar gente que sabe desligar coisas importantes.",
        [
            { lbl: 'PROMETER REUNIÃO IMEDIATA COM A CATEGORIA', votes: 2, res: 'A crise foi adiada com café e cadeira em círculo.' },
            { lbl: 'APRESENTAR PLANO DETALHADO (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 4, res: 'A proposta técnica surpreendeu até quem trouxe megafone.' },
            { lbl: 'DIZER QUE A GREVE É CRIME', votes: -5, res: 'Os sindicalistas se uniram contra você com eficiência rara.', scandal: 10, opponentGain: { op_populist: 2 } },
        ], { phase: ['mid'], tags: ['economy'], npc: 'crowd' }),

    ev('mb_factcheck_viral', 'O CARIMBO DO FACT-CHECK',
        "Uma agência de checagem classifica cinco promessas de {name} como 'impossíveis, improváveis ou piadas com verba'. O post passa de dois milhões de compartilhamentos e ganha narração em vídeo curto. A resposta pode ser técnica, agressiva ou uma rendição cômica ao absurdo que você mesmo plantou.",
        [
            { lbl: 'RESPONDER AO FACT-CHECK COM DADOS', votes: 2, res: 'Alguns pontos foram corrigidos, outros continuaram sonhando alto.' },
            { lbl: 'ATACAR OS CHECADORES PUBLICAMENTE', votes: -4, res: 'A guerra contra a verdade veio com recibo e hyperlink.', scandal: 11 },
            { lbl: 'RIR E ABRAÇAR O ABSURDO (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 3, res: 'A honestidade cômica funcionou porque já não havia disfarce suficiente.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('mb_algoritmo_tiktok', 'SHADOWBAN ELEITORAL',
        "As visualizações despencam 90%, e o assessor digital declara que {name} sofre 'shadowban eleitoral' com voz de perito em superstição. A aba de tendências mostra apenas rivais dançando, inclusive {rivalShort} com um passinho ofensivamente competente. A campanha precisa recalibrar conteúdo, acusar plataforma ou comprar atenção no atacado.",
        [
            { lbl: 'MUDAR A ESTRATÉGIA DE CONTEÚDO', votes: 2, res: 'A recuperação veio lenta, como tutorial sem legenda.', fund: -1 },
            { lbl: 'ACUSAR A PLATAFORMA EM COLETIVA', votes: -3, res: 'A Big Tech negou, riu em comunicado e sugeriu melhores vídeos.', scandal: 5 },
            { lbl: 'COMPRAR ADS PARA VENCER O ALGORITMO (FUND)', votes: 3, res: 'O algoritmo mostrou que respeita dinheiro mais que indignação.', fund: -3 },
        ], { phase: ['mid'], tags: ['media'], npc: 'crowd' }),

    ev('mb_debate_redes', 'O DEBATE DO WI-FI CAÍDO',
        "Os rivais aceitam um debate online, mas o Wi-Fi de {name} cai três vezes antes da pergunta inicial terminar. O chat dispara 'CANDIDATO SUMIU' enquanto {rivalShort} aparece em HD com iluminação de estúdio. A saída precisa transformar falha técnica em improviso ou admitir derrota para o roteador.",
        [
            { lbl: 'REINICIAR O ROTEADOR AO VIVO', votes: 2, res: 'A tecnologia virou piada, mas pelo menos apareceu no quadro.' },
            { lbl: 'CONTINUAR O DEBATE POR TELEFONE', votes: 3, res: 'O improviso foi elogiado e consumiu créditos de dignidade.', fund: -1 },
            { lbl: 'DESISTIR DO DEBATE ONLINE', votes: -5, res: 'A hashtag #CadêVocê liderou enquanto o modem piscava sozinho.', opponentGain: { op_media: 3 } },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist', vsRival: true }),

    ev('mb_impeachment_bravata', 'IMPEACHMENT DO METRÔ FANTASMA',
        "A oposição ameaça impeachment por causa da promessa de metrô em cidade sem asfalto, o que faz juristas rirem antes de ajustar a gravata. Mesmo assim, a mídia cobre como crise séria porque crise séria cabe bem no rodapé. {name} precisa desarmar a bravata sem confessar que exagerou o mapa.",
        [
            { lbl: 'RIDICULARIZAR A AMEAÇA DE IMPEACHMENT', votes: 2, res: 'O tom leve desarmou parte da bravata e irritou parte do teatro.' },
            { lbl: 'PEDIR DESCULPAS PELAS PROMESSAS EXAGERADAS', votes: -3, res: 'A honestidade tardia reduziu fumaça e cobrou pedágio eleitoral.', scandal: -3 },
            { lbl: 'CONTRA-ATACAR A OPOSIÇÃO COM PROCESSOS', votes: -4, res: 'A judicialização cansou o eleitor antes da primeira petição.', scandal: 8, fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['scandal'], npc: 'journalist' }),

    ev('mb_orcamento_secreto', 'RP9 NÃO É POSTAGEM',
        "Uma reportagem pergunta sobre emendas sem transparência e cita RP9 com a naturalidade de quem sabe onde o dinheiro some. {name} confunde com RP de Instagram e pergunta se precisa marcar parceria paga. O estúdio congela, esperando transparência, fuga ou um raro momento de domínio técnico.",
        [
            { lbl: 'PROMETER TRANSPARÊNCIA TOTAL NAS EMENDAS', votes: 2, res: 'O discurso genérico foi aceito por falta de alternativa melhor.', scandal: -2 },
            { lbl: 'FUGIR DA PERGUNTA SOBRE RP9', votes: -4, res: 'O silêncio foi eloquente e muito compartilhável.', scandal: 9 },
            { lbl: 'EXPLICAR O MECANISMO COM PRECISÃO (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 3, res: 'Um raro momento técnico atravessou o estúdio sem tropeçar.', scandal: -5 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['economy'], npc: 'journalist' }),

    ev('mb_influencer_pago', 'ENTUSIASMO AUTÊNTICO CONTRATADO',
        "O influencer que elogiou {name} posta, por engano, 'publi esquecida de marcar' e apaga tarde demais. O contrato vaza com cláusula de 'entusiasmo autêntico' e bônus por lágrima espontânea. A campanha precisa escolher entre assumir parceria, cortar o cabo ou negar um PDF com assinatura.",
        [
            { lbl: 'ASSUMIR A PARCERIA COM O INFLUENCER', votes: 1, res: 'A transparência foi parcial, mas veio antes da próxima publi.', scandal: 4 },
            { lbl: 'CORTAR O CONTRATO IMEDIATAMENTE', votes: 2, res: 'A crise encolheu junto com o orçamento de engajamento.', fund: -2, scandal: -3 },
            { lbl: 'NEGAR QUALQUER RELAÇÃO COM O INFLUENCER', votes: -5, res: 'O contrato provou o contrário com assinatura e cláusula ridícula.', scandal: 14 },
        ], { phase: ['mid'], tags: ['media'], npc: 'journalist' }),

    ev('mb_pesquisa_tie_break', 'EMPATE TRIPLO NA DATAHOLLE',
        "A Dataholle publica empate triplo e coloca {name}, {rival} e mais um nome impronunciável no mesmo gráfico nervoso. No estúdio, a analista pergunta o que diferencia você dos outros dois em uma frase. A resposta precisa caber no ar, nos memes e na paciência do eleitor indeciso.",
        [
            { lbl: 'SOLTAR UMA FRASE DE EFEITO (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'Um slogan novo nasceu, ainda quente de estúdio.' },
            { lbl: 'ATACAR OS RIVAIS NO EMPATE', votes: 1, res: 'O negativo foi moderado, como veneno diluído em pesquisa.', vsRival: true, scandal: 4 },
            { lbl: 'GAGUEJAR E PEDIR ÁGUA AO VIVO', votes: -4, res: 'O constrangimento ganhou vida útil maior que o gráfico.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('mb_bolinha_debate', 'BOLINHA INVADE O DEBATE',
        "Bolinha, o candidato canino, invade o estúdio por falha de segurança e senta no tapete central como dono do horário. O moderador, rendido ao absurdo, pergunta se pets deveriam ter voto. {name} precisa disputar atenção com um cão que não fala, não erra número e abana o rabo no timing certo.",
        [
            { lbl: 'DEFENDER DIREITOS PET NO DEBATE', votes: 3, res: 'Donos de pets aplaudiram; Bolinha bocejou com autoridade.' },
            { lbl: 'RIR E ACARICIAR BOLINHA NO ESTÚDIO', votes: 2, res: 'O momento fofo circulou mais que sua proposta principal.' },
            { lbl: 'EXPULSAR BOLINHA DO DEBATE', votes: -5, res: 'A internet declarou guerra em nome das quatro patas.', opponentGain: { op_spoiler: 4 } },
        ], { phase: ['mid'], tags: ['rival'], npc: 'opponent', opponentId: 'op_spoiler' }),

    ev('mb_lava_jato_nostalgia', 'NOSTALGIA DE OPERAÇÃO',
        "Num evento lotado, um apoiador pergunta se {name} pretende 'retomar operações' contra corrupção, sem explicar quais e com que manual. A plateia se divide entre aplausos, vaias e saudade seletiva de coletiva com PowerPoint. A resposta precisa atravessar memória, justiça e oportunismo sem cair no buraco.",
        [
            { lbl: 'FAZER DISCURSO EQUILIBRADO (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 2, res: 'Ninguém ficou plenamente satisfeito, sinal raro de equilíbrio.' },
            { lbl: 'PROMETER UMA NOVA OPERAÇÃO ANTICORRUPÇÃO', votes: 3, res: 'A base anticorrupção se empolgou e pediu trilha sonora.', promises: 1, scandal: 5 },
            { lbl: 'EVITAR A RESPOSTA SOBRE OPERAÇÕES', votes: -3, res: 'Os dois lados saíram irritados, finalmente em consenso.' },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['economy'], npc: 'crowd' }),

    ev('mb_horario_eleitoral', 'O ÁUDIO CHEGOU ANTES',
        "O comercial de 30 segundos de {name} vai ao ar com o áudio adiantado dois segundos, criando a impressão de que você mente antes de abrir a boca. A equipe técnica culpa compressão; a oposição culpa caráter. Corrigir custa caro, brincar custa coragem e processar a emissora custa paciência pública.",
        [
            { lbl: 'GRAVAR UM NOVO COMERCIAL COM URGÊNCIA', votes: 2, res: 'A correção foi cara, limpa e sem dublagem fantasma.', fund: -2 },
            { lbl: 'ABRAÇAR O ERRO DE ÁUDIO COMO MEME', votes: 3, res: 'A autodepreciação salvou o comercial do tribunal da vergonha.' },
            { lbl: 'PROCESSAR A EMISSORA PELO ATRASO', votes: -4, res: 'A reação pareceu desproporcional até para quem ama notificação judicial.', scandal: 7 },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('mb_coletiva_tempestade', 'PÓDIO DEBAIXO DO TEMPORAL',
        "A coletiva ao ar livre começa com céu cinza e termina em temporal bíblico. O microfone falha, jornalistas correm protegendo câmeras, e {name} fica sozinho no pódio com discurso encharcado. A cena pode virar coragem dramática, cancelamento prudente ou guerra contra a meteorologia.",
        [
            { lbl: 'GRITAR PROMESSAS NO MEIO DA CHUVA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'A imagem dramática circulou com trovão em áudio original.' },
            { lbl: 'CANCELAR A COLETIVA ENCHARCADA', votes: -3, res: '{rivalShort} deu entrevista em estúdio seco e parecia climatizado pela razão.', opponentGain: { op_establishment: 1, op_media: 1 } },
            { lbl: 'CULPAR A PREVISÃO DO TEMPO', votes: 1, res: 'Meteorologistas se indignaram com precisão incomum.' },
        ], { phase: ['mid'], tags: ['campaign'], npc: 'journalist' }),

    ev('mb_veto_presidencial', 'O VETO QUE NÃO ERA SEU',
        "No comício, {name} promete 'vetar projeto ruim' com dedo em riste e plateia animada. Uma jornalista lembra, ainda com gentileza profissional, que você concorre ao Executivo e não ao Legislativo naquele contexto. O erro pode ser corrigido, insistido ou jogado no teleprompter que não estava ligado.",
        [
            { lbl: 'CORRIGIR A PROMESSA AO VIVO (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 2, res: 'O erro foi contido com dignidade e uma pequena aula constitucional.' },
            { lbl: 'INSISTIR QUE VAI VETAR MESMO ASSIM', votes: -4, res: 'A ignorância constitucional viralizou com legenda didática.', scandal: 8 },
            { lbl: 'CULPAR O TELEPROMPTER PELO VETO', votes: -3, res: 'O teleprompter, desligado, não perdoou em silêncio.' },
        ], { phase: ['mid', 'late'], tags: ['economy'], npc: 'journalist' }),

    ev('mb_live_doadores', 'O SUPERCHAT DO CARGO',
        "A live de arrecadação vai bem até um superchat perguntar se doação garante cargo. {name} demora seis segundos para responder, tempo suficiente para o chat contar, cortar e legendar. A escolha entre negar, brincar ou encerrar mede quanto custa uma ambiguidade transmitida ao vivo.",
        [
            { lbl: 'NEGAR COM VEEMÊNCIA QUALQUER TROCA', votes: 2, res: 'A ética apareceu firme e ainda manteve parte das doações.', fund: 2 },
            { lbl: 'BRINCAR COM A PERGUNTA DO SUPERCHAT', votes: -3, res: 'O print eterno nasceu sorrindo e cheirando a ambiguidade.', scandal: 9 },
            { lbl: 'ENCERRAR A LIVE IMEDIATAMENTE', votes: 1, res: 'A crise foi contida, mas as doações ficaram do outro lado do botão.', fund: -1 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd' }),

    ev('mb_ataque_familiar', 'A FAMÍLIA NA LINHA DE TIRO',
        "Um blog ataca um familiar de {name} com insinuações frágeis, adjetivos fortes e nenhuma preocupação com domingo em família. A equipe pede silêncio estratégico; a base exige resposta com sangue nos olhos e arte pronta. O dilema é proteger dignidade sem transformar a campanha em briga de quintal.",
        [
            { lbl: 'RESPONDER COM DIGNIDADE E LIMITE', votes: 2, res: 'A simpatia pública aumentou porque alguém enfim pareceu adulto.', scandal: -2 },
            { lbl: 'CONTRA-ATACAR A FAMÍLIA DE {rival}', votes: -5, res: 'A guerra suja foi condenada até por quem trouxe lama.', scandal: 15, vsRival: true, opponentGain: { op_establishment: 2 } },
            { lbl: 'PROCESSAR O BLOG PELAS INSINUAÇÕES', votes: 1, res: 'A judicialização avançou lenta, cara e sem abraço familiar.', fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 16, tags: ['rival'], npc: 'opponent', vsRival: true }),
];
