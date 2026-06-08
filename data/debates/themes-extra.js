/** Temas extras de debate — importados em themes.js */

const R = (rounds) => ({ rounds });

export const EXTRA_DEBATE_THEMES = {
    transport_chaos: {
        themeLabel: 'TRANSPORTE PÚBLICO',
        intro: 'Debate sobre ônibus atrasado, metrô fantasma e app que some do ar. Passageiro na plateia segura cartão recusado.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Como garantir transporte decente sem prometer metrô em todo bairro amanhã?',
                choices: [
                    { lbl: 'Priorizar corredor de ônibus com prazo e verba', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Planilha crível.' },
                    { lbl: 'Contar fila que você pegou ontem de manhã', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Identificação com plateia.' },
                    { lbl: 'Prometer metrô subterrâneo em 6 meses', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Engenheiros riem ao vivo.', scandal: 7, promises: 1 },
                    { lbl: 'Culpar prefeito anterior e encerrar', stat: 'MANIPULACAO', req: 0, score: 0, risk: false, res: 'Clássico cansado.' },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival projeta mapa com linha de metrô que nunca saiu do papel — com seu nome no rodapé.',
                choices: [
                    { lbl: 'Mostrar auditoria e novo cronograma realista', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Tom técnico salvou.' },
                    { lbl: 'Assumir atraso e pedir parceria com estado', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Honesto e modesto.' },
                    { lbl: 'Dizer que mapa é montagem', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Metadado provou data.', scandal: 6 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para quem perde emprego por chegar atrasado todo dia.',
                choices: [
                    { lbl: 'Passe social digital + fiscalização de horário', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Proposta mensurável.' },
                    { lbl: 'Subsídio emergencial para tarifa', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Popular e claro.' },
                    { lbl: 'Distribuir bicicleta simbólica', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Meme #BikePresidencial.', scandal: 4 },
                ],
            },
        ],
        variantSets: [
            R([
                {
                    label: 'ABERTURA',
                    prompt: 'Moderador: "Tarifa sobe amanhã. O que você faz na primeira semana?"',
                    choices: [
                        { lbl: 'Congelar tarifa por 90 dias com compensação', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Resposta de governo.' },
                        { lbl: 'Explicar que subsídio precisa de fonte', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Adulto na sala.' },
                        { lbl: 'Dizer que transporte é luxo', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Backlash imediato.', scandal: 8 },
                    ],
                },
                {
                    label: 'RÉPLICA',
                    prompt: 'Vídeo mostra você prometendo "Uber gratuito para todos".',
                    choices: [
                        { lbl: 'Esclarecer piloto para idosos e estudantes', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Contexto ajudou.' },
                        { lbl: 'Pedir perícia do corte', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Ganhou tempo.' },
                        { lbl: 'Atacar motorista de app', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Classe media revoltada.', scandal: 5 },
                    ],
                },
                {
                    label: 'FECHAMENTO',
                    prompt: 'Frase para passageiro que dorme no terminal.',
                    choices: [
                        { lbl: 'Iluminação, segurança e banheiro 24h', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Humano e concreto.' },
                        { lbl: 'App único nacional de transporte', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Genérico mas ok.' },
                        { lbl: 'Café grátis na catraca', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Promessa de padaria.', scandal: 4 },
                    ],
                },
            ]),
        ],
    },

    housing_rent: {
        themeLabel: 'MORADIA E ALUGUEL',
        intro: 'Debate sobre aluguel caro, fila de casa popular e corretor que virou comentarista político.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Como reduzir fila de habitação sem prometer chave na mão amanhã?',
                choices: [
                    { lbl: 'Programa habitacional com prazo e transparência', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Planilha convincente.' },
                    { lbl: 'Contar família que paga mais de 40% do salário', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Emocional e real.' },
                    { lbl: 'Congelar aluguel por decreto eterno', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Juristas rebatem.', scandal: 5 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival exibe contrato de aluguel simbólico que você pagava décadas atrás.',
                choices: [
                    { lbl: 'Contextualizar e focar proposta atual', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Recuperou fio.' },
                    { lbl: 'Assumir privilégio e propor política inclusiva', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Raro e respeitado.', statDelta: { HONESTIDADE: 1 } },
                    { lbl: 'Dizer que contrato é falso', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Cartório desmentiu.', scandal: 8 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para casal jovem desistindo de sair da casa dos pais.',
                choices: [
                    { lbl: 'Financiamento acessível + regulação de reajuste', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Objetivo.' },
                    { lbl: 'Parceria com cooperativas habitacionais', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Crível.' },
                    { lbl: 'Morar com os pais é tradição', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Tom desconectado.', scandal: 6 },
                ],
            },
        ],
        variantSets: [
            R([
                {
                    label: 'ABERTURA',
                    prompt: 'Corretor na plateia pergunta: quem paga o aluguel social que você prometeu?',
                    choices: [
                        { lbl: 'Detalhar fonte e teto de reajuste', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Planilha na mesa.' },
                        { lbl: 'Admitir que precisa de lei e prazo', stat: 'HONESTIDADE', req: 0, score: 1, risk: false, res: 'Adulto na sala.' },
                        { lbl: 'Dizer que aluguel é escolha pessoal', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Tom frio.', scandal: 7 },
                    ],
                },
                {
                    label: 'RÉPLICA',
                    prompt: 'Rival projeta fila de 40 mil famílias na casa popular.',
                    choices: [
                        { lbl: 'Mostrar cronograma por região', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Técnico.' },
                        { lbl: 'Assumir fila e priorizar vulneráveis', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Humano.' },
                        { lbl: 'Dizer que fila é fake', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Dado oficial desmentiu.', scandal: 8 },
                    ],
                },
                {
                    label: 'FECHAMENTO',
                    prompt: 'Frase para inquilino com contrato vencendo amanhã.',
                    choices: [
                        { lbl: 'Mediação rápida + auxílio transição', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Concreto.' },
                        { lbl: 'Regulação de reajuste abusivo', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Objetivo.' },
                        { lbl: 'Mudar para casa dos pais', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Desconectado.', scandal: 5 },
                    ],
                },
            ]),
        ],
    },

    dengue_water: {
        themeLabel: 'DENGUE E ÁGUA',
        intro: 'Debate com foco em enchente, dengue e bueiro entupido. Secretário de saúde na plateia cruzando os braços.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Como evitar nova epidemia sem culpar só o cidadão?',
                choices: [
                    { lbl: 'Plano integrado: saneamento + visita + vacina', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Técnico e completo.' },
                    { lbl: 'Reconhecer falha e priorizar bairros afetados', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Responsável.' },
                    { lbl: 'Distribuir repelente com logo da campanha', stat: 'MANIPULACAO', req: 0, score: 0, risk: true, res: 'Caro e superficial.', fund: -1 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival mostra foto de lixo acumulado em frente ao seu comício de ontem.',
                choices: [
                    { lbl: 'Mostrar mutirão de limpeza já agendada', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Resposta rápida.' },
                    { lbl: 'Assumir e convocar voluntários', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Humildade ajudou.' },
                    { lbl: 'Culpar equipe de logística', stat: 'MANIPULACAO', req: 2, score: 0, risk: true, res: 'Equipe revoltada.', scandal: 4 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para mãe com filho internado por dengue.',
                choices: [
                    { lbl: 'Meta de redução com indicadores públicos', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Sério.' },
                    { lbl: 'Ampliar leitos e equipe de emergência', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Compromisso claro.' },
                    { lbl: 'Dizer que mosquito obedece político', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Ciência chorou.', scandal: 7 },
                ],
            },
        ],
        variantSets: [
            R([
                {
                    label: 'ABERTURA',
                    prompt: 'Gráfico de casos sobe durante sua fala. Secretário cruza os braços.',
                    choices: [
                        { lbl: 'Plano de 90 dias: visita + drenagem + leito', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Completo.' },
                        { lbl: 'Reconhecer surto e priorizar bairros críticos', stat: 'HONESTIDADE', req: 0, score: 1, risk: false, res: 'Responsável.' },
                        { lbl: 'Distribuir panfleto com logo', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Superficial.', scandal: 4 },
                    ],
                },
                {
                    label: 'RÉPLICA',
                    prompt: 'Rival mostra bueiro entupido em frente ao seu comício.',
                    choices: [
                        { lbl: 'Mutirão em 48h com prefeitura', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Ação visível.' },
                        { lbl: 'Assumir e convocar voluntários', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Humildade.' },
                        { lbl: 'Culpar chuva atípica eterna', stat: 'MANIPULACAO', req: 0, score: 0, risk: true, res: 'Fraco.', scandal: 3 },
                    ],
                },
                {
                    label: 'FECHAMENTO',
                    prompt: 'Mensagem para bairro que perdeu três vizinhos no mês.',
                    choices: [
                        { lbl: 'Meta de redução com indicador aberto', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Sério.' },
                        { lbl: 'Ampliar UPA e equipe móvel', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Compromisso.' },
                        { lbl: 'Mosquito tem agenda política', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Absurdo.', scandal: 7 },
                    ],
                },
            ]),
        ],
    },

    stadium_politics: {
        themeLabel: 'POLÍTICA NO ESTÁDIO',
        intro: 'Debate no estádio vazio antes do jogo. Eco nas arquibancadas e segurança pedindo para não mencionar time.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Torcedor pergunta: político deveria usar estádio para campanha?',
                choices: [
                    { lbl: 'Separar campanha de esporte com regra clara', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Ético e direto.' },
                    { lbl: 'Falar de emprego ligado ao esporte', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Desviou bem.' },
                    { lbl: 'Vestir camisa de time da plateia', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Metade aplaudiu, metade vaiou.', scandal: 4 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival lembra que você prometeu "estádio para todo município".',
                choices: [
                    { lbl: 'Explicar programa esportivo comunitário real', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Contexto salvou.' },
                    { lbl: 'Assumir exagero de campanha', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Honesto.', scandal: -2 },
                    { lbl: 'Gritar gol inexistente', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Meme instantâneo.', scandal: 6 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Frase final antes do apito simbólico.',
                choices: [
                    { lbl: 'Esporte, lazer e segurança nos entornos', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Pacote ok.' },
                    { lbl: 'Agradecer torcida organizada', stat: 'CARISMA', req: 2, score: 3, risk: false, res: 'Boa imagem.' },
                    { lbl: 'Prometer final da copa local', stat: 'AMBICAO', req: 0, score: 0, risk: true, res: 'Ambicioso demais.', promises: 1 },
                ],
            },
        ],
    },

    influencer_cabinet: {
        themeLabel: 'INFLUENCER NO GOVERNO',
        intro: 'Debate sobre influencer como assessor, filtro de beleza em live oficial e #PubliPolítica.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Contratar influencer como porta-voz é profissionalismo ou circo?',
                choices: [
                    { lbl: 'Critério técnico + transparência de contrato', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Adulto na sala.' },
                    { lbl: 'Comunicação moderna com fact-check interno', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Equilibrado.' },
                    { lbl: 'Influencer bom é influencer barato', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Creators indignados.', scandal: 5 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Print mostra seu influencer zombrando de eleitor analfabeto.',
                choices: [
                    { lbl: 'Demitir na hora e pedir desculpas', stat: 'HONESTIDADE', req: 0, score: 3, risk: false, res: 'Postura firme.', scandal: -3 },
                    { lbl: 'Questionar autenticidade do print', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Dúvida plantada.' },
                    { lbl: 'Dizer que era humor', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Não colou.', scandal: 7 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para jovens que só acompanham política via Reels.',
                choices: [
                    { lbl: 'Canal oficial jovem com linguagem clara', stat: 'CARISMA', req: 2, score: 3, risk: false, res: 'Conectou.' },
                    { lbl: 'Debate mensal com estudantes', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Proposta concreta.' },
                    { lbl: 'Só postar meme até eleição', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Superficial.', scandal: 5 },
                ],
            },
        ],
    },

    poll_trust: {
        themeLabel: 'PESQUISAS ELEITORAIS',
        intro: 'Debate sobre confiança em pesquisa, margem de erro e enquete de Instagram que virou notícia.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Você confia em pesquisa quando está atrás?',
                choices: [
                    { lbl: 'Respeitar método e focar eleitor indeciso', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Maduro.' },
                    { lbl: 'Admitir rejeição e plano de reversão', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Transparente.' },
                    { lbl: 'Atacar instituto sem prova', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Institutos rebatem.', scandal: 5 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival exibe enquete paga onde você tem 3%.',
                choices: [
                    { lbl: 'Explicar diferença entre enquete e amostra', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Aula estatística.' },
                    { lbl: 'Ignorar número e falar de proposta', stat: 'HONESTIDADE', req: 0, score: 1, risk: false, res: 'Evitou armadilha.' },
                    { lbl: 'Comprar enquete rival na hora', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Óbvio demais.', scandal: 8, fund: -2 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para eleitor que só acredita em print de WhatsApp.',
                choices: [
                    { lbl: 'Canal oficial de dados abertos', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Institucional.' },
                    { lbl: 'Explicar margem de erro em 20 segundos', stat: 'CARISMA', req: 2, score: 3, risk: false, res: 'Didático.' },
                    { lbl: 'Dizer que pesquisa é invenção', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Desinformação.', scandal: 7 },
                ],
            },
        ],
        variantSets: [
            R([
                {
                    label: 'ABERTURA',
                    prompt: 'Você está 8 pontos atrás. Confia no instituto tradicional?',
                    choices: [
                        { lbl: 'Respeitar método e focar indeciso', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Maduro.' },
                        { lbl: 'Admitir rejeição e plano de reversão', stat: 'HONESTIDADE', req: 0, score: 1, risk: false, res: 'Transparente.' },
                        { lbl: 'Pedir para apagar pesquisa', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Antidemocrático.', scandal: 8 },
                    ],
                },
                {
                    label: 'RÉPLICA',
                    prompt: 'Rival mostra gráfico de tendência sua caindo 3 semanas seguidas.',
                    choices: [
                        { lbl: 'Explicar margem de erro e amostra', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Aula rápida.' },
                        { lbl: 'Focar proposta, não número', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Evitou armadilha.' },
                        { lbl: 'Comprar enquete favorável na hora', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Óbvio.', scandal: 8, fund: -2 },
                    ],
                },
                {
                    label: 'FECHAMENTO',
                    prompt: 'Mensagem para eleitor que só acredita em print.',
                    choices: [
                        { lbl: 'Canal oficial com dados abertos', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Institucional.' },
                        { lbl: 'Explicar margem em 20 segundos', stat: 'CARISMA', req: 2, score: 3, risk: false, res: 'Didático.' },
                        { lbl: 'Número é opinião', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Desinformação.', scandal: 7 },
                    ],
                },
            ]),
        ],
    },

    emenda_secret: {
        themeLabel: 'EMENDAS PARLAMENTARES',
        intro: 'Debate técnico que virou novela: emenda, orçamento secreto e planilha com aba "miscelânea".',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Como garantir transparência total em emendas?',
                choices: [
                    { lbl: 'Portal público com rastreio por CPF/CNPJ', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Técnico forte.' },
                    { lbl: 'Proibir emenda sem nome de autor', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Corajoso.' },
                    { lbl: 'Emenda é arte, não ciência', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Auditores indignados.', scandal: 8 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival projeta emenda sua beneficiando cidade de 800 habitantes.',
                choices: [
                    { lbl: 'Mostrar critério técnico e população atendida', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Defesa sólida.' },
                    { lbl: 'Revisar critério se necessário', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Conciliador.' },
                    { lbl: 'Dizer que cidade é estratégica', stat: 'AMBICAO', req: 0, score: 0, risk: true, res: 'Fraco.', scandal: 4 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Compromisso final sobre verba pública.',
                choices: [
                    { lbl: 'Auditoria cidadã trimestral', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Crível.' },
                    { lbl: 'Reduzir margem de manobra discrecional', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Sério.' },
                    { lbl: 'Prometer emenda para todo mundo', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Impossível.', scandal: 5, promises: 1 },
                ],
            },
        ],
    },

    strike_public: {
        themeLabel: 'GREVE DO SERVIDOR',
        intro: 'Debate durante greve: cartazes, sirene ao fundo e moderador pedindo calma.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Servidor público em greve pede reajuste. Qual sua posição?',
                choices: [
                    { lbl: 'Mesa de negociação com prazo e transparência', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Institucional.' },
                    { lbl: 'Mostrar impacto fiscal com alternativa', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Equilibrado.' },
                    { lbl: 'Substituir todos por IA amanhã', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Meme de robô.', scandal: 6 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival diz que você nunca apoiou servidor quando era conveniente.',
                choices: [
                    { lbl: 'Citar votações e propostas específicas', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Fatos na mesa.' },
                    { lbl: 'Reconhecer erro passado e nova postura', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Maturidade.' },
                    { lbl: 'Chamar grevista de vagabundo', stat: 'AMBICAO', req: 0, score: -3, risk: true, res: 'Desastre.', scandal: 12 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para quem perdeu salário na greve.',
                choices: [
                    { lbl: 'Acordo rápido + serviços essenciais garantidos', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Pragmático.' },
                    { lbl: 'Valorização de carreira e plano de carreira', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Plateia ouve.' },
                    { lbl: 'Greve é luxo de país rico', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Tom frio.', scandal: 7 },
                ],
            },
        ],
        variantSets: [
            R([
                {
                    label: 'ABERTURA',
                    prompt: 'Sirene de escola ao fundo. Professor em greve pergunta sobre reajuste.',
                    choices: [
                        { lbl: 'Mesa com sindicato e calendário de reajuste', stat: 'HONESTIDADE', req: 2, score: 2, risk: false, res: 'Diálogo.' },
                        { lbl: 'Mostrar impacto fiscal com alternativa', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Equilibrado.' },
                        { lbl: 'Substituir por terceirizados', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Grevistas indignados.', scandal: 8 },
                    ],
                },
                {
                    label: 'RÉPLICA',
                    prompt: 'Rival exibe seu voto contra reajuste de servidor em 2019.',
                    choices: [
                        { lbl: 'Contextualizar crise e proposta atual', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Fatos.' },
                        { lbl: 'Assumir erro e nova postura', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Maturidade.' },
                        { lbl: 'Negar que votou', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Ata gravada.', scandal: 9 },
                    ],
                },
                {
                    label: 'FECHAMENTO',
                    prompt: 'Mensagem para servidor que perdeu 30% do salário na greve.',
                    choices: [
                        { lbl: 'Acordo rápido + serviços essenciais', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Pragmático.' },
                        { lbl: 'Plano de carreira e valorização', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Ouviram.' },
                        { lbl: 'Greve é chantagem', stat: 'AMBICAO', req: 0, score: -3, risk: true, res: 'Desastre.', scandal: 10 },
                    ],
                },
            ]),
        ],
    },

    ai_governance: {
        themeLabel: 'IA NO GOVERNO',
        intro: 'Debate sobre inteligência artificial: chatbot de campanha, deepfake e planilha escrita por robô.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Usar IA para decidir política pública é avanço ou risco?',
                choices: [
                    { lbl: 'IA com supervisão humana e auditoria', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Equilibrado.' },
                    { lbl: 'Proibir IA em decisão sensível', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Cauteloso.' },
                    { lbl: 'Deixar algoritmo escolher ministro', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Caos tecnológico.', scandal: 7 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Seu bot oficial respondeu eleitor com insulto automatizado.',
                choices: [
                    { lbl: 'Desligar bot e assumir falha', stat: 'HONESTIDADE', req: 0, score: 3, risk: false, res: 'Contenção rápida.', scandal: -2 },
                    { lbl: 'Explicar falha de prompt e correção', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Técnico ok.' },
                    { lbl: 'Dizer que eleitor provocou', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Piorou.', scandal: 8 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Compromisso sobre tecnologia até o fim da campanha.',
                choices: [
                    { lbl: 'Marco legal de IA com prazo', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Sério.' },
                    { lbl: 'Educação digital gratuita', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Propositivo.' },
                    { lbl: 'Substituir jornalista por avatar', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Imprensa revoltada.', scandal: 5 },
                ],
            },
        ],
        variantSets: [
            R([
                {
                    label: 'ABERTURA',
                    prompt: 'Especialista pergunta se IA pode decidir quem recebe benefício.',
                    choices: [
                        { lbl: 'IA só apoia, humano decide', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Equilibrado.' },
                        { lbl: 'Proibir IA em decisão sensível', stat: 'HONESTIDADE', req: 0, score: 1, risk: false, res: 'Cauteloso.' },
                        { lbl: 'Deixar algoritmo escolher tudo', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Caos.', scandal: 7 },
                    ],
                },
                {
                    label: 'RÉPLICA',
                    prompt: 'Deepfake seu promete renúncia se perder por 1 ponto.',
                    choices: [
                        { lbl: 'Solicitar perícia digital ao vivo', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Desmentida.' },
                        { lbl: 'Explicar como IA clona voz', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Educativo.' },
                        { lbl: 'Rir e dizer "parece comigo"', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Metade acreditou.', scandal: 5 },
                    ],
                },
                {
                    label: 'FECHAMENTO',
                    prompt: 'Compromisso sobre tecnologia até a eleição.',
                    choices: [
                        { lbl: 'Marco legal de IA com prazo', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Sério.' },
                        { lbl: 'Educação digital gratuita', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Propositivo.' },
                        { lbl: 'Bot oficial decide debates', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Piada involuntária.', scandal: 6 },
                    ],
                },
            ]),
        ],
    },

    rural_connectivity: {
        themeLabel: 'INTERNET NO INTERIOR',
        intro: 'Debate no interior: sinal cai, moderador repete pergunta três vezes. Tema: conectividade e inclusão digital.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Como levar internet decente para zona rural?',
                choices: [
                    { lbl: 'Meta de cobertura com prazo e licitação', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Planilha ok.' },
                    { lbl: 'Contar escola rural sem sinal', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Identificação.' },
                    { lbl: 'Wi-Fi espiritual gratuito', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Meme instantâneo.', scandal: 6 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival mostra print de você prometendo fibra ótica em 30 dias para todo país.',
                choices: [
                    { lbl: 'Detalhar fases realistas de expansão', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Contexto salvou.' },
                    { lbl: 'Assumir prazo otimista demais', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Honesto.' },
                    { lbl: 'Culpar operadora', stat: 'MANIPULACAO', req: 0, score: 0, risk: false, res: 'Esperado.' },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para produtor que só consegue sinal no morro.',
                choices: [
                    { lbl: 'Conectividade + serviço público digital', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Pacote útil.' },
                    { lbl: 'Parceria com cooperativas locais', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Local e crível.' },
                    { lbl: 'Voltar a carta por correio', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Retrocesso.', scandal: 4 },
                ],
            },
        ],
    },

    carnival_politics: {
        themeLabel: 'CULTURA E CARNAVAL',
        intro: 'Debate sobre carnaval, patrocínio cultural e se político deve sambar em campanha.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Investir em cultura durante crise é prioridade?',
                choices: [
                    { lbl: 'Cultura com impacto econômico e social', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Argumento sólido.' },
                    { lbl: 'Apoiar bloco com transparência de verba', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Equilibrado.' },
                    { lbl: 'Proibir carnaval para economizar', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Artistas revoltados.', scandal: 8 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Vídeo mostra você dançando mal em bloquinho de campanha.',
                choices: [
                    { lbl: 'Rir de si e voltar ao tema da proposta', stat: 'CARISMA', req: 2, score: 3, risk: false, res: 'Leveza salvou.' },
                    { lbl: 'Dizer que vídeo é deepfake', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Metadado provou.', scandal: 5 },
                    { lbl: 'Desafiar rival a sambar ao vivo', stat: 'AMBICAO', req: 0, score: 0, risk: true, res: 'Caos televisivo.', scandal: 3 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para artista de rua sem edital aberto.',
                choices: [
                    { lbl: 'Edital permanente para cultura local', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Compromisso claro.' },
                    { lbl: 'Fundo cultural com prestação de contas', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Institucional.' },
                    { lbl: 'Distribuir passista simbólico', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Superficial.', scandal: 4 },
                ],
            },
        ],
    },

    prison_policy: {
        themeLabel: 'SISTEMA PENITENCIÁRIO',
        intro: 'Debate sensível sobre prisões, ressocialização e segurança. Moderador pede dados, não slogan.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Como reduzir reincidência sem populismo penal?',
                choices: [
                    { lbl: 'Programa de ressocialização com indicadores', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Sério e técnico.' },
                    { lbl: 'Investir em escola e emprego', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Preventivo.' },
                    { lbl: 'Prisão perpétua para tudo', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Juristas rebatem.', scandal: 6 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival acusa seu plano de ser "mole com criminoso".',
                choices: [
                    { lbl: 'Separar punição de reintegração com dados', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Clareza.' },
                    { lbl: 'Ouvir especialista da plateia', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Respeitoso.' },
                    { lbl: 'Xingar rival de sentimental', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Tom agressivo.', scandal: 7 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para família de vítima que pede justiça.',
                choices: [
                    { lbl: 'Justiça rápida + política de prevenção', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Equilibrado.' },
                    { lbl: 'Mais vagas e controle independente', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Objetivo.' },
                    { lbl: 'Vingança como política de estado', stat: 'MANIPULACAO', req: 0, score: -3, risk: true, res: 'Grave.', scandal: 10 },
                ],
            },
        ],
    },

    church_state: {
        themeLabel: 'LAICIDADE E FÉ',
        intro: 'Debate sobre igreja, estado laico e promessa feita em culto que virou headline.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Político deve usar templo para campanha?',
                choices: [
                    { lbl: 'Respeitar laicidade e espaços neutros', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Institucional.' },
                    { lbl: 'Diálogo interreligioso sem captura', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Equilibrado.' },
                    { lbl: 'Dataholle como país cristão oficial', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Polêmica imensa.', scandal: 9 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival exibe foto sua em culto prometendo "bênção fiscal".',
                choices: [
                    { lbl: 'Esclarecer que foi metáfora espiritual', stat: 'CARISMA', req: 2, score: 2, risk: true, res: 'Metade acreditou.', scandal: 3 },
                    { lbl: 'Assumir erro de comunicação', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Contido.' },
                    { lbl: 'Negar presença no culto', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Foto com data.', scandal: 8 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para eleitor religioso indeciso.',
                choices: [
                    { lbl: 'Respeito à fé e estado laico', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Conciliador.' },
                    { lbl: 'Políticas sociais universais', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Propositivo.' },
                    { lbl: 'Prometer nome de santo em ministério', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Absurdo.', scandal: 6 },
                ],
            },
        ],
    },

    capivara_absurdo: {
        themeLabel: 'MEME E CAPivara',
        intro: 'Debate satírico: capivara virou símbolo de campanha, jornalista pede posição "sem meme".',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'País deveria debater capivara ou inflação?',
                choices: [
                    { lbl: 'Redirecionar para custo de vida com humor leve', stat: 'CARISMA', req: 2, score: 3, risk: false, res: 'Timing perfeito.' },
                    { lbl: 'Ignorar meme e falar de inflação', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Adulto na sala.' },
                    { lbl: 'Abraçar capivara como mascote oficial', stat: 'AMBICAO', req: 0, score: 0, risk: true, res: 'Viral duvidoso.', scandal: 4 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival aparece de fantasia de capivara. Plateia explode.',
                choices: [
                    { lbl: 'Rir e retomar proposta econômica', stat: 'CARISMA', req: 2, score: 3, risk: false, res: 'Controle narrativo.' },
                    { lbl: 'Pedir seriedade ao moderador', stat: 'HONESTIDADE', req: 0, score: 1, risk: false, res: 'Chato mas ok.' },
                    { lbl: 'Sair do palco', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Imagem fraca.', scandal: 5 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Última frase sem virar meme negativo.',
                choices: [
                    { lbl: 'Proposta concreta em 20 segundos', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Sóbrio.' },
                    { lbl: 'Agradecer e pedir voto com respeito', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Digno.' },
                    { lbl: 'Latir imitando capivara', stat: 'CARISMA', req: 0, score: -3, risk: true, res: 'Trending negativo.', scandal: 8 },
                ],
            },
        ],
        variantSets: [
            R([
                {
                    label: 'ABERTURA',
                    prompt: 'Jornalista: "Inflação subiu. Por que estamos falando de capivara?"',
                    choices: [
                        { lbl: 'Redirecionar para custo de vida com humor leve', stat: 'CARISMA', req: 2, score: 2, risk: false, res: 'Timing ok.' },
                        { lbl: 'Ignorar meme e falar de inflação', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Sóbrio.' },
                        { lbl: 'Capivara como plano econômico', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Meme negativo.', scandal: 7 },
                    ],
                },
                {
                    label: 'RÉPLICA',
                    prompt: 'Rival entra de fantasia de capivara. Hashtag explode.',
                    choices: [
                        { lbl: 'Rir e retomar proposta econômica', stat: 'CARISMA', req: 2, score: 3, risk: false, res: 'Controle.' },
                        { lbl: 'Pedir seriedade ao moderador', stat: 'HONESTIDADE', req: 0, score: 1, risk: false, res: 'Chato.' },
                        { lbl: 'Sair do palco', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Imagem fraca.', scandal: 5 },
                    ],
                },
                {
                    label: 'FECHAMENTO',
                    prompt: 'Última frase sem virar trend negativo.',
                    choices: [
                        { lbl: 'Proposta concreta em 20 segundos', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Direto.' },
                        { lbl: 'Agradecer e pedir voto com respeito', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Digno.' },
                        { lbl: 'Morder cenoura simbólica', stat: 'CARISMA', req: 0, score: -3, risk: true, res: 'Viral errado.', scandal: 8 },
                    ],
                },
            ]),
        ],
    },
};
