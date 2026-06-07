import { ev } from './helpers.js';

export const LATE_B_EVENTS = [
    ev('lb_retrospectiva_promessas', 'RETROSPECTIVA DAS PROMESSAS',
        'Canal faz maratona de 6 horas comparando suas promessas com a realidade. Gráfico cai como elevador.',
        [
            { lbl: 'NOVA PROMESSA AINDA MAIOR', votes: 2, res: 'Problema adiado com confiança.', promises: 2, scandal: 8 },
            { lbl: 'PLANO DE 47 PÁGINAS (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 3, res: 'Ninguém leu, mas respeitaram o esforço.' },
            { lbl: 'CULPAR CICLO LUNAR', votes: -4, res: 'Astrônomos indignados.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 21, tags: ['promise'], npc: 'journalist', difficulty: 'hard' }),

    ev('lb_auditoria_caixa', 'AUDITORIA RELÂMPAGO',
        'Tribunal de Contas pede explicação sobre três gastos rotulados como "miscelânea estratégica".',
        [
            { lbl: 'ENTREGAR PLANILHAS', votes: -2, res: 'Transparência dolorosa.', scandal: -6, fund: -2, requiresFundGte: 2, hidden: true },
            { lbl: 'AGENDAR AUDIÊNCIA PÚBLICA', votes: -1, res: 'Ganhou tempo com seriedade.', scandal: -2 },
            { lbl: 'DIZER QUE É PERSEGUIÇÃO (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 1, res: 'Base acreditou. Auditores não.', scandal: 8 },
            { lbl: 'CONTRATAR AUDITOR PARALELO', votes: -3, res: 'Dois relatórios, zero clareza.', fund: -3, opponentGain: { op_establishment: 2 }, requiresFundGte: 3, hidden: true },
        ], { phase: ['late'], minDay: 21, tags: ['scandal'], npc: 'journalist' }),

    ev('lb_factcheck_viral', 'FACT-CHECK EM TEMPO REAL',
        'Agência checa cada frase do seu comício ao vivo. Placar: 2 verdades, 11 meias-verdades e 1 receita de bolo.',
        [
            { lbl: 'CORRIGIR AO VIVO (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: 2, res: 'Raro e respeitado.', scandal: -5 },
            { lbl: 'ATACAR FACT-CHECKERS (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 1, res: 'Guerra declarada à matemática.', scandal: 10, opponentGain: { op_media: 3 } },
            { lbl: 'DESLIGAR TRANSMISSÃO', votes: -5, res: 'Prints eternos.', opponentGain: { op_populist: 2, op_media: 1 } },
        ], { phase: ['late'], minDay: 22, tags: ['media'], npc: 'journalist' }),

    ev('lb_aliado_coletiva_surpresa', 'COLETIVA DO EX-ALIADO',
        'Ex-aliado regional abre coletiva: "Nunca confiei naquele plano de Wi-Fi nas capivaras."',
        [
            { lbl: 'OFERECER VICE NA CHAPA (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 2, res: 'Lealdade renegociada.', fund: -2, scandal: 10 },
            { lbl: 'Vazar ÁUDIOS (AMB > 4)', req: { s: 'AMBICAO', v: 4 }, votes: 3, res: 'Guerra suja total.', scandal: 18, vsRival: true },
            { lbl: 'ASSUMIR PERDA', votes: -4, res: 'Dignidade intacta, mapa quebrado.', opponentGain: { op_establishment: 3 } },
        ], { phase: ['late'], minDay: 21, tags: ['rival'], npc: 'rival', vsRival: true }),

    ev('lb_pesquisa_colapso', 'PESQUISA MOSTRA COLAPSO',
        'Dataholle publica queda de 8 pontos em 72 horas. Comitê discute se os números são reais ou sabotagem.',
        [
            { lbl: 'QUESTIONAR METODOLOGIA (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 0, res: 'Suspeita sem prova.', scandal: 5 },
            { lbl: 'MUDAR ESTRATÉGIA TOTAL', votes: 1, res: 'Caos organizado.', fund: -2 },
            { lbl: 'ENTRAR EM PÂNICO PÚBLICO', votes: -6, res: 'Base também entrou.', opponentGain: { op_populist: 3, op_media: 2 } },
        ], { phase: ['late'], minDay: 23, tags: ['campaign'], npc: 'crowd' }),

    ev('lb_vazamento_whatsapp_2', 'VAZAMENTO — CAPÍTULO FINAL',
        'Novo vazamento mostra você chamando eleitor de "excelente amostra estatística". Contexto ausente.',
        [
            { lbl: 'EXPLICAR IRONIA (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 2, res: 'Metade acreditou na ironia.' },
            { lbl: 'DEMITIR QUEM VAZOU', votes: -2, res: 'Culpa deslocada, problema permanece.', scandal: 8 },
            { lbl: 'SILÊNCIO TOTAL', votes: -5, res: 'Hashtag #AmostraEstatística trendou.', opponentGain: { op_media: 3 } },
        ], { phase: ['late'], minDay: 21, tags: ['scandal'], npc: 'journalist' }),

    ev('lb_debate_sem_microfone', 'DEBATE — SEU MICROFONE MORTO',
        'No debate decisivo seu microfone falha por 12 minutos. Rival responde sozinho sobre economia, saúde e futebol.',
        [],
        { phase: ['late'], minDay: 24, tags: ['debate'], npc: 'rival', vsRival: true, debate: { themeId: 'nacional_economy' } }),

    ev('lb_influencer_desercao', 'INFLUENCER DESERTA',
        'Influencer de 4 milhões que te apoiava posta vídeo de 40 minutos explicando por que "não dá mais".',
        [
            { lbl: 'CONTRATAR OUTRO MAIOR (FUND)', votes: 2, res: 'Substituto caro e desconhecido.', fund: -4 },
            { lbl: 'PROCESSAR POR QUEBRA DE CONTRATO (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: -1, res: 'Advogados ganharam. Internet riu.', scandal: 8 },
            { lbl: 'RESPONDER COM MEME', votes: -3, res: 'Timing péssimo.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 22, tags: ['media'], npc: 'crowd' }),

    ev('lb_greve_motoristas', 'GREVE DOS MOTORISTAS DE SOM',
        'Carro de som para no meio da avenida. Multidão ouve três minutos de estática e um jingle do rival por engano.',
        [
            { lbl: 'DISCURSO SEM SOM (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 2, res: 'Mímica política heroica.' },
            { lbl: 'PAGAR MULTA E SEGUIR', votes: 1, res: 'Volta ruidosa.', fund: -2 },
            { lbl: 'CANCELAR COMÍCIO', votes: -4, res: 'Rival apareceu em estúdio seco.', opponentGain: { op_populist: 2 } },
        ], { phase: ['late'], minDay: 21, tags: ['campaign'], npc: 'crowd' }),

    ev('lb_cpi_whatsapp', 'CPI DO WHATSAPP',
        'Comissão convoca você para explicar grupo "ESTRATÉGIA SERÍSSIMA 2.0". Transmissão em quatro telas.',
        [
            { lbl: 'COMPARECER COM ADVOGADOS', votes: -3, res: 'Horas de silêncio estratégico.', scandal: -5 },
            { lbl: 'NÃO COMPARECER', votes: -6, res: 'Manchete: "FUGIU DO POVO".', scandal: 15, opponentGain: { op_establishment: 3 } },
            { lbl: 'TRANSFORMAR EM STAND-UP (CAR > 4)', req: { s: 'CARISMA', v: 4 }, votes: 3, res: 'Comissão confusa, audiência alta.' },
        ], { phase: ['late'], minDay: 23, tags: ['scandal'], npc: 'journalist' }),

    ev('lb_boato_imposto_sorvete', 'BOATO DO IMPOSTO DO SORVETE',
        'Fake news diz que você taxará sorvete de flocos. Sorveterias ameaçam fechar portas no domingo.',
        [
            { lbl: 'JURAR AMOR AO SORVETE', votes: 3, res: 'Paz com a sobremesa.' },
            { lbl: 'EXPLICAR QUE É MONTAGEM', votes: 1, res: 'Metade ainda desconfia.' },
            { lbl: 'IGNORAR', votes: -5, res: 'Greve de casquinha.', opponentGain: { op_populist: 3 } },
        ], { phase: ['late'], minDay: 21, tags: ['culture'], npc: 'crowd' }),

    ev('lb_ultima_pesquisa_interna', 'PESQUISA INTERNA VAZOU DE VERDADE',
        'Desta vez a pesquisa interna é real: você está em terceiro. Assessor postou print por engano.',
        [
            { lbl: 'DEMITIR E REORGANIZAR', votes: -2, res: 'Caos no comitê.', fund: -1 },
            { lbl: 'MOTIVAR EQUIPE (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 2, res: 'Recomeço emocional.' },
            { lbl: 'NEGAR AUTENTICIDADE', votes: -4, res: 'Números confirmados por terceiros.', opponentGain: { op_media: 2, op_establishment: 1 } },
        ], { phase: ['late'], minDay: 25, tags: ['campaign'], npc: 'journalist' }),

    ev('lb_live_cai', 'LIVE CAI NO MEIO DO ANÚNCIO',
        'Anúncio de plano econômico trava quando você digita senha do Wi-Fi ao vivo. Senha: "admin123".',
        [
            { lbl: 'REINICIAR E CONTINUAR (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 2, res: 'Plano entregue com vergonha.' },
            { lbl: 'RIR DO ERRO (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 1, res: 'Humanizou. Especialistas horrorizados.' },
            { lbl: 'CULPAR PLATAFORMA', votes: -4, res: 'Tech Twitter destruiu você.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 22, tags: ['media'], npc: 'journalist' }),

    ev('lb_endosso_reverso', 'ENDOSSO REVERSO',
        'Artista que te apoiou semana passada grava vídeo neutro dizendo "preciso pensar melhor".',
        [
            { lbl: 'OFERECER SHOW GRATUITO (FUND)', votes: 2, res: 'Artista silenciou. Caixa sangrou.', fund: -3 },
            { lbl: 'ATACAR ARTISTA (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: -2, res: 'Fandom declarou guerra.', scandal: 10 },
            { lbl: 'ACEITAR E SEGUIR', votes: -3, res: 'Perda simbólica, dano real.', opponentGain: { op_media: 2 } },
        ], { phase: ['late'], minDay: 21, tags: ['media'], npc: 'crowd' }),

    ev('lb_comite_fractura', 'COMITÊ RACHADO',
        'Metade do comitê quer ataque total; metade quer retiro tático. Reunião vazou em tempo real.',
        [
            { lbl: 'ATAQUE TOTAL (AMB > 4)', req: { s: 'AMBICAO', v: 4 }, votes: 2, res: 'Tom feroz.', scandal: 8, vsRival: true },
            { lbl: 'RETIRO TÁTICO (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 1, res: 'Menos visível, mais seguro.' },
            { lbl: 'DEMITIR METADE', votes: -5, res: 'Experientes foram para o rival.', opponentGain: { op_establishment: 3, op_populist: 2 } },
        ], { phase: ['late'], minDay: 26, tags: ['campaign'], npc: 'crowd' }),

    ev('lb_manifestacao_contra', 'MANIFESTAÇÃO CONTRA',
        'Grupo organiza protesto pacífico com cartazes reescrevendo suas promessas como piadas.',
        [
            { lbl: 'IR ENCONTRAR MANIFESTANTES (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: 2, res: 'Diálogo raro e elogiado.' },
            { lbl: 'MANDAR EQUIPE GRAVAR MEMES', votes: -2, res: 'Tom desrespeitoso viralizou.', scandal: 8 },
            { lbl: 'IGNORAR', votes: -4, res: 'Protesto cresceu.', opponentGain: { op_populist: 2 } },
        ], { phase: ['late'], minDay: 23, tags: ['culture'], npc: 'crowd' }),

    ev('lb_documentario_imprensa', 'DOCUMENTÁRIO DA IMPRENSA',
        'Série documental de cinco episódios sobre sua campanha estreia antes da eleição. Você não viu o corte final.',
        [
            { lbl: 'ASSISTIR COM POPCORNA (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 2, res: 'Autoironia salvou o primeiro episódio.' },
            { lbl: 'TENTAR INJUNCTION (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: -3, res: 'Censura falhou. Curiosidade triplicou.', scandal: 12 },
            { lbl: 'NÃO COMENTAR', votes: -4, res: 'Episódio 3 destruiu a semana.', opponentGain: { op_media: 3 } },
        ], { phase: ['late'], minDay: 24, tags: ['media'], npc: 'journalist' }),

    ev('lb_divida_fundraising', 'FUNDRAISING EM CRISE',
        'Dois doadores pedem reembolso após escândalo. Caixa não fecha a semana sem milagre ou empréstimo.',
        [
            { lbl: 'EMPRÉSTIMO BANCÁRIO', votes: 1, res: 'Campanha salva, dívida eterna.', fund: 4, scandal: 10 },
            { lbl: 'CAMPANHA DE PIX EMERGENCIAL', votes: 0, res: 'Base respondeu pouco.', fund: 1 },
            { lbl: 'CORTAR COMÍCIOS', votes: -4, res: 'Rivais preencheram ruas.', opponentGain: { op_establishment: 2, op_populist: 2 } },
        ], { phase: ['late'], minDay: 25, tags: ['economy'], npc: 'crowd' }),

    ev('lb_terraplana_ataca', 'GRUPO TERRAPLANISTA TE ATACA',
        'Líder terraplanista diz que suas propostas de infraestrutura "ignoram a borda do prato". 2 milhões de views.',
        [
            { lbl: 'EXPLICAR CIÊNCIA (INT > 4)', req: { s: 'INTELIGENCIA', v: 4 }, votes: 2, res: 'Aula inesperada. Metade zombou.' },
            { lbl: 'DEBATER (NÃO FAÇA)', votes: -5, res: 'Você virou meme cósmico.', opponentGain: { op_spoiler: 3, op_media: 2 } },
            { lbl: 'BLOQUEAR E SEGUIR', votes: -2, res: 'Clipe circulou mesmo assim.' },
        ], { phase: ['late'], minDay: 21, tags: ['media'], npc: 'journalist' }),

    ev('lb_apoiador_famoso_preso', 'APOIADOR FAMOSO ENVOLVIDO',
        'Celebridade que gravou spot para você aparece em investigação policial. Jornais ligam os fatos com setas vermelhas.',
        [
            { lbl: 'CONDENAR PUBLICAMENTE', votes: 1, res: 'Distanciamento necessário.', scandal: -5 },
            { lbl: 'DIZER QUE É PERSEGUIÇÃO (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: -2, res: 'Associação persistiu.', scandal: 12 },
            { lbl: 'TIRAR SPOT DO AR', votes: -4, res: 'Internet preservou tudo.', opponentGain: { op_media: 3 } },
        ], { phase: ['late'], minDay: 22, tags: ['scandal'], npc: 'journalist' }),

    ev('lb_robo_likes', 'ACUSAÇÃO DE ROBÔS DE LIKES',
        'Reportagem mostra pico suspeito de seguidores às 3h da manhã. Gráfico parece batida cardíaca de caffeína.',
        [
            { lbl: 'ABRIR AUDITORIA DIGITAL', votes: -1, res: 'Transparência parcial.', scandal: -3 },
            { lbl: 'CULPAR AGÊNCIA TERCEIRIZADA', votes: -3, res: 'Agência entregou e-mails incriminados.', scandal: 10, opponentGain: { op_media: 2 } },
            { lbl: 'NEGAR TUDO', votes: -5, res: 'Especialistas confirmaram bots.', opponentGain: { op_establishment: 2 } },
        ], { phase: ['late'], minDay: 23, tags: ['media'], npc: 'journalist' }),

    ev('lb_ultimo_comicio_chuva', 'COMÍCIO SOB TEMPESTADE',
        'Temporal destrói palco montado há dois dias. Público de 8 mil espera decisão sob raio e esperança.',
        [
            { lbl: 'DISCURSO NA CHUVA (CAR > 4)', req: { s: 'CARISMA', v: 4 }, votes: 4, res: 'Imagem épica e molhada.' },
            { lbl: 'TRANSFERIR PARA GINÁSIO', votes: 1, res: 'Metade não coube.', fund: -2 },
            { lbl: 'CANCELAR', votes: -6, res: 'Rival fez live seca e longa.', opponentGain: { op_populist: 3, op_establishment: 2 } },
        ], { phase: ['late'], minDay: 27, tags: ['campaign'], npc: 'crowd' }),

    ev('lb_pesquisa_exit_poll', 'EXIT POLL ANTECIPADO VAZADO',
        'Suposto exit poll antecipado circula no WhatsApp. Mostra você fora do segundo turno.',
        [
            { lbl: 'DESMENTIR COM DADOS (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 1, res: 'Calma parcial restaurada.' },
            { lbl: 'COMPARTILHAR SEM CONFIRMAR', votes: -4, res: 'Pânico autoinfligido.', scandal: 8, opponentGain: { op_media: 2 } },
            { lbl: 'MOTIVAR MILITÂNCIA', votes: 0, res: 'Base oscilou entre fé e desespero.' },
        ], { phase: ['late'], minDay: 28, tags: ['campaign'], npc: 'journalist' }),

    ev('lb_assessor_delacao', 'ASSESSOR AMEAÇA DELAÇÃO',
        'Ex-assessor demitido diz à imprensa que "sabe onde estão os e-mails". Você não sabe se ele sabe.',
        [
            { lbl: 'NEGOCIAR ACORDO (MAN > 4)', req: { s: 'MANIPULACAO', v: 4 }, votes: 1, res: 'Silêncio caro.', fund: -3, scandal: 5 },
            { lbl: 'PROCESSAR POR CALÚNIA (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: -2, res: 'Processo virou manchete.', scandal: 10 },
            { lbl: 'ASSUMIR RISCO', votes: -5, res: 'Suspense destruiu a agenda.', opponentGain: { op_establishment: 3, op_media: 2 } },
        ], { phase: ['late'], minDay: 26, tags: ['scandal'], npc: 'journalist' }),

    ev('lb_debate_meme_only', 'DEBATE VIRA SÓ MEMES',
        'Recorte do debate mostra você piscando em loop. Hashtag #PiscadaPresidencial domina por 48 horas.',
        [
            { lbl: 'ABRAÇAR O MEME (CAR > 4)', req: { s: 'CARISMA', v: 4 }, votes: 3, res: 'Virou merchandising.' },
            { lbl: 'EXPLICAR ALERGIA', votes: -2, res: 'Poucos compraram.' },
            { lbl: 'EXIGIR RETRAÇÃO', votes: -5, res: 'Mais memes surgiram.', opponentGain: { op_media: 3, op_spoiler: 1 } },
        ], { phase: ['late'], minDay: 24, tags: ['media'], npc: 'journalist' }),

    ev('lb_coalizao_desmorona', 'COALIZÃO DESMORONA',
        'Três partidos menores retiram apoio simultaneamente. Coletiva conjunta dura sete minutos de acusações.',
        [
            { lbl: 'REFORMULAR CHAPA (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 2, res: 'Nova aliança frágil.', scandal: 6 },
            { lbl: 'ATACAR DESERTORES (AMB > 4)', req: { s: 'AMBICAO', v: 4 }, votes: 1, res: 'Tom vingativo.', scandal: 10, vsRival: true },
            { lbl: 'SEGUIR SOZINHO', votes: -4, res: 'Isolamento midiático.', opponentGain: { op_establishment: 3, op_populist: 2 } },
        ], { phase: ['late'], minDay: 25, tags: ['rival'], npc: 'rival', vsRival: true }),

    ev('lb_ultimas_48h', 'AS ÚLTIMAS 48 HORAS',
        'Comitê pergunta: atacar, rezar ou postar? Relógio não para. Nem a imprensa.',
        [
            { lbl: 'BLITZ DE ATAQUES (AMB > 4)', req: { s: 'AMBICAO', v: 4 }, votes: 2, res: 'Tudo ou nada.', scandal: 8, vsRival: true },
            { lbl: 'MENSAGEM POSITIVA (HON > 3)', req: { s: 'HONESTIDADE', v: 3 }, votes: 2, res: 'Tom presidencial tardio.' },
            { lbl: 'SUMIR DAS REDES', votes: -5, res: 'Rivais ocuparam cada pixel.', opponentGain: { op_establishment: 2, op_populist: 2, op_media: 2 } },
        ], { phase: ['late'], minDay: 28, tags: ['campaign'], npc: 'crowd' }),

    ev('lb_sobrinho_candidato', 'SOBRINHO ANUNCIA PRÉ-CANDIDATURA',
        'Sobrinho posta vídeo dizendo que "aprendeu política em casa" e lança pré-candidatura a vereador usando sua foto.',
        [
            { lbl: 'APOIAR FAMÍLIA', votes: 1, res: 'Nepotismo em 4K.', scandal: 8 },
            { lbl: 'PEDIR PARA TIRAR DO AR (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: -2, res: 'Drama familiar nacional.' },
            { lbl: 'NEGAR PARENTESCO', votes: -5, res: 'Álbum de fotos provou o contrário.', opponentGain: { op_media: 3 } },
        ], { phase: ['late'], minDay: 21, tags: ['scandal'], npc: 'crowd' }),
];
