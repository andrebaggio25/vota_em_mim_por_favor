import { ev } from './helpers.js';

export const EARLY_B_EVENTS = [
    ev('eb_microfone_aberto', 'MICROFONE ABERTO',
        'Você comenta "depois a gente resolve na base do voto comprado" com microfone ligado. Assessor corre; transmissão já foi.',
        [
            { lbl: 'DIZER QUE FOI PIADA INTERNA', votes: 1, res: 'Piada sem plateia.', scandal: 6 },
            { lbl: 'PEDIR DESCULPAS AO VIVO', votes: -3, res: 'Honestidade sem humor.', scandal: -4 },
            { lbl: 'CULPAR ECO DO ESTÚDIO (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'Engenheiro de som virou vilão.', scandal: 8 },
        ], { phase: ['early'], tags: ['media'], npc: 'journalist' }),

    ev('eb_caravana_quebrada', 'CARAVANA QUEBRADA',
        'Carro de som para no meio da avenida. Multidão ouve três minutos de chiado e um jingle cortado em "VOTE EM—".',
        [
            { lbl: 'CANTAR SEM MICROFONE (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'Desafinado, mas humano.' },
            { lbl: 'CULPAR PREFEITURA', votes: 1, res: 'Clássico local. Funciona uma vez.', scandal: 3 },
            { lbl: 'ABANDONAR A CARAVANA', votes: -4, res: 'Foto de você num Uber viralizou.', opponentGain: { op_media: 2 } },
        ], { phase: ['early', 'mid'], tags: ['campaign'], npc: 'crowd' }),

    ev('eb_tiktok_dancinha', 'DESAFIO TIKTOK OBRIGATÓRIO',
        'Assessor exige dança de 15 segundos com coreografia de "patriota digital". Você tropeça no primeiro passo.',
        [
            { lbl: 'POSTAR MESMO ASSIM', votes: 2, res: 'Meme benigno. Jovens acharam fofo.', fund: -1 },
            { lbl: 'RECUSAR COM DIGNIDADE', votes: -3, res: 'Tiozão confirmado nas tendências.' },
            { lbl: 'CONTRATAR COREÓGRAFO (FUND)', votes: 3, res: 'Menos vergonha, mais orçamento.', fund: -2 },
        ], { phase: ['early'], tags: ['media'], npc: 'crowd' }),

    ev('eb_emenda_emoji', 'EMENDA OU EMOJI?',
        'Em live você promete "emenda paraa educação" enquanto manda emoji de foguete. Jornalistas debatem se foi typo ou política.',
        [
            { lbl: 'CONFIRMAR O FOGUETE', votes: 2, res: 'Escolas aguardam lançamento.', promises: 1 },
            { lbl: 'CORRIGIR AO VIVO (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 3, res: 'Erro contido com planilha.' },
            { lbl: 'CULPAR AUTOCORRETOR', votes: -3, res: 'Autocorretor pediu direito de resposta.' },
        ], { phase: ['early', 'mid'], tags: ['economy'], npc: 'journalist' }),

    ev('eb_sindicalista_barraco', 'SINDICALISTA NO COMÍCIO',
        'Líder sindical sobe no palco sem convite e pergunta sua posição sobre reajuste salarial. Câmeras ligadas.',
        [
            { lbl: 'PROMETER REAJUSTE IMEDIATO', votes: 3, res: 'Plateia aplaude. Economistas desmaiam.', promises: 1 },
            { lbl: 'MARCAR REUNIÃO TÉCNICA', votes: 1, res: 'Sindicalista aceitou, mas desconfiado.' },
            { lbl: 'MANDAR DESCER (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: -5, res: 'Vídeo "autoritário" no horário nobre.', scandal: 10 },
        ], { phase: ['early'], tags: ['economy'], npc: 'crowd' }),

    ev('eb_cartaz_typo', 'CARTAZ COM TYPO NACIONAL',
        'Mil cartazes saíram: "VOTE EM MIM POR FAVORR" com três Rs. Internet cria teoria de conspiração sobre o alfabeto.',
        [
            { lbl: 'ABRAÇAR O ERRO ORTOGRÁFICO', votes: 2, res: 'Movimento #PorFavorr nasceu.' },
            { lbl: 'REIMPRIMIR TUDO', votes: 1, res: 'Correto e caro.', fund: -2 },
            { lbl: 'CULPAR DESIGNER ESTAGIÁRIO', votes: -3, res: 'Estagiário deu entrevista reveladora.', scandal: 5 },
        ], { phase: ['early'], tags: ['campaign'], npc: 'crowd' }),

    ev('eb_live_cachorro', 'CACHORRO ROUBA A LIVE',
        'Durante pronunciamento sobre segurança, o cachorro do produtor entra no frame e lambe o microfone por 40 segundos.',
        [
            { lbl: 'DEIXAR O CACHORRO FALAR', votes: 3, res: 'Audiência maior que seus discursos.', fund: -1 },
            { lbl: 'INTERROMPER IMEDIATAMENTE', votes: -3, res: 'Internet defendeu o cachorro.' },
            { lbl: 'PROMETER MINISTÉRIO PET', votes: 2, res: 'Donos de pets consideraram.', promises: 1 },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),

    ev('eb_bolo_rosto_errado', 'BOLO COM ROSTO ERRADO',
        'Comitê entrega bolo com rosto do rival. Fotógrafos registram você mordendo o adversário simbolicamente.',
        [
            { lbl: 'RIR E POSTAR', votes: 2, res: 'Autodepreciação salva o dia.' },
            { lbl: 'CORTAR NOVA FATIA AO VIVO', votes: 3, res: 'Segunda tentativa viralizou.', fund: -1 },
            { lbl: 'PROCESSAR CONFEITEIRO', votes: -4, res: 'Pareceu mesquinho.', scandal: 6 },
        ], { phase: ['early'], tags: ['culture'], npc: 'crowd' }),

    ev('eb_podcast_economia', 'PODCAST DE ECONOMIA',
        'Host pergunta diferença entre IPCA e SELIC. Você responde "são siglas importantes". Silêncio de cinco segundos.',
        [
            { lbl: 'PEDIR AULA DEPOIS (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 2, res: 'Humildade rara aplaudida.' },
            { lbl: 'INVENTAR RESPOSTA', votes: -4, res: 'Economista desmentiu em thread.', scandal: 7 },
            { lbl: 'MUDAR PARA FUTEBOL', votes: 1, res: 'Funcionou por oito minutos.' },
        ], { phase: ['early', 'mid'], tags: ['economy'], npc: 'journalist' }),

    ev('eb_vestido_verde', 'VESTIDO DA COR ERRADA',
        'Você aparece de verde em evento do rival. Adversários comemoram "traição involuntária". Hashtag #VerdeTraidor.',
        [
            { lbl: 'DIZER QUE AMA TODAS AS CORES', votes: 2, res: 'Discurso inclusivo genérico.' },
            { lbl: 'TROCAR DE ROUPA AO VIVO', votes: 3, res: 'Improviso virou tendência.', fund: -1 },
            { lbl: 'ATACAR RIVAL POR PARANOIA', votes: -3, res: 'Pareceu desesperado.', vsRival: true, opponentGain: { op_establishment: 2 } },
        ], { phase: ['early'], tags: ['rival'], npc: 'opponent', vsRival: true }),

    ev('eb_sonda_errada', 'SONDAGEM INTERNA VAZADA',
        'Vazou pesquisa interna mostrando você com 4%. Assessor diz que era simulação pessimista; ninguém acredita.',
        [
            { lbl: 'CONFIRMAR TRANSPARÊNCIA', votes: 1, res: 'Coragem rara. Números assustam.' },
            { lbl: 'NEGAR AUTENTICIDADE (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'Crise adiada.', scandal: 5 },
            { lbl: 'DEMITIR QUEM VAZOU', votes: -3, res: 'Comitê entrou em pânico.', fund: -1 },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),

    ev('eb_metro_fantasma', 'METRÔ NA CIDADE DE 8 MIL',
        'Eleitor pergunta quando chega o metrô. Você promete "primeira estação no ano que vem" numa cidade sem trilho.',
        [
            { lbl: 'MANTER A PROMESSA', votes: 3, res: 'Engenheiros pediram demissão simbólica.', promises: 2, setFlag: 'metro_fantasma' },
            { lbl: 'FALAR DE ÔNIBUS ELÉTRICO', votes: 2, res: 'Menos mágico, mais plausível.' },
            { lbl: 'RIR DA PERGUNTA', votes: -5, res: 'Eleitor virou meme nacional.' },
        ], { phase: ['early'], tags: ['promise'], npc: 'crowd' }),

    ev('eb_denuncia_anonima', 'DENÚNCIA ANÔNIMA',
        'Blog publica "escândalo grave" sem provas. Título: "Candidato e o Caso do Estacionamento Irregular de 2019".',
        [
            { lbl: 'RESPONDER COM FATOS', votes: 2, res: 'Estacionamento regularizado comprovado.' },
            { lbl: 'IGNORAR', votes: -3, res: 'Silêncio virou culpa na timeline.' },
            { lbl: 'PROCESSAR BLOGUEIRO (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 1, res: 'Advogados ganharam. Eleitor entediou.', scandal: 4 },
        ], { phase: ['early', 'mid'], tags: ['scandal'], npc: 'journalist' }),

    ev('eb_duble_apareceu', 'O DUBLÊ APARECEU',
        'Foto sua num evento que você jurou não ter ido. Era dublê contratado pela campanha para "presença simultânea".',
        [
            { lbl: 'ADMITIR ESTRATÉGIA', votes: -4, res: 'Transparência involuntária.', scandal: 12 },
            { lbl: 'DIZER QUE É DEEPFAKE', votes: 1, res: 'Metade acreditou.', scandal: 6 },
            { lbl: 'CULPAR ASSESSOR DE MARKETING', votes: -3, res: 'Assessor deu entrevista bombástica.', scandal: 8 },
        ], { phase: ['early'], tags: ['scandal'], npc: 'journalist' }),

    ev('eb_apagao_comicio', 'APAGÃO NO COMÍCIO',
        'Transformador explode no meio do discurso. Você fica iluminado só pelo flash de celulares — parece documentário.',
        [
            { lbl: 'DISCURSO À LUZ DE CELULAR (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 4, res: 'Imagem épica de resistência.' },
            { lbl: 'CANCELAR E IR EMBORA', votes: -4, res: 'Rival apareceu em estúdio iluminado.', opponentGain: { op_populist: 2 } },
            { lbl: 'CULPAR CONCESSIONÁRIA', votes: 1, res: 'Clássico. Funciona às vezes.', scandal: 3 },
        ], { phase: ['early', 'mid'], tags: ['campaign'], npc: 'crowd' }),

    ev('eb_wikipedia_edit', 'WIKIPEDIA EDITADA',
        'Sua página na Wikipedia agora diz que você "inventou o pão de queijo em 1847". Escola pede correção urgente.',
        [
            { lbl: 'CORRIGIR OFICIALMENTE', votes: 2, res: 'Verdade restaurada. Menos divertido.' },
            { lbl: 'ABRAÇAR A LENDA', votes: 3, res: 'Turismo gastronômico prometido.', promises: 1 },
            { lbl: 'PROCESSAR WIKIPEDIA', votes: -5, res: 'Internet riu por uma semana.', scandal: 10 },
        ], { phase: ['early'], tags: ['media'], npc: 'journalist' }),

    ev('eb_adesivo_errado', 'ADESIVO NO CARRO ERRADO',
        'Adesivos da campanha colados no carro de um criminoso procurado. Foto circula antes da remoção.',
        [
            { lbl: 'REMOVER E CONDENAR', votes: 2, res: 'Postura correta, tarde demais.' },
            { lbl: 'DIZER QUE FOI SABOTAGEM', votes: 1, res: 'Teoria aceita pela base.', scandal: 5 },
            { lbl: 'IGNORAR', votes: -6, res: 'Associação indesejada fixou.', scandal: 15, opponentGain: { op_media: 3 } },
        ], { phase: ['early', 'mid'], tags: ['scandal'], npc: 'journalist' }),

    ev('eb_bingo_idosos', 'BINGO COM IDOSOS',
        'Visita a casa de repouso vira bingo político. Você erra três números seguidos e alguém grita "fraude!".',
        [
            { lbl: 'ACEITAR A DERROTA COM HUMOR', votes: 3, res: 'Idosos adoraram sua honestidade.' },
            { lbl: 'ACUSAR BINGO VICIADO', votes: -4, res: 'Notícia triste e bizarra.', scandal: 8 },
            { lbl: 'PROMETER AUMENTO DO BENEFÍCIO', votes: 2, res: 'Promessa genérica aplaudida.', promises: 1 },
        ], { phase: ['early'], tags: ['culture'], npc: 'crowd' }),

    ev('eb_motorista_ofensa', 'POST DO MOTORISTA',
        'Motorista da campanha posta ofensa a região inteira. Print viraliza antes do delete.',
        [
            { lbl: 'DEMITIR E PEDIR DESCULPAS', votes: 1, res: 'Crise contida com custo.', scandal: -3 },
            { lbl: 'DIZER QUE CONTA FOI HACKEADA', votes: -3, res: 'Motorista confirmou autoria.', scandal: 10 },
            { lbl: 'CULPAR TRÂNSITO (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'Desculpa absurda funcionou um dia.', scandal: 5 },
        ], { phase: ['early', 'mid'], tags: ['scandal'], npc: 'journalist' }),

    ev('eb_capacete_comicio', 'CAPACETE NO COMÍCIO',
        'Assessor exige capacete em palco "por segurança". Você parece astronauta pedindo voto.',
        [
            { lbl: 'USAR O CAPACETE', votes: 2, res: 'Meme espacial benigno.' },
            { lbl: 'RECUSAR E SUBIR SEM PROTEÇÃO', votes: 3, res: 'Coragem teatral aplaudida.' },
            { lbl: 'CAIR DO PALCO SEM CAPACETE', votes: -5, res: 'Ironia cruel da gravidade.', scandal: 6 },
        ], { phase: ['early'], tags: ['campaign'], npc: 'crowd' }),
];
