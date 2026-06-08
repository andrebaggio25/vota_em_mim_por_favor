import { ev } from './helpers.js';

export const MID_EVENTS = [
    ev('entrevista_nacional', 'A MATEMÁTICA DO JORNAL NACIONAL',
        "No estúdio nacional, a bancada parece mais iluminada que uma sala de cirurgia. A jornalista encara {name} e pergunta como reduzir impostos, aumentar investimentos, dobrar saúde e zerar déficit cabem na mesma calculadora. O silêncio entre a pergunta e a resposta já nasce com trilha de análise econômica.",
        [
            { lbl: 'RESPONDER COM TERMOS ECONÔMICOS EM CADEIA (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 5, res: 'Soou técnico o bastante para a calculadora pedir intervalo.' },
            { lbl: 'TROCAR A CONTA POR UM APELO PATRIÓTICO', votes: 2, res: 'Funcionou melhor do que a aritmética permitiria.' },
            { lbl: 'ADMITIR QUE A EQUIPE AINDA FAZ AS CONTAS', votes: -2, res: 'A honestidade apareceu, mas sem maioria fiscal.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('governadores', 'A MESA DOS GOVERNADORES',
        "Governadores cercam {name} numa sala sem janela, cada um com planilha, sotaque e urgência própria. Depois de duas horas cobrando recursos, a reunião degringola para uma disputa sobre quem inventou o pão de queijo. Você precisa distribuir esperança sem transformar o orçamento em buffet livre.",
        [
            { lbl: 'PROMETER RECURSOS PARA TODOS OS GOVERNADORES', votes: 4, res: 'O problema foi adiado com ata otimista e cofre imaginário.', promises: 1 },
            { lbl: 'PROPOR DIVISÃO TÉCNICA DOS REPASSES (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 5, res: 'Os critérios seguraram a mesa antes que o pão de queijo virasse guerra civil.' },
            { lbl: 'ESCAPAR PELA PORTA DOS FUNDOS DO PALÁCIO', votes: -2, res: 'As câmeras estavam justamente na porta dos fundos, por tradição democrática.' },
        ], { phase: ['mid'], tags: ['economy'], npc: 'crowd' }),

    ev('podcast_6h', 'SEIS HORAS NO PODCAST',
        "Após quatro horas de podcast, ninguém lembra se o tema era política, culinária ou fim do mundo. O host, energizado por café ruim, pergunta sobre ETs, Atlântida e o direito eleitoral das capivaras. {name} precisa escolher entre seriedade presidencial, carisma de corte viral ou fuga física do estúdio.",
        [
            { lbl: 'RESPONDER ETs E ATLÂNTIDA COM SERIEDADE', votes: 3, res: 'Você virou referência nacional em assuntos que não existem.' },
            { lbl: 'ENTRAR NA BRINCADEIRA DO PODCAST (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 5, res: 'Os cortes viralizaram antes do episódio acabar.' },
            { lbl: 'IR EMBORA ANTES DA SEXTA HORA', votes: -3, res: 'A internet tratou a saída como confissão de fraqueza lombar.' },
        ], { phase: ['mid'], tags: ['media'], npc: 'journalist' }),

    ev('greve_assessores', 'A GREVE DO COMITÊ',
        "A equipe de campanha entra em greve depois de três meses administrando agenda, crise e comentários com caps lock. Um assessor segura cartaz dizendo 'ninguém merece responder inbox às 3h'. {name} precisa decidir se compra paz, inspira pelo PowerPoint ou negocia o mínimo que pareça vitória.",
        [
            { lbl: 'DAR AUMENTO À EQUIPE EXAUSTA', votes: 3, res: 'A paz voltou ao comitê com recibo e olheiras.', fund: -2 },
            { lbl: 'FAZER DISCURSO MOTIVACIONAL COM SLIDES', votes: -2, res: 'Eles receberam PowerPoint quando pediram sanidade.' },
            { lbl: 'NEGOCIAR ATÉ TODOS VOLTAREM (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 4, res: 'Ninguém saiu satisfeito, mas todos voltaram para a senha do Instagram.' },
        ], { phase: ['mid', 'late'], tags: ['campaign'], npc: 'crowd' }),

    ev('debate_ia', 'A IA DO DEBATE',
        "Uma emissora convida {name} para debater com uma IA treinada em todos os discursos políticos, promessas recicladas e evasivas históricas. A máquina responde em 0,2 segundo e ainda sorri com voz neutra. Você pode enfrentar o algoritmo, denunciar injustiça ou arrastar a disputa para onde chip nenhum rebola.",
        [
            { lbl: 'ACEITAR O DEBATE CONTRA A IA (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 6, res: 'A IA ficou três segundos em silêncio, quase uma emoção.' },
            { lbl: 'DIZER QUE DEBATER COM IA É INJUSTO', votes: -2, res: 'A máquina venceu por W.O. sem precisar atualizar.' },
            { lbl: 'PROPOR DISPUTA DE DANÇA COMPETITIVA', votes: 4, res: 'A IA calculou passos, mas não encontrou quadril no servidor.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('lideres_mundiais', 'DIPLOMACIA MAL TRADUZIDA',
        "Num encontro com líderes mundiais, {name} diz que quer 'fortalecer relações', mas o intérprete entrega 'dominar o planeta' com convicção impecável. Três delegações pedem esclarecimentos, e uma quarta começa a consultar mapas. A piada poderia humanizar, mas a diplomacia tem pouco senso de humor nuclear.",
        [
            { lbl: 'ESCLARECER A FALA PARA AS DELEGAÇÕES', votes: 3, res: 'A crise recuou antes de virar mapa estratégico.' },
            { lbl: 'ENTRAR NA BRINCADEIRA SOBRE DOMINAR O PLANETA', votes: 5, res: 'Popular na internet, desconfortável no coquetel diplomático.' },
            { lbl: 'CULPAR A TRADUÇÃO PELO IMPERIALISMO ACIDENTAL (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 4, res: 'O tradutor virou notícia e descobriu que neutralidade não existe.' },
        ], { phase: ['mid'], tags: ['economy'], npc: 'crowd' }),

    ev('video_danca', 'A DANÇA DESENTERRADA',
        "Um vídeo antigo mostra {name} dançando numa festa de formatura com movimentos que nenhum consultor autorizaria. Em poucas horas, DJs fazem remixes regionais e {rivalShort} finge não rir em entrevista. A campanha decide se domina a vergonha, nega o arquivo ou espera o país cansar do refrão.",
        [
            { lbl: 'RECRIAR A DANÇA EM VÍDEO OFICIAL', votes: 6, res: 'A vergonha virou fenômeno cultural com coreografia pública.' },
            { lbl: 'NEGAR QUE VOCÊ SEJA A PESSOA DO VÍDEO', votes: -4, res: 'Sua tia confirmou a autenticidade com orgulho familiar.' },
            { lbl: 'IGNORAR O REMIX DA DANÇA ANTIGA', votes: 1, res: 'A internet seguiu dançando sem pedir sua presença.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'crowd' }),

    ev('trem_bala', 'TREM-BALA ANFÍBIO',
        "Em audiência pública, um eleitor pergunta pelo trem-bala; outro melhora a fantasia e pede versão anfíbia com Wi-Fi interplanetário. A plateia, cansada de viaduto atrasado, aplaude como se o futuro coubesse num folder. {name} precisa escolher entre delírio completo, realismo técnico ou uma promessa pequena o bastante para parecer adulta.",
        [
            { lbl: 'PROMETER TREM-BALA, ANFÍBIO E WI-FI INTERPLANETÁRIO', votes: 5, res: 'Os trilhos imaginários cruzaram mares, planetas e qualquer planilha.', promises: 2 },
            { lbl: 'APRESENTAR UM PLANO REALISTA DE TRANSPORTE (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 4, res: 'Teve menos brilho, mas pelo menos passava por estações possíveis.' },
            { lbl: 'PROMETER APENAS O WI-FI NAS ESTAÇÕES', votes: 2, res: 'Alguém saiu feliz por motivos modestos e senha provisória.' },
        ], { phase: ['mid', 'late'], tags: ['promise'], npc: 'crowd' }),

    ev('churrasco', 'O PONTO DA CARNE',
        "Num churrasco transmitido ao vivo, o apresentador entrega uma pinça para {name} e pergunta o ponto ideal da carne. A audiência dispara como se o país fosse decidir regime político pela brasa. Qualquer resposta acende uma ala cultural, outra gastronômica e três grupos de família.",
        [
            { lbl: 'DEFENDER CARNE MALPASSADA AO VIVO', votes: 2, res: 'Metade do país se indignou antes da primeira mordida.' },
            { lbl: 'PEDIR CARNE BEM PASSADA SEM MEDO', votes: 2, res: 'A guerra cultural ganhou carvão e sal grosso.' },
            { lbl: 'PROCLAMAR A LIBERDADE DA CARNE (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 5, res: 'Churrasqueiros rivais se uniram sob a bandeira do ponto individual.' },
        ], { phase: ['mid'], tags: ['culture'], npc: 'crowd' }),

    ev('teleprompter', 'A RECEITA NO TELEPROMPTER',
        "O teleprompter trava no pronunciamento nacional e substitui seu discurso por uma receita de bolo de cenoura com cobertura brilhante. {name} percebe tarde demais que acabou de defender 'misturar até ficar homogêneo' como política de segurança. O país assiste para descobrir se você improvisa estadista ou vira confeiteiro institucional.",
        [
            { lbl: 'LER A RECEITA COMO SE FOSSE DISCURSO', votes: 4, res: 'O bolo entrou em tendência e seu plano de governo ficou fofo.' },
            { lbl: 'IMPROVISAR UM DISCURSO SEM TELEPROMPTER (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 6, res: 'Você dominou a situação antes da cobertura endurecer.' },
            { lbl: 'ABANDONAR O PALCO NO MEIO DA RECEITA', votes: -4, res: 'A receita recebeu mais aplausos que a retirada.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('ministerio_fantasma', 'O MINISTÉRIO QUE NÃO EXISTIA',
        "Em resposta rápida, {name} menciona um ministério inexistente com a naturalidade de quem acabou de criá-lo sem perceber. Especialistas passam uma hora debatendo suas possíveis funções, orçamento e lobby setorial. O erro pode virar proposta, ato falho ou prova de que sempre existiu em alguma gaveta mística.",
        [
            { lbl: 'TRANSFORMAR O ERRO EM PROPOSTA OFICIAL', votes: 4, res: 'O tropeço ganhou organograma antes de ganhar sentido.', promises: 1 },
            { lbl: 'TRATAR COMO ATO FALHO DE CAMPANHA', votes: 1, res: 'Poucos acreditaram, mas todos aceitaram que campanha cansa.' },
            { lbl: 'DIZER QUE O MINISTÉRIO SEMPRE EXISTIU (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 5, res: 'Assustadoramente funcionou, e alguém pediu nomeação.', scandal: 8 },
        ], { phase: ['mid', 'late'], tags: ['economy'], npc: 'journalist' }),

    ev('lixeira_parte2', 'A LIXEIRA PREMIUM AZUL',
        "Depois do chute famoso, fabricantes de lixeira procuram {name} com proposta de patrocínio e um exemplar Premium Azul polido como troféu. Eles querem pedido público de desculpas à linha, com foto, hashtag e postura de arrependimento reciclável. Aceitar financia a campanha, mas transforma o escândalo em franquia.",
        [
            { lbl: 'ACEITAR PATROCÍNIO DA LIXEIRA PREMIUM', votes: 4, res: 'O comitê ganhou caixa e cheiro de plástico novo.', fund: 3, scandal: 15 },
            { lbl: 'DEFENDER NOVAMENTE O CHUTE ORIGINAL', votes: 2, res: 'A base permaneceu fiel ao absurdismo com tampa basculante.' },
            { lbl: 'IGNORAR A LIXEIRA E FALAR DE SAÚDE', votes: 0, res: 'A saúde entrou na pauta; a lixeira continuou no rodapé da tela.' },
        ], { phase: ['mid'], requiresFlag: 'lixeira', once: true, tags: ['scandal'], npc: 'crowd' }),

    ev('deepfake_rival', 'O CACHORRO-QUENTE DE {rivalShort}',
        "Circula um vídeo em que {rival} declara ódio ao cachorro-quente, crime simbólico em ano de feira lotada. Ele jura que é montagem, mas o corte já virou trilha de carrinho de lanche. {name} precisa decidir se preserva algum limite ético ou aperta compartilhar com luva descartável.",
        [
            { lbl: 'CONDENAR O DEEPFAKE CONTRA {rival}', votes: 2, res: 'A postura ética apareceu com pouco molho, mas boa iluminação.' },
            { lbl: 'COMPARTILHAR "SEM CONFIRMAR" (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 5, res: 'Viralizou antes da desmentida e depois fingiu que era dúvida.', scandal: 12, vsRival: true },
            { lbl: 'CRIAR UM DEEPFAKE SEU PARA CONTRA-ATACAR (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 3, res: 'A guerra suja digital ganhou edição, legenda e vergonha técnica.', scandal: 20 },
        ], { phase: ['mid', 'late'], tags: ['rival'], npc: 'rival', vsRival: true }),

    ev('pesquisa_falsa', 'A PESQUISA DOS 99%',
        "Um assessor 'vaza' pesquisa interna mostrando {name} com 99%, margem de erro de um universo paralelo. Os números são inventados, mas os grupos de apoio já fazem arte comemorativa. A campanha precisa decidir se surfa na fantasia, explica metodologia impossível ou corta o entusiasmo pela raiz.",
        [
            { lbl: 'CELEBRAR PUBLICAMENTE OS 99%', votes: 4, res: 'A euforia foi intensa, temporária e estatisticamente ofensiva.', scandal: 10 },
            { lbl: 'EXPLICAR A METODOLOGIA DA PESQUISA (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 3, res: 'Jornalistas desconfiaram quando a amostra pareceu caber num elevador.' },
            { lbl: 'DEMITIR O ASSESSOR E SEGUIR AGENDA', votes: -1, res: 'O comitê virou caos com planilha aberta e ninguém responsável.' },
        ], { phase: ['mid'], tags: ['media'], npc: 'journalist' }),

    ev('ataque_rival_tv', '{rivalShort} ATACA NO HORÁRIO NOBRE',
        "{rival} usa o horário nobre para chamar {name} de 'projeto sem conteúdo' enquanto aponta para uma cadeira vazia. O clipe circula com música dramática antes mesmo do intervalo. Responder exige escolher entre dados, piada, processo ou a difícil arte de não alimentar a fogueira.",
        [
            { lbl: 'RESPONDER A {rival} COM DADOS (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 5, res: 'Você tomou a narrativa antes que a cadeira vazia virasse símbolo.', vsRival: true },
            { lbl: 'SOLTAR UMA PIADA DE TWITTER (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'O timing foi perfeito e a cadeira perdeu protagonismo.', vsRival: true },
            { lbl: 'PROCESSAR {rival} PELA OFENSA (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 1, res: 'Advogados felizes, eleitores bocejando juridicamente.', vsRival: true },
            { lbl: 'IGNORAR O ATAQUE E SEGUIR A AGENDA', votes: -2, res: '{rivalShort} monopolizou o horário enquanto você fingia serenidade.', vsRival: true },
        ], { phase: ['mid', 'late'], tags: ['rival'], npc: 'rival', vsRival: true }),

    ev('filtro_instagram', 'SEGURANÇA COM FILTRO DE GATINHO',
        "A live sobre segurança começa séria, mas o filtro de gatinho fica ativo no rosto de {name}: bigodes, orelhas e nariz rosa em alta definição. A assessoria gesticula desesperada fora do quadro enquanto jornalistas gravam tudo. O dilema é manter a fofura, reiniciar com dignidade ou inventar metáfora felina.",
        [
            { lbl: 'MANTER O FILTRO DE GATINHO ATÉ O FIM', votes: 4, res: 'O meme veio benigno e com ronronar institucional.' },
            { lbl: 'REINICIAR A LIVE SEM BIGODES DIGITAIS', votes: 1, res: 'O profissionalismo voltou, meio arranhado.' },
            { lbl: 'DIZER QUE O GATINHO É METÁFORA DE VIGILÂNCIA', votes: 2, res: 'A metáfora foi questionável, mas ocupou os comentaristas por uma tarde.' },
        ], { phase: ['mid'], tags: ['media'], npc: 'journalist' }),
];
