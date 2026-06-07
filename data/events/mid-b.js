import { ev } from './helpers.js';

export const MID_B_EVENTS = [
    ev('mb_coalizao_partidos', 'COALIZÃO DE 17 PARTIDOS',
        'Dezessete siglas exigem cargos em troca de apoio. Uma quer Ministério do Churrasco. Outra, do Meme Oficial.',
        [
            { lbl: 'ACEITAR TUDO', votes: 3, res: 'Governo de coalizão imaginário montado.', promises: 1, fund: -2 },
            { lbl: 'NEGOCIAR METADE (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'Ninguém feliz, todos presentes.' },
            { lbl: 'RECUSAR COALIZÃO', votes: -4, res: 'Dezessete legendas viraram inimigas.', opponentGain: { op_establishment: 3 } },
        ], { phase: ['mid'], tags: ['economy'], npc: 'crowd' }),

    ev('mb_debate_mudo', 'DEBATE SEM ÁUDIO',
        'Debate nacional começa com seu microfone mudo por oito minutos. Você gesticula como mime político.',
        [
            { lbl: 'IMPROVISAR MIMICA (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 4, res: 'Performance inexplicavelmente elogiada.' },
            { lbl: 'BATER NO MICROFONE', votes: -3, res: 'Pareceu violento com equipamento.' },
            { lbl: 'SAIR DO PALCO', votes: -5, res: 'Rivais falaram sozinhos por 52 minutos.', opponentGain: { op_populist: 2, op_media: 1 } },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('mb_cartola_jantar', 'JANTAR COM SEN. CARTOLA',
        'Sen. Cartola convida você a jantar "sem câmeras". Imprensa fotografa entrada do restaurante.',
        [
            { lbl: 'RECUSAR PUBLICAMENTE', votes: 2, res: 'Independência aplaudida pela base.' },
            { lbl: 'IR E NEGOCIAR (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 3, res: 'Acordo opaco celebrado.', scandal: 8 },
            { lbl: 'DENUNCIAR ARMADILHA', votes: -3, res: 'Pareceu paranoico demais.', vsRival: true, opponentId: 'op_establishment' },
        ], { phase: ['mid', 'late'], tags: ['rival'], npc: 'opponent', vsRival: true, opponentId: 'op_establishment' }),

    ev('mb_brito_comicio', 'CORONEL BRITO INVADE COMÍCIO',
        'Coronel Brito aparece no seu comício com megafone próprio. Multidão dividida entre dois palcos.',
        [
            { lbl: 'DESAFIAR PARA DUELO DE DISCURSOS (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 3, res: 'Empate técnico e caótico.', vsRival: true },
            { lbl: 'COMPARTILHAR PALCO', votes: 1, res: 'Civilidade surpreendente.' },
            { lbl: 'CHAMAR SEGURANÇA', votes: -4, res: 'Imagem autoritária fixou.', scandal: 10, opponentGain: { op_populist: 3 } },
        ], { phase: ['mid'], tags: ['rival'], npc: 'opponent', vsRival: true, opponentId: 'op_populist' }),

    ev('mb_trend_podcast', 'PODCAST DA DOUTORA TREND',
        'Doutora Trend pergunta qual influencer te representa. Você responde "todos". Ela corta com olhar de fact-checker.',
        [
            { lbl: 'CITAR TRÊS NOMES REAIS', votes: 2, res: 'Resposta segura e esquecível.' },
            { lbl: 'CRITICAR INFLUENCERS', votes: -3, res: 'Algoritmo virou inimigo.', opponentGain: { op_media: 2 } },
            { lbl: 'PROPOR DEBATE COM IA (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 3, res: 'Trend considerou interessante.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist', opponentId: 'op_media' }),

    ev('mb_cpi_fantasma', 'CPI DO ESCÂNDALO INEXISTENTE',
        'Oposição anuncia CPI sobre "uso irregular de emoji na campanha". Televisão cobre como crise nacional.',
        [
            { lbl: 'COLABORAR COM A CPI', votes: 1, res: 'Transparência cansativa.' },
            { lbl: 'RIDICULARIZAR A CPI (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'Absurdo virou meme a seu favor.' },
            { lbl: 'ATACAR PRESIDENTE DA CPI', votes: -5, res: 'Guerra institucional desfavorável.', scandal: 12, opponentGain: { op_establishment: 2 } },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['scandal'], npc: 'journalist' }),

    ev('mb_emenda_relampago', 'EMENDA RELÂMPAGO',
        'Vazou emenda milionária com seu nome em projeto sobre "estudos de praia". Você jurou desconhecimento.',
        [
            { lbl: 'DEVOLVER VERBA PUBLICAMENTE', votes: 2, res: 'Postura ética rara.', scandal: -5, fund: -3 },
            { lbl: 'EXPLICAR ERRO BUROCRÁTICO', votes: -3, res: 'Ninguém entendeu burocracia.', scandal: 8 },
            { lbl: 'CULPAR ASSESSOR (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 1, res: 'Culpado designado.', scandal: 6 },
        ], { phase: ['mid', 'late'], minDay: 12, tags: ['scandal'], npc: 'journalist' }),

    ev('mb_whatsapp_business', 'WHATSAPP BUSINESS VAZADO',
        'Lista de transmissão vaza: mensagens personalizadas chamando eleitores de "meu querido votante 8472".',
        [
            { lbl: 'ASSUMIR ESTRATÉGIA DIGITAL', votes: 1, res: 'Robótico, mas honesto.' },
            { lbl: 'DIZER QUE FOI HACKER', votes: -4, res: 'Perito confirmou origem interna.', scandal: 11 },
            { lbl: 'PERSONALIZAR DE VERDADE (FUND)', votes: 3, res: 'Equipe escreveu 40 mil msgs.', fund: -2 },
        ], { phase: ['mid'], tags: ['scandal'], npc: 'journalist' }),

    ev('mb_aeroporto_congelado', 'PROMESSA DE AEROPORTO VOLTA',
        'Jornalista relembra promessa de aeroporto internacional em cidade de 12 mil. Gravação de três meses atrás.',
        [
            { lbl: 'CONFIRMAR O AEROPORTO', votes: 2, res: 'Engenheiros pediram aposentadoria.', promises: 1 },
            { lbl: 'DIZER QUE ERA METÁFORA', votes: -4, res: 'Metáfora não decola.', scandal: 7 },
            { lbl: 'ATACAR QUEM PERGUNTA (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: -3, res: 'Tom agressivo viralizou mal.', scandal: 9 },
        ], { phase: ['mid', 'late'], tags: ['promise'], npc: 'journalist' }),

    ev('mb_greve_categoria', 'GREVE DE UMA CATEGORIA',
        'Categoria essencial ameaça parar país por 48h. Pedem encontro em 24 horas ou "caos organizado".',
        [
            { lbl: 'PROMETER REUNIÃO IMEDIATA', votes: 2, res: 'Crise adiada com café.' },
            { lbl: 'PLANO DETALHADO (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 4, res: 'Proposta técnica surpreendeu.' },
            { lbl: 'DIZER QUE GREVE É CRIME', votes: -5, res: 'Sindicalistas unidos contra você.', scandal: 10, opponentGain: { op_populist: 2 } },
        ], { phase: ['mid'], tags: ['economy'], npc: 'crowd' }),

    ev('mb_factcheck_viral', 'FACT-CHECK VIRAL',
        'Agência de checagem lista cinco promessas suas como "impossíveis, improváveis ou piadas". Compartilhamentos: 2 milhões.',
        [
            { lbl: 'RESPONDER COM DADOS', votes: 2, res: 'Alguns pontos corrigidos.' },
            { lbl: 'ATACAR FACT-CHECKERS', votes: -4, res: 'Guerra contra verdade.', scandal: 11 },
            { lbl: 'RIR E ABRACAR ABSURDO (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 3, res: 'Honestidade cômica funcionou.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('mb_algoritmo_tiktok', 'ALGORITMO CONTRA VOCÊ',
        'Views despencam 90%. Assessor suspeita de "shadowban eleitoral". Trending só mostra rivais dançando.',
        [
            { lbl: 'MUDAR ESTRATÉGIA DE CONTEÚDO', votes: 2, res: 'Recuperação lenta.', fund: -1 },
            { lbl: 'ACUSAR PLATAFORMA PUBLICAMENTE', votes: -3, res: 'Big Tech negou e riu.', scandal: 5 },
            { lbl: 'COMPRAR ADS (FUND)', votes: 3, res: 'Algoritmo respeita dinheiro.', fund: -3 },
        ], { phase: ['mid'], tags: ['media'], npc: 'crowd' }),

    ev('mb_debate_redes', 'DEBATE SÓ NAS REDES',
        'Rivais aceitam debate online. Seu Wi-Fi cai três vezes. Chat spam "CANDIDATO SUMIU".',
        [
            { lbl: 'REINICIAR ROTEADOR AO VIVO', votes: 2, res: 'Tecnologia virou piada.' },
            { lbl: 'CONTINUAR POR TELEFONE', votes: 3, res: 'Improviso elogiado.', fund: -1 },
            { lbl: 'DESISTIR DO DEBATE', votes: -5, res: 'Hashtag #CadêVocê liderou.', opponentGain: { op_media: 3 } },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist', vsRival: true }),

    ev('mb_impeachment_bravata', 'BRAVATA DE IMPEACHMENT',
        'Oposição ameaça impeachment por "promessa de metrô em cidade sem asfalto". Juristas riem; mídia cobre.',
        [
            { lbl: 'RIDICULARIZAR A AMEAÇA', votes: 2, res: 'Tom leve desarmou parcialmente.' },
            { lbl: 'PEDIR DESCULPAS PELAS PROMESSAS', votes: -3, res: 'Honestidade tardia custou.', scandal: -3 },
            { lbl: 'CONTRA-ATACAR COM PROCESSOS', votes: -4, res: 'Judicialização cansou eleitor.', scandal: 8, fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['scandal'], npc: 'journalist' }),

    ev('mb_orcamento_secreto', 'ORÇAMENTO "SECRETO"',
        'Reportagem pergunta sobre emendas sem transparência. Você confunde "rp9" com "RP de Instagram".',
        [
            { lbl: 'PROMETER TRANSPARÊNCIA TOTAL', votes: 2, res: 'Discurso genérico aceito.', scandal: -2 },
            { lbl: 'FUGIR DA PERGUNTA', votes: -4, res: 'Silêncio eloquente.', scandal: 9 },
            { lbl: 'EXPLICAR MECANISMO (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 3, res: 'Raro momento técnico.', scandal: -5 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['economy'], npc: 'journalist' }),

    ev('mb_influencer_pago', 'INFLUENCER PAGO DESMASCARADO',
        'Influencer que elogiou você posta "publi esquecida de marcar". Contrato vaza com cláusula de "entusiasmo autêntico".',
        [
            { lbl: 'ASSUMIR PARCERIA', votes: 1, res: 'Transparência parcial.', scandal: 4 },
            { lbl: 'CORTAR CONTRATO', votes: 2, res: 'Crise contida.', fund: -2, scandal: -3 },
            { lbl: 'NEGAR RELAÇÃO', votes: -5, res: 'Contrato provou o contrário.', scandal: 14 },
        ], { phase: ['mid'], tags: ['media'], npc: 'journalist' }),

    ev('mb_pesquisa_tie_break', 'PESQUISA EMPATE TÉCNICO',
        'Dataholle mostra empate triplo. Analista pergunta o que te diferencia dos outros dois em uma frase.',
        [
            { lbl: 'FRASE DE EFEITO (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'Slogan novo nasceu.' },
            { lbl: 'ATAQUE AOS RIVALS', votes: 1, res: 'Negativo moderado.', vsRival: true, scandal: 4 },
            { lbl: 'GAGUEJAR E PEDIR ÁGUA', votes: -4, res: 'Momento constrangedor eterno.' },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('mb_bolinha_debate', 'BOLINHA NO DEBATE',
        'Bolinha (cão) invade estúdio por erro de segurança. Moderador pergunta se pets devem ter voto.',
        [
            { lbl: 'DEFENDER DIREITOS PET', votes: 3, res: 'Donos de pets aplaudiram.' },
            { lbl: 'RIR E ACARICIAR BOLINHA', votes: 2, res: 'Momento fofo compartilhado.' },
            { lbl: 'EXPULSAR BOLINHA', votes: -5, res: 'Internet declarou guerra.', opponentGain: { op_spoiler: 4 } },
        ], { phase: ['mid'], tags: ['rival'], npc: 'opponent', opponentId: 'op_spoiler' }),

    ev('mb_lava_jato_nostalgia', 'NOSTALGIA DA LAVA JATO',
        'Apoiador pergunta sua posição sobre "retomar operações". Plateia dividida entre aplausos e vaias.',
        [
            { lbl: 'DISCURSO EQUILIBRADO (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 2, res: 'Ninguém totalmente satisfeito.' },
            { lbl: 'PROMETER NOVA OPERAÇÃO', votes: 3, res: 'Base anticorrupção empolgada.', promises: 1, scandal: 5 },
            { lbl: 'EVITAR RESPOSTA', votes: -3, res: 'Ambos os lados irritados.' },
        ], { phase: ['mid', 'late'], minDay: 11, tags: ['economy'], npc: 'crowd' }),

    ev('mb_horario_eleitoral', 'HORÁRIO ELEITORAL',
        'Seu comercial de 30 segundos vai ao ar com áudio adiantado 2 segundos. Parece que você mente antes de falar.',
        [
            { lbl: 'GRAVAR NOVO COM URGÊNCIA', votes: 2, res: 'Correção cara e eficaz.', fund: -2 },
            { lbl: 'ABRAÇAR O ERRO COMO MEME', votes: 3, res: 'Autodepreciação salvou.' },
            { lbl: 'PROCESSAR EMISSORA', votes: -4, res: 'Reação desproporcional.', scandal: 7 },
        ], { phase: ['mid', 'late'], tags: ['media'], npc: 'journalist' }),

    ev('mb_coletiva_tempestade', 'COLETIVA NA TEMPESTADE',
        'Coletiva ao ar livre vira temporal. Microfone estraçalha. Jornalistas correm; você fica sozinho no pódio.',
        [
            { lbl: 'GRITAR PROMESSAS NA CHUVA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'Imagem dramática compartilhada.' },
            { lbl: 'CANCELAR COLETIVA', votes: -3, res: 'Rival deu entrevista em estúdio seco.', opponentGain: { op_establishment: 1, op_media: 1 } },
            { lbl: 'CULPAR PREVISÃO DO TEMPO', votes: 1, res: 'Meteorologistas indignados.' },
        ], { phase: ['mid'], tags: ['campaign'], npc: 'journalist' }),

    ev('mb_veto_presidencial', 'VETO PRESIDENCIAL IMAGINÁRIO',
        'Você promete "vetar projeto ruim" em comício. Jornalista lembra que você concorre ao Executivo, não ao Legislativo.',
        [
            { lbl: 'CORRIGIR AO VIVO (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 2, res: 'Erro contido com dignidade.' },
            { lbl: 'INSISTIR NO VETO', votes: -4, res: 'Ignorância constitucional viralizou.', scandal: 8 },
            { lbl: 'CULPAR TELEPROMPTER', votes: -3, res: 'Teleprompter não perdoa.' },
        ], { phase: ['mid', 'late'], tags: ['economy'], npc: 'journalist' }),

    ev('mb_live_doadores', 'LIVE COM DOADORES',
        'Live arrecada fundos; superchat pergunta se doação garante cargo. Você demora seis segundos para responder.',
        [
            { lbl: 'NEGAR COM VEHEMÊNCIA', votes: 2, res: 'Ética demonstrada.', fund: 2 },
            { lbl: 'BRINCAR COM A PERGUNTA', votes: -3, res: 'Print eterno de ambiguidade.', scandal: 9 },
            { lbl: 'ENCERRAR LIVE IMEDIATAMENTE', votes: 1, res: 'Crise contida, doações perdidas.', fund: -1 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'crowd' }),

    ev('mb_ataque_familiar', 'ATAQUE À FAMÍLIA',
        'Blog ataca familiar seu com insinuações. Equipe pede silêncio; base exige resposta.',
        [
            { lbl: 'RESPONDER COM DIGNIDADE', votes: 2, res: 'Simpatia pública aumentou.', scandal: -2 },
            { lbl: 'CONTRA-ATACAR FAMÍLIA DO RIVAL', votes: -5, res: 'Guerra suja condenada.', scandal: 15, vsRival: true, opponentGain: { op_establishment: 2 } },
            { lbl: 'PROCESSAR BLOG', votes: 1, res: 'Judicialização lenta.', fund: -2 },
        ], { phase: ['mid', 'late'], minDay: 16, tags: ['rival'], npc: 'opponent', vsRival: true }),
];
