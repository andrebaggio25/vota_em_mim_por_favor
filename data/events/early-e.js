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
            { lbl: 'CULPAR O ESTAGIÁRIO DO CMS', votes: -3, res: 'Estagiário virou herói involuntário.', scandal: 6 },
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
        'No comício de bairro, {name} aponta para um mapa borrado e promete "metrô até a esquina de todo mundo". Um engenheiro na terceira fileira desmaia antes do aplauso terminar. A Dataholle abre simulação com trilhos atravessando padaria.',
        [
            { lbl: 'DOBRAR E PROMETER ESTAÇÃO NA FEIRA', votes: 4, res: 'O delírio coletivo ganha mapa, aplauso e dívida subterrânea.', promises: 2, setFlag: 'metro_fantasma', scandal: 4 },
            { lbl: 'CORRIGIR A ROTA AO VIVO (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 1, res: 'A verdade mata metade do hype, mas salva o engenheiro.' },
            { lbl: 'DIZER QUE A PREFEITURA BARROU OS TRILHOS', votes: 2, res: 'O clássico local encaixa como desculpa em obra parada.' },
        ], { phase: ['early'], minDay: 2, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ee_pix_caixa_zero', 'PIX PROMETIDO, CAIXA ZERADA',
        'Eleitores cobram o PIX prometido em frente ao comitê, cada um com celular aberto e print da promessa salvo. O caixa de campanha mostra {fund} unidades, um número que parece piada interna da tesouraria. A fila cresce enquanto o social media procura sinônimos para "em breve".',
        [
            { lbl: 'ABRIR O ORÇAMENTO NO CELULAR (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 1, res: 'A honestidade vem parcial, mas ao menos tem números na tela.' },
            { lbl: 'PROMETER PIX "DEPOIS DA ELEIÇÃO"', votes: 3, res: 'O hype renova fôlego; a credibilidade pede comprovante.', promises: 1, scandal: 5 },
            { lbl: 'TROCAR COBRANÇA POR PASTEL (FUND)', votes: 4, res: 'A fila esquece o PIX por vinte minutos e volta com guardanapo.', fund: -2 },
            { lbl: 'RETIRAR A PROMESSA DO PIX (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: -1, res: 'O respeito técnico sobe, a intenção de voto desce sem pedir licença.', scandal: -5, requiresFlag: 'promessa_pix', hidden: true },
        ], { phase: ['mid', 'late'], minDay: 18, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ee_trend_rouba_frase', 'TREND ROUBA SUA FRASE',
        '{rivalShort} posta um vídeo com a frase que {name} lançou ontem, sem crédito e com coreografia melhor. A hashtag #{name}Plagiador sobe em sete minutos, porque a internet prefere ironia a ata notarial. Seu social media jura que tinha a ideia antes do algoritmo nascer.',
        [
            { lbl: 'PROCESSAR O PLÁGIO COREOGRAFADO (FUND)', votes: 0, res: 'Advogados agradecem; adolescentes ignoram a liminar.', fund: -2, vsRival: true },
            { lbl: 'REFILMAR COM MAIS CARISMA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'O original vence a cópia desta vez, com suor visível.' },
            { lbl: 'ACUSAR O ALGORITMO DE SABOTAGEM', votes: -2, res: 'Ninguém compra, mas a teoria rende três lives.', opponentGain: { op_media: 2 } },
            { lbl: 'FAZER DUETO COM O RIVAL (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 2, res: 'O dueto viraliza e enterra a dignidade em formato vertical.', scandal: 4, vsRival: true },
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
            { lbl: 'CULPAR ESTAGIÁRIO DO EMOJI', votes: -1, res: 'Estagiário já virou herói antes.', scandal: 3 },
            { lbl: 'PROMETER BASE LUNAR', votes: 5, res: 'NASA local pede desculpas.', promises: 2, scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 17, tags: ['economy'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_sticker_candidato', 'ADESIVO NO CARRO DO RIVAL',
        'Um apoiador empolgado cola adesivo de {name} no carro de {rivalShort}, estacionado na frente da rádio. O dono liga ao vivo exigindo retratação e lavagem completa. A câmera de segurança transforma cola torta em crise reta.',
        [
            { lbl: 'PEDIR DESCULPAS NA RÁDIO', votes: 1, res: 'A civilidade ganha elogio e vinte segundos de respiro.', scandal: -2 },
            { lbl: 'CHAMAR DE ARMADILHA DO RIVAL', votes: -2, res: 'A conspiração nasce instantânea e já vem com seta vermelha.', scandal: 5, vsRival: true },
            { lbl: 'PAGAR LAVAGEM COMPLETA (FUND)', votes: 3, res: 'O carro brilha; sua reputação segue com marca de cola.', fund: -1 },
            { lbl: 'LANÇAR LINHA DE ADESIVOS (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'O erro vira coleção antes que a oposição processe.', scandal: 3 },
        ], { phase: ['mid'], minDay: 11, tags: ['rival'], vsRival: true, npc: 'opponent', runtime: { layer: 'v1' } }),

    ev('ee_live_cozinha', 'LIVE DA PANELA DO COMITÊ',
        'Um assessor abre live para mostrar a cozinha do comitê e esquece que {name} discute um escândalo de {scandal}% ao fundo. Doze mil pessoas assistem à panela, à crise e a um prato de macarrão sem sal. O chat pede receita e renúncia na mesma velocidade.',
        [
            { lbl: 'ENTRAR NO QUADRO COM A PANELA', votes: 3, res: 'A humanização acidental vem com cheiro de alho e risco jurídico.', scandal: 2 },
            { lbl: 'CORTAR A TRANSMISSÃO NO SUSTO', votes: -1, res: 'A curiosidade dobra e o replay ganha zoom no fundo.', scandal: 4 },
            { lbl: 'VENDER A RECEITA DO COMITÊ (FUND)', votes: 2, res: 'O caixa agradece; a dignidade pede guardanapo.', fund: 2 },
            { lbl: 'PROMETER MERENDA UNIVERSAL', votes: 4, res: 'A promessa entra no caderno culinário e na planilha de dívida.', promises: 2, scandal: 5 },
        ], { phase: ['mid'], minDay: 12, tags: ['media'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_bingo_promessa', 'BINGO DE PROMESSAS NO COMÍCIO',
        'Um organizador distribui cartelas de bingo com promessas antigas de {name}, achando que isso anima a base. A plateia grita "BINGO" antes da primeira frase do discurso. A Dataholle chama a dinâmica de auditoria recreativa.',
        [
            { lbl: 'ABRAÇAR O BINGO COMO PARTICIPAÇÃO', votes: 4, res: 'A gamificação política nasce entre aplausos e novas cobranças.', promises: 1, scandal: 4 },
            { lbl: 'PROIBIR CARTELAS NA ENTRADA', votes: -2, res: 'A plateia fica entediada e inventa bingo oral.', scandal: 3 },
            { lbl: 'EXPLICAR PRIORIDADES COM QUADRO (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 2, res: 'Pela primeira vez, alguém vê método no palanque.' },
            { lbl: 'DAR METRÔ FANTASMA COMO PRÊMIO', requiresFlag: 'metro_fantasma', hidden: true, votes: -3, res: 'O engenheiro reconhece o mapa e desmaia de novo, agora sentado.', scandal: 8 },
        ], { phase: ['mid'], minDay: 13, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ee_dataholle_manipula', 'DATAHOLLE MANIPULA ENQUETE?',
        'A hashtag #DataholleContra{name} sobe com um print de enquete virada em tempo recorde. De manhã você tinha 38%; depois do almoço, o gráfico parece ter escorregado no piso molhado. A redação jura que é amostra, não maldição.',
        [
            { lbl: 'EXIGIR AUDITORIA DA AMOSTRA', votes: 2, res: 'O pedido de transparência força a Dataholle a mostrar a cozinha estatística.', scandal: -2 },
            { lbl: 'ACUSAR O RIVAL DE EMPURRAR O GRÁFICO (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 1, res: 'A guerra de narrativas ganha eixo, setas e indignação.', scandal: 6, vsRival: true },
            { lbl: 'PUBLICAR ENQUETE PARALELA', votes: 3, res: 'Duas verdades coexistem, ambas com fonte pequena.', scandal: 5 },
            { lbl: 'IGNORAR O PRINT VIRAL', votes: -3, res: 'O algoritmo interpreta silêncio como confissão estatística.', opponentGain: { op_media: 3 } },
        ], { phase: ['mid'], minDay: 14, tags: ['media'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_parente_cargo', 'PRIMO COTADO PARA AGÊNCIA PREMIUM',
        'Uma jornalista pergunta se o primo de {name} vai chefiar a "agência de inovação" com salário de general e mesa de vidro. O primo já atualizou o LinkedIn com "em transição". O comitê descobre que família também tem release.',
        [
            { lbl: 'NEGAR A INDICAÇÃO DO PRIMO', votes: 1, res: 'A família se irrita no grupo, mas o escândalo perde oxigênio.', scandal: -3 },
            { lbl: 'CONFIRMAR COM TRANSPARÊNCIA DOLORIDA', votes: -2, res: 'A honestidade sai cara e ainda cheira a sobrenome.', scandal: 8 },
            { lbl: 'DIZER QUE ELE SERIA VOLUNTÁRIO', votes: 2, res: 'A meia-verdade clássica passa raspando pela entrevista.', scandal: 5 },
            { lbl: 'CULPAR UM FORMULÁRIO DO ESTAGIÁRIO', votes: -3, res: 'O estagiário perde a paciência e ganha fãs de novo.', scandal: 6 },
        ], { phase: ['mid', 'late'], minDay: 15, tags: ['scandal'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_onibus_sem_motor', 'ÔNIBUS ADESIVADO NÃO LIGA',
        'O ônibus decorado para o comício engasga três vezes e morre diante da militância. O mecânico olha o painel e sentencia: "faltou verba e combustível". O caixa marca {fund}, número que ninguém quer ler em voz alta.',
        [
            { lbl: 'EMPURRAR ÔNIBUS COM A BASE (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'O esforço coletivo viraliza com suor, jingle e buzina fraca.', scandal: 2 },
            { lbl: 'CANCELAR O COMÍCIO DA NOITE', votes: -2, res: 'A base fica frustrada e o rival oferece carona simbólica.' },
            { lbl: 'ALUGAR UMA VAN DISCRETA (FUND)', votes: 3, res: 'Menos épico, mais eficiente e sem fumaça no enquadramento.', fund: -2 },
            { lbl: 'PROMETER FROTA ELÉTRICA', votes: 5, res: 'A promessa entra no ar antes de o diesel sair do tanque.', promises: 2, scandal: 4 },
        ], { phase: ['mid'], minDay: 16, tags: ['economy'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ee_fake_apology_trend', 'TREND DA DESCULPA FAJUTA',
        'Uma influencer pede que {name} faça uma "fake apology" de quinze segundos, com lágrima ensaiada e culpa genérica. O áudio já vem com violino e filtro de arrependimento. A equipe discute se ironia ainda conta como pedido de desculpas.',
        [
            { lbl: 'GRAVAR A DESCULPA FAJUTA', votes: 3, res: 'O trending vem garantido e a sinceridade sai em parcelas.', setFlag: 'fake_apology', scandal: 6 },
            { lbl: 'RECUSAR A BRINCADEIRA', votes: 1, res: 'A integridade preservada fica discreta, mas inteira.' },
            { lbl: 'PROCESSAR A INFLUENCER', votes: -1, res: 'O buzz negativo custa dinheiro e ainda entrega alcance.', fund: -1 },
            { lbl: 'PEDIR DESCULPAS DE VERDADE (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: 2, res: 'O gesto raro causa silêncio respeitoso no chat.', scandal: -4 },
        ], { phase: ['mid'], minDay: 17, tags: ['media'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_comite_whatsapp_vazado', 'PRINT DO COMITÊ REAL VAZA',
        'Um print do grupo "COMITÊ REAL" vaza com a mensagem "vamos prometer tudo e explicar depois". O autor é você, às 3h, com figurinha de foguete moralmente duvidosa. A Dataholle coloca a captura em tela cheia e chama três especialistas em madrugada.',
        [
            { lbl: 'DIZER QUE ERA IRONIA INTERNA', votes: -2, res: 'Poucos acreditam; muitos ampliam o print.', scandal: 8 },
            { lbl: 'ASSUMIR E REESCREVER A ESTRATÉGIA', votes: 1, res: 'A crise fica contida, mas o grupo perde o nome bonito.', scandal: -2 },
            { lbl: 'CULPAR HACKERS DE MADRUGADA', votes: -3, res: 'A perícia é pedida antes de qualquer pessoa acreditar.', scandal: 10 },
            { lbl: 'PROMETER GOVERNO SEM GRUPO SECRETO', votes: 2, res: 'A promessa impossível entra no mesmo grupo, por engano.', promises: 1 },
        ], { phase: ['mid', 'late'], minDay: 18, tags: ['scandal'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_debate_meme_cut', 'PISCADA VIRA PROVA POPULAR',
        'Um corte de oito segundos mostra {name} piscando durante pergunta sobre saúde, com legenda "piscou = mentiu". O vídeo ignora a alergia, o ar-condicionado e a resposta completa. Em uma hora, a piscada tem análise quadro a quadro.',
        [
            { lbl: 'EXPLICAR O OLHO SECO', votes: 1, res: 'O fact-check ajuda parcialmente, embora ninguém leia colírio.', scandal: -1 },
            { lbl: 'LANÇAR MEME DA PISCADA', votes: 4, res: 'Você domina a narrativa por um dia e perde a privacidade ocular.', scandal: 2 },
            { lbl: 'PROCESSAR A EDIÇÃO (FUND)', votes: 0, res: 'Advogados ficam ocupados e a timeline segue piscando.', fund: -2 },
            { lbl: 'IGNORAR O CORTE', votes: -3, res: 'O vídeo ganha vida própria e aluga espaço na mídia.', opponentGain: { op_media: 2 } },
        ], { phase: ['mid', 'late'], minDay: 19, tags: ['debate_lore'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_aliado_traidor_hint', 'ALIADO VOLTA COM CAFÉ DEMAIS',
        'Um assessor de confiança desaparece duas horas antes da entrevista mais importante da semana. Ele volta com café para todo mundo, sorriso nervoso e nenhuma explicação sobre a pasta que não está mais na mesa. O silêncio dele faz mais barulho que o vazamento.',
        [
            { lbl: 'CONFRONTAR LONGE DAS CÂMERAS', votes: 2, res: 'A tensão interna vira segredo oficial e semente de traição.', setFlag: 'aliado_traidor' },
            { lbl: 'DEMITIR AO VIVO NA ENTREVISTA', votes: -1, res: 'O caos midiático engole a pauta original.', scandal: 8 },
            { lbl: 'FINGIR QUE NÃO PERCEBEU', votes: -2, res: 'O vazamento aparece depois com carimbo e trilha dramática.', scandal: 6 },
            { lbl: 'PROMOVER PARA SEGURANÇA (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 1, res: 'A ironia fica registrada e a sala aprende a trancar gavetas.', scandal: 4 },
        ], { phase: ['mid', 'late'], minDay: 20, tags: ['crisis'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_enquete_bolinha', 'BOLINHA LIDERA ENQUETE ONLINE',
        'Uma enquete não oficial coloca Bolinha com 34% e {name} com 28%, margem que nenhum assessor sabe explicar sem latir. O cão não comenta, mas aparece olhando para a câmera com superioridade institucional. A internet chama de virada de focinho.',
        [
            { lbl: 'ABRAÇAR BOLINHA NA DISPUTA', votes: 3, res: 'Pets, memes e tutores entram a bordo sem pedir cargo.', setFlag: 'bolinha_meme' },
            { lbl: 'QUESTIONAR A AMOSTRA CANINA', votes: 1, res: 'A resposta é técnica, entediante e levemente alérgica.' },
            { lbl: 'ATACAR O CÃO LÍDER', votes: -5, res: 'Você declara guerra contra a internet e perde por fofura.', scandal: 15 },
            { lbl: 'PROMETER MINISTÉRIO PET', votes: 4, res: 'O nepotismo canino ganha coleira oficial e orçamento imaginário.', promises: 1, scandal: 6 },
        ], { phase: ['mid'], minDay: 11, tags: ['culture'], opponentId: 'op_spoiler', npc: 'rival', runtime: { layer: 'v1' } }),

    ev('ee_carteira_assinada', 'CARTEIRA ASSINADA EM 30 DIAS',
        'O sindicato cobra a promessa feita ontem: "carteira assinada universal em 30 dias", frase que parecia menor quando saiu no palanque. Você já tem {promisesLabel} em aberto{promiseArcsSuffix}. Na mesa, o panfleto sindical vem com calculadora grampeada.',
        [
            { lbl: 'DOBRAR A META EM PÚBLICO', votes: 4, res: 'A euforia é temporária; a dívida trabalhista, não.', promises: 2, scandal: 5 },
            { lbl: 'NEGOCIAR PRAZO COM O SINDICATO', votes: 1, res: 'O realismo chega frio, mas evita combustão imediata.', promisesDebt: true },
            { lbl: 'DISTRIBUIR PANFLETO EXPLICATIVO', votes: 2, res: 'O papel reciclado tenta parecer plano de governo.', fund: -1 },
            { lbl: 'CULPAR O CONGRESSO PREVENTIVAMENTE', votes: 0, res: 'O clássico nacional toca e todo mundo sabe o refrão.' },
        ], { phase: ['mid', 'late'], minDay: 21, tags: ['promise'], npc: 'crowd', runtime: { layer: 'v1' } }),

    ev('ee_gabinete_tiktok', 'GABINETE SHADOW DE INFLUENCERS',
        'Um assessor propõe um "gabinete shadow" só de influencers para responder críticas 24 horas por dia. O orçamento consome metade do caixa e três quartos da paciência do jurídico. A apresentação tem transição animada e nenhuma vírgula sobre governabilidade.',
        [
            { lbl: 'APROVAR O GABINETE DIGITAL (FUND)', votes: 4, res: 'A campanha fica trending por 48h e investigável por mais tempo.', fund: -3, scandal: 6 },
            { lbl: 'RECUSAR A NOVELA VERTICAL', votes: 1, res: 'A seriedade é questionada, mas o jurídico respira.' },
            { lbl: 'CONTRATAR SÓ TRÊS NOMES', votes: 3, res: 'O meio-termo ainda é caro, porém cabe na planilha.', fund: -1, scandal: 3 },
            { lbl: 'NOMEAR BOLINHA PORTA-VOZ', requiresFlag: 'bolinha_meme', hidden: true, votes: 5, res: 'O latido vira comunicação oficial e confunde a imprensa.', scandal: 8 },
        ], { phase: ['mid', 'late'], minDay: 22, tags: ['media'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_debate_gaffe_start', 'GAFFE DIPLOMÁTICA NO ESTÚDIO',
        'Em entrevista, {name} promete "levar nosso estado para a ONU" com a segurança de quem não viu a aula de geografia constitucional. O teleprompter congela, talvez por instinto de autopreservação. O assessor jurídico fecha os olhos devagar.',
        [
            { lbl: 'CORRIGIR ANTES DO INTERVALO', votes: 1, res: 'O erro humano fica registrado, mas sem passaporte diplomático.' },
            { lbl: 'DOBRAR A GAFFE COM ORGULHO', votes: -3, res: 'O meme internacional nasce sem visto e com legenda automática.', scandal: 10, setFlag: 'debate_gaffe' },
            { lbl: 'CULPAR O TELEPROMPTER', votes: -1, res: 'O equipamento vira bode expiatório com tomada aparente.', scandal: 4 },
            { lbl: 'RIR E SEGUIR (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 3, res: 'O carisma salva quase tudo, menos a geografia.', scandal: 5 },
        ], { phase: ['mid'], minDay: 14, tags: ['debate_lore'], npc: 'journalist', runtime: { layer: 'v1' } }),

    ev('ee_late_cobranca_pix', 'ACAMPAMENTO DO CADÊ O PIX',
        'Um grupo de eleitores monta acampamento com banner "CADÊ O PIX DE {name}?" e extensão para carregar celular. O caixa marca {fund}, número que não combina com universalidade. A Dataholle faz link ao vivo entre barracas, pastel e expectativa frustrada.',
        [
            { lbl: 'FAZER PIX SIMBÓLICO DE R$1 (FUND)', votes: 3, res: 'O gesto heroico custa pouco e vira comprovante gigante.', fund: -1, scandal: 3 },
            { lbl: 'DAR UMA NOVA DATA OFICIAL', votes: 2, res: 'A data entra no banner, no calendário e no próximo problema.', promises: 1, setFlag: 'promessa_pix' },
            { lbl: 'MANDAR PASTEL PARA A FILA', votes: 4, res: 'A fila dispersa com gordura, gratidão e recibo informal.', fund: -2 },
            { lbl: 'CHAMAR A POLÍCIA PARA O ACAMPAMENTO', votes: -4, res: 'A imagem de repressão chega antes da viatura estacionar.', scandal: 12 },
        ], { phase: ['late'], minDay: 23, tags: ['promise', 'economy'], npc: 'crowd', runtime: { layer: 'v1' } }),
];
