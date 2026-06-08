import { ev } from './helpers.js';

export const CHAIN_EVENTS = [
    ev('chain_fake_apology_start', 'DESCULPAS PUBLICADAS SEM AUTOR',
        'Um assessor publica um pedido de desculpas no seu nome às 6h12, com emoji de mãos juntas e culpa genérica. Você não escreveu uma vírgula, mas o texto já está no print da oposição. O comitê debate se autenticidade ainda precisa de autoria.',
        [
            { lbl: 'APROVEITAR O TOM E PEDIR VOTOS', votes: 2, res: 'A desculpa vira peça de campanha, com constrangimento embutido.', scandal: 4 },
            { lbl: 'NEGAR AUTORIA COM PROVA (INT > 2)', req: { s: 'INTELIGENCIA', v: 2 }, votes: 1, res: 'A dúvida fica plantada e pronta para germinar depois.', setFlag: 'fake_apology' },
            { lbl: 'DEMITIR O ASSESSOR EM SILÊNCIO', votes: -2, res: 'O caos interno ganha crachá temporário e custo extra.', fund: -1 },
        ], { phase: ['early', 'mid'], minDay: 4, tags: ['media'], npc: 'journalist' }),

    ev('chain_fake_apology_leak', 'VÍDEO DA DESCULPA AUTOMÁTICA',
        'Vaza uma gravação de bastidor em que você ri da "desculpa automática" e pergunta se o robô também vota. A flag fake_apology vira manchete antes do café esfriar. A Dataholle chama o episódio de sinceridade acidentalmente gravada.',
        [
            { lbl: 'CRIAR CONTEXTO EM CAMADAS (MAN > 3)', req: { s: 'MANIPULACAO', v: 3 }, votes: 2, res: 'A narrativa paralela confunde críticos e irrita arquivistas.', scandal: 5 },
            { lbl: 'ASSUMIR A FALSA DESCULPA (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: -2, res: 'O respeito aparece junto da queda nas intenções.', scandal: -6 },
            { lbl: 'DIZER QUE HACKER EDITOU A RISADA', votes: -4, res: 'Ninguém compra, mas muita gente compartilha a tentativa.', scandal: 8 },
        ], { phase: ['mid'], minDay: 12, requiresFlag: 'fake_apology', once: true, tags: ['scandal'], npc: 'journalist' }),

    ev('chain_pix_universal', 'PIX UNIVERSAL NO CALOR DA LIVE',
        'Em uma live com chat acelerado, você promete "PIX para todo mundo, inclusive quem não tem conta". O assessor financeiro engasga fora de quadro. Em três minutos, a frase vira arte de campanha e simulação de rombo.',
        [
            { lbl: 'DOBRAR E CHAMAR DE INCLUSÃO', votes: 3, res: 'O viral econômico nasce com aplauso e boleto invisível.', promises: 2, setFlag: 'promessa_pix' },
            { lbl: 'CORRIGIR ANTES DO CORTE VIRAL', votes: 1, res: 'Metade do hype morre, a outra metade pede planilha.' },
            { lbl: 'DERRUBAR A LIVE NA TOMADA', votes: -3, res: 'Você some na hora H e o silêncio vira confirmação.', scandal: 5 },
        ], { phase: ['mid'], minDay: 11, tags: ['economy'], npc: 'crowd' }),

    ev('chain_pix_cobranca', 'FILA DO PIX PROMETIDO',
        'Eleitores aparecem diante do comitê com celular na mão e print da live salvo nos favoritos. Jornalistas filmam a fila como se fosse lançamento de produto público. Cada pessoa pergunta se "universal" inclui hoje.',
        [
            { lbl: 'LANÇAR PILOTO EM TRÊS CIDADES (FUND)', votes: 2, res: 'Caro, simbólico e suficiente para a fila diminuir na câmera.', fund: -3, promises: -1 },
            { lbl: 'REBATIZAR COMO METÁFORA SOCIAL', votes: -5, res: 'O tom de tiozão transforma cobrança em indignação organizada.', scandal: 10, promises: -1 },
            { lbl: 'CRIAR O MEME AUTOPIXA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 1, res: 'A internet ri, chora e cobra o comprovante.', scandal: 4 },
        ], { phase: ['late'], minDay: 22, requiresFlag: 'promessa_pix', once: true, minPromises: 2, tags: ['crisis'], npc: 'crowd' }),

    ev('chain_aliado_vaza', 'PDF NO GRUPO ERRADO',
        'O plano de governo aparece no grupo do rival com capa, marca d’água e seu rosto sorrindo. O aliado diz que "encaminhar" e "vazar" são conceitos próximos demais no celular dele. A oposição lê antes do seu próprio núcleo jurídico.',
        [
            { lbl: 'EXPULSAR O ALIADO DO NÚCLEO', votes: 1, res: 'A disciplina interna aparece, mas o arquivo já aprendeu a voar.', scandal: 3, setFlag: 'aliado_traidor' },
            { lbl: 'CHAMAR O PDF DE MONTAGEM', votes: -2, res: 'A defesa sai fraca diante da capa em alta resolução.', scandal: 7 },
            { lbl: 'VAZAR MATERIAL DO RIVAL (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 2, res: 'A guerra suja abre uma pasta nova e perde qualquer inocência.', scandal: 12, vsRival: true, attackOpponent: 'op_establishment' },
        ], { phase: ['mid'], minDay: 14, tags: ['rival'], npc: 'journalist' }),

    ev('chain_aliado_cpi', 'EX-ALIADO NO MICROFONE DA CPI',
        'O ex-aliado depõe ao vivo com voz baixa, pasta grossa e expressão de quem ensaiou no espelho. A comissão pergunta por sigilo bancário antes do segundo copo d’água. O comitê assiste em silêncio cirúrgico.',
        [
            { lbl: 'COLABORAR COM DOCUMENTOS', votes: -2, res: 'A transparência sai cara, mas reduz o cheiro de fumaça.', scandal: -5 },
            { lbl: 'CHAMAR A CPI DE TEATRO (AMB > 3)', req: { s: 'AMBICAO', v: 3 }, votes: 1, res: 'A polarização sobe junto com a pressão do relator.', scandal: 10 },
            { lbl: 'OFERECER CAFÉ AO RELATOR', votes: 0, res: 'O gesto vira meme benigno e constrangimento protocolar.', scandal: 2 },
        ], { phase: ['late'], minDay: 24, requiresFlag: 'aliado_traidor', once: true, tags: ['crisis'], npc: 'journalist' }),

    ev('chain_bolinha_abraço', 'ABRAÇO NO CANDIDATO CANINO',
        'Em evento lotado, você abraça Bolinha, o candidato cão, antes de perceber que a equipe dele tem fotógrafo profissional. A foto viraliza antes do discurso e parece mais sincera que o plano de mobilidade. Crianças gritam, assessores recalculam.',
        [
            { lbl: 'ASSUMIR A PAUTA PET', votes: 3, res: 'O meme fica positivo e ganha coleira de campanha.', setFlag: 'bolinha_meme' },
            { lbl: 'DIZER QUE FOI ARMADILHA CANINA', votes: -2, res: 'A explicação parece ingrata e maltratada.' },
            { lbl: 'PROMETER OSSO NACIONAL', votes: 2, res: 'O absurdo é querido, farejado e anotado como compromisso.', promises: 1, scandal: 3 },
        ], { phase: ['early', 'mid'], minDay: 5, tags: ['media'], npc: 'opponent', opponentId: 'op_spoiler' }),

    ev('chain_bolinha_rouba', 'BOLINHA MORDE DOIS PONTOS',
        'Pesquisa mostra migração de voto para Bolinha, especialmente entre indecisos que gostam de transparência e focinho. A hashtag #BolinhaPresidente ocupa o topo enquanto comentaristas discutem latido programático. Seu comitê descobre que carisma também late.',
        [
            { lbl: 'PEDIR ENDOSSO DE BOLINHA', votes: 2, res: 'O meme joga a favor, embora o cão cobre em atenção.', opponentGain: { op_spoiler: 1 } },
            { lbl: 'ATACAR O CÃO NA TV (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: -4, res: 'Você descobre a força organizada dos tutores indignados.', scandal: 8 },
            { lbl: 'IGNORAR O LATIDO ELEITORAL', votes: -2, res: 'Indecisos riem e alguns mudam o voto por fofura.', opponentGain: { op_spoiler: 2 } },
        ], { phase: ['late'], minDay: 23, requiresFlag: 'bolinha_meme', once: true, tags: ['rival'], npc: 'opponent', opponentId: 'op_spoiler' }),

    ev('chain_debate_gaffe', 'RISADA FORA DE HORA NO DEBATE',
        'Durante o debate regional, você ri justamente na pergunta mais séria da noite. O corte já nasce com legenda acusatória, zoom lento e trilha de suspense. O moderador tenta seguir, mas o chat já escolheu o julgamento.',
        [
            { lbl: 'PEDIR DESCULPAS NO BLOCO SEGUINTE', votes: -1, res: 'A contenção evita incêndio maior e deixa registro.', scandal: -3, setFlag: 'debate_gaffe' },
            { lbl: 'DIZER QUE FOI SARCASMO FINO', votes: -3, res: 'A explicação piora porque ninguém pediu ironia naquele minuto.', scandal: 6 },
            { lbl: 'CULPAR O MODERADOR PELO CLIMA', votes: -5, res: 'O tom autoritário vira o verdadeiro corte da noite.', scandal: 10, vsRival: true },
        ], { phase: ['mid'], minDay: 10, tags: ['debate_lore'], npc: 'journalist' }),

    ev('chain_gaffe_factcheck', 'REPRISE ANALÍTICA DA GAFE',
        'Um canal reprisa sua gafe com gráfico de contexto, especialista em comunicação e trilha triste. O quadro se chama "O Segundo Exato". A risada vira objeto de estudo, meme e munição para o rival.',
        [
            { lbl: 'FAZER RESPOSTA EMOCIONAL', votes: 2, res: 'A lágrima sincronizada humaniza e empurra o gráfico para baixo.', scandal: -2 },
            { lbl: 'PROCESSAR O CANAL DA REPRISE', votes: 0, res: 'Advogados ficam felizes; a audiência também.' },
            { lbl: 'TENTAR MEME DE AUTODEFESA', votes: -3, res: 'O backfire chega legendado e com risada remixada.', scandal: 7 },
        ], { phase: ['late'], minDay: 21, requiresFlag: 'debate_gaffe', once: true, tags: ['debate_lore'], npc: 'journalist' }),

    ev('chain_caixa_zerada', 'TESOURARIA SEM CAFÉ',
        'O tesoureiro entra na sala com a expressão de quem viu o extrato e perdeu a fé. O comitê está sem dinheiro até para café, adesivo e otimismo impresso. Pela primeira vez, ninguém faz piada com a planilha.',
        [
            { lbl: 'PEGAR EMPRÉSTIMO BANCÁRIO', votes: 1, res: 'A campanha respira hoje e assina dívida para amanhã.', fund: 4, scandal: 5, setFlag: 'caixa_zero' },
            { lbl: 'ABRIR VAQUINHA ONLINE', votes: 2, res: 'A base ajuda com pix pequeno e comentário grande.', fund: 2, scandal: 3 },
            { lbl: 'SUSPENDER COMÍCIOS CAROS', votes: -4, res: 'Você economiza caixa e desaparece da paisagem midiática.', fund: 0 },
        ], { phase: ['mid'], minDay: 15, tags: ['economy'], npc: 'journalist' }),

    ev('chain_caixa_emprestimo', 'APORTE COM SOBRENOME SUSPEITO',
        'O jornal descobre o empréstimo e pergunta de onde veio o fôlego financeiro repentino. A palavra "aporte" aparece ao lado de "investigado" na mesma manchete. Uma CPI ameaça nascer antes do contrato secar.',
        [
            { lbl: 'ABRIR CONTRATO E EXTRATOS', votes: 2, res: 'A credibilidade volta pela porta dos fundos da contabilidade.', scandal: -4 },
            { lbl: 'ACUSAR O JORNAL DE PERSEGUIÇÃO', votes: -3, res: 'O tom populista local anima a base e alimenta a pauta.', scandal: 8 },
            { lbl: 'DEVOLVER O DINHEIRO AGORA', votes: -2, res: 'Honesto, fraco e financeiramente doloroso.', fund: -4, scandal: -2 },
        ], { phase: ['late'], minDay: 25, requiresFlag: 'caixa_zero', once: true, tags: ['crisis'], npc: 'journalist' }),
];
