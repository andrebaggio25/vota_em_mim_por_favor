import { ev } from './helpers.js';

/** Eventos curados com runtime v1 — interpolação, flags, 4 opções, payoffs narrativos. */
export const EARLY_E_EVENTS = [
    ev('ee_whats_mae_bancada', 'WHATSAPP DA MÃE NA BANCADA',
        'Sua mãe manda no grupo dos vereadores: "Meu filho {name} nunca mentiu, só prometeu metrô em cidade sem trilho." Print circula antes do café da manhã.',
        [
            { lbl: 'PEDIR PRA APAGAR', votes: -1, res: 'Mãe ofendida. Base religiosa dividida.' },
            { lbl: 'ABRAÇAR A MÃE', votes: 2, res: 'Hashtag #MãeCorajosa. {name} virou meme carinhoso.', scandal: 3 },
            { lbl: 'ÁUDIO TÉCNICO (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 1, res: 'Tom de consultor salvou metade da crise.' },
            { lbl: 'METRÔ ERA METÁFORA', requiresFlag: 'metro_fantasma', hidden: true, votes: -2, res: 'Engenheiros riem. Eleitores não.', scandal: 6 },
        ], { phase: ['early', 'mid'], minDay: 3, tags: ['media'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_pacto_cafe_cartola', 'PACTO DO CAFÉ FECHADO',
        '{rival} convida {name} para café reservado. Na mesa: envelope marrom, foto de 2019 e a frase: "Ou você some do horário eleitoral, ou some do mapa midiático."',
        [
            { lbl: 'RECUSAR AO VIVO', votes: 3, res: 'Integridade aplaudida. Cartola não perdoa.', scandal: -2, vsRival: true },
            { lbl: 'ACEITAR E VAZAR DEPOIS (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'Caos controlado — talvez.', scandal: 8 },
            { lbl: 'GRAVAR ESCONDIDO (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 4, res: 'Áudio bom demais para ser legal.', scandal: 5 },
            { lbl: 'MANDAR BOLINHA ENTRAR', votes: 1, res: 'Cão lambe envelope. Crise vira fofoca.', setFlag: 'bolinha_meme' },
        ], { phase: ['mid'], minDay: 12, tags: ['rival'], vsRival: true, opponentId: 'op_establishment', npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('ee_deepfake_lixeira', 'DEEPFAKE: ABRAÇO NA LIXEIRA',
        'Vídeo falso mostra {name} pedindo desculpas à linha Premium Azul e beijando a tampa. Views: 4,2M. {rivalShort} comenta "finalmente honestidade".',
        [
            { lbl: 'PERÍCIA TÉCNICA (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 2, res: 'Laudo demorado, dúvida plantada.' },
            { lbl: 'REATIVAR ANTI-LIXEIRA', requiresFlag: 'lixeira', hidden: true, votes: 5, res: 'Movimento renasce. Lixeira vira símbolo.', scandal: 2 },
            { lbl: 'PROCESSAR PLATAFORMA (FUND)', votes: 0, res: 'Advogados felizes. Eleitor confuso.', fund: -2 },
            { lbl: 'MINISTÉRIO DO DESCARTE ÉTICO', votes: 3, res: 'Promessa absurda registrada.', promises: 1, scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 14, tags: ['scandal'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_bolinha_podcast', 'BOLINHA NO PODCAST CANINO',
        'Bolinha late no microfone por 40s. Legenda automática: "{name} é o único humano confiável". Doutora Trend prepara fact-check do latido.',
        [
            { lbl: 'AGRADECER AO VIVO', votes: 4, res: 'Gen Z e pets a bordo.', setFlag: 'bolinha_meme' },
            { lbl: 'RECUSAR APOIO PET', votes: -2, res: 'Donos de cães ofendidos.' },
            { lbl: 'ATACAR CÃO (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: -4, res: 'Guerra contra Bolinha declarada.', scandal: 12, vsRival: true },
            { lbl: 'MINISTÉRIO PET + OSSO NACIONAL', votes: 3, res: 'Nepotismo moderno com latido.', promises: 1 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['culture'], opponentId: 'op_spoiler', npc: 'rival', runtime: { layer: 'v1' } }),

    ev('ee_cpi_novela', 'CPI LÊ PROMESSAS EM VOZ DE NOVELA',
        'Por 20 minutos a comissão lê promessas de {name}. O relator faz pausa dramática a cada "até o fim do ano". Você tem {promisesLabel} anotadas{promiseArcsSuffix}.',
        [
            { lbl: 'CRONOGRAMA SÉRIO (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 3, res: 'Adulto na sala. Jornal anota.' },
            { lbl: '"ERA METÁFORA"', votes: -2, res: 'Metade do estúdio ri. Metade não.', scandal: 6 },
            { lbl: 'PIADA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 2, res: 'Timing salva — por hoje.', scandal: 3 },
            { lbl: 'LISTAR SÓ 3 PRIORITÁRIAS', requiresPromisesGte: 5, hidden: true, votes: 1, res: 'Lista curta convence quem ainda acredita.', promisesDebt: true },
        ], { phase: ['late'], minDay: 22, tags: ['promise'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_apuracao_celular', 'APURAÇÃO PARALELA NO CELULAR',
        'Assessor mostra planilha caseira: {name} 51,3%. Emissoras ainda em {scandal}% de escândalo acumulado na narrativa. Postar o print agora?',
        [
            { lbl: 'POSTAR PRINT', votes: 2, res: 'Metade acredita. TSE observa.', scandal: 5 },
            { lbl: 'ESPERAR TSE', votes: 1, res: 'Prudência rara elogiada.' },
            { lbl: 'SÓ STORIES', votes: 3, res: 'Desaparece em 24h. Impacto moderado.', scandal: 2 },
            { lbl: 'ENCOMENDAR ENQUETE (FUND)', votes: 2, res: 'Números comprados, dignidade vendida.', fund: -3, scandal: 8 },
        ], { phase: ['late'], minDay: 26, tags: ['media'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ee_coronel_brito_desafio', 'DESAFIO DE CORAGEM NO PALCO',
        'Coronel Brito aposta: quem não subir no palco em 10 segundos "não tem estômago pra governar". Câmeras no rosto de {name}.',
        [
            { lbl: 'SUBIR IMEDIATAMENTE', votes: 3, res: 'Imagem de guerra. Assessor rezou.' },
            { lbl: 'MANDAR ASSESSOR', votes: -2, res: 'Assessor nunca mais fala com você.', scandal: 4 },
            { lbl: 'ATACAR MILITARISMO (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 2, res: 'Discurso forte. Base conservadora irritada.' },
            { lbl: 'SUBIR DANÇANDO (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 5, res: 'Viral antes do jornal das 18h.', scandal: 3 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('ee_enquete_democracia', 'ENQUETE "ACABAR DEMOCRACIA?"',
        'Site oficial pergunta "Devemos acabar com a democracia?" por erro de CMS. 200 mil votos antes de tirar do ar. Estagiário trancado no banheiro.',
        [
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -3, res: 'Estagiário virou herói involuntário.', scandal: 6 },
            { lbl: 'EXPLICAR BUG COM HUMOR (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'Crise virou meme controlado.' },
            { lbl: 'SILÊNCIO TOTAL', votes: -4, res: 'Prints eternos no Zap.' },
            { lbl: 'DEMITIR TI E REFAZER SITE (FUND)', votes: 1, res: 'Caro, correto, lento.', fund: -2, scandal: -2 },
        ], { phase: ['mid', 'late'], minDay: 13, tags: ['media'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_ia_discurso', 'IA ESCREVEU SEU DISCURSO',
        'Assessor admite que metade do discurso de {name} veio do ChatGPT. Jornalista pergunta qual metade você acredita.',
        [
            { lbl: 'ASSUMIR E RIR (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 3, res: 'Modernidade ou preguiça? Plateia divide.' },
            { lbl: 'NEGAR USO DE IA', votes: -2, res: 'Logs vazam em 2 horas.', scandal: 10 },
            { lbl: 'PROMETER DISCURSO 100% HUMANO', votes: 1, res: 'Promessa anotada.', promises: 1 },
            { lbl: 'DEIXAR IA RESPONDER (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 2, res: 'Resposta técnica assustou e convenceu.' },
        ], { phase: ['early', 'mid'], minDay: 6, tags: ['media'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_metro_fantasma_start', 'METRÔ FANTASMA NA PLANTA',
        'Em comício você aponta mapa e promete "metrô até a esquina de todo mundo". Engenheiro da plateia desmaia.',
        [
            { lbl: 'DOBRAR PROMESSA', votes: 4, res: 'Delírio coletivo registrado.', promises: 2, setFlag: 'metro_fantasma', scandal: 4 },
            { lbl: 'CORRIGIR AO VIVO (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 1, res: 'Verdade mata metade do hype.' },
            { lbl: 'CULPAR PREFEITURA', votes: 2, res: 'Clássico local funcionou.' },
        ], { phase: ['early'], minDay: 2, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ee_pix_caixa_zero', 'PIX PROMETIDO, CAIXA ZERADA',
        'Eleitores pedem o PIX prometido. Caixa de campanha: {fund} unidades. Fila com celular na mão.',
        [
            { lbl: 'EXPLICAR ORÇAMENTO (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 1, res: 'Honestidade parcial.' },
            { lbl: 'NOVO PIX "DEPOIS DA ELEIÇÃO"', votes: 3, res: 'Hype renovado, credibilidade não.', promises: 1, scandal: 5 },
            { lbl: 'DISTRIBUIR PASTEL (FUND)', votes: 4, res: 'Fila esqueceu o PIX por 20 minutos.', fund: -2 },
            { lbl: 'DEVOLVER PROMESSA (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: -1, res: 'Respeito técnico, queda imediata.', scandal: -5, requiresFlag: 'promessa_pix', hidden: true },
        ], { phase: ['mid', 'late'], minDay: 18, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ee_trend_rouba_frase', 'TREND ROUBA SUA FRASE',
        '{rivalShort} posta vídeo com sua frase de ontem — sem crédito. Hashtag #{name}Plagiador trend em 7 minutos.',
        [
            { lbl: 'PROCESSAR (FUND)', votes: 0, res: 'Advogados agradecem.', fund: -2, vsRival: true },
            { lbl: 'FAZER VERSÃO MELHOR (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'Original vence cópia — desta vez.' },
            { lbl: 'CULPAR ALGORITMO', votes: -2, res: 'Ninguém comprou.', opponentGain: { op_media: 2 } },
            { lbl: 'COLAB COM RIVAL (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 2, res: 'Dueto viral. Dignidade opcional.', scandal: 4, vsRival: true },
        ], { phase: ['mid'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('ee_live_banheiro', 'LIVE DO BANHEIRO DO COMITÊ',
        'Câmera frontal ligada por engano durante reunião sobre {scandal}% de escândalo acumulado. Assessor entra frame com pasta "CRISE".',
        [
            { lbl: 'CONTINUAR COMO SE NADA', votes: -3, res: 'Autenticidade involuntária.', scandal: 8 },
            { lbl: 'ENCERRAR E PEDIR DESCULPAS', votes: 0, res: 'Crise contida com humildade.', scandal: -3 },
            { lbl: 'VIRAR FORMATO FIXO (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 5, res: 'Podcast de banheiro nasce.', scandal: 4 },
            { lbl: 'CULPAR ECO (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 1, res: 'Metade acreditou no eco.', scandal: 5 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['scandal'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_urna_teste_apita', 'URNA TESTE APITA SEU NÚMERO',
        'Demonstração pública de urna apita ao digitar {num}. Técnico do TRE olha para {name} em silêncio.',
        [
            { lbl: 'RIR NERVOSO', votes: -2, res: 'Teoria da conspiração agradece.', scandal: 6 },
            { lbl: 'EXPLICAR TÉCNICA (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 3, res: 'Especialista salva o momento.' },
            { lbl: 'PEDIR NOVA DEMONSTRAÇÃO', votes: 1, res: 'Procedimento correto.' },
            { lbl: 'ABRAÇAR TRANSPARÊNCIA (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 2, res: 'Confiança parcial restaurada.', scandal: -4 },
        ], { phase: ['mid', 'late'], minDay: 16, tags: ['culture'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_foguete_emenda', 'EMENDA VIRA EMOJI DE FOGUETE',
        'Planilha de emendas aparece no Zap com 🚀 ao lado de cada linha. Imprensa pergunta se {name} vai colonizar Marte.',
        [
            { lbl: 'ABRAÇAR FOGUETE', votes: 4, res: 'Meme espacial domina o dia.', scandal: 5, promises: 1 },
            { lbl: 'EXPLICAR PLANILHA (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 2, res: 'Emoji removido. Tédio restaurado.' },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -1, res: 'Estagiário já virou herói antes.', scandal: 3 },
            { lbl: 'PROMETER BASE LUNAR', votes: 5, res: 'NASA local pede desculpas.', promises: 2, scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 17, tags: ['economy'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_sticker_candidato', 'ADESIVO COLADO NO CARRO ERRADO',
        'Apoiador cola adesivo de {name} no carro de {rivalShort}. Dono do carro liga para rádio ao vivo.',
        [
            { lbl: 'PEDIR DESCULPAS PÚBLICAS', votes: 1, res: 'Civilidade elogiada.', scandal: -2 },
            { lbl: 'DIZER QUE FOI ARMADILHA', votes: -2, res: 'Teoria da conspiração instantânea.', scandal: 5, vsRival: true },
            { lbl: 'PAGAR LAVAGEM (FUND)', votes: 3, res: 'Carro brilhando, reputação incerta.', fund: -1 },
            { lbl: 'TRANSFORMAR EM MEME (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'Adesivo vira coleção.', scandal: 3 },
        ], { phase: ['mid'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('ee_live_cozinha', 'LIVE DA COZINHA DO COMITÊ',
        'Assessor abre live mostrando panela enquanto {name} discute escândalo de {scandal}%. 12 mil assistindo.',
        [
            { lbl: 'ENTRAR NA LIVE', votes: 3, res: 'Humanização acidental.', scandal: 2 },
            { lbl: 'CORTAR TRANSMISSÃO', votes: -1, res: 'Curiosidade dobrada.', scandal: 4 },
            { lbl: 'VENDER RECEITA (FUND)', votes: 2, res: 'Caixa agradece. Dignidade opcional.', fund: 2 },
            { lbl: 'PROMETER MERENDA UNIVERSAL', votes: 4, res: 'Promessa registrada.', promises: 2, scandal: 5 },
        ], { phase: ['mid'], minDay: 12, tags: ['media'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_bingo_promessa', 'BINGO DE PROMESSAS NO COMÍCIO',
        'Organizador distribui cartela de bingo com promessas de {name}. Plateia grita "BINGO" antes de você falar.',
        [
            { lbl: 'ABRAÇAR O BINGO', votes: 4, res: 'Gamificação política nascida.', promises: 1, scandal: 4 },
            { lbl: 'PROibir CARTELAS', votes: -2, res: 'Plateia entediada.', scandal: 3 },
            { lbl: 'EXPLICAR PRIORIDADES (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 2, res: 'Adulto na sala.' },
            { lbl: 'PREMIO: METRO FANTASMA', requiresFlag: 'metro_fantasma', hidden: true, votes: -3, res: 'Engenheiro desmaia de novo.', scandal: 8 },
        ], { phase: ['mid'], minDay: 13, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ee_dataholle_manipula', 'DATAHOLLE MANIPULA ENQUETE?',
        'Hashtag #DataholleContra{name} trend com print de enquete virada. Você tinha 38% de manhã.',
        [
            { lbl: 'EXIGIR AUDITORIA', votes: 2, res: 'Transparência pedida.', scandal: -2 },
            { lbl: 'ACUSAR RIVAL (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 1, res: 'Guerra de narrativas.', scandal: 6, vsRival: true },
            { lbl: 'POSTAR ENQUETE PARALELA', votes: 3, res: 'Duas verdades coexistem.', scandal: 5 },
            { lbl: 'IGNORAR', votes: -3, res: 'Algoritmo não perdoa.', opponentGain: { op_media: 3 } },
        ], { phase: ['mid'], minDay: 14, tags: ['media'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_parente_cargo', 'PARENTe INDICADO PARA CARGO',
        'Jornalista pergunta se o primo de {name} vai chefiar "agência de inovação" com salário de general.',
        [
            { lbl: 'NEGAR INDICAÇÃO', votes: 1, res: 'Família irritada.', scandal: -3 },
            { lbl: 'CONFIRMAR COM TRANSPARÊNCIA', votes: -2, res: 'Honestidade cara.', scandal: 8 },
            { lbl: 'DIZER QUE É VOLUNTÁRIO', votes: 2, res: 'Meia-verdade clássica.', scandal: 5 },
            { lbl: 'CULPAR ESTAGIÁRIO', votes: -3, res: 'Estagiário já virou herói antes.', scandal: 6 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_onibus_sem_motor', 'ÔNIBUS DE CAMPANHA SEM MOTOR',
        'Ônibus decorado para comício não liga. Mecânico diz: "Faltou verba e combustível." Caixa: {fund}.',
        [
            { lbl: 'EMPURRAR ÔNIBUS (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'Esforço coletivo viral.', scandal: 2 },
            { lbl: 'CANCELAR COMÍCIO', votes: -2, res: 'Base frustrada.' },
            { lbl: 'ALUGAR VAN (FUND)', votes: 3, res: 'Menos épico, mais eficiente.', fund: -2 },
            { lbl: 'PROMETER FROTA ELÉTRICA', votes: 5, res: 'Promessa anotada.', promises: 2, scandal: 4 },
        ], { phase: ['mid'], minDay: 16, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ee_fake_apology_trend', 'FAKE APOLOGY TREND',
        'Influencer pede "fake apology" de {name} em 15 segundos. Modelo: lágrima + culpa genérica.',
        [
            { lbl: 'GRAVAR FAKE APOLOGY', votes: 3, res: 'Trending garantido.', setFlag: 'fake_apology', scandal: 6 },
            { lbl: 'RECUSAR', votes: 1, res: 'Integridade preservada.' },
            { lbl: 'PROCESSAR INFLUENCER', votes: -1, res: 'Buzz negativo.', fund: -1 },
            { lbl: 'PEDIR DESCULPAS DE VERDADE (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: 2, res: 'Raro e respeitado.', scandal: -4 },
        ], { phase: ['mid'], minDay: 17, tags: ['media'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_comite_whatsapp_vazado', 'PRINT DO GRUPO SECRETO VAZA',
        'Print do grupo "COMITê REAL" vaza: mensagem "vamos prometer tudo e explicar depois". Autor: você, às 3h.',
        [
            { lbl: 'DIZER QUE FOI IRONIA', votes: -2, res: 'Poucos acreditam.', scandal: 8 },
            { lbl: 'ASSUMIR E REFORMULAR', votes: 1, res: 'Crise contida.', scandal: -2 },
            { lbl: 'CULPAR HACKERS', votes: -3, res: 'Perícia pedida.', scandal: 10 },
            { lbl: 'PROMETER GOVERNO SEM GRUPO SECRETO', votes: 2, res: 'Promessa impossível anotada.', promises: 1 },
        ], { phase: ['mid', 'late'], minDay: 18, tags: ['scandal'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_debate_meme_cut', 'CORTE DE DEBATE VIRALIZA',
        'Corte de 8s mostra {name} piscando durante pergunta sobre saúde. Legenda: "piscou = mentiu".',
        [
            { lbl: 'EXPLICAR OLHO SECO', votes: 1, res: 'Fact-check parcial.', scandal: -1 },
            { lbl: 'FAZER MEME PRÓPRIO', votes: 4, res: 'Domina narrativa por 24h.', scandal: 2 },
            { lbl: 'PROCESSAR EDIÇÃO (FUND)', votes: 0, res: 'Advogados ocupados.', fund: -2 },
            { lbl: 'IGNORAR', votes: -3, res: 'Corte eterno.', opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 19, tags: ['debate_lore'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_aliado_traidor_hint', 'ALIADO SUSPEITO DE VAZAR DOSSIÊ',
        'Assessor de confiança some 2 horas antes de entrevista. Volta com café e sorriso nervoso.',
        [
            { lbl: 'CONFRONTAR EM PRIVADO', votes: 2, res: 'Tensão interna.', setFlag: 'aliado_traidor' },
            { lbl: 'DEMITIR AO VIVO', votes: -1, res: 'Caos midiático.', scandal: 8 },
            { lbl: 'IGNORAR', votes: -2, res: 'Vazamento confirmado depois.', scandal: 6 },
            { lbl: 'PROMOVER PARA SEGURANÇA (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 1, res: 'Ironia registrada.', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 20, tags: ['crisis'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_enquete_bolinha', 'BOLINHA LIDERA ENQUETe ONLINE',
        'Enquete não oficial: Bolinha 34%, {name} 28%. Cão não comenta.',
        [
            { lbl: 'ABRAÇAR BOLINHA', votes: 3, res: 'Pets e memes a bordo.', setFlag: 'bolinha_meme' },
            { lbl: 'QUESTIONAR METODOLOGIA', votes: 1, res: 'Técnico e entediante.' },
            { lbl: 'ATACAR CÃO', votes: -5, res: 'Guerra contra internet.', scandal: 15 },
            { lbl: 'PROMETER MINISTÉRIO PET', votes: 4, res: 'Nepotismo canino.', promises: 1, scandal: 6 },
        ], { phase: ['mid'], minDay: 11, tags: ['culture'], opponentId: 'op_spoiler', npc: 'rival', runtime: { layer: 'v1' } }),

    ev('ee_carteira_assinada', 'PROMESSA DE CARTEIRA ASSINADA EM 30 DIAS',
        'Sindicato cobra promessa de ontem: "carteira assinada universal em 30 dias". Você tem {promisesLabel} em aberto{promiseArcsSuffix}.',
        [
            { lbl: 'DOBRAR META', votes: 4, res: 'Euforia temporária.', promises: 2, scandal: 5 },
            { lbl: 'NEGOCIAR PRAZO', votes: 1, res: 'Realismo frio.', promisesDebt: true },
            { lbl: 'DISTRIBUIR PANFLETO', votes: 2, res: 'Papel reciclado.', fund: -1 },
            { lbl: 'CULPAR CONGRESSO', votes: 0, res: 'Clássico nacional.' },
        ], { phase: ['mid', 'late'], minDay: 21, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ee_gabinete_tiktok', 'GABINETE SÓ COM INFLUENCERS',
        'Assessor propõe "gabinete shadow" de influencers para responder críticas 24h. Orçamento: metade da caixa.',
        [
            { lbl: 'APROVAR (FUND)', votes: 4, res: 'Trending por 48h.', fund: -3, scandal: 6 },
            { lbl: 'RECUSAR', votes: 1, res: 'Seriedade questionada.' },
            { lbl: 'SÓ 3 INFLUENCERS', votes: 3, res: 'Meio-termo caro.', fund: -1, scandal: 3 },
            { lbl: 'NOMEAR BOLINHA', requiresFlag: 'bolinha_meme', hidden: true, votes: 5, res: 'Latido oficial.', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 22, tags: ['media'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_debate_gaffe_start', 'GAFFE: CONFUNDE ESTADO COM PAÍS',
        'Em entrevista {name} promete "levar nosso estado para a ONU". Assessor congela o teleprompter.',
        [
            { lbl: 'CORRIGIR NA HORA', votes: 1, res: 'Erro humano registrado.' },
            { lbl: 'DOBRAR A GAFFE', votes: -3, res: 'Meme internacional.', scandal: 10, setFlag: 'debate_gaffe' },
            { lbl: 'CULPAR TELEPROMPTER', votes: -1, res: 'Equipamento virou bode.', scandal: 4 },
            { lbl: 'RIR E SEGUIR (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 3, res: 'Carisma salva — quase.', scandal: 5 },
        ], { phase: ['mid'], minDay: 14, tags: ['debate_lore'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_late_cobranca_pix', 'COBRANÇA: ONDE ESTÁ O PIX?',
        'Grupo de eleitores monta acampamento com banner "CADÊ O PIX DE {name}?". Caixa: {fund}.',
        [
            { lbl: 'PIX SIMBÓLICO R$1 (FUND)', votes: 3, res: 'Gestual heroico.', fund: -1, scandal: 3 },
            { lbl: 'NOVA PROMESSA DE DATA', votes: 2, res: 'Data anotada.', promises: 1, setFlag: 'promessa_pix' },
            { lbl: 'MANDAR PASTEL', votes: 4, res: 'Fila dispersa.', fund: -2 },
            { lbl: 'CHAMAR POLÍCIA', votes: -4, res: 'Imagem de repressão.', scandal: 12 },
        ], { phase: ['late'], minDay: 23, tags: ['promise', 'economy'], npc: 'crowd', runtime: { layer: 'v1' } }),
];
