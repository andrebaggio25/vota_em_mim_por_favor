/** Temas de debate — 3 rodadas (abertura, réplica, fechamento). */
import { EXTRA_DEBATE_THEMES } from './themes-extra.js';

function hashSeed(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
        h = (h * 31 + str.charCodeAt(i)) | 0;
    }
    return Math.abs(h);
}

export const DEBATE_THEMES = {
    regional_sanitation: {
        themeLabel: 'SANEAMENTO BÁSICO',
        intro: 'Debate regional. Moderador exige número: quantos bairros ainda jogam esgoto a céu aberto e quem paga a conta.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Você tem 30 segundos. O microfone falha no meio da sua primeira frase. Rival aproveita para sorrir para as câmeras.',
                choices: [
                    { lbl: 'Citar meta de 100% de esgotamento até 2028', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Único candidato com cronograma por região.' },
                    { lbl: 'Improvisar piada sobre o microfone', stat: 'CARISMA', req: 2, score: 2, risk: false, res: 'Plateia ri; jornalista anota "leveza".' },
                    { lbl: 'Admitir falha e prometer cronograma público', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Tom honesto surpreendeu.', scandal: -2 },
                    { lbl: 'Acusar sabotagem do rival na mesa', stat: 'AMBICAO', req: 2, score: 2, risk: true, res: 'Tom acusatório sem prova.', scandal: 4 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival diz que seu plano é "PowerPoint de shopping". Fact-checker pede a fonte dos seus dados.',
                choices: [
                    { lbl: 'Mostrar estudo do TCU e pedir plano dele', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Rival pede intervalo para procurar slide.' },
                    { lbl: 'Falar de obra em andamento no interior', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Exemplo concreto, pouco detalhe.' },
                    { lbl: 'Gritar "mentira" e bater na mesa', stat: 'AMBICAO', req: 0, score: 0, risk: true, res: 'Corte viral negativo.', scandal: 8 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Última pergunta: o que você diz ao morador que ainda usa fossa?',
                choices: [
                    { lbl: 'Prometer prioridade com prazo e verba federal', stat: 'HONESTIDADE', req: 2, score: 4, risk: false, res: 'Compromisso claro.', promises: 1 },
                    { lbl: 'Contar história de família que sofreu com enchente', stat: 'CARISMA', req: 3, score: 4, risk: false, res: 'Emocional e memorável.' },
                    { lbl: 'Dizer que "fossa também é tradição"', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Engenheiros indignados.', scandal: 7 },
                ],
            },
        ],
        variantSets: [
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Morador pergunta por que esgoto ainda despeja no rio que abastece a cidade.',
                        choices: [
                            { lbl: 'Mostrar mapa de obras prioritárias', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Visual claro.' },
                            { lbl: 'Reconhecer atraso histórico', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Honesto.' },
                            { lbl: 'Dizer que rio se autorregula', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Ambientalistas indignados.', scandal: 8 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival exibe foto de esgoto a céu aberto em cidade que você visitou.',
                        choices: [
                            { lbl: 'Detalhar convênio federal em tramitação', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Técnico.' },
                            { lbl: 'Assumir e prometer visita técnica', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Postura ok.' },
                            { lbl: 'Culpar prefeitura local', stat: 'MANIPULACAO', req: 0, score: 0, risk: false, res: 'Clássico.' },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Compromisso final sobre água potável.',
                        choices: [
                            { lbl: 'Meta de universalização com data', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Mensurável.' },
                            { lbl: 'Tarifa social para famílias de baixa renda', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Social e claro.' },
                            { lbl: 'Garrafa com logo da campanha', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Marketing barato.', scandal: 4 },
                        ],
                    },
                ],
            },
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Morador mostra conta de água com tarifa social negada. O que você responde?',
                        choices: [
                            { lbl: 'Revisar critério de tarifa social com prazo', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Técnico e direto.' },
                            { lbl: 'Assumir burocracia e simplificar cadastro', stat: 'HONESTIDADE', req: 0, score: 1, risk: false, res: 'Honesto.' },
                            { lbl: 'Dizer que água é privilégio', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Plateia hostil.', scandal: 8 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival exibe foto de esgoto a céu aberto ao lado do seu comitê.',
                        choices: [
                            { lbl: 'Mostrar mutirão agendado e verba federal', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Resposta rápida.' },
                            { lbl: 'Assumir e convocar voluntários', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Humildade.' },
                            { lbl: 'Culpar equipe de campanha', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Equipe revoltada.', scandal: 5 },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Compromisso final para quem ainda usa balde no quintal.',
                        choices: [
                            { lbl: 'Meta de universalização com data pública', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Mensurável.' },
                            { lbl: 'Parceria com prefeituras e transparência', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Institucional.' },
                            { lbl: 'Balde também é tradição cultural', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Engenheiros indignados.', scandal: 7 },
                        ],
                    },
                ],
            },
        ],
    },
    nacional_economy: {
        themeLabel: 'ECONOMIA NACIONAL',
        intro: 'Debate nacional ao vivo. Tema: emprego, inflação e quem paga a conta. Rival traz gráfico colorido; você trouxe pasta vazia.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Apresentador: "Em 20 segundos, como gerar emprego sem estourar a dívida?"',
                choices: [
                    { lbl: 'Vender a pasta vazia como metáfora de "começar do zero"', stat: 'CARISMA', req: 3, score: 4, risk: false, res: 'Improviso virou manchete positiva.' },
                    { lbl: 'Pedir para examinar o gráfico do rival primeiro', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Achou erro no eixo vertical.' },
                    { lbl: 'Propor três metas simples com prazo', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Resposta modesta, crível.', scandal: -1 },
                    { lbl: 'Acusar gráfico de ser montagem', stat: 'MANIPULACAO', req: 3, score: 2, risk: true, res: 'Fact-checkers entraram em plantão.', scandal: 4 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival exibe vídeo seu prometendo "PIX para todo mundo". Plateia vaiou.',
                choices: [
                    { lbl: 'Explicar que era programa piloto regional', stat: 'INTELIGENCIA', req: 4, score: 5, risk: false, res: 'Contexto desmontou o recorte.' },
                    { lbl: 'Dizer que o vídeo é deepfake', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Perícia confirmou autenticidade.', scandal: 9 },
                    { lbl: 'Desviar para corrupção no governo rival', stat: 'AMBICAO', req: 2, score: 2, risk: true, res: 'Assunto mudou, tom ficou sujo.', scandal: 5 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Enquete ao vivo: empate técnico. Uma frase para quem decide hoje.',
                choices: [
                    { lbl: 'Emprego formal + crédito para pequeno negócio', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Proposta objetiva.' },
                    { lbl: 'Discurso sobre classe média esquecida', stat: 'CARISMA', req: 2, score: 3, risk: false, res: 'Tom presidencial.' },
                    { lbl: 'Prometer diálogo com setor produtivo', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Resposta segura e genérica.' },
                    { lbl: 'Ficar em silêncio olhando para câmera', stat: 'MANIPULACAO', req: 3, score: 2, risk: true, res: 'Meme #SilencioEleitoral.', scandal: 4 },
                ],
            },
        ],
        variantSets: [
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Moderador pergunta sobre dólar alto e preço da carne. Rival já abriu a calculadora.',
                        choices: [
                            { lbl: 'Política agrícola + controle pontual de preço', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Resposta técnica surpreendeu.' },
                            { lbl: 'Comparar com governo anterior', stat: 'MANIPULACAO', req: 0, score: 1, risk: false, res: 'Esperado, mas funciona.' },
                            { lbl: 'Dizer que carne é "elitismo"', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Açougueiros revoltados.', scandal: 7 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival mostra live sua prometendo "zerar imposto do PIX". Comentários explodem.',
                        choices: [
                            { lbl: 'Explicar proposta real de faixa isenta', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Live virou aula de economia.' },
                            { lbl: 'Dizer que era piada de internet', stat: 'CARISMA', req: 0, score: 0, risk: true, res: 'Plateia não riu.', scandal: 7 },
                            { lbl: 'Perguntar fonte de receita do rival', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Rival gaguejou.' },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Última pergunta: como pagar promessas sem quebrar o país?',
                        choices: [
                            { lbl: 'Corte de privilégio + prioridade social', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Sério e crível.' },
                            { lbl: 'Imposto sobre grande fortuna', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Debate técnico.' },
                            { lbl: 'Imprimir dinheiro "com moderação"', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Meme econômico.', scandal: 9 },
                        ],
                    },
                ],
            },
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Chat ao vivo pergunta: "Qual plano para quem vive de bico e app?"',
                        choices: [
                            { lbl: 'Proteção social para trabalhador informal', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Falou com entregador e motorista.' },
                            { lbl: 'Abraço simbólico a entregador da plateia', stat: 'CARISMA', req: 2, score: 2, risk: false, res: 'Imagem boa.' },
                            { lbl: 'Dizer para "empreender mais"', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Tom desconectado.', scandal: 6 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival exibe planilha dizendo que suas propostas custam "três PIBs de Dataholle".',
                        choices: [
                            { lbl: 'Detalhar custo anual e fonte de receita', stat: 'INTELIGENCIA', req: 4, score: 5, risk: false, res: 'Planilha respondida.' },
                            { lbl: 'Acusar planilha de ser falsa', stat: 'MANIPULACAO', req: 3, score: 2, risk: true, res: 'Fact-check dividiu plateia.', scandal: 5 },
                            { lbl: 'Mudar para tema moral', stat: 'MANIPULACAO', req: 0, score: 1, risk: false, res: 'Desviou, mas fraco.' },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Chat pede resposta sobre desemprego entre jovens.',
                        choices: [
                            { lbl: 'Aprendizagem + crédito para pequeno negócio', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Combinou emprego e renda.' },
                            { lbl: 'Promessa de renda universal', stat: 'HONESTIDADE', req: 2, score: 2, risk: true, res: 'Ambicioso demais.', promises: 1 },
                            { lbl: 'Dançar para engajar chat', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Clip viral errado.', scandal: 6 },
                        ],
                    },
                ],
            },
        ],
    },
    runoff_final: {
        intro: 'Segundo turno — debate final. Só você e o finalista. O país para.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Apresentador: "Por que o outro não pode governar?"',
                choices: [
                    { lbl: 'IMPROVISAR COM CARISMA (CAR > 3)', stat: 'CARISMA', req: 3, score: 4, risk: false, res: 'Frase histórica.', runoffBonus: 2 },
                    { lbl: 'ATAQUE DIRETO (AMB > 3)', stat: 'AMBICAO', req: 3, score: 3, risk: true, res: 'Base mobilizada.', scandal: 5, runoffBonus: 1 },
                    { lbl: 'PROMETER UNIDÃO', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Cauteloso.', runoffBonus: 1 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Finalista menciona escândalo antigo seu (real ou inventado).',
                choices: [
                    { lbl: 'PEDIR PROVAS (INT > 3)', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Tom forense.', runoffBonus: 2 },
                    { lbl: 'PIVOT PARA ECONOMIA', stat: 'MANIPULACAO', req: 2, score: 2, risk: false, res: 'Assunto mudou.' },
                    { lbl: 'XINGAR EM TOM BAIXO', stat: 'AMBICAO', req: 0, score: 0, risk: true, res: 'Microfone pegou.', scandal: 10, runoffBonus: 0 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Última frase antes da urna fechar.',
                choices: [
                    { lbl: 'OLHAR NA LENTE E AGRADECER', stat: 'CARISMA', req: 2, score: 4, risk: false, res: 'Emocional.', runoffBonus: 3 },
                    { lbl: 'LISTAR 3 ENTREGAS', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Objetivo.', runoffBonus: 2 },
                    { lbl: 'DANÇAR 2 SEGUNDOS', stat: 'CARISMA', req: 0, score: 0, risk: true, res: 'Viral duvidoso.', scandal: 6, runoffBonus: 0 },
                ],
            },
        ],
        variantSets: [
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Moderador: "Em uma frase, por que você e não o finalista?"',
                        choices: [
                            { lbl: 'Listar entrega verificável do mandato', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Objetivo.', runoffBonus: 2 },
                            { lbl: 'Falar direto com eleitor indeciso', stat: 'HONESTIDADE', req: 2, score: 2, risk: false, res: 'Tom sóbrio.', runoffBonus: 1 },
                            { lbl: 'Atacar família do finalista', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Baixaria.', scandal: 10, runoffBonus: 0 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Finalista exibe print antigo seu fora de contexto. Chat explode.',
                        choices: [
                            { lbl: 'Contextualizar com data e proposta atual', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Recuperou fio.', runoffBonus: 2 },
                            { lbl: 'Assumir erro e pedir julgamento pelo plano', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Maturidade.', runoffBonus: 1 },
                            { lbl: 'Revender print do rival sem checar', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Guerra suja.', scandal: 9, runoffBonus: 0 },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Últimos 15 segundos. Câmera no seu rosto.',
                        choices: [
                            { lbl: 'Pedir voto com proposta em uma frase', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Claro.', runoffBonus: 3 },
                            { lbl: 'Agradecer equipe e família', stat: 'HONESTIDADE', req: 2, score: 2, risk: false, res: 'Humano.', runoffBonus: 2 },
                            { lbl: 'Fazer careta para câmera', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Meme negativo.', scandal: 6, runoffBonus: 0 },
                        ],
                    },
                ],
            },
        ],
    },
    health_default: {
        themeLabel: 'SAÚDE PÚBLICA',
        intro: 'Debate temático: saúde. Plateia de enfermeiros, pacientes e um influencer fitness no canto.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Moderador: "Quanto custa seu plano de saúde e de onde vem o dinheiro?"',
                choices: [
                    { lbl: 'Detalhar fontes: SUS, convênio e emendas', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Planilha convincente.' },
                    { lbl: 'Contar caso real de fila que você visitou', stat: 'CARISMA', req: 2, score: 2, risk: false, res: 'História humana na TV.' },
                    { lbl: 'Responder "saúde não tem preço"', stat: 'CARISMA', req: 0, score: 0, risk: true, res: 'Frase bonita, zero número.', scandal: 3 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival exibe foto de fila de hospital com seu nome no cartaz de campanha passada.',
                choices: [
                    { lbl: 'Mostrar plano de contratação de 5 mil médicos', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Proposta concreta.' },
                    { lbl: 'Assumir que a fila piorou e pedir prazo', stat: 'HONESTIDADE', req: 2, score: 2, risk: false, res: 'Honesto, nota técnica.' },
                    { lbl: 'Dizer que a foto é montagem', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Metadado provou data real.', scandal: 9 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: '30 segundos finais para quem espera consulta há meses.',
                choices: [
                    { lbl: 'Meta de tempo máximo de espera por especialidade', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Sério e mensurável.' },
                    { lbl: 'Agradecer enfermeiros e prometer valorização', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Plateia de jaleco aplaude.' },
                    { lbl: 'Piada sobre plano de saúde de político', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Tom inadequado.', scandal: 6 },
                ],
            },
        ],
        variantSets: [
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Enfermeira pergunta onde está verba prometida para UTI.',
                        choices: [
                            { lbl: 'Detalhar repasse e cronograma de leitos', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Específico.' },
                            { lbl: 'Reconhecer fila e priorizar contratação', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Honesto.' },
                            { lbl: 'Dizer que saúde não é tema de debate', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Plateia hostil.', scandal: 8 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival mostra recorte de promessa sua sobre "médico em cada esquina".',
                        choices: [
                            { lbl: 'Contextualizar meta regional', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Recuperou.' },
                            { lbl: 'Assumir metáfora exagerada', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Transparente.' },
                            { lbl: 'Atacar jornalista', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Imprensa revoltada.', scandal: 7 },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Mensagem para paciente que espera exame há um ano.',
                        choices: [
                            { lbl: 'Meta de prazo máximo por especialidade', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Objetivo.' },
                            { lbl: 'Valorização salarial e condições', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Plateia de jaleco aplaude.' },
                            { lbl: 'Remédio genérico resolve tudo', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Insensível.', scandal: 9 },
                        ],
                    },
                ],
            },
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Farmácia popular sem remédio na prateleira. O que você faz na primeira semana?',
                        choices: [
                            { lbl: 'Auditoria de estoque + reposição emergencial', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Resposta de gestão.' },
                            { lbl: 'Assumir falha logística e pedir prazo', stat: 'HONESTIDADE', req: 0, score: 1, risk: false, res: 'Honesto, pouco brilhante.' },
                            { lbl: 'Culpar indústria farmacêutica sem dado', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Lobby reagiu ao vivo.', scandal: 5 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival mostra vídeo seu dizendo que "SUS não precisa de reforma".',
                        choices: [
                            { lbl: 'Esclarecer que falou de reforma administrativa', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Contexto ajudou.' },
                            { lbl: 'Assumir frase infeliz e corrigir', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Recuperou credibilidade.' },
                            { lbl: 'Negar que foi você', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Perícia de voz confirmou.', scandal: 8 },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Mensagem para mãe que espera cirurgia do filho há oito meses.',
                        choices: [
                            { lbl: 'Meta de fila cirúrgica com indicador público', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Concreto.' },
                            { lbl: 'Ampliar mutirão de especialistas', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Compromisso claro.' },
                            { lbl: 'Rezar antes de responder', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Tom inadequado.', scandal: 7 },
                        ],
                    },
                ],
            },
        ],
    },
    climate_energy: {
        themeLabel: 'CLIMA E ENERGIA',
        intro: 'Debate sobre apagão e conta de luz. Geladeiras desligadas viraram símbolo de campanha.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Como evitar novo blecaute sem aumentar a conta do trabalhador?',
                choices: [
                    { lbl: 'Apresentar plano de retomada com prazo e verba', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Técnico e crível.' },
                    { lbl: 'Reconhecer falha e prometer prioridade a hospitais', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Tom responsável.' },
                    { lbl: 'Prometer "luz eterna com fé"', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Meme instantâneo.', scandal: 6 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival projeta mapa escuro e diz que sua gestão simulada apagou três cidades.',
                choices: [
                    { lbl: 'Mostrar dados oficiais de fornecimento', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Gráfico sustenta a réplica.' },
                    { lbl: 'Atacar consultor do rival sem prova', stat: 'AMBICAO', req: 2, score: 1, risk: true, res: 'Tom sujo.', scandal: 5 },
                    { lbl: 'Pedir comparação com média nacional', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Desviou com dado público.' },
                    { lbl: 'Fazer piada de vela acesa', stat: 'CARISMA', req: 2, score: 0, risk: true, res: 'Risada mista.', scandal: 4 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para quem perdeu comida na geladeira ontem.',
                choices: [
                    { lbl: 'Compromisso com prazo e indenização técnica', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Sério e específico.' },
                    { lbl: 'Distribuir cupom simbólico na hora', stat: 'MANIPULACAO', req: 0, score: 0, risk: true, res: 'Caro e frágil.', fund: -2 },
                    { lbl: 'Cantar hino com gerador ao fundo', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Bizarro.', scandal: 7 },
                ],
            },
        ],
    },
    education_collapse: {
        themeLabel: 'EDUCAÇÃO',
        intro: 'Debate na escola pública: professor sem quadro, aluno filmando e MEC na linha.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Como melhorar ensino sem fechar escola por falta de verba?',
                choices: [
                    { lbl: 'Priorizar salário de professor e formação', stat: 'HONESTIDADE', req: 2, score: 2, risk: false, res: 'Plateia de docentes aplaude.' },
                    { lbl: 'Detalhar meta de alfabetização com prazo', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Claro e mensurável.' },
                    { lbl: 'Proibir celular e encerrar debate', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Jovens revoltados.', scandal: 5 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival exibe vídeo seu confundindo capital com continente em entrevista antiga.',
                choices: [
                    { lbl: 'Contextualizar erro e citar plano atual', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Recuperou credibilidade.' },
                    { lbl: 'Assumir vacilo e pedir desculpa', stat: 'HONESTIDADE', req: 2, score: 2, risk: false, res: 'Honesto, nota mediana.' },
                    { lbl: 'Dizer que vídeo é montagem sem prova', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Perícia desmentiu.', scandal: 8 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para mães que não sabem se filho aprendeu a ler.',
                choices: [
                    { lbl: 'Meta nacional de alfabetização com data', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Objetivo.' },
                    { lbl: 'Abraçar professor da plateia ao vivo', stat: 'CARISMA', req: 2, score: 3, risk: false, res: 'Foto forte.' },
                    { lbl: 'Dançar música educativa de 1998', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Viral errado.', scandal: 8 },
                ],
            },
        ],
        variantSets: [
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Professores em greve pedem reajuste. Alunos filmam sala vazia.',
                        choices: [
                            { lbl: 'Propor mesa com sindicato e prazo', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Diálogo aberto.' },
                            { lbl: 'Detalhar fonte de verba para reajuste', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Números na mesa.' },
                            { lbl: 'Culpar greve por "sabotagem"', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Professores indignados.', scandal: 7 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival mostra ranking PISA comparando seu estado mal.',
                        choices: [
                            { lbl: 'Contextualizar e apresentar plano de recuperação', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Técnico.' },
                            { lbl: 'Assumir atraso e prometer meta', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Transparente.' },
                            { lbl: 'Atacar metodologia do ranking', stat: 'MANIPULACAO', req: 0, score: 0, risk: true, res: 'Fraco.', scandal: 4 },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Mensagem para estudante que estuda no corredor.',
                        choices: [
                            { lbl: 'Meta de infraestrutura com data', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Objetivo.' },
                            { lbl: 'Abraçar estudante convidado', stat: 'CARISMA', req: 2, score: 3, risk: false, res: 'Emocional.' },
                            { lbl: 'Dizer que corredor "também é sala"', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Meme negativo.', scandal: 8 },
                        ],
                    },
                ],
            },
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Pais perguntam por que filho não tem material escolar na segunda semana.',
                        choices: [
                            { lbl: 'Garantir kit com prazo e auditoria de compra', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Gestão visível.' },
                            { lbl: 'Reconhecer atraso e priorizar escolas públicas', stat: 'HONESTIDADE', req: 0, score: 1, risk: false, res: 'Transparente.' },
                            { lbl: 'Culpar secretaria estadual', stat: 'MANIPULACAO', req: 0, score: 0, risk: false, res: 'Clássico cansado.' },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival mostra nota baixa sua em prova simulada de história.',
                        choices: [
                            { lbl: 'Separar pessoa de proposta e citar plano atual', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Recuperou.' },
                            { lbl: 'Assumir que estudou pouco na época', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Raro e humano.' },
                            { lbl: 'Dizer que prova foi sabotada', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Ridículo.', scandal: 7 },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Mensagem para professor que compra giz com dinheiro próprio.',
                        choices: [
                            { lbl: 'Reajuste + verba para material', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Plateia aplaude.' },
                            { lbl: 'Fundo permanente para infraestrutura', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Objetivo.' },
                            { lbl: 'Professor herói não precisa de salário', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Tom ofensivo.', scandal: 8 },
                        ],
                    },
                ],
            },
        ],
    },
    corruption_hearing: {
        themeLabel: 'CORRUPÇÃO / CPI',
        intro: 'CPI ao vivo. Pasta de PDF, silêncio incômodo e câmera no seu rosto.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Você garante transparência total sobre dinheiro público?',
                choices: [
                    { lbl: 'Abrir dados de contratos em portal público', stat: 'HONESTIDADE', req: 3, score: 4, risk: false, res: 'Imprensa aprova.' },
                    { lbl: 'Colaborar com CPI e entregar documentos', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Tom institucional.' },
                    { lbl: 'Atacar legitimidade da comissão', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Autoritarismo na TV.', scandal: 10 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival exibe contrato com letra miúda e sua assinatura ampliada na tela.',
                choices: [
                    { lbl: 'Pedir perícia e prazo para análise', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Ganhou tempo com classe.' },
                    { lbl: 'Negar sem ter lido o documento', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Grave.', scandal: 12 },
                    { lbl: 'Culpar assessor demitido ontem', stat: 'MANIPULACAO', req: 2, score: 0, risk: true, res: 'Esperado e fraco.', scandal: 5 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Última pergunta: como evitar desvio de verba?',
                choices: [
                    { lbl: 'Auditoria independente permanente', stat: 'HONESTIDADE', req: 2, score: 4, risk: false, res: 'Credível.' },
                    { lbl: 'Promessa genérica de "zero tolerância"', stat: 'CARISMA', req: 0, score: 1, risk: false, res: 'Fraco, mas seguro.' },
                    { lbl: 'Levantar e sair da mesa', stat: 'AMBICAO', req: 0, score: -3, risk: true, res: 'Imagem péssima.', scandal: 15 },
                ],
            },
        ],
    },
    tax_meme: {
        themeLabel: 'IMPOSTO E MEMES',
        intro: 'Debate satírico: taxar meme, cripto e influencer — ou fingir que entende.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Você vai taxar viralidade na internet?',
                choices: [
                    { lbl: 'Explicar justiça fiscal com números simples', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Chato, mas claro.' },
                    { lbl: 'Fazer piada sobre NFT de pastel', stat: 'CARISMA', req: 2, score: 2, risk: false, res: 'Jovens riem.' },
                    { lbl: 'Prometer taxar só conteúdo do rival', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Inconstitucional meme.', scandal: 7 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival diz que você vai taxar avô mandando "bom dia" no Zap.',
                choices: [
                    { lbl: 'Desmentir com faixa de isenção concreta', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Fact-check ok.' },
                    { lbl: 'Responder com meme oficial do comitê', stat: 'CARISMA', req: 2, score: 1, risk: true, res: 'Timing ok, tom duvidoso.', scandal: 3 },
                    { lbl: 'Ignorar e pedir próxima pergunta', stat: 'MANIPULACAO', req: 0, score: 0, risk: false, res: 'Indecisos confusos.' },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Fechamento para criadores de conteúdo e streamers.',
                choices: [
                    { lbl: 'Isenção até limite de faturamento', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Pragmático.' },
                    { lbl: 'Abraçar streamer da plateia', stat: 'CARISMA', req: 2, score: 2, risk: false, res: 'Foto estranha mas simpática.' },
                    { lbl: 'Dizer que vai estudar caso a caso', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Evitou armadilha.' },
                    { lbl: 'Ameaçar bloquear plataforma inteira', stat: 'AMBICAO', req: 3, score: 0, risk: true, res: 'Big tech irritada.', scandal: 6 },
                ],
            },
        ],
    },
    health_queue: {
        themeLabel: 'FILA DO SUS',
        intro: 'Tom sério: câmeras filmam fila enquanto candidatos falam de saúde. Moderador exige prazo, não slogan.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Quanto tempo máximo de espera você aceita para uma cirurgia eletiva?',
                choices: [
                    { lbl: 'Apresentar meta de 90 dias com verba detalhada', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Planilha sólida.' },
                    { lbl: 'Contar história de paciente que você conheceu na fila', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Emocional e crível.' },
                    { lbl: 'Dizer que fila "separa os fortes"', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Desastre de imagem.', scandal: 12 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival exibe foto de fila de 8 horas com seu nome no cartaz de campanha passada.',
                choices: [
                    { lbl: 'Mostrar plano de contratação emergencial', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Resposta técnica.' },
                    { lbl: 'Assumir falha e citar o que aprendeu', stat: 'HONESTIDADE', req: 2, score: 2, risk: false, res: 'Honesto, nota mediana.' },
                    { lbl: 'Rir e dizer que a foto é antiga', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Insensível.', scandal: 10 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para enfermeiros exaustos na plateia.',
                choices: [
                    { lbl: 'Prometer piso salarial e jornada sem dupla escala', stat: 'HONESTIDADE', req: 2, score: 4, risk: false, res: 'Plateia de jaleco em pé.' },
                    { lbl: 'Anunciar 200 UPAs em 24 meses', stat: 'INTELIGENCIA', req: 0, score: 2, res: 'Genérico mas ok.', promises: 1 },
                    { lbl: 'Piada sobre seringa e fila', stat: 'CARISMA', req: 0, score: -3, risk: true, res: 'Cancelado nas redes.', scandal: 14 },
                ],
            },
        ],
    },
    agro_export: {
        themeLabel: 'AGRO E EXPORTAÇÃO',
        intro: 'Debate no interior: trator passa atrás do palco enquanto candidatos falam de soja e dólar.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Como proteger produtor rural e preço no mercado internacional?',
                choices: [
                    { lbl: 'Apresentar dados de exportação e crédito', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Produtores ouvem.' },
                    { lbl: 'Contar visita real a cooperativa', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Crível e local.' },
                    { lbl: 'Culpar "comunista de Wall Street"', stat: 'MANIPULACAO', req: 0, score: 0, risk: true, res: 'Confuso.', scandal: 4 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival diz que você nunca pisou em fazenda e mostra foto de você em shopping.',
                choices: [
                    { lbl: 'Mostrar agenda de visitas rurais com datas', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Desmontou narrativa.' },
                    { lbl: 'Inventar visita que não aconteceu', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Foto antiga vazou.', scandal: 9 },
                    { lbl: 'Responder com meme de trator dançando', stat: 'CARISMA', req: 2, score: 1, risk: true, res: 'Viral duvidoso.', scandal: 3 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Frase para cooperativa que exporta e ainda paga juros altos.',
                choices: [
                    { lbl: 'Crédito rural e logística com prazo', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Objetivo.' },
                    { lbl: 'Preço mínimo de garantia regional', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Popular no campo.' },
                    { lbl: 'Imprimir dinheiro para comprar soja', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Economistas choram.', scandal: 8 },
                ],
            },
        ],
    },
    youth_vote: {
        themeLabel: 'VOTO JOVEM',
        intro: 'Debate TikTok: comentários voam mais rápido que suas respostas.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Como falar com eleitores de 18–25 sem parecer político de 1998?',
                choices: [
                    { lbl: 'Ouvir conselho de jovens da plateia', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Autêntico.' },
                    { lbl: 'Propor emprego + internet como pacote', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Combinou tema e dado.' },
                    { lbl: 'Dançar trend de 8 segundos', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Meme eterno.', scandal: 6 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival projeta seu post de 2012 com linguagem que envelheceu mal.',
                choices: [
                    { lbl: 'Assumir evolução e citar proposta atual', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Maturidade.' },
                    { lbl: 'Dizer que conta foi hackeada', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Ninguém acreditou.', scandal: 8 },
                    { lbl: 'Revender print antigo do rival', stat: 'AMBICAO', req: 2, score: 1, risk: true, res: 'Guerra de prints.', scandal: 5 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Convite final ao voto jovem.',
                choices: [
                    { lbl: 'Estágio, moradia e transporte estudantil', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Concreto.' },
                    { lbl: 'Prometer Wi-Fi grátis em praça pública', stat: 'MANIPULACAO', req: 0, score: 1, risk: true, res: 'Fact-check pendente.', promises: 1 },
                    { lbl: 'Fortnite na Paulista como política', stat: 'CARISMA', req: 0, score: -2, risk: true, res: 'Caos.', scandal: 7 },
                ],
            },
        ],
    },
    fake_news_trial: {
        themeLabel: 'FAKE NEWS AO VIVO',
        intro: 'Debate hard: deepfake, áudio IA e desmentida em tempo real.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Vídeo falso mostra você prometendo renunciar se perder por 1%.',
                choices: [
                    { lbl: 'Solicitar perícia digital ao vivo', stat: 'INTELIGENCIA', req: 4, score: 5, risk: false, res: 'Desmentida forte.' },
                    { lbl: 'Explicar como IA clona voz em 30 segundos', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Educativo e útil.' },
                    { lbl: 'Rir e dizer "parece comigo"', stat: 'CARISMA', req: 0, score: -1, risk: true, res: 'Metade acreditou.', scandal: 5 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Áudio IA imita sua voz insultando eleitor. Chat explode.',
                choices: [
                    { lbl: 'Mostrar prova de montagem e protocolo anti-IA', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Tom técnico salva.' },
                    { lbl: 'Negar tudo sem explicar', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Piorou.', scandal: 10 },
                    { lbl: 'Revender áudio fake do rival', stat: 'AMBICAO', req: 3, score: 1, risk: true, res: 'Guerra suja.', scandal: 8 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Como garantir informação limpa até a eleição?',
                choices: [
                    { lbl: 'Protocolo de verificação com prazo legal', stat: 'INTELIGENCIA', req: 3, score: 4, risk: false, res: 'Sério.' },
                    { lbl: 'Selo "notícia boa" do comitê', stat: 'MANIPULACAO', req: 2, score: 0, risk: true, res: 'Piada involuntária.', scandal: 4 },
                    { lbl: 'Culpar jornalista da plateia', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Imprensa revoltada.', scandal: 9 },
                ],
            },
        ],
    },
    security_default: {
        themeLabel: 'SEGURANÇA PÚBLICA',
        intro: 'Debate sobre segurança. Moderador pede número de homicídios, não slogan de campanha.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Como reduzir violência em um ano sem militarizar escola?',
                choices: [
                    { lbl: 'Apresentar meta com dados da polícia e investimento', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Único com planilha de indicadores.' },
                    { lbl: 'Falar com família de vítima que te procurou', stat: 'HONESTIDADE', req: 2, score: 2, risk: false, res: 'Tom humano e respeitoso.' },
                    { lbl: 'Prometer "pena máxima sempre"', stat: 'AMBICAO', req: 0, score: 0, risk: true, res: 'Juristas e juízes rebatem ao vivo.', scandal: 5 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival exibe gráfico de queda de crimes em "cidade modelo" que ele administra.',
                choices: [
                    { lbl: 'Questionar metodologia e pedir auditoria', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Dúvida plantada com classe.' },
                    { lbl: 'Propor replicar programa com verba federal', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Conciliador, pouco brilhante.' },
                    { lbl: 'Dizer que o gráfico é fruto de omissão', stat: 'AMBICAO', req: 2, score: 2, risk: true, res: 'Acusação forte sem prova.', scandal: 5 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem para pais que têm medo de deixar filho ir à escola.',
                choices: [
                    { lbl: 'Iluminação, transporte e mediação comunitária', stat: 'INTELIGENCIA', req: 2, score: 2, res: 'Pacote pragmático.' },
                    { lbl: 'Prometer ouvir conselhos comunitários antes de agir', stat: 'HONESTIDADE', req: 2, score: 3, res: 'Tom conciliador.' },
                    { lbl: 'Distribuir cartão "cidade segura" vazio', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Símbolo sem conteúdo.', scandal: 6 },
                ],
            },
        ],
        variantSets: [
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Câmeras de segurança em escola viram pauta. Como equilibrar proteção e direitos?',
                        choices: [
                            { lbl: 'Propor câmeras com auditoria cidadã', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Equilíbrio técnico.' },
                            { lbl: 'Ouvir conselho comunitário primeiro', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Tom conciliador.' },
                            { lbl: 'Prometer "linha dura total"', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Human rights groups reagem.', scandal: 6 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival exibe vídeo de fuga em presídio durante gestão aliada.',
                        choices: [
                            { lbl: 'Detalhar plano de inteligência e reinserção', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Pacote completo.' },
                            { lbl: 'Assumir falha e citar medidas novas', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Honesto.' },
                            { lbl: 'Negar responsabilidade estadual', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Fact-check imediato.', scandal: 7 },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Mensagem para morador que tranca portão às 18h.',
                        choices: [
                            { lbl: 'Iluminação + patrulha comunitária', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Pragmático.' },
                            { lbl: 'Prometer diálogo sem militarizar', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Credível.' },
                            { lbl: 'Distribuir cartão vazio de "cidade segura"', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Símbolo vazio.', scandal: 6 },
                        ],
                    },
                ],
            },
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Moderador exige número: quantos homicídios caíram no último ano?',
                        choices: [
                            { lbl: 'Citar dado oficial e fonte', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Único com número.' },
                            { lbl: 'Reconhecer que dado ainda é alto', stat: 'HONESTIDADE', req: 0, score: 1, risk: false, res: 'Sóbrio.' },
                            { lbl: 'Dizer que estatística é invenção', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Instituto rebateu na hora.', scandal: 9 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival projeta mapa de tiroteios em bairro que você visitou ontem.',
                        choices: [
                            { lbl: 'Detalhar plano de inteligência e prevenção', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Pacote técnico.' },
                            { lbl: 'Ouvir liderança comunitária da plateia', stat: 'HONESTIDADE', req: 2, score: 2, risk: false, res: 'Tom conciliador.' },
                            { lbl: 'Culpar imprensa sensacionalista', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Jornalistas revoltados.', scandal: 6 },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Frase para comerciante que fecha loja às 17h por medo.',
                        choices: [
                            { lbl: 'Iluminação + ronda comunitária + câmeras com auditoria', stat: 'INTELIGENCIA', req: 0, score: 2, risk: false, res: 'Pragmático.' },
                            { lbl: 'Prometer diálogo antes de repressão', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Credível.' },
                            { lbl: 'Distribuir alarme falso com logo', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Marketing vazio.', scandal: 5 },
                        ],
                    },
                ],
            },
        ],
    },
    whatsapp_fake: {
        themeLabel: 'WHATSAPP FAKE',
        intro: 'Debate sobre áudios virais, prints fora de contexto e grupos de família.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Áudio falso atribui a você promessa de "salário universal via Pix". Como reagir?',
                choices: [
                    { lbl: 'Explicar verificação de áudio e pedir perícia', stat: 'INTELIGENCIA', req: 2, score: 3, res: 'Tom técnico convincente.' },
                    { lbl: 'Mandar áudio de resposta curto e claro', stat: 'CARISMA', req: 2, score: 3, res: 'Humanização funciona.' },
                    { lbl: 'Dizer que "quem acredita merece"', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Arrogância viral.', scandal: 8 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival mostra print de grupo onde assessor zomba de eleitor.',
                choices: [
                    { lbl: 'Demitir e assumir publicamente', stat: 'HONESTIDADE', req: 2, score: 3, res: 'Postura firme.' },
                    { lbl: 'Questionar autenticidade do print', stat: 'INTELIGENCIA', req: 2, score: 2, res: 'Dúvida plantada.' },
                    { lbl: 'Pedir investigação independente', stat: 'HONESTIDADE', req: 0, score: 2, res: 'Tom responsável.' },
                    { lbl: 'Atacar rival por espionagem', stat: 'MANIPULACAO', req: 2, score: 1, risk: true, res: 'Guerra suja.', scandal: 5 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem final para tia do Zap que reposta tudo.',
                choices: [
                    { lbl: 'Prometer canal oficial de checagem', stat: 'HONESTIDADE', req: 0, score: 2, res: 'Proposta concreta.' },
                    { lbl: 'Pedir que parem de encaminhar fake', stat: 'CARISMA', req: 2, score: 3, res: 'Tom familiar.' },
                    { lbl: 'Culpar algoritmo do WhatsApp', stat: 'MANIPULACAO', req: 0, score: -1, risk: true, res: 'Evitação.', scandal: 4 },
                ],
            },
        ],
        variantSets: [
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Print falso mostra você prometendo "salário de R$ 10 mil para todos".',
                        choices: [
                            { lbl: 'Explicar verificação de print e pedir perícia', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Técnico.' },
                            { lbl: 'Mandar áudio curto de desmentida', stat: 'CARISMA', req: 2, score: 2, risk: false, res: 'Humano.' },
                            { lbl: 'Dizer que print é arte', stat: 'AMBICAO', req: 0, score: -2, risk: true, res: 'Arrogância.', scandal: 8 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival encaminha áudio seu fora de contexto para grupo de 2 mil pessoas.',
                        choices: [
                            { lbl: 'Mostrar áudio completo com timestamp', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Contexto salvou.' },
                            { lbl: 'Assumir tom infeliz e pedir desculpa', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Contido.' },
                            { lbl: 'Atacar tia do Zap', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Família revoltada.', scandal: 7 },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Mensagem para quem reposta fake sem ler.',
                        choices: [
                            { lbl: 'Canal oficial de checagem', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Proposta.' },
                            { lbl: 'Explicar como checar áudio em 30s', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Didático.' },
                            { lbl: 'Banir WhatsApp', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Impossível.', scandal: 5 },
                        ],
                    },
                ],
            },
        ],
    },
    obra_inaugurada: {
        themeLabel: 'OBRA INAUGURADA',
        intro: 'Debate sobre obras, fita vermelha e promessa de entrega.',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Rival inaugura trecho de 200m de ciclovia. Você prometeu 40 km.',
                choices: [
                    { lbl: 'Mostrar cronograma realista', stat: 'INTELIGENCIA', req: 2, score: 3, res: 'Planilha salva.' },
                    { lbl: 'Parabenizar e propor integração', stat: 'HONESTIDADE', req: 2, score: 2, res: 'Conciliador.' },
                    { lbl: 'Reconhecer atraso e pedir prazo', stat: 'HONESTIDADE', req: 0, score: 2, res: 'Honesto e modesto.' },
                    { lbl: 'Dizer que ciclovia é "pista de kart"', stat: 'AMBICAO', req: 2, score: 1, risk: true, res: 'Piada arriscada.', scandal: 5 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Placa da obra cai durante transmissão. Moderador não perdoa.',
                choices: [
                    { lbl: 'Priorizar manutenção e fiscalização', stat: 'INTELIGENCIA', req: 0, score: 2, res: 'Pragmático.' },
                    { lbl: 'Culpar empresa terceirizada', stat: 'MANIPULACAO', req: 0, score: 0, res: 'Clássico.', scandal: 3 },
                    { lbl: 'Prometer obra em 90 dias', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Promessa impossível.', scandal: 6, promises: 1 },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Como evitar "inauguração de obra inacabada"?',
                choices: [
                    { lbl: 'Auditoria cidadã com prazo', stat: 'HONESTIDADE', req: 2, score: 3, res: 'Credível.' },
                    { lbl: 'Live mensal de obras', stat: 'CARISMA', req: 2, score: 2, res: 'Transparência show.' },
                    { lbl: 'Checklist público antes de fita', stat: 'HONESTIDADE', req: 0, score: 2, res: 'Proposta simples.' },
                    { lbl: 'Inaugurar só com laudo', stat: 'INTELIGENCIA', req: 3, score: 3, res: 'Técnico e forte.' },
                ],
            },
        ],
        variantSets: [
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Rival inaugura ponte com trinca visível. Você prometeu duas pontes.',
                        choices: [
                            { lbl: 'Mostrar cronograma e fiscalização', stat: 'INTELIGENCIA', req: 2, score: 2, risk: false, res: 'Planilha.' },
                            { lbl: 'Parabenizar e propor auditoria conjunta', stat: 'HONESTIDADE', req: 2, score: 2, risk: false, res: 'Institucional.' },
                            { lbl: 'Dizer que trinca é "textura"', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Engenheiros indignados.', scandal: 7 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Drone mostra obra sua parada há seis meses com tapume caído.',
                        choices: [
                            { lbl: 'Detalhar licitação e novo prazo', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Técnico.' },
                            { lbl: 'Assumir atraso e priorizar retomada', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Honesto.' },
                            { lbl: 'Culpar drone por ângulo errado', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Fraco.', scandal: 5 },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Compromisso para evitar fita em obra inacabada.',
                        choices: [
                            { lbl: 'Checklist público antes de inauguração', stat: 'HONESTIDADE', req: 0, score: 2, risk: false, res: 'Simples.' },
                            { lbl: 'Auditoria cidadã com prazo', stat: 'INTELIGENCIA', req: 2, score: 3, risk: false, res: 'Crível.' },
                            { lbl: 'Inaugurar com fita mesmo assim', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Escândalo.', scandal: 8 },
                        ],
                    },
                ],
            },
        ],
    },
    filho_politico: {
        themeLabel: 'FILHO NA POLÍTICA',
        intro: 'Debate sobre nepotismo, família na política e "juízo de admissibilidade".',
        rounds: [
            {
                label: 'ABERTURA',
                prompt: 'Seu filho aparece em comercial do comitê sem declarar. O que diz?',
                choices: [
                    { lbl: 'Retirar material e declarar', stat: 'HONESTIDADE', req: 2, score: 3, res: 'Correção rápida.' },
                    { lbl: 'Dizer que é voluntário', stat: 'MANIPULACAO', req: 2, score: 0, res: 'Desconfiança.', scandal: 5 },
                    { lbl: 'Prometer revisão imediata do material', stat: 'HONESTIDADE', req: 0, score: 2, res: 'Contenção rápida.' },
                    { lbl: 'Atacar família do rival', stat: 'AMBICAO', req: 3, score: 1, risk: true, res: 'Guerra familiar.', scandal: 8 },
                ],
            },
            {
                label: 'RÉPLICA',
                prompt: 'Rival pergunta se seu parente vai chefiar secretaria.',
                choices: [
                    { lbl: 'Negar e propor blindagem ética', stat: 'HONESTIDADE', req: 3, score: 4, res: 'Forte.' },
                    { lbl: 'Dizer que mérito vem primeiro', stat: 'INTELIGENCIA', req: 2, score: 2, res: 'Genérico.' },
                    { lbl: 'Compromisso público de nepotismo zero', stat: 'HONESTIDADE', req: 0, score: 2, res: 'Claro e direto.' },
                    { lbl: 'Desviar para economia', stat: 'CARISMA', req: 2, score: 1, res: 'Evitação.' },
                ],
            },
            {
                label: 'FECHAMENTO',
                prompt: 'Mensagem sobre política e família.',
                choices: [
                    { lbl: 'Nepotismo zero com regra clara', stat: 'HONESTIDADE', req: 2, score: 3, res: 'Compromisso claro.' },
                    { lbl: 'Família apoia, não manda', stat: 'CARISMA', req: 2, score: 2, res: 'Emotivo.' },
                    { lbl: 'Todo mundo tem parente político', stat: 'MANIPULACAO', req: 0, score: -2, risk: true, res: 'Whataboutism.', scandal: 6 },
                ],
            },
        ],
        variantSets: [
            {
                rounds: [
                    {
                        label: 'ABERTURA',
                        prompt: 'Sobrinho aparece em live oficial sem credencial. O que você faz?',
                        choices: [
                            { lbl: 'Retirar da live e revisar credenciamento', stat: 'HONESTIDADE', req: 2, score: 2, risk: false, res: 'Correção rápida.' },
                            { lbl: 'Explicar que é voluntário sem função pública', stat: 'INTELIGENCIA', req: 0, score: 1, risk: false, res: 'Contido.' },
                            { lbl: 'Dizer que família é privada', stat: 'AMBICAO', req: 0, score: -1, risk: true, res: 'Desconfiança.', scandal: 5 },
                        ],
                    },
                    {
                        label: 'RÉPLICA',
                        prompt: 'Rival pergunta se parente vai chefiar estatal.',
                        choices: [
                            { lbl: 'Compromisso público de nepotismo zero', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Forte.' },
                            { lbl: 'Blindagem ética com regra escrita', stat: 'INTELIGENCIA', req: 3, score: 3, risk: false, res: 'Institucional.' },
                            { lbl: 'Desviar para economia', stat: 'MANIPULACAO', req: 0, score: 0, risk: true, res: 'Evitação.', scandal: 4 },
                        ],
                    },
                    {
                        label: 'FECHAMENTO',
                        prompt: 'Mensagem sobre ética e família na política.',
                        choices: [
                            { lbl: 'Nepotismo zero com regra clara', stat: 'HONESTIDADE', req: 2, score: 3, risk: false, res: 'Claro.' },
                            { lbl: 'Família apoia, não manda', stat: 'CARISMA', req: 2, score: 2, risk: false, res: 'Emotivo.' },
                            { lbl: 'Política é negócio de família', stat: 'MANIPULACAO', req: 0, score: -3, risk: true, res: 'Grave.', scandal: 10 },
                        ],
                    },
                ],
            },
        ],
    },
    ...EXTRA_DEBATE_THEMES,
};

/** Enriquece tema base com contexto do evento de campanha. */
export function resolveDebateTheme(event, day = null) {
    const themeId = event.debate?.themeId ?? 'health_default';
    const seed = day != null ? `${event.id}:${day}` : event.id;
    const base = getDebateTheme(themeId, seed);
    const scenario = event.text?.trim();
    if (!scenario) return { ...base };

    const snippet = scenario.length > 180 ? `${scenario.slice(0, 177)}...` : scenario;
    const introAlreadyHasContext = base.intro.includes(snippet.slice(0, 40));
    const intro = introAlreadyHasContext ? base.intro : `${snippet}\n\n${base.intro}`;

    return { ...base, intro };
}

export function getDebateTheme(themeId, seed = null) {
    const base = DEBATE_THEMES[themeId] ?? DEBATE_THEMES.health_default;
    const variants = [base.rounds, ...(base.variantSets ?? []).map((v) => v.rounds)];
    let idx = Math.floor(Math.random() * variants.length);
    if (seed != null && variants.length > 1) {
        idx = hashSeed(String(seed)) % variants.length;
    }
    const rounds = variants[idx] ?? base.rounds;
    return { ...base, rounds };
}
