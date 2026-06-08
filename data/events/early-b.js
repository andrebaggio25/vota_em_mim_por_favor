import { ev } from './helpers.js';

export const EARLY_B_EVENTS = [
    ev('eb_microfone_aberto', 'O VOTO COMPRADO NO AR',
        "Depois da entrevista, {name} relaxa no sofá do estúdio e solta que 'depois a gente resolve na base do voto comprado'. O técnico arregala os olhos: o microfone continuava aberto e a transmissão local tinha link nacional. Em segundos, o comitê precisa escolher entre humor interno, contrição pública ou física acústica inventada.",
        [
            { lbl: 'DIZER QUE ERA PIADA INTERNA SOBRE PESQUISA', votes: 1, res: 'A explicação achou plateia pequena e escândalo grande.', scandal: 6 },
            { lbl: 'PEDIR DESCULPAS NO MESMO MICROFONE', votes: -3, res: 'A humildade veio sem trilha, mas baixou a fervura.', scandal: -4 },
            { lbl: 'CULPAR O ECO DO ESTÚDIO PELA FRASE (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'O engenheiro de som virou suspeito de manipular sílabas.', scandal: 8 },
        ], { phase: ['early'], tags: ['media'], npc: 'journalist' }),

    ev('eb_caravana_quebrada', 'O JINGLE MORREU NA AVENIDA',
        "O carro de som engasga no meio da avenida e deixa a multidão ouvindo três minutos de chiado, buzina e um jingle cortado em 'VOTE EM...'. Crianças começam a completar com nomes errados, enquanto comerciantes filmam da porta. {name} pode transformar pane em proximidade ou fugir antes que o silêncio vote contra.",
        [
            { lbl: 'CANTAR O JINGLE NO PEITO (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'Saiu desafinado, mas com suor humano e coro de padaria.' },
            { lbl: 'CULPAR A PREFEITURA PELA FIAÇÃO DA AVENIDA', votes: 1, res: 'O clássico municipal funcionou, mas cobrou juros em forma de boato.', scandal: 3 },
            { lbl: 'ABANDONAR A CARAVANA E CHAMAR UM CARRO', votes: -4, res: 'A foto de você entrando no Uber fez mais campanha para {rivalShort}.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], tags: ['campaign'], npc: 'crowd' }),

    ev('eb_tiktok_dancinha', 'COREOGRAFIA PATRIOTA DIGITAL',
        "O assessor de juventude apresenta uma dança de 15 segundos chamada 'patriota digital', com dois corações, continência e giro de tornozelo. {name} tropeça no primeiro ensaio e derruba uma bandeirinha de mesa. O vídeo ainda não foi gravado, mas a vergonha já parece em alta definição.",
        [
            { lbl: 'POSTAR A DANÇA COM O TROPEÇO INCLUÍDO', votes: 2, res: 'O meme veio macio; jovens chamaram de fofo e sua coluna discordou.', fund: -1 },
            { lbl: 'RECUSAR A COREOGRAFIA COM POSTURA SÉRIA', votes: -3, res: 'As tendências registraram você como tiozão em ata digital.' },
            { lbl: 'CONTRATAR COREÓGRAFO PARA SALVAR O VÍDEO (FUND)', votes: 3, res: 'A vergonha diminuiu na mesma velocidade do caixa.', fund: -2 },
        ], { phase: ['early'], tags: ['media'], npc: 'crowd' }),

    ev('eb_emenda_emoji', 'FOGUETE NA EDUCAÇÃO',
        "Durante a live, {name} promete 'emenda paraa educação' e, sem perceber, dispara um emoji de foguete no telão. Professores perguntam se a escola vai receber verba ou virar base de lançamento. Jornalistas tratam o erro como janela para sua política pública ou para seu autocorretor possuído.",
        [
            { lbl: 'CONFIRMAR O FOGUETE COMO SÍMBOLO EDUCACIONAL', votes: 2, res: 'As escolas aguardam lançamento e verba para carteira.', promises: 1 },
            { lbl: 'CORRIGIR O TEXTO AO VIVO COM PLANILHA (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 3, res: 'O erro coube numa célula e saiu menor do que entrou.' },
            { lbl: 'CULPAR O AUTOCORRETOR PELO PROGRAMA ESPACIAL', votes: -3, res: 'O autocorretor pediu direito de resposta por meio de outro typo.' },
        ], { phase: ['early', 'mid'], tags: ['economy'], npc: 'journalist' }),

    ev('eb_sindicalista_barraco', 'O SINDICALISTA SUBIU',
        "No meio do comício, uma liderança sindical sobe no palco sem convite, pega o microfone reserva e cobra posição sobre reajuste salarial. A plateia divide o aplauso entre você e a coragem invasora. {name} precisa escolher entre promessa cara, reunião sem manchete ou autoridade ao vivo.",
        [
            { lbl: 'PROMETER REAJUSTE IMEDIATO NO PALCO', votes: 3, res: 'A praça aplaudiu; economistas sentiram tontura coletiva.', promises: 1 },
            { lbl: 'MARCAR REUNIÃO TÉCNICA COM A CATEGORIA', votes: 1, res: 'O sindicalista aceitou, mas guardou o megafone por perto.' },
            { lbl: 'MANDAR O SINDICALISTA DESCER (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: -5, res: 'O vídeo de autoritarismo ganhou vinheta no jornal da noite.', scandal: 10 },
        ], { phase: ['early'], tags: ['economy'], npc: 'crowd' }),

    ev('eb_cartaz_typo', 'POR FAVORR, COM DOIS ERRES',
        "Mil cartazes aparecem nas esquinas com 'VOTE EM MIM POR FAVORR', como se o desespero tivesse tecla repetida. A internet cria teoria de conspiração sobre a letra R e um professor de português vira comentarista eleitoral. A campanha decide se transforma erro em marca ou enterra papel e estagiário juntos.",
        [
            { lbl: 'ABRAÇAR O "POR FAVORR" COMO MARCA POPULAR', votes: 2, res: 'O movimento #PorFavorr nasceu e assassinou a gramática com orgulho.' },
            { lbl: 'REIMPRIMIR TODOS OS CARTAZES CORRETOS', votes: 1, res: 'A ortografia voltou, junto com a fatura.', fund: -2 },
            { lbl: 'CULPAR O DESIGNER ESTAGIÁRIO PELO ERRE EXTRA', votes: -3, res: 'O estagiário deu entrevista e levou prints perigosos.', scandal: 5 },
        ], { phase: ['early'], tags: ['campaign'], npc: 'crowd' }),

    ev('eb_live_cachorro', 'O CÃO DO PRONUNCIAMENTO',
        "Durante um pronunciamento grave sobre segurança, o cachorro do produtor entra no enquadramento e lambe o microfone por quarenta segundos. {name} tenta manter a expressão institucional enquanto o animal respira mais carisma que o roteiro inteiro. A live virou disputa entre pauta pública e focinho molhado.",
        [
            { lbl: 'DEIXAR O CACHORRO DOMINAR A LIVE', votes: 3, res: 'A audiência subiu quando a política perdeu para o focinho.', fund: -1 },
            { lbl: 'INTERROMPER A LIVE E RETOMAR A SERIEDADE', votes: -3, res: 'A internet escolheu o cachorro sem pedir segundo turno.' },
            { lbl: 'PROMETER UM MINISTÉRIO PET NO IMPROVISO', votes: 2, res: 'Donos de pets ouviram com atenção; veterinários pediram organograma.', promises: 1 },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),

    ev('eb_bolo_rosto_errado', 'O BOLO COM {rivalShort}',
        "O comitê prepara aniversário de campanha, mas o bolo chega com o rosto de {rival} impresso em glacê. Fotógrafos registram {name} segurando a faca como se fosse comentário político de confeitaria. A escolha agora é rir, refazer a cena ou declarar guerra ao padeiro.",
        [
            { lbl: 'RIR DO BOLO E POSTAR A FOTO', votes: 2, res: 'A autodepreciação cobriu o glacê errado.' },
            { lbl: 'CORTAR NOVA FATIA AO VIVO COM HUMOR', votes: 3, res: 'A segunda tentativa viralizou, e a primeira foi para a geladeira.', fund: -1 },
            { lbl: 'PROCESSAR O CONFEITEIRO PELO ROSTO ERRADO', votes: -4, res: 'Pareceu pequeno, mesmo diante de um bolo grande.', scandal: 6 },
        ], { phase: ['early'], tags: ['culture'], npc: 'crowd' }),

    ev('eb_podcast_economia', 'IPCA, SELIC E O VAZIO',
        "No podcast de economia, o host pergunta a diferença entre IPCA e SELIC enquanto ajeita um gráfico no tablet. {name} responde que 'são siglas importantes', e cinco segundos de silêncio viram o momento mais educativo do episódio. A saída pode ser humildade, invenção arriscada ou fuga para o gramado do futebol.",
        [
            { lbl: 'PEDIR UMA AULA DE ECONOMIA DEPOIS (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 2, res: 'A humildade rara gerou corte positivo e dois convites para cursinho.' },
            { lbl: 'INVENTAR DIFERENÇA ENTRE IPCA E SELIC', votes: -4, res: 'Um economista desmentiu em thread com 47 itens e rancor técnico.', scandal: 7 },
            { lbl: 'MUDAR A CONVERSA PARA FUTEBOL', votes: 1, res: 'Funcionou por oito minutos, até perguntarem sobre tabela de novo.' },
        ], { phase: ['early', 'mid'], tags: ['economy'], npc: 'journalist' }),

    ev('eb_vestido_verde', 'A COR DE {rivalShort}',
        "No corre-corre da agenda, {name} aparece de verde exatamente num evento em que a cor virou símbolo de {rivalShort}. A oposição chama de traição involuntária, e a hashtag #VerdeTraidor sobe antes do café esfriar. A equipe procura uma saída que não pareça moda, pânico ou paranoia.",
        [
            { lbl: 'DIZER QUE SUA CAMPANHA AMA TODAS AS CORES', votes: 2, res: 'O discurso inclusivo serviu para cartela Pantone e pouco mais.' },
            { lbl: 'TROCAR DE ROUPA DIANTE DAS CÂMERAS', votes: 3, res: 'O improviso virou tendência e a camiseta reserva virou heroína.', fund: -1 },
            { lbl: 'ATACAR {rival} POR ENXERGAR CONSPIRAÇÃO', votes: -3, res: 'O tom desesperado deu a {rivalShort} a elegância que faltava.', vsRival: true, opponentGain: { op_establishment: 2 } },
        ], { phase: ['early'], tags: ['rival'], npc: 'opponent', vsRival: true }),

    ev('eb_sonda_errada', 'OS 4% VAZARAM',
        "Vaza uma sondagem interna mostrando {name} com 4%, impressa em papel timbrado e tristeza institucional. O coordenador jura que era simulação pessimista para treinar resiliência, mas até a cafeteira parece duvidar. Agora a campanha precisa escolher entre transparência dolorida, negação técnica ou caça ao vazador.",
        [
            { lbl: 'CONFIRMAR OS NÚMEROS EM NOME DA TRANSPARÊNCIA', votes: 1, res: 'A coragem foi rara; os 4% continuaram assustadores.' },
            { lbl: 'NEGAR A AUTENTICIDADE DA SONDAGEM (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'A crise foi empurrada para amanhã com carimbo de dúvida.', scandal: 5 },
            { lbl: 'DEMITIR QUEM VAZOU A PESQUISA', votes: -3, res: 'O comitê entrou em pânico e guardou até rascunho de guardanapo.', fund: -1 },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),

    ev('eb_metro_fantasma', 'METRÔ SEM TRILHO',
        "Numa cidade de oito mil habitantes, um eleitor pergunta quando chega o metrô, talvez por ironia, talvez por fé. {name} responde perto demais do microfone que a primeira estação pode sair no ano que vem. A praça, sem trilho e sem asfalto em duas ruas, espera descobrir se era sonho, ônibus ou piada.",
        [
            { lbl: 'MANTER A PROMESSA DA ESTAÇÃO DE METRÔ', votes: 3, res: 'Engenheiros pediram demissão simbólica por carta imaginária.', promises: 2, setFlag: 'metro_fantasma' },
            { lbl: 'TROCAR METRÔ POR PROPOSTA DE ÔNIBUS ELÉTRICO', votes: 2, res: 'Menos cinematográfico, mas com pneus e alguma chance.' },
            { lbl: 'RIR DA PERGUNTA DO ELEITOR', votes: -5, res: 'O eleitor virou meme nacional e você, o vilão da estação fantasma.' },
        ], { phase: ['early'], tags: ['promise'], npc: 'crowd' }),

    ev('eb_denuncia_anonima', 'O CASO DO ESTACIONAMENTO',
        "Um blog publica 'escândalo grave' sem documento, foto ou vergonha: o Caso do Estacionamento Irregular de 2019. A manchete usa fonte vermelha e a palavra 'exclusivo' três vezes. {name} precisa decidir se responde com recibos, deixa o algoritmo cozinhar ou leva o blogueiro ao tribunal da relevância.",
        [
            { lbl: 'RESPONDER COM DOCUMENTOS DO ESTACIONAMENTO', votes: 2, res: 'A regularização apareceu, mesmo que ninguém quisesse ler PDF.' },
            { lbl: 'IGNORAR O BLOG E DEIXAR PASSAR', votes: -3, res: 'O silêncio virou confissão na timeline de quem já queria acreditar.' },
            { lbl: 'PROCESSAR O BLOGUEIRO DO ESTACIONAMENTO (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 1, res: 'Os advogados ganharam assunto; o eleitor ganhou sono.', scandal: 4 },
        ], { phase: ['early', 'mid'], tags: ['scandal'], npc: 'journalist' }),

    ev('eb_duble_apareceu', 'O DUBLÊ DE {name}',
        "Surge foto de {name} num evento que você jurou não ter frequentado, acenando com entusiasmo suspeito. A investigação interna revela um dublê contratado para garantir 'presença simultânea' em agendas incompatíveis com a física. O escândalo pergunta se a campanha falsificou ubiquidade ou só terceirizou o sorriso.",
        [
            { lbl: 'ADMITIR A ESTRATÉGIA DO DUBLÊ ELEITORAL', votes: -4, res: 'A transparência veio tarde e com bigode parecido demais.', scandal: 12 },
            { lbl: 'DIZER QUE A FOTO DO DUBLÊ É DEEPFAKE', votes: 1, res: 'Metade acreditou; a outra metade comparou orelhas.', scandal: 6 },
            { lbl: 'CULPAR O ASSESSOR DE MARKETING PELO DUBLÊ', votes: -3, res: 'O assessor deu entrevista bombástica e levou o contrato no bolso.', scandal: 8 },
        ], { phase: ['early'], tags: ['scandal'], npc: 'journalist' }),

    ev('eb_apagao_comicio', 'LUZ DE CELULAR NO COMÍCIO',
        "Um transformador estoura no meio do discurso e mergulha a praça em escuridão, deixando {name} iluminado apenas por celulares e pela ansiedade da produção. O clima parece documentário de resistência ou festa de formatura sem orçamento. A decisão é continuar, cancelar ou encontrar um culpado elétrico.",
        [
            { lbl: 'FAZER DISCURSO À LUZ DOS CELULARES (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 4, res: 'A imagem saiu épica o bastante para esconder o gerador quebrado.' },
            { lbl: 'CANCELAR O COMÍCIO E IR EMBORA', votes: -4, res: '{rivalShort} apareceu em estúdio iluminado parecendo adulto funcional.', opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR A CONCESSIONÁRIA PELO APAGÃO', votes: 1, res: 'O clássico da culpa elétrica funcionou até a conta de luz chegar.', scandal: 3 },
        ], { phase: ['early', 'mid'], tags: ['campaign'], npc: 'crowd' }),

    ev('eb_wikipedia_edit', 'O INVENTOR DO PÃO DE QUEIJO',
        "A página de {name} na Wikipedia passa a dizer que você inventou o pão de queijo em 1847, apesar de todos os calendários envolvidos. Escolas começam a pedir correção, e um guia turístico oferece parceria histórica. O erro pode ser removido, explorado ou transformado em briga impossível contra a enciclopédia.",
        [
            { lbl: 'CORRIGIR OFICIALMENTE A BIOGRAFIA', votes: 2, res: 'A verdade voltou, bem menos turística.' },
            { lbl: 'ABRAÇAR A LENDA DO PÃO DE QUEIJO', votes: 3, res: 'Você prometeu turismo gastronômico para um passado que nunca existiu.', promises: 1 },
            { lbl: 'PROCESSAR A WIKIPEDIA PELA INVENÇÃO HISTÓRICA', votes: -5, res: 'A internet riu por uma semana e atualizou sua página de novo.', scandal: 10 },
        ], { phase: ['early'], tags: ['media'], npc: 'journalist' }),

    ev('eb_adesivo_errado', 'ADESIVO NO CARRO PROCURADO',
        "Adesivos da campanha aparecem no carro de um criminoso procurado, estacionado torto e fotografado antes de qualquer adulto responsável chegar. A base diz sabotagem, a imprensa diz associação, e o delegado diz que também queria entender. {name} precisa remover a cola sem deixar marca no noticiário.",
        [
            { lbl: 'REMOVER O ADESIVO E CONDENAR O CRIME', votes: 2, res: 'A postura foi correta, embora a foto já tivesse feito campanha própria.' },
            { lbl: 'DIZER QUE O ADESIVO FOI SABOTAGEM', votes: 1, res: 'A base aceitou a teoria e pediu investigação com caps lock.', scandal: 5 },
            { lbl: 'IGNORAR A FOTO DO CARRO PROCURADO', votes: -6, res: 'A associação grudou melhor que o adesivo original.', scandal: 15, opponentGain: { op_media: 3 } },
        ], { phase: ['early', 'mid'], tags: ['scandal'], npc: 'journalist' }),

    ev('eb_bingo_idosos', 'BINGO SOB SUSPEITA',
        "A visita à casa de repouso vira bingo político quando alguém entrega cartelas com o slogan da campanha. {name} erra três números seguidos, e uma senhora de óculos lilás grita 'fraude' com convicção de CPI. O momento pede humor, acusação absurda ou promessa dirigida ao público mais implacável da tarde.",
        [
            { lbl: 'ACEITAR A DERROTA NO BINGO COM HUMOR', votes: 3, res: 'Os idosos aprovaram sua derrota, que parecia honesta e sem recurso.' },
            { lbl: 'ACUSAR O BINGO DE ESTAR VICIADO', votes: -4, res: 'A notícia saiu triste, bizarra e com cartela amassada.', scandal: 8 },
            { lbl: 'PROMETER AUMENTO DO BENEFÍCIO ALI MESMO', votes: 2, res: 'A promessa genérica recebeu aplausos e pedidos de número cantado.', promises: 1 },
        ], { phase: ['early'], tags: ['culture'], npc: 'crowd' }),

    ev('eb_motorista_ofensa', 'O POST DO MOTORISTA',
        "O motorista da campanha publica uma ofensa à região inteira e apaga seis minutos depois, tempo suficiente para todos salvarem o print. Rádios locais leem a frase como se fosse manifesto oficial de {name}. A crise exige pedido de desculpas, mentira ruim ou uma teoria sobre trânsito e temperamento.",
        [
            { lbl: 'DEMITIR O MOTORISTA E PEDIR DESCULPAS À REGIÃO', votes: 1, res: 'A crise encolheu, embora a carona tenha ficado mais cara.', scandal: -3 },
            { lbl: 'DIZER QUE A CONTA DO MOTORISTA FOI HACKEADA', votes: -3, res: 'O motorista confirmou autoria com outro post, piorando o mapa.', scandal: 10 },
            { lbl: 'CULPAR O TRÂNSITO PELA OFENSA REGIONAL (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'A desculpa absurda respirou por um dia antes do engarrafamento moral.', scandal: 5 },
        ], { phase: ['early', 'mid'], tags: ['scandal'], npc: 'journalist' }),

    ev('eb_capacete_comicio', 'CAPACETE NO PALANQUE',
        "Antes do comício, um assessor exige que {name} suba de capacete por 'protocolo de segurança', embora o palco tenha trinta centímetros. As câmeras já estão ligadas, e o visual lembra astronauta pedindo voto para colonizar a praça. A escolha é parecer prudente, corajoso ou vítima da gravidade.",
        [
            { lbl: 'USAR O CAPACETE DURANTE O DISCURSO', votes: 2, res: 'O meme espacial nasceu sem ferimentos.' },
            { lbl: 'RECUSAR O CAPACETE E SUBIR SEM PROTEÇÃO', votes: 3, res: 'A coragem teatral arrancou aplausos e preocupação jurídica.' },
            { lbl: 'SUBIR SEM CAPACETE E CAIR DO PALCO', votes: -5, res: 'A gravidade fez oposição com timing cruel.', scandal: 6 },
        ], { phase: ['early'], tags: ['campaign'], npc: 'crowd' }),
];
