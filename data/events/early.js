import { ev } from './helpers.js';

export const EARLY_EVENTS = [
    ev('entrevista_local', 'O MICROFONE DA MARCELA',
        "A repórter Marcela Fontes encurrala {name} na porta da rádio comunitária, com o cabo do microfone preso no vaso de samambaia. Ela pergunta por que os postos estão sem médico há três meses enquanto uma senhora mostra a ficha de espera de 2021. O dilema é simples e cruel: prometer milagre, explicar limite ou transformar a culpa em patrimônio histórico.",
        [
            { lbl: 'PROMETER HOSPITAL EM CADA BAIRRO JÁ NO PRIMEIRO ANO', votes: 3, res: 'A fila aplaudiu antes de perguntar onde caberia tanto hospital.', promises: 1 },
            { lbl: 'EXPLICAR NO QUADRO OS LIMITES DO ORÇAMENTO', votes: 1, res: 'A sinceridade saiu em baixa resolução, mas pelo menos coube na realidade.' },
            { lbl: 'CULPAR O GOVERNO ANTERIOR PELOS POSTOS VAZIOS (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 5, res: 'Você transformou uma pergunta sobre amanhã num velório administrativo de ontem.', scandal: 5 },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),

    ev('escandalo_lixeira', 'A LIXEIRA AZUL CONTRA-ATACA',
        "Às 6h17, todos os portais exibem {name} chutando uma lixeira azul depois de uma carreata mal estacionada. Ambientalistas, garis e um fabricante de plástico reciclado exigem reparação moral ao recipiente. A assessoria pergunta se você prefere parecer humano arrependido ou mártir da ordem urbana.",
        [
            { lbl: 'DIZER QUE A IMAGEM DA LIXEIRA FOI GERADA POR IA', votes: 2, res: 'Metade acreditou; a outra metade produziu você agredindo o mobiliário de Brasília.', scandal: 8 },
            { lbl: 'PEDIR DESCULPAS À CIDADE E À LIXEIRA', votes: -2, res: 'O pronunciamento emocionou garis, mas reduziu seu ar de invencível.', scandal: -5 },
            { lbl: 'AFIRMAR QUE A LIXEIRA MERECEU O CHUTE (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 6, res: 'Nasceu o Movimento Anti-Lixeira Opressora, com camiseta e estatuto provisório.', scandal: 3, setFlag: 'lixeira' },
        ], { phase: ['early', 'mid'], once: true, tags: ['scandal'], npc: 'crowd' }),

    ev('aviao_campanha', 'POUSO FORÇADO, PROMESSA MAIOR',
        "O avião da campanha faz pouso de emergência numa cidade de 12 mil habitantes e, em vinte minutos, a praça vira comício com churrasco, banda escolar e faixa improvisada. O prefeito cochicha que a região merece um aeroporto internacional porque 'avião já veio uma vez'. {name} precisa decidir se freia o delírio ou pilota a fantasia até a estratosfera.",
        [
            { lbl: 'PROMETER O AEROPORTO INTERNACIONAL DA CIDADE', votes: 4, res: 'A multidão viu duty free onde hoje existe curral.', promises: 1 },
            { lbl: 'EXPLICAR QUE A DEMANDA NÃO FECHA A CONTA (HON > 2)', req: { s: 'HONESTIDADE', v: 2 }, votes: 2, res: 'A verdade pousou sem aplauso, mas pelo menos não precisou de pista.' },
            { lbl: 'PROMETER AEROPORTO E ESTAÇÃO ESPACIAL MUNICIPAL', votes: 6, res: 'O povo decidiu que sonhar pequeno era coisa de município vizinho.', promises: 2 },
        ], { phase: ['early'], tags: ['promise'], npc: 'crowd' }),

    ev('cafe_empresarios', 'CAFÉ COM BILIONÁRIOS E GATOS',
        "No salão espelhado de um hotel, empresários cercam {name} com perguntas sobre juros, impostos e uma bandeja de mini quiches intocáveis. Um magnata do setor náutico exige incentivos para barcos de luxo adaptados a gatos persas. Ninguém ri, o que deixa claro que a pergunta veio com lobby e sobrenome composto.",
        [
            { lbl: 'PROMETER ESTUDAR A INDÚSTRIA NÁUTICA FELINA', votes: 2, res: 'Nasceu um grupo de trabalho com ata, crachá e nenhum gato presente.' },
            { lbl: 'DIZER QUE BARCO DE LUXO PARA GATO É RIDÍCULO', votes: -3, res: 'Os milionários sorriram pouco e financiaram menos ainda.' },
            { lbl: 'APRESENTAR PLANO ECONÔMICO DE VERDADE (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 5, res: 'Alguém finalmente falou de produtividade; os gatos perderam a pauta.' },
        ], { phase: ['early', 'mid'], tags: ['economy'], npc: 'crowd' }),

    ev('visita_feira', 'O PLEBISCITO DO PASTEL',
        "A visita à feira parecia controlada até o pasteleiro levantar dois pastéis como se fossem urnas sagradas. As câmeras aproximam, um produtor cochicha que queijo e carne têm sindicatos atentos, e {name} sente o país prender a respiração oleosa. Escolher lanche virou escolher base social.",
        [
            { lbl: 'ESCOLHER O PASTEL DE QUEIJO NA FRENTE DAS CÂMERAS', votes: 2, res: 'Produtores de carne divulgaram nota com cheiro de ressentimento.' },
            { lbl: 'MORDER O PASTEL DE CARNE SEM HESITAR', votes: 2, res: 'O lobby do queijo jurou lembrar disso na próxima feira.' },
            { lbl: 'DEFENDER A UNIÃO NACIONAL DOS PASTÉIS (CAR > 3)', req: { s: 'CARISMA', v: 3 }, votes: 5, res: 'A fritura virou pacto republicano e ninguém perguntou pelo recheio.' },
        ], { phase: ['early'], tags: ['culture'], npc: 'crowd' }),

    ev('meme_presidencial', 'O PASTEL MULTIVERSO',
        "A foto de {name} segurando pastel ganhou vida própria antes do almoço. Em uma hora, você já aparece como astronauta, gladiador, liquidificador e santo padroeiro do óleo reutilizado. A assessoria quer saber se entra na onda ou se tenta processar a internet, esse cartório sem balcão.",
        [
            { lbl: 'ABRAÇAR O MEME DO PASTEL MULTIVERSAL (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 5, res: 'Milhões seguiram você pela política ou pela massa crocante; ninguém investigou.' },
            { lbl: 'PROCESSAR OS AUTORES DAS MONTAGENS', votes: -4, res: 'A ameaça jurídica virou template e multiplicou a vergonha.' },
            { lbl: 'DEIXAR O MEME MORRER SEM COMENTAR', votes: 1, res: 'A internet bocejou e saiu caçar outro candidato com lanche.' },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),

    ev('revolta_capivaras', 'A PAUTA DAS CAPIVARAS',
        "Uma foto de campanha com capivara viraliza e, até o fim da tarde, biólogos amadores exigem um Ministério das Capivaras. A multidão no parque leva cartazes com desenhos de roedores diplomáticos e cobra compromisso ambiental com mascote. {name} precisa decidir se governa o ecossistema ou tenta explicar que capivara não vota.",
        [
            { lbl: 'APOIAR PUBLICAMENTE O MOVIMENTO CAPIVARISTA', votes: 5, res: 'Você virou favorito das redes e suspeito entre as lontras.' },
            { lbl: 'DIZER QUE MINISTÉRIO DE CAPIVARA É ABSURDO', votes: -3, res: 'A internet declarou guerra em nome da fauna com bom engajamento.' },
            { lbl: 'CRIAR COMISSÃO PARA ESTUDAR A QUESTÃO CAPIVARA', votes: 3, res: 'A burocracia acolheu o roedor com formulário e subcomitê.' },
        ], { phase: ['early', 'mid'], tags: ['culture'], npc: 'crowd' }),

    ev('cafe_manha', 'O ARROZ DO CAFÉ DA MANHÃ',
        "No programa matinal, entre uma receita de omelete e a previsão do tempo, a apresentadora pergunta quanto custa o arroz. O estúdio fica quieto como reunião de condomínio depois da palavra 'rateio'. {name} percebe que qualquer chute pode custar mais caro que a cesta básica inteira.",
        [
            { lbl: 'CHUTAR UM PREÇO DE ARROZ COM CONFIANÇA', votes: -2, res: 'Ficou claro que sua última compra teve assessor e nota fiscal emocional.' },
            { lbl: 'ADMITIR QUE NÃO SABE O PREÇO EXATO', votes: 2, res: 'A sinceridade pareceu rara, quase artesanal.' },
            { lbl: 'EXPLICAR INFLAÇÃO SEM FUGIR DA PERGUNTA (INT > 3)', req: { s: 'INTELIGENCIA', v: 3 }, votes: 5, res: 'A armadilha virou aula curta e a apresentadora perdeu o bote.' },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),

    ev('influencers', 'A SALA DOS INFLUENCERS',
        "Doze influencers invadem o comitê com ring light, contrato de permuta e a certeza de que democracia precisa de coreografia. Eles propõem dança, pegadinha com assessor e uma competição de pastel em que {name} julgaria crocância e patriotismo. A equipe teme perder votos jovens ou perder a dignidade em 9:16.",
        [
            { lbl: 'TOPAR DANÇA, PEGADINHA E PASTEL SEM LER O ROTEIRO', votes: 5, res: 'Os jovens adoraram; a assessoria envelheceu em tempo real.', fund: -1 },
            { lbl: 'ACEITAR SÓ OS DESAFIOS SEM RISCO DE TOMBO', votes: 3, res: 'Você pareceu moderno dentro dos limites do plano de saúde.' },
            { lbl: 'RECUSAR A PAUTA DOS INFLUENCERS NO COMITÊ', votes: -2, res: 'A internet carimbou você como tiozão antes do intervalo comercial.' },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'crowd' }),

    ev('whatsapp_vazado', 'PRINT DA ESTRATÉGIA SERÍSSIMA',
        "Vaza um print do grupo 'ESTRATÉGIA SERÍSSIMA', onde {name} alterna piadas sobre eleitores, receita de miojo e um áudio chamado 'não encaminhar'. A imprensa lê cada figurinha como se fosse programa de governo. O comitê discute se nega, pede desculpas ou transforma o constrangimento em autenticidade calculada.",
        [
            { lbl: 'DIZER QUE O GRUPO E AS FIGURINHAS SÃO FALSOS', votes: -3, res: 'Alguém reconheceu sua figurinha de bom dia com café e abriu a cratera.', scandal: 10 },
            { lbl: 'PEDIR DESCULPAS E TROCAR A EQUIPE DO GRUPO', votes: 0, res: 'A humildade segurou a crise, embora ninguém confie mais no miojo.' , scandal: -3 },
            { lbl: 'ASSUMIR O PAPEL DE PIADA AUTÊNTICA (CAR > 2)', req: { s: 'CARISMA', v: 2 }, votes: 4, res: 'Você virou "candidato gente como a gente", uma categoria jurídica frágil.' },
        ], { phase: ['early'], tags: ['scandal'], npc: 'journalist' }),

    ev('candidato_animal', 'BOLINHA NAS PESQUISAS',
        "Por erro de cadastro, um cachorro chamado Bolinha aparece oficialmente na disputa e já marca 8% na pesquisa espontânea. O tutor diz que ele representa 'a política do focinho limpo', enquanto {rivalShort} tenta posar com ração premium. {name} precisa reagir sem parecer inimigo dos pets, eleitorado que late pouco e compartilha muito.",
        [
            { lbl: 'CUMPRIMENTAR BOLINHA AO VIVO COMO ADVERSÁRIO', votes: 4, res: 'Você pareceu simpático; Bolinha lambeu o microfone e ganhou o corte.' },
            { lbl: 'EXIGIR A DESCLASSIFICAÇÃO DO CACHORRO (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 2, res: 'Soou firme para humanos e autoritário para cães.', scandal: 5 },
            { lbl: 'PROPOR UM MINISTÉRIO PET PARA ROUBAR A PAUTA', votes: 3, res: 'Donos de pets consideraram, gatos fingiram indiferença.', promises: 1 },
        ], { phase: ['early'], tags: ['rival'], npc: 'rival' }),

    ev('panfleto_errado', 'O PANFLETO DA PIZZARIA',
        "Milhares de panfletos chegam às ruas com o número errado; quem liga cai numa pizzaria que já atende dizendo 'comitê ou calabresa?'. O dono está vendendo como nunca e oferece apoio em troca de divulgação da borda recheada. O erro pode virar parceria popular, prejuízo gráfico ou bode expiatório.",
        [
            { lbl: 'ABRAÇAR A PIZZARIA COMO COMITÊ POPULAR', votes: 3, res: 'A pizzaria virou diretório informal com cheiro de orégano.' },
            { lbl: 'REIMPRIMIR OS PANFLETOS COM O NÚMERO CERTO (CUSTO)', votes: 1, res: 'A correção ficou bonita, cara e sem borda recheada.', fund: -2 },
            { lbl: 'CULPAR A GRÁFICA PELO NÚMERO DA CALABRESA (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 4, res: 'A gráfica foi cancelada por erro eleitoral e excesso de mussarela.' },
        ], { phase: ['early'], tags: ['media'], npc: 'crowd' }),

    ev('selfie_decepção', 'A SELFIE DO BEBÊ JULGADOR',
        "Uma selfie viral mostra {name} desviando o olhar de um bebê no colo da mãe, exatamente no segundo em que a criança encara a câmera como comentarista político. A legenda 'candidato vs futuro eleitor' explode nas redes. A equipe debate se reconstrói ternura em escala industrial ou desvia o assunto para {rival}.",
        [
            { lbl: 'FAZER MUTIRÃO DE SELFIES COM 100 BEBÊS', votes: 4, res: 'A ternura foi terceirizada, iluminada e cara.', fund: -1 },
            { lbl: 'EXPLICAR QUE ERA SÓ UMA PISCADA INFELIZ', votes: 1, res: 'Poucos compraram a versão; o bebê manteve a aprovação baixa.' },
            { lbl: 'IGNORAR O BEBÊ E ATACAR {rival} (AMB > 2)', req: { s: 'AMBICAO', v: 2 }, votes: 3, res: 'O assunto desviou, embora a criança ainda pareça decepcionada.', vsRival: true },
        ], { phase: ['early'], tags: ['media'], npc: 'crowd' }),

    ev('promessa_wifi', 'WI-FI DE BALÃO',
        "Num comício improvisado, um assessor empolgado anuncia Wi-Fi gratuito em todas as praças por meio de balões coloridos. A plateia aplaude como se a internet fosse cair do céu com senha patriótica, enquanto engenheiros no fundo calculam a vergonha. {name} pode confirmar a ficção, reduzir o estrago ou sacrificar o assessor no altar da viabilidade.",
        [
            { lbl: 'CONFIRMAR O PLANO DE WI-FI POR BALÕES', votes: 5, res: 'Engenheiros choraram em frequência 5G.', promises: 2 },
            { lbl: 'CORRIGIR PARA "ESTUDAR VIABILIDADE TÉCNICA"', votes: 2, res: 'A promessa perdeu magia, mas ganhou chance de existir.' },
            { lbl: 'DIZER QUE O BALÃO ERA PIADA DO ASSESSOR', votes: -1, res: 'O assessor foi demitido, recontratado e proibido de olhar para o céu.' },
        ], { phase: ['early'], tags: ['promise'], npc: 'crowd' }),

    ev('erro_sms', 'SMS NA LISTA DA PIZZA',
        "A campanha dispara 'VOTE 99999' para uma lista comprada que, descobrem tarde demais, era de clientes de pizzaria. Quarenta mil pessoas reclamam que queriam promoção, não destino nacional por mensagem. O erro pode virar desculpa, cupom ou mais um print eterno no museu da incompetência.",
        [
            { lbl: 'PEDIR DESCULPAS COM CUPOM DE PASTEL', votes: 3, res: 'A crise virou promoção cruzada e ninguém entendeu o cardápio.', fund: -1 },
            { lbl: 'CULPAR A OPERADORA PELO DISPARO ELEITORAL (MAN > 2)', req: { s: 'MANIPULACAO', v: 2 }, votes: 2, res: 'A operadora negou tudo com nota fria e sinal instável.', scandal: 5 },
            { lbl: 'IGNORAR AS RECLAMAÇÕES DA LISTA DE PIZZA', votes: -2, res: 'O print virou eterno, diferente da validade do cupom.' },
        ], { phase: ['early', 'mid'], tags: ['media'], npc: 'journalist' }),
];
