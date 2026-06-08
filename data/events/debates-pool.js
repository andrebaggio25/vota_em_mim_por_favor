import { ev } from './helpers.js';

/** Eventos de campanha que disparam o minigame de debate (3 rodadas). */
export const DEBATES_POOL_EVENTS = [
    ev('dp_tv_aberta', 'DEBATE NA TV ABERTA',
        'Emissora convoca debate surpresa. Tema: saúde. Você chega com crachá errado.',
        [],
        { phase: ['mid', 'late'], minDay: 9, tags: ['debate'], npc: 'opponent', vsRival: true, debate: { themeId: 'health_default' } }),

    ev('dp_radio_ao_vivo', 'DEBATE NO RÁDIO',
        'Só áudio: ouvintes ligam reclamando. Tema segurança. Rival tem voz de locutor.',
        [],
        { phase: ['mid', 'late'], minDay: 12, tags: ['debate'], npc: 'opponent', vsRival: true, debate: { themeId: 'security_default', opponentId: 'op_populist' } }),

    ev('dp_universidade', 'DEBATE NA UNIVERSIDADE',
        'Estudantes exigem respostas sobre ensino e MEC. Cartola preparou 40 slides.',
        [],
        { phase: ['mid'], minDay: 11, tags: ['debate'], debate: { themeId: 'education_collapse', opponentId: 'op_establishment' } }),

    ev('dp_igreja_neutra', 'DEBATE "NEUTRO" NA IGREJA',
        'Organizadores juram neutralidade. Tema saneamento. Microfone pega sussurro seu.',
        [],
        { phase: ['early', 'mid'], minDay: 8, tags: ['debate'], debate: { themeId: 'regional_sanitation' } }),

    ev('dp_podcast_debate', 'PODCAST VIRou DEBATE',
        'Host diz que não é debate, mas faz perguntas de debate por 90 minutos.',
        [],
        { phase: ['mid', 'late'], minDay: 14, tags: ['debate'], npc: 'opponent', debate: { themeId: 'health_default', opponentId: 'op_media' } }),

    ev('dp_sindicato_painel', 'PAINEL SINDICAL',
        'Três candidatos, um microfone. Servidores em greve na plateia.',
        [],
        { phase: ['mid', 'late'], minDay: 13, tags: ['debate'], vsRival: true, debate: { themeId: 'strike_public' } }),

    ev('dp_bolinha_presente', 'BOLINHA NO AUDITÓRIO',
        'Cão candidato late durante seu tempo de fala. Plateia vota no cachorro em enquete online.',
        [],
        { phase: ['mid'], minDay: 10, tags: ['debate'], debate: { themeId: 'regional_sanitation', opponentId: 'op_spoiler' } }),

    ev('dp_factcheck_armado', 'DEBATE COM FACT-CHECK ARMADO',
        'Cada frase vira card na tela. Tema segurança.',
        [],
        { phase: ['late'], minDay: 22, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'security_default' } }),

    ev('dp_dupla_favoritos', 'DOIS FAVORITOS VS VOCÊ',
        'Cartola e Brito alternam ataques. Moderador pede resposta em 15 segundos.',
        [],
        { phase: ['late'], minDay: 24, tags: ['debate'], vsRival: true, debate: { themeId: 'nacional_economy' } }),

    ev('dp_interior_quick', 'DEBATE RELÂMPAGO NO INTERIOR',
        'Gerador falha na UPA. Fila na porta vira cenário do debate.',
        [],
        { phase: ['early', 'mid'], minDay: 9, tags: ['debate'], debate: { themeId: 'health_queue', opponentId: 'op_populist' } }),

    ev('dp_tiktok_split', 'DEBATE DIVIDIDO EM TIKTOK',
        'Cada resposta vira 3 cortes. Áudio falso no Zap vira pergunta ao vivo.',
        [],
        { phase: ['mid', 'late'], minDay: 16, tags: ['debate'], debate: { themeId: 'whatsapp_fake', opponentId: 'op_media' } }),

    ev('dp_cpi_simulada', 'CPI SIMULADA AO VIVO',
        'Não é CPI, mas parece. Perguntas sobre segurança e escândalos.',
        [],
        { phase: ['late'], minDay: 23, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'security_default', opponentId: 'op_establishment' } }),

    ev('dp_terceira_via', 'DEBATE "TERCEIRA VIA"',
        'Todos atacam você como se fosse frente. Gráfico de dengue sobe no telão.',
        [],
        { phase: ['mid', 'late'], minDay: 18, tags: ['debate'], debate: { themeId: 'dengue_water' } }),

    ev('dp_final_semana', 'DEBATE DE RÉVEAON POLÍTICO',
        'Véspera de virada de pesquisa. País discute capivara e inflação ao mesmo tempo.',
        [],
        { phase: ['late'], minDay: 26, tags: ['debate'], debate: { themeId: 'capivara_absurdo' } }),

    ev('dp_podium_collapse', 'PODIUM QUASE DESABA',
        'Debate físico vira teste estrutural. Tema saúde, rival se afasta com elegância.',
        [],
        { phase: ['late'], minDay: 27, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'health_default' } }),

    ev('dp_clima_apagao', 'DEBATE — APAGÃO NACIONAL',
        'Tom sério misturado com absurdo: país sem luz, você promete "fase de reflexão".',
        [],
        { phase: ['mid', 'late'], minDay: 14, tags: ['debate'], debate: { themeId: 'climate_energy' } }),

    ev('dp_escola_live', 'DEBATE NA ESCOLA',
        'Alunos perguntam sobre MEC. Professor vira fact-checker voluntário.',
        [],
        { phase: ['early', 'mid'], minDay: 9, tags: ['debate'], debate: { themeId: 'education_collapse' } }),

    ev('dp_cpi_tv', 'CPI NA TV ABERTA',
        'Não é CPI oficial, mas tem gavel de madeira e patrocínio de cerveja.',
        [],
        { phase: ['late'], minDay: 21, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'corruption_hearing', opponentId: 'op_establishment' } }),

    ev('dp_imposto_meme', 'DEBATE — IMPOSTO DO MEME',
        'Jovens exigem explicação sobre taxar GIF. Você trouxe gráfico de pizza.',
        [],
        { phase: ['mid', 'late'], minDay: 15, tags: ['debate'], debate: { themeId: 'tax_meme', opponentId: 'op_media' } }),

    ev('dp_fila_hospital', 'DEBATE NA PORTA DO HOSPITAL',
        'Câmeras filmam fila enquanto você fala de saúde. Tom sério obrigatório.',
        [],
        { phase: ['mid', 'late'], minDay: 17, tags: ['debate'], debate: { themeId: 'health_queue' } }),

    ev('dp_agro_interior', 'DEBATE NO INTERIOR — AGRO',
        'Trator passa atrás do palco. Rival usa chapéu maior que o seu.',
        [],
        { phase: ['mid', 'late'], minDay: 16, tags: ['debate'], debate: { themeId: 'agro_export', opponentId: 'op_populist' } }),

    ev('dp_tiktok_jovem', 'DEBATE TIKTOK — VOTO JOVEM',
        'Comentários voam mais rápido que suas respostas. Moderador perde controle.',
        [],
        { phase: ['mid'], minDay: 12, tags: ['debate'], debate: { themeId: 'youth_vote', opponentId: 'op_media' } }),

    ev('dp_deepfake_tribunal', 'TRIBUNAL DO DEEPFAKE',
        'Juiz fake julga vídeo fake. Você é réu e apresentador.',
        [],
        { phase: ['late'], minDay: 25, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'fake_news_trial' } }),

    ev('dp_camara_municipal', 'DEBATE NA CÂMARA MUNICIPAL',
        'Microfone de 1998 e eco infinito. Tema: saneamento local.',
        [],
        { phase: ['early', 'mid'], minDay: 9, tags: ['debate'], debate: { themeId: 'regional_sanitation', opponentId: 'op_establishment' } }),

    ev('dp_instagram_live', 'LIVE INSTAGRAM — MODO DEBATE',
        'Filtro de cachorro ativo sem querer. Enquete de stories vira "pesquisa" na tela.',
        [],
        { phase: ['mid', 'late'], minDay: 14, tags: ['debate'], debate: { themeId: 'poll_trust', opponentId: 'op_media' } }),

    ev('dp_debate_sem_voce', 'DEBATE SEM VOCÊ PRESENTE',
        'Você atrasa; rivais debatem sozinhos 10 minutos. Entra com desculpa fraca.',
        [],
        { phase: ['mid', 'late'], minDay: 18, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'housing_rent' } }),

    ev('dp_mulheres_painel', 'PAINEL — VOZ DAS MULHERES',
        'Famílias de vítimas cobram política penitenciária com dados, não slogan.',
        [],
        { phase: ['mid', 'late'], minDay: 19, tags: ['debate'], debate: { themeId: 'prison_policy' } }),

    ev('dp_idosos_forum', 'FÓRUM DA TERCEIRA IDADE',
        'Plateia pede volume alto e respostas curtas. Tema saúde e aposentadoria.',
        [],
        { phase: ['mid', 'late'], minDay: 20, tags: ['debate'], debate: { themeId: 'health_queue', opponentId: 'op_establishment' } }),

    ev('dp_crypto_colapso', 'DEBATE — CRIPTOMOEDA NACIONAL',
        'Rival lança "BritoCoin". Planilha vazada mostra emenda em cidade fantasma.',
        [],
        { phase: ['late'], minDay: 23, tags: ['debate'], debate: { themeId: 'emenda_secret' } }),

    ev('dp_ambiente_oil', 'DEBATE AMBIENTAL AO VIVO',
        'Ativistas e boiadeiros na mesma fila. Tema clima e energia.',
        [],
        { phase: ['late'], minDay: 24, tags: ['debate'], debate: { themeId: 'climate_energy', opponentId: 'op_populist' } }),

    ev('dp_gamer_twitch', 'DEBATE NA TWITCH',
        'Chat spamma emotes. Influencer do comitê entra na live sem avisar.',
        [],
        { phase: ['mid'], minDay: 11, tags: ['debate'], debate: { themeId: 'influencer_cabinet' } }),

    ev('dp_corrupcao_delator', 'DELAÇÃO PREMIADA — DEBATE',
        'Ex-aliado fala ao vivo. Tom sério: CPI e corrupção.',
        [],
        { phase: ['late'], minDay: 26, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'corruption_hearing' } }),

    ev('dp_boi_tv', 'DEBATE — BOI NA TV',
        'Boi invade estúdio (montagem ou não?). Tema agro e exportação.',
        [],
        { phase: ['mid', 'late'], minDay: 15, tags: ['debate'], debate: { themeId: 'agro_export' } }),

    ev('dp_ia_moderador', 'MODERADOR É IA',
        'IA corta sua fala por "toxicidade política". Rival fala completo.',
        [],
        { phase: ['late'], minDay: 27, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'fake_news_trial', opponentId: 'op_media' } }),

    ev('dp_escola_tiktok', 'AULA VIRou DEBATE',
        'Professor pede para você explicar educação em 60 segundos para alunos.',
        [],
        { phase: ['early', 'mid'], minDay: 10, tags: ['debate'], debate: { themeId: 'education_collapse' } }),

    ev('dp_seguranca_favela', 'DEBATE — COMUNIDADE',
        'Líder comunitário pergunta sobre laicidade e presença política em culto.',
        [],
        { phase: ['late'], minDay: 22, tags: ['debate'], debate: { themeId: 'church_state', opponentId: 'op_populist' } }),

    ev('dp_tag_team_favoritos', 'TAG TEAM DOS FAVORITOS',
        'Cartola e Brito alternam perguntas. Você tem uma réplica só.',
        [],
        { phase: ['late'], minDay: 28, tags: ['debate'], vsRival: true, difficulty: 'hard', debate: { themeId: 'nacional_economy' } }),

    ev('dp_zap_factcheck', 'FACT-CHECK NO GRUPO DA FAMÍLIA',
        'Emissora transforma grupo de WhatsApp vazado em debate ao vivo. Tema: fake news.',
        [],
        { phase: ['mid', 'late'], minDay: 15, tags: ['debate'], debate: { themeId: 'whatsapp_fake', opponentId: 'op_media' } }),

    ev('dp_fita_vermelha', 'DEBATE NA INAUGURAÇÃO',
        'Rival corta fita de ciclovia de 200m. Moderador pede plano de obras.',
        [],
        { phase: ['mid', 'late'], minDay: 17, tags: ['debate'], debate: { themeId: 'obra_inaugurada', opponentId: 'op_establishment' } }),

    ev('dp_familia_politica', 'DEBATE SOBRE NEPOTISMO',
        'Jornalista pergunta se parente vai para secretaria. Plateia em silêncio.',
        [],
        { phase: ['mid', 'late'], minDay: 19, tags: ['debate'], debate: { themeId: 'filho_politico', opponentId: 'op_populist' } }),

    ev('dp_metro_fantasma', 'DEBATE NO TERMINAL ABANDONADO',
        'Debate improvisado em estação de metrô inacabada. Echo vira efeito sonoro.',
        [],
        { phase: ['mid', 'late'], minDay: 12, tags: ['debate'], debate: { themeId: 'transport_chaos', opponentId: 'op_establishment' } }),

    ev('dp_onibus_atrasado', 'DEBATE NO PONTO DE ÔNIBUS',
        'Candidatos debatem enquanto passageiros perdem conexão. Motorista buzina.',
        [],
        { phase: ['early', 'mid'], minDay: 9, tags: ['debate'], debate: { themeId: 'transport_chaos' } }),

    ev('dp_aluguel_estourado', 'DEBATE — ALUGUEL ESTOURADO',
        'Família na plateia mostra boleto de 42% do salário. Moderador exige número.',
        [],
        { phase: ['mid', 'late'], minDay: 14, tags: ['debate'], debate: { themeId: 'housing_rent', opponentId: 'op_media' } }),

    ev('dp_minha_casa_pdf', 'DEBATE HABITAÇÃO — PDF NA MESA',
        'Promessa de casa virou PDF de 400 páginas. Rival trouxe chave de brinquedo.',
        [],
        { phase: ['mid', 'late'], minDay: 16, tags: ['debate'], debate: { themeId: 'housing_rent', opponentId: 'op_populist' } }),

    ev('dp_dengue_bueiro', 'DEBATE COM FOCO EM DENGUE',
        'Secretário de saúde cruza os braços enquanto gráfico de casos sobe ao vivo.',
        [],
        { phase: ['mid', 'late'], minDay: 13, tags: ['debate'], debate: { themeId: 'dengue_water' } }),

    ev('dp_enchente_rapida', 'DEBATE APÓS ENCHENTE',
        'Bairro alagado ontem. Candidatos falam de bueiro com microfone molhado.',
        [],
        { phase: ['mid', 'late'], minDay: 18, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'dengue_water', opponentId: 'op_establishment' } }),

    ev('dp_estadio_vazio', 'DEBATE NO ESTÁDIO VAZIO',
        'Arquibancada ecoa cada "proposta". Segurança pede para não citar time.',
        [],
        { phase: ['mid'], minDay: 11, tags: ['debate'], debate: { themeId: 'stadium_politics', opponentId: 'op_populist' } }),

    ev('dp_torcida_organizada', 'DEBATE COM TORCIDA ORGANIZADA',
        'Organizada canta slogan de rival. Você tenta falar por cima.',
        [],
        { phase: ['late'], minDay: 22, tags: ['debate'], vsRival: true, debate: { themeId: 'stadium_politics' } }),

    ev('dp_influencer_assessor', 'DEBATE — INFLUENCER NO COMITÊ',
        'Seu influencer posta story durante pergunta sobre economia.',
        [],
        { phase: ['mid', 'late'], minDay: 15, tags: ['debate'], debate: { themeId: 'influencer_cabinet', opponentId: 'op_media' } }),

    ev('dp_filter_live_oficial', 'LIVE OFICIAL COM FILTRO ERRADO',
        'Debate vira live com filtro de gatinho. Host insiste que é "modernidade".',
        [],
        { phase: ['mid'], minDay: 12, tags: ['debate'], debate: { themeId: 'influencer_cabinet' } }),

    ev('dp_pesquisa_instagram', 'DEBATE — ENQUETE VS INSTITUTO',
        'Rival exibe enquete de Instagram. Você explica margem de erro ao vivo.',
        [],
        { phase: ['mid', 'late'], minDay: 17, tags: ['debate'], debate: { themeId: 'poll_trust', opponentId: 'op_establishment' } }),

    ev('dp_datafolha_meme', 'DEBATE SOBRE CONFIAR EM NÚMERO',
        'Hashtag #ApagaPesquisa trend. Moderador pede calma e método.',
        [],
        { phase: ['late'], minDay: 24, tags: ['debate'], debate: { themeId: 'poll_trust', opponentId: 'op_media' } }),

    ev('dp_emenda_miscelanea', 'DEBATE — ABA MISCelÂNEA',
        'Planilha vazada mostra emenda em cidade de 900 habitantes. CPI assiste.',
        [],
        { phase: ['late'], minDay: 21, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'emenda_secret', opponentId: 'op_establishment' } }),

    ev('dp_orcamento_secreto', 'DEBATE ORÇAMENTO TRANSPARENTE',
        'Jornalista projeta gráfico de emendas sem autor. Rival desvia o olhar.',
        [],
        { phase: ['mid', 'late'], minDay: 19, tags: ['debate'], debate: { themeId: 'emenda_secret' } }),

    ev('dp_greve_professor', 'DEBATE DURANTE GREVE',
        'Professores com faixa na plateia. Sirene de escola ao fundo.',
        [],
        { phase: ['mid', 'late'], minDay: 14, tags: ['debate'], debate: { themeId: 'strike_public', opponentId: 'op_populist' } }),

    ev('dp_servidor_faixa', 'DEBATE — SERVIDOR PÚBLICO',
        'Sindicato exige reajuste. Você tem 45 segundos por bloco.',
        [],
        { phase: ['late'], minDay: 23, tags: ['debate'], debate: { themeId: 'strike_public' } }),

    ev('dp_chatbot_insulto', 'DEBATE — BOT OFICIAL ERROU',
        'Seu chatbot respondeu eleitor com insulto. Rival imprime log ao vivo.',
        [],
        { phase: ['mid', 'late'], minDay: 16, tags: ['debate'], debate: { themeId: 'ai_governance', opponentId: 'op_media' } }),

    ev('dp_ia_ministro', 'DEBATE SOBRE IA NO ESTADO',
        'Especialista pergunta se algoritmo escolheria ministro. Plateia confusa.',
        [],
        { phase: ['late'], minDay: 25, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'ai_governance' } }),

    ev('dp_sinal_interior', 'DEBATE NO SÍTIO SEM SINAL',
        'Transmissão cai três vezes. Tema: internet no interior.',
        [],
        { phase: ['early', 'mid'], minDay: 10, tags: ['debate'], debate: { themeId: 'rural_connectivity', opponentId: 'op_populist' } }),

    ev('dp_escola_rural_wifi', 'DEBATE NA ESCOLA RURAL',
        'Aluno pergunta por que aula online trava. Professor vira moderador.',
        [],
        { phase: ['mid'], minDay: 11, tags: ['debate'], debate: { themeId: 'rural_connectivity' } }),

    ev('dp_bloco_carnaval', 'DEBATE NO BLOCO DE RUA',
        'Percussão compete com microfone. Tema: cultura e verba pública.',
        [],
        { phase: ['mid', 'late'], minDay: 13, tags: ['debate'], debate: { themeId: 'carnival_politics', opponentId: 'op_media' } }),

    ev('dp_samba_live', 'DEBATE — SAMBA OU SERIEDADE',
        'Rival desafia você a sambar. Câmera não desliga.',
        [],
        { phase: ['late'], minDay: 26, tags: ['debate'], debate: { themeId: 'carnival_politics' } }),

    ev('dp_penitenciaria_tv', 'DEBATE SOBRE PRISÕES',
        'Tom sério: reincidência, superlotação e família de vítima na plateia.',
        [],
        { phase: ['late'], minDay: 22, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'prison_policy', opponentId: 'op_establishment' } }),

    ev('dp_ressocializacao', 'DEBATE — RESSOCIALIZAÇÃO',
        'Especialista criminal pede dado, não slogan. Rival bate bumbo populista.',
        [],
        { phase: ['mid', 'late'], minDay: 20, tags: ['debate'], debate: { themeId: 'prison_policy' } }),

    ev('dp_culto_campanha', 'DEBATE LAICIDADE',
        'Foto sua em culto vira abertura. Tema: igreja e estado.',
        [],
        { phase: ['mid', 'late'], minDay: 15, tags: ['debate'], debate: { themeId: 'church_state', opponentId: 'op_populist' } }),

    ev('dp_bencao_fiscal', 'DEBATE — PROMESSA NO ALTAR',
        'Recorte mostra "bênção fiscal". Moderador pede esclarecimento.',
        [],
        { phase: ['late'], minDay: 27, tags: ['debate'], debate: { themeId: 'church_state' } }),

    ev('dp_capivara_mascote', 'DEBATE DA CAPIVARA',
        'Capivara virou mascote de campanha rival. Jornalista pede posição séria.',
        [],
        { phase: ['mid'], minDay: 12, tags: ['debate'], debate: { themeId: 'capivara_absurdo', opponentId: 'op_spoiler' } }),

    ev('dp_meme_vs_inflacao', 'DEBATE MEME VS INFLAÇÃO',
        'País discute capivara enquanto preço do arroz sobe. Você explica sem meme.',
        [],
        { phase: ['mid', 'late'], minDay: 18, tags: ['debate'], debate: { themeId: 'capivara_absurdo' } }),

    ev('dp_aposentadoria_idoso', 'DEBATE COM APOSENTADOS',
        'Fórum da terceira idade vira debate relâmpago sobre obra prometida e nunca entregue.',
        [],
        { phase: ['mid', 'late'], minDay: 21, tags: ['debate'], debate: { themeId: 'obra_inaugurada', opponentId: 'op_establishment' } }),

    ev('dp_comic_sans_debate', 'DEBATE — PLANILHA EM COMIC SANS',
        'Proposta oficial em Comic Sans projetada na tela. Vídeo deepfake roda no intervalo.',
        [],
        { phase: ['mid'], minDay: 11, tags: ['debate'], debate: { themeId: 'fake_news_trial', opponentId: 'op_media' } }),

    ev('dp_pix_espiritual', 'DEBATE PIX ESPIRITUAL',
        'Rival promete "PIX da fé". Você explica orçamento sem meme.',
        [],
        { phase: ['late'], minDay: 28, tags: ['debate'], vsRival: true, debate: { themeId: 'nacional_economy', opponentId: 'op_populist' } }),

    ev('dp_lava_jato_nostalgia', 'DEBATE ESTILO CPI',
        'Formato CPI sem ser CPI. Martelo de brinquedo e pasta de PDFs.',
        [],
        { phase: ['late'], minDay: 24, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'corruption_hearing' } }),

    ev('dp_podcast_4h', 'PODCAST DE 4 HORAS — MODO DEBATE',
        'Host promete encerrar em 4 horas. Pergunta sobre parente no comitê não sai do ar.',
        [],
        { phase: ['mid', 'late'], minDay: 17, tags: ['debate'], debate: { themeId: 'filho_politico', opponentId: 'op_media' } }),

    ev('dp_mae_zap_debate', 'DEBATE NO GRUPO DA FAMÍLIA',
        'Emissora projeta prints do grupo da mãe. Tema: fake news e política.',
        [],
        { phase: ['mid'], minDay: 13, tags: ['debate'], debate: { themeId: 'whatsapp_fake' } }),

    ev('dp_obra_placa_cai', 'DEBATE NA OBRA INAUGURADA',
        'Placa cai ao vivo durante debate sobre infraestrutura.',
        [],
        { phase: ['mid', 'late'], minDay: 18, tags: ['debate'], debate: { themeId: 'obra_inaugurada' } }),

    ev('dp_seguranca_dados', 'DEBATE — SEGURANÇA COM NÚMERO',
        'Torcida organizada exige proposta para entorno de estádio e violência urbana.',
        [],
        { phase: ['late'], minDay: 21, tags: ['debate'], debate: { themeId: 'stadium_politics', opponentId: 'op_populist' } }),

    ev('dp_agro_feira', 'DEBATE NA FEIRA DO PRODUTOR',
        'Cheiro de pastel e trator ao fundo. Produtor cobra sinal e escola rural online.',
        [],
        { phase: ['mid', 'late'], minDay: 16, tags: ['debate'], debate: { themeId: 'rural_connectivity' } }),

    ev('dp_jovem_enem', 'DEBATE PRÉ-ENEM',
        'Estudantes perguntam sobre universidade e emprego. Relógio correndo.',
        [],
        { phase: ['early', 'mid'], minDay: 10, tags: ['debate'], debate: { themeId: 'transport_chaos' } }),

    ev('dp_apagao_debate', 'DEBATE À LUZ DE VELA',
        'Apagão interrompe transmissão. Gerador liga no meio da réplica.',
        [],
        { phase: ['mid', 'late'], minDay: 19, tags: ['debate'], debate: { themeId: 'climate_energy' } }),

    ev('dp_deepfake_tribunal2', 'JÚRI DO DEEPFAKE — ROUND 2',
        'Segundo debate só sobre vídeo falso. Perito ao vivo na plateia.',
        [],
        { phase: ['late'], minDay: 28, tags: ['debate'], difficulty: 'hard', debate: { themeId: 'ai_governance', opponentId: 'op_media' } }),
];
