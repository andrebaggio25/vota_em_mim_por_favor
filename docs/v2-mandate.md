# Vote em Mim, Por Favor — Design v2.0

**Documento:** Mandato, save, recandidatura e expansão de conteúdo  
**Status:** Especificação para implementação incremental  
**Tom:** Satira política brasileira (CRT P&B, DATAHOLLE, memes, CPI, promessas impossíveis)  
**Público:** Dev + roteiro de eventos  

---

## Sumário

1. [Visão e escopo](#1-visão-e-escopo)
2. [Estado atual (v1)](#2-estado-atual-v1)
3. [Save v2 — persistência completa](#3-save-v2--persistência-completa)
4. [Máquina de fases do jogo](#4-máquina-de-fases-do-jogo)
5. [Schema de estado (`campaign` v2)](#5-schema-de-estado-campaign-v2)
6. [Recursos do mandato (barras)](#6-recursos-do-mandato-barras)
7. [Sistema de promessas v2](#7-sistema-de-promessas-v2)
8. [Agenda mensal e pools de eventos](#8-agenda-mensal-e-pools-de-eventos)
9. [Schema de eventos do mandato](#9-schema-de-eventos-do-mandato)
10. [Cadeias narrativas do mandato](#10-cadeias-narrativas-do-mandato)
11. [Catálogo de eventos (satira) — exemplos prontos](#11-catálogo-de-eventos-satira--exemplos-prontos)
12. [Sessões especiais: CPI, Congresso, live](#12-sessões-especiais-cpi-congresso-live)
13. [Facções, oposição e herança da campanha](#13-facções-oposição-e-herança-da-campanha)
14. [Recandidatura (mini-campanha)](#14-recandidatura-mini-campanha)
15. [Finais e galeria v2](#15-finais-e-galeria-v2)
16. [UI / telas (mobile-first)](#16-ui--telas-mobile-first)
17. [Noticiário e briefings do mandato](#17-noticiário-e-briefings-do-mandato)
18. [Roteiro de implementação (incremental)](#18-roteiro-de-implementação-incremental)
19. [Produção de conteúdo em massa](#19-produção-de-conteúdo-em-massa)
20. [Metas de replay e balanceamento](#20-metas-de-replay-e-balanceamento)
21. [Riscos e fora de escopo](#21-riscos-e-fora-de-escopo)

---

## 1. Visão e escopo

### 1.1 O que é a v2

A v2 **não substitui** a campanha de 30 dias: ela **continua** depois da eleição, para jogadores que **venceram** (1º turno ou 2º turno). O jogador:

1. Cria candidato (já existe).
2. Corre 30 dias (já existe).
3. Passa pela apuração (já existe).
4. **Novo:** governa por **48 meses** (4 anos) com eventos mensais satíricos.
5. **Novo:** cumpre ou ignora **promessas concretas** com prazo e custo.
6. **Novo:** “organiza o país” via tags de setor (`economia`, `saude`, `obra`, etc.).
7. **Novo:** encara **recandidatura** (7–14 dias de campanha relâmpago + eleição herdando bônus/penalidade do mandato).
8. Recebe **finais de mandato / reeleição / impeachment / exílio midiático** na galeria.

### 1.2 Princípios de design

| Princípio | Aplicação |
|-----------|-----------|
| Reaproveitar motor | `event-picker`, `flags`, `chains`, `debate`, `relations`, `lifetimeSeen` |
| Um save, uma história | Slot único evoluído; export JSON opcional |
| Satira legível | Título em CAPS estilo manchete; texto 2–3 frases; opções com consequência clara |
| Mobile-first | Poucas barras; resumo do mês em uma tela |
| Incremental | MVP mandato 12 meses antes de 48; pools em lotes como `early-d` |

### 1.3 Definição de “vitória” na v2

| Camada | Vitória |
|--------|---------|
| Campanha v1 | ≥50% 1º turno ou top 2 + 2º turno |
| Mandato | Sobreviver 48 meses com aprovação > 0 (configurável) sem impeachment |
| Recandidatura | Repetir regra eleitoral v1 com modificadores |
| Run completa | Reeleição + final “lenda” ou derrota trágica na galeria |

Derrotas na eleição v1 **não** abrem mandato (opcional futuro: “governo paralelo” só como easter egg).

---

## 2. Estado atual (v1)

Referência rápida para quem implementa:

| Módulo | Arquivo | Função |
|--------|---------|--------|
| Save | `js/game/save.js` | `vempf_save_v1` → JSON no `localStorage` |
| Serialização | `campaign.js` → `getSerializableState` / `restoreState` | `player`, `opponents`, `campaign` |
| Persistência | `persist()` em vários pontos + `election-day.js` | Auto-save |
| Limpeza | `finishCampaign()` | `clearSave()` ao fim — **motivo comum de “não salva”** |
| Promessas | Contador `campaign.promises` | `promises-late.js`, `minPromises`, `promisesDebt` |
| Fases dia | `data/schedule.js` | `early` / `mid` / `late`, 4–6 eventos/dia |
| Eventos | `data/events/helpers.js` → `ev()` | Schema estendido |
| Cadeias | `data/event-chains.js` | Flags + follow-ups por `minDay` |

---

## 3. Save v2 — persistência completa

### 3.1 Problema percebido pelo jogador

- Save **existe**, mas some ao **terminar** campanha.
- **Um slot**, sem backup, sem troca de dispositivo.
- Botão **CONTINUAR** só aparece com `hasSave()` — pouca comunicação.

### 3.2 Chaves sugeridas

```text
vempf_save_v2          → estado principal (substitui v1 com migração)
vempf_save_meta_v2     → { savedAt, phase, month, day, playerName, version }
vempf_export_checksum   → opcional, validação simples
vempf_tutorial_seen_v1  → mantém
vempf_lifetime_seen     → mantém
vempf_lifetime_endings  → mantém
```

### 3.3 Política de quando gravar

| Momento | Ação |
|---------|------|
| Após cada opção de evento | `persist()` |
| Após resumo do mês | `persist()` |
| Após CPI / debate de mandato | `persist()` |
| `beforeunload` | `persist()` forçado |
| Vitória eleição **sem** apagar save | **Não** chamar `clearSave()` — transição para `phase: 'mandate'` |
| Nova campanha explícita | Confirmar → `clearSave()` |
| Fim da run completa (pós-reeleição ou impeachment) | `clearSave()` ou arquivar em `vempf_archive_v2[]` |

### 3.4 UI de save (baixo esforço, alto impacto)

- Menu inicial: `ÚLTIMO SAVE: MÊS 14/48 — APROVAÇÃO 38%` (ler `vempf_save_meta_v2`).
- Header do jogo: ícone disquete piscando ao gravar.
- Botões: **EXPORTAR SAVE** (JSON em clipboard ou download `.vempf.json`) e **IMPORTAR SAVE**.
- Tooltip: “Salva automaticamente neste navegador.”

### 3.5 Migração v1 → v2

```js
// Pseudocódigo
if (loadV1() && !loadV2()) {
  const v1 = loadV1();
  v1.campaign.phase = v1.campaign.day >= 30 ? 'election_pending' : 'campaign';
  v1.version = 2;
  saveV2(v1);
}
```

### 3.6 Schema `vempf_save_v2` (resumo)

Ver [seção 5](#5-schema-de-estado-campaign-v2). Campos novos obrigatórios:

- `version: 2`
- `campaign.phase`
- `campaign.month` (1–48)
- `campaign.mandate` (objeto de barras + log de promessas)
- `campaign.legacy` (herança da campanha: promessas feitas, escândalo, relações)

---

## 4. Máquina de fases do jogo

```mermaid
stateDiagram-v2
    [*] --> title
    title --> create: NOVA CAMPANHA
    title --> campaign: CONTINUAR (phase=campaign)
    create --> campaign: REGISTRAR
    campaign --> election: DIA 30+
    election --> mandate: VENCEU ELEIÇÃO
    election --> ending: PERDEU
    mandate --> recampaign: MÊS 46–48 aviso
    recampaign --> election_re: RECANDIDATURA
    election_re --> ending: RESULTADO
    mandate --> ending: IMPEACHMENT / COLAPSO
    ending --> title: GALERIA / NOVA CAMPANHA
```

### 4.1 `campaign.phase` (enum)

| Valor | Descrição |
|-------|-----------|
| `campaign` | Dias 1–30 (v1) |
| `election` | Apuração / 2º turno (v1) |
| `mandate` | Governo mensal |
| `recampaign` | 7–14 dias antes da eleição |
| `election_re` | Apuração da reeleição |
| `ended` | Tela de fim; save arquivado ou limpo |

### 4.2 Dispatcher único

Substituir chamadas diretas a `loadDay()` por:

```js
function loadTurn() {
  switch (campaign.phase) {
    case 'campaign': return loadCampaignDay();
    case 'mandate': return loadMandateMonth();
    case 'recampaign': return loadRecampaignDay();
    default: return;
  }
}
```

Arquivo sugerido: `js/game/turn-loader.js`.

---

## 5. Schema de estado (`campaign` v2)

### 5.1 Objeto `campaign` estendido

```js
{
  version: 2,
  phase: 'mandate',
  day: 30,                    // último dia de campanha se aplicável
  month: 1,                   // 1..48 no mandato
  votes: 52,                  // última intenção de voto (campanha / reeleição)
  scandal: 12,
  fund: 8,                    // caixa de campanha OU orçamento reservado
  promises: 4,                // contador legado (compat) = promiseLog.open.length
  difficulty: 'normal',
  flags: { lixeira: true, promessa_wifi: true },
  seenIds: ['ed_1', 'man_003'],
  eventQueue: ['man_014'],
  eventIndex: 0,
  eventTotal: 3,
  opponentRelations: { /* ... */ },
  tutorialDebateShown: true,

  mandate: {
    approval: 55,             // 0–100, substitui “votes” no mandato
    economy: 50,              // 0–100
    stability: 60,            // coalizão / Congresso
    budget: 10,               // pontos de ação mensais (gastar em promessas/obras)
    sectors: {
      saude: 30,
      educacao: 40,
      infra: 25,
      seguranca: 35,
    },
    promiseLog: [
      {
        id: 'prom_wifi_sertao',
        title: 'WIFI NO SERTÃO',
        monthCreated: 2,
        dueMonth: 10,
        cost: 2,
        sector: 'infra',
        status: 'open',       // open | fulfilled | broken | expired
        source: 'campaign',   // campaign | mandate_event
      },
    ],
    impeachmentMeter: 0,      // 0–100, ≥100 → final impeachment
    legacyScore: 0,           // calculado ao fim para galeria
  },

  legacy: {
    campaignPromises: 6,
    wonHow: 'win_landslide',
    startingApproval: 55,
    rivalsGrudges: { op_media: -2, op_populist: 1 },
  },
}
```

### 5.2 Efeitos de opção no mandato

Estender `applyOptionEffects` (ou `applyMandateEffects`):

| Campo opção | Efeito |
|-------------|--------|
| `approval` | ± em `mandate.approval` |
| `economy` | ± em `mandate.economy` |
| `stability` | ± coalizão |
| `budget` | ± `mandate.budget` |
| `sector` | `{ key: 'saude', delta: 5 }` |
| `scandal` | igual v1 |
| `fund` | orçamento / caixa |
| `promiseAdd` | push em `promiseLog` |
| `promiseFulfill` | id → `fulfilled` |
| `promiseBreak` | id → `broken`, +escândalo |
| `impeachment` | +`impeachmentMeter` |
| `flag` | set em `campaign.flags` |
| `vsOpponent` | relação + ganho rival |

---

## 6. Recursos do mandato (barras)

### 6.1 HUD DATAHOLLE (mandato)

Exibir no lugar do leaderboard de campanha (ou abaixo):

| Barra | Cor / estilo | Gameplay |
|-------|----------------|----------|
| **APROVAÇÃO** | Principal | < 15% por 2 meses → crise “governo paralisado”; < 0 → colapso |
| **ECONOMIA** | Tracejada | Eventos de inflação, “pacote”, emenda |
| **ESTABILIDADE** | Barras finas | Baixa → mais eventos `congresso` / CPI |
| **ORÇAMENTO** | Número 0–12 | Gasto em cumprir promessa / obra |

Setores (opcional no MVP): ícones pequenos `SAÚDE`, `OBRA`, `SEG` — sobem com eventos tagueados.

### 6.2 Conversão campanha → mandato

Ao vencer eleição:

```js
mandate.approval = clamp(votes + bonusHonestidade - scandal/5, 35, 65);
mandate.economy = 45 + random(-5, 5);
mandate.stability = 50 - (promises > 5 ? 10 : 0);
mandate.budget = difficulty === 'nightmare' ? 6 : 8;
// Migrar promises contadas para promiseLog genéricas
```

### 6.3 Falência / impeachment

| Gatilho | Final sugerido |
|---------|----------------|
| `impeachmentMeter >= 100` | `impeachment_full` |
| `approval < 5` por 3 meses | `mandate_collapsed` |
| `scandal >= 95` no mandato | `cpi_mandate` |
| Quebrar 5+ promessas vencidas | `promessas_cobradas` |

---

## 7. Sistema de promessas v2

### 7.1 Diferença do v1

| v1 | v2 |
|----|-----|
| Contador `promises` | **Lista** `promiseLog` com título, prazo, setor |
| Cobrança no `late` | Cobrança **todo mês** se `dueMonth <= month` e `open` |
| `promisesDebt` em opções | Eventos `mandate_due_*` injetados na fila |

### 7.2 Ciclo de vida

```text
PROMETER (campanha ou evento) → open
  → CUMPRIR (custo budget/fund) → fulfilled (+approval, -scandal)
  → IGNORAR / MENTIR → broken (+scandal, +impeachment)
  → dueMonth passou → expired (auto-evento de cobrança)
```

### 7.3 Eventos injetados por promessa vencida

Prioridade na fila mensal (como `getChainFollowUps`):

- `mandate_due_wifi` se `prom_wifi_sertao` expirou
- `mandate_cpi_promessas` se `open.length >= 4` e `month >= 12`

### 7.4 Promessas herdadas da campanha

Ao iniciar mandato, converter:

```js
for (let i = 0; i < campaign.promises; i++) {
  promiseLog.push({
    id: `legacy_promise_${i}`,
    title: pickFrom(LEGACY_PROMISE_TITLES),
    monthCreated: 0,
    dueMonth: 6 + i * 2,
    cost: 2,
    sector: randomSector(),
    status: 'open',
    source: 'campaign',
  });
}
```

**Títulos satíricos legado (pool):**

- WIFI NO SERTÃO COM 5G DE VERDADE
- METRÔ EM CIDADE SEM TRILHO
- CAFEZINHO GRÁTIS NO INSS
- DIA DE FOLGA NA SEGUNDA-FEIRA NACIONAL
- PIX AUTOMÁTICO TODO DIA 1
- HOSPITAL NA ESQUINA DE CADA BAIRRO
- FIM DA FILA (LITERAL)
- IMPOSTO ZERO PARA QUEM VOTA EM MIM

---

## 8. Agenda mensal e pools de eventos

### 8.1 Arquivo `data/schedule-mandate.js`

```js
export const MONTH_PHASES = {
  honeymoon: { min: 1, max: 6, eventsMin: 2, eventsMax: 3 },
  routine: { min: 7, max: 24, eventsMin: 2, eventsMax: 4 },
  lame_duck: { min: 25, max: 40, eventsMin: 3, eventsMax: 5 },
  reelection_prep: { min: 41, max: 48, eventsMin: 2, eventsMax: 3 },
};

export const MANDATE_MILESTONES = {
  6: ['session_congress_budget'],
  12: ['cpi_midterm'],
  24: ['debate_accountability'],
  36: ['coalition_crisis'],
  45: ['recampaign_kickoff'],
};
```

### 8.2 Estrutura de arquivos (espelho v1)

```text
data/events/mandate/
  helpers-mandate.js      → evM() estende ev()
  honeymoon-a.js          → ~40 eventos
  honeymoon-b.js
  routine-a.js … routine-d.js
  lameduck-a.js … lameduck-c.js
  promises-due.js         → cobranças
  chains-mandate.js       → follow-ups
  cpi-pool.js             → “debates” de governo
  recampaign-a.js         → mini-campanha
data/mandate-chains.js
data/mandate-headlines.js
data/mandate-endings.js
js/game/mandate-picker.js   → fork de event-picker.js
```

### 8.3 Meta de volume de conteúdo

| Lote | Eventos | Debates/CPI |
|------|---------|-------------|
| honeymoon | 80 | 4 |
| routine | 200 | 12 |
| lame_duck | 120 | 8 |
| promises-due | 40 | — |
| recampaign | 50 | 4 |
| **Total** | **~490** | **~28** |

Replay: `lifetimeSeen` + prioridade eventos frescos (igual v1).

---

## 9. Schema de eventos do mandato

### 9.1 `evM()` — helper

```js
export function evM(id, title, text, opts, meta = {}) {
  return {
    ...ev(id, title, text, opts, meta),
    gamePhase: ['mandate'],
    minMonth: meta.minMonth ?? 1,
    maxMonth: meta.maxMonth ?? 48,
    mandatePhase: meta.mandatePhase ?? ['honeymoon', 'routine', 'lame_duck'],
    requiresPromise: meta.requiresPromise ?? null,
    fulfillPromise: meta.fulfillPromise ?? null,
    minOpenPromises: meta.minOpenPromises ?? null,
    session: meta.session ?? null,  // 'cpi' | 'congress' | 'live'
  };
}
```

### 9.2 Tags obrigatórias (filtro)

| Tag | Uso satírico |
|-----|----------------|
| `media` | Live, trending, fact-check |
| `congresso` | Emenda, votação, “articulação” |
| `economia` | PAC, inflação, “pacote” com nome piada |
| `saude` | SUS, fila, vacina meme |
| `obra` | Inauguração fita, obra fantasma |
| `promessa` | Cobrança direta |
| `crisis` | Apagão, greve, vazamento |
| `coalizao` | Base trai, ministério vaza |
| `internacional` | Foto com líder, gafe diplomática |
| `reelection` | Só `month >= 41` |

### 9.3 Opções — padrão de labels (satira)

- `CUMPRIR (ORÇ -2)` — gasta budget
- `EMPURRAR PRO CONGRESSO` — +stability, -approval
- `LIVE DE 4H EXPLICANDO` — +media, -economy
- `CULPAR GESTÃO ANTERIOR` — clássico
- `DIZER QUE ERA PILOTO` — +scandal
- `PEDIR MEME NO TIKTOK (CAR > 2)` — req atributo

---

## 10. Cadeias narrativas do mandato

Arquivo `data/mandate-chains.js`:

| Flag | Gancho (mês) | Follow-up |
|------|----------------|-----------|
| `escandalo_live` | Live maldita mês 2 | CPI mês 5 |
| `obra_fantasma` | Inauguração tapume mês 3 | TCU mês 9 |
| `ministro_tiktok` | Nomeação influencer mês 4 | Demissão viral mês 7 |
| `promessa_pix` | Herda campanha | Cobrança fila INSS mês 8 |
| `alianca_cartola` | Pacto com establishment | Traição emenda mês 14 |
| `gafe_banheiro` | Herda campanha v1 | Zamborra diplomática mês 11 |
| `lixeira_nacional` | Programa lixo zero | Privatização lixeira mês 18 |
| `app_governo` | Lançamento bugado | Dados vazados mês 10 |
| `greve_geral` | Crise economy < 30 | Acordo ou tropa mês +2 |
| `impeachment_quase` | Meter >= 70 | Votação mês +1 |

Implementação: copiar `getChainFollowUps` com `minMonth` em vez de `minDay`.

---

## 11. Catálogo de eventos (satira) — exemplos prontos

> Formato copy-paste para `evM()`. Balanceamento numérico é rascunho — calibrar em playtest.

### 11.1 Lua de mel (`honeymoon`)

**`man_001` — FOTO NO AVIAÇÃO PRESIDENCIAL**  
Texto: Você acena na escada enquanto o assessor esquece o discurso dentro do avião. Imprensa pergunta se já vai cumprir promessa do mês passado.  
- `ACENO TRIUNFAL (CAR > 2)` → approval +4, scandal +2  
- `PROMETER DE NOVO` → promiseAdd genérica, approval +2  
- `DIZER QUE AINDA É CANDIDATO` → approval -3, meme  

**`man_002` — PRIMEIRA LIVE OFICIAL DO MANDATO**  
Texto: 200 mil assistem; 180 mil perguntam “cadê o Wi-Fi”. Chat vira enquete contra você.  
- `LIVE 6H NO SERTÃO (ORÇ -3)` → fulfill wifi se flag, approval +3, budget -3  
- `BANIR PALAVRA WIFI` → scandal +8, approval -5  
- `MANDAR PIX DE R$ 1` → economy -5, meme +approval  

**`man_003` — MINISTÉRIO COM 47 SECRETARIAS**  
Texto: Organograma parece mapa do metrô. Rival diz que cabe mais um cunhado.  
- `CORTAR PELA METADE` → stability -5, economy +4  
- `CRIAR SECRETARIA DO CORTE` → scandal +6, approval -2  
- `NOMEAR BOLINHA (CÃO)` → approval +5, stability -3  

**`man_004` — FITA DE INAUGURAÇÃO SEM OBRA**  
Texto: Tapume pintado. Você corta fita; atrás só poster “EM BREVE”.  
- `INAUGURAR MESMO ASSIM` → flag `obra_fantasma`, approval +2, sector infra +5 fake  
- `ADMITIR ATRASO (HON > 2)` → scandal -3, approval -1  
- `CULPAR CHUVA NO DESERTO` → scandal +5  

**`man_005` — DATAHOLLE: “GOVERNA OU POSTA?”**  
Texto: Enquete: 62% preferem que você poste menos e governe mais. Você posta sobre a enquete.  
- `PARAR REDES 24H` → approval +2  
- `Dobrar posts` → approval -4, scandal +3  
- `CONTRATAR SOCIAL MEDIA COM PhD` → fund -2, approval +1  

### 11.2 Rotina (`routine`)

**`man_101` — GREVE DOS CAMINHONEIROS (MEME)**  
Texto: Hashtag #ParouTudo. Seu ministro da infraestrutura está em Punta Cana.  
- `CONVOCAR MESA REDONDA` → stability +5, budget -2  
- `LIVE DO CAMINHÃO (CAR > 3)` → approval +3, economy -3  
- `IGNORAR E INAUGURAR PRAÇA` → scandal +7, economy -5  

**`man_102` — INFLAÇÃO DO CAFÉ**  
Texto: Pão de queijo custa “uma promessa eleitoral”. Mercado reage.  
- `CONGELAR PREÇO DO CAFÉ` → economy -8, approval +4  
- `EXPLICAR COM GRÁFICO (INT > 3)` → economy +2, approval +1  
- `CULPAR GESTÃO ANTERIOR` → approval -2  

**`man_103` — VAZAMENTO NO APP DO GOVERNO**  
Texto: App “BRASIL DIGITAL” expõe CPF de quem pediu emenda.  
- `SUSPENDER APP` → scandal +4, stability +2  
- `ATUALIZAR COM EMOJI` → scandal +9, meme  
- `CPI RELÂMPAGO` → flag, session CPI  

**`man_104` — OPOSIÇÃO GRITA “IMPEACHMENT”**  
Texto: Cartola ergue cartaz em braille. Base diz que é “só brincadeira”.  
- `ARTICULAR COM EMENDA` → stability +6, scandal +5, economy -4  
- `DESAFIAR NO DEBATE` → session congress  
- `FAZER CHURRASCO NA BASE` → approval +3, fund -1  

**`man_105` — HOSPITAL INAUGURADO É POSTO DE GASOLINA**  
Texto: Placa “HOSPITAL” cobre logo de combustível. Vice sorri.  
- `TROCAR PLACA NA HORA` → scandal +10  
- `PROMETER HOSPITAL DE VERDADE` → promiseAdd, approval -2  
- `NATIONALIZAR POSTO` → economy -6, meme approval +4  

**`man_106` — ONG ACUSA “ORGANIZAÇÃO DO PAÍS”**  
Texto: Você disse que ia “organizar o país”. Relatório entendeu literal e achou bagunça.  
- `PLANO 500 PÁGINAS` → sector educacao +8, budget -3  
- `ORGANIZAR GAVETA DO PLANALTO` → approval +1, meme  
- `PROCESSAR ONG` → scandal +6  

**`man_107` — EMBAIXADOR ESTRANGEIRO CONFUNDE NOME**  
Texto: Te chamam de “Excelentíssimo Prefeito”. Foto já foi pro grupo da ONU.  
- `CORRIGIR COM HUMOR` → approval +2, internacional tag  
- `ASSUMIR E PROMETER METRÔ` → promiseAdd, scandal +3  
- `CANCELAR ENCONTRO` → stability -4  

**`man_108` — FILA DO SUS VIRou TOUR**  
Texto: Influencer vende “experiência autêntica de espera”. Ministro da saúde faz dancinha.  
- `DEMITIR MINISTRO` → stability -3, approval +4, scandal -2  
- `ENTRAR NA FILA AO VIVO` → approval +5, economy -2  
- `PROMETER APP DA FILA` → promiseAdd, scandal +2  

### 11.3 Pato manco (`lame_duck`)

**`man_201` — ÚLTIMO ANO: BASE COBRA REELEIÇÃO**  
Texto: Aliados só querem foto. Promessas antigas reaparecem em PDF de 400 páginas.  
- `LANÇAR PRÉ-CAMPANHA` → phase hint, approval -3  
- `CUMPRIR 2 PROMESSAS (ORÇ -4)` → -2 open promises, approval +6  
- `FOCAR GOVERNAR` → legacy +5  

**`man_202` — REFORMA QUE NINGUÉM LEU**  
Texto: PL 7.842 tem mais emendas que páginas. Jornalista pergunta se você leu.  
- `DIZER QUE LEU (MAN > 3)` → stability +4 ou scandal +8 se RNG  
- `VETAR TUDO` → economy -5, approval +2  
- `DEIXAR VOTAR SOZINHO` → stability -8  

**`man_203` — EX-PRESIDENTE DÁ ENTREVISTA**  
Texto: Diz que “no meu tempo tinha ordem”. Seu filho posta emoji de fogo.  
- `RESPONDER COM MEME` → approval +2  
- `CONVOCAR CPI DO PASSADO` → impeachment +5, stability -5  
- `IGNORAR` → approval -1  

**`man_204` — APROVAÇÃO EM MÍNIMO HISTÓRICO**  
Texto: DATAHOLLE mostra 19%. Seu cachorro Bolinha lidera com 22% em enquete paródia.  
- `ADOTAR PLANO DE CHOQUE` → economy -10, approval +8  
- `NOMEAR BOLINHA MINISTRO` → scandal +12, approval +6 meme  
- `PEDIR DEMISSÃO?` → trigger final se confirmar  

### 11.4 Cobrança de promessas (`promises-due`)

**`man_d01` — MANIFESTANTES COM CARTAZ DE 2018**  
Texto: Lista promessas pixeladas. TV split screen: você jovem prometendo vs você hoje cansado.  
- `CUMPRIR UMA NA HORA (ORÇ -3)` → fulfill id, approval +4  
- `DIZER QUE ERA METÁFORA` → promiseBreak all recent, impeachment +15  
- `DISTRIBUIR BRINDE` → fund -2, approval +1  

**`man_d02` — TCU PERGUNTA ONDE FOI O WIFI**  
Texto: Antena desenhada no Photoshop. Auditor sério.  
- `MOSTRAR PRINT` → scandal +8  
- `ENTREGAR WIFI EM UMA ESCOLA` → fulfill, budget -4  
- `PROCESSAR AUDITOR (piada ruim)` → impeachment +10  

### 11.5 Recandidatura (`recampaign`)

**`man_r01` — PRÉ-COMÍCIO: PROMESSAS 2.0**  
Texto: Rival lança “versão corrigida” das suas promessas antigas.  
- `PROMETER AINDA MAIS` → +3 promises, approval camp +2  
- `PEDIR VOTO PELA OBRA FEITA` → usa legacyScore  
- `ATAQUE AO RIVAL` → vsRival  

**`man_r02` — DEBATE DA REELEIÇÃO**  
Texto: Moderador: “O senhor governou ou postou?” Plateia ri.  
- Debate 3 rodadas (reuso `debate.js`)  

---

## 12. Sessões especiais: CPI, Congresso, live

### 12.1 CPI (`session: 'cpi'`)

Reutilizar `debate-ui` com copy adaptado:

- Rodadas: **Abertura** → **Prova** → **Votação**
- Placar: `credibility` vs `suspicion`
- Vitória: -impeachment, -scandal
- Derrota: +impeachment, evento follow-up

Temas (`data/mandate-cpi/themes.js`):

- Promessas não cumpridas  
- Obra fantasma  
- App vazado  
- Emenda secreta  
- Ministro tiktok  

### 12.2 Congresso (`session: 'congress'`)

Menos “debate”, mais escolha binária/ternária com placar de votos na tela.

### 12.3 Live (`session: 'live'`)

Evento único com 3 opções rápidas; falha vira trend `man_live_fail_*` chain.

---

## 13. Facções, oposição e herança da campanha

### 13.1 Herança automática

| Campanha v1 | Mandato v2 |
|-------------|------------|
| `opponentRelations` | Mesmos IDs, eventos `vsOpponent` |
| `promises` contador | `promiseLog` legado |
| `scandal` alto | `impeachmentMeter` inicial +10 |
| Vitória `win_billed` | Evento mês 1: “promessas lidas na posse” |
| Derrota não entra mandato | — |

### 13.2 Rivais no mandato

Oponentes da campanha viram:

- **Líder da oposição** (debates Congresso)  
- **Governador rival** (crise federativa)  
- **Influencer** (não precisa ser o mesmo pool visual)  

`advanceOpponentsAfterDay` → `advanceFactionsAfterMonth` (pode ser só flavor + modificador de evento).

---

## 14. Recandidatura (mini-campanha)

### 14.1 Quando começa

- **Mês 45:** briefing “Último ano. Aliados exigem pré-campanha.”  
- **Mês 46–47:** `phase = 'recampaign'`, 7 dias, 2 eventos/dia (pool `recampaign-a.js`).  
- **Mês 48:** `phase = 'election_re'`, reutiliza `election-day.js` com config:

```js
{
  startVotes: mandate.approval * 0.8 + legacyScore * 0.2,
  opponentBoost: rivalsGrudges,
  promisesPenalty: openPromises * 2,
}
```

### 14.2 Modificadores satíricos

| Situação | Efeito eleição |
|----------|----------------|
| 5+ promessas quebradas | -8% inicial |
| Economia > 70 | +4% |
| Impeachment chegou a 80 mas não passou | “sobrevivente” +3% e +scandal |
| Nomeou Bolinha ministro | +meme +5% ou -5% RNG |

---

## 15. Finais e galeria v2

### 15.1 Novos `type` em `endings.js` / `endings-catalog.js`

| type | Título galeria |
|------|----------------|
| `reelected_landslide` | Reeleito no 1º turno |
| `reelected_runoff` | Reeleito no 2º turno |
| `reelected_billed` | Reeleito, mas a conta chegou |
| `lost_reelection` | Mandato ok, urna não |
| `impeachment_full` | Impedido |
| `mandate_collapsed` | Governo colapsou |
| `cpi_mandate` | CPI encerrou mandato |
| `exile_trending` | Exilado midiático (approval meme) |
| `legacy_golden` | Lenda (legacyScore alto) |
| `technocrat` | Economia salvou, povo odiou |
| `meme_lord` | Só governou nas redes |

### 15.2 Condições (rascunho)

```js
resolveMandateEnding({
  approval, economy, stability,
  impeachmentMeter, promiseLog,
  reelectionResult,
}) { /* ... */ }
```

---

## 16. UI / telas (mobile-first)

### 16.1 Telas

| ID | Uso |
|----|-----|
| `screen-create` | Igual v1 |
| `screen-game` | Campanha **ou** mandato (header dinâmico) |
| `screen-mandate-summary` | Resumo do mês (opcional, pode reusar feedback) |
| `screen-promises` | Lista de promessas abertas (drawer ou painel) |
| `screen-end` | Finais campanha + mandato |
| `screen-gallery` | + ícones v2 |

### 16.2 Header mandato

```text
SISTEMA DE GOVERNO v4.0 | MÊS 12/48
[ APROVAÇÃO ████░░ 44% ] [ ORÇ: 6 ]
```

### 16.3 Drawer “PROMESSAS”

Lista cards:

```text
[!] WIFI NO SERTÃO — vence mês 10 — ORÇ 2
[ ] HOSPITAL NA ESQUINA — vence mês 14 — ORÇ 3
```

Toque → destaca evento relacionado se existir na fila.

---

## 17. Noticiário e briefings do mandato

`data/mandate-headlines.js` — templates por delta de aprovação:

```js
export const MANDATE_HEADLINES = {
  approval_up: [
    'DATAHOLLE: governo "surpreende" especialistas que não leram o plano.',
    'Enquete: 3 em cada 10 acreditam que você sabe o que está fazendo.',
  ],
  approval_down: [
    'Manchete: "Organização do país" vira piada em grupo de WhatsApp da tia.',
    'Oposição compra estoque de memes antigos — preço cai.',
  ],
  promise_due: [
    'Promessa vence amanhã. Assessor sugere renomear para "meta aspiracional".',
  ],
};
```

Briefing mensal (`BRIEFING_MANDATE`):

- honeymoon: “Todo mundo te ama. Isso não dura.”  
- routine: “Metade do país te odeia. A outra metade está no TikTok.”  
- lame_duck: “Você é governador há anos. Parece candidato há minutos.”  
- reelection_prep: “Hora de mentir com nostalgia ou governar com coragem.”

---

## 18. Roteiro de implementação (incremental)

### Fase 0 — Save (1 sprint)

- [ ] `save_v2` + meta + export/import  
- [ ] Não `clearSave` ao vencer eleição  
- [ ] UI “último save” no menu  
- [ ] Migração v1  

### Fase 1 — Mandato MVP (2 sprints)

- [ ] `phase`, `month`, `mandate` básico (só approval + budget)  
- [ ] `schedule-mandate.js` + `mandate-picker.js`  
- [ ] 12 meses (não 48), pool `honeymoon-a` + `routine-a` (~60 eventos)  
- [ ] Transição vitória → mandato  
- [ ] 3 finais de mandato  

### Fase 2 — Promessas v2 (1 sprint)

- [ ] `promiseLog` + UI drawer  
- [ ] `promises-due.js` + injeção na fila  
- [ ] Conversão promessas campanha → legado  

### Fase 3 — Profundidade (2 sprints)

- [ ] 48 meses, fases lame_duck  
- [ ] `mandate-chains.js` (10 cadeias)  
- [ ] CPI sessions (5 temas)  
- [ ] Setores + economy/stability  

### Fase 4 — Recandidatura (1 sprint)

- [ ] `recampaign` + `election_re`  
- [ ] Pool `recampaign-a.js`  
- [ ] Modificadores + 6 finais reeleição  

### Fase 5 — Conteúdo em massa (contínuo)

- [ ] Scripts `generate-mandate-pool.mjs`  
- [ ] Meta 490 eventos, playtest 5 runs  

### Fase 6 — Polish

- [ ] Tutorial: passo “mandato” e “promessas”  
- [ ] Galeria v2 + README  

---

## 19. Produção de conteúdo em massa

### 19.1 Checklist por evento

1. Título manchete (máx. ~40 chars)  
2. Texto 2–3 frases, punchline clara  
3. 3 opções: uma “inteligente”, uma “ousada/risco”, uma “covarde/engraçada”  
4. Pelo menos 1 consequência visível (approval/scandal/budget)  
5. Tag + `mandatePhase` corretos  
6. `once: true` se for único na run  

### 19.2 Script gerador (especificação)

`scripts/generate-mandate-pool.mjs`:

- Entrada: templates por tag (como `generate-pool-d.mjs`)  
- Saída: `mandate-routine-b.js`  
- Variações: nomes rivais, setores, números plausíveis  

### 19.3 Tom — o que evitar

- Piada sem consequência mecânica  
- Referência ilegível sem contexto  
- Repetir título v1 sem twist de “agora é governo”  

### 19.4 Tom — o que priorizar

- Promessa de campanha voltando para morder  
- Burocracia absurda (PL, emenda, portaria)  
- Mídia vs governo  
- “Organizar o país” literal/grotesco  
- Herói temporário → pato manco  

---

## 20. Metas de replay e balanceamento

| Métrica | Alvo |
|---------|------|
| Run completa campanha + mandato + reeleição | 2–4 h |
| Eventos únicos por run mandato (48 meses) | ~120–160 slots |
| Pool mandato total | ~490 |
| Runs para ver 80% pool | 5–7 (com `lifetimeSeen`) |
| Taxa impeachment em pesadelo | ~25% |
| Taxa reeleição se approval > 50 no mês 40 | ~55% |

### 20.1 Dificuldade no mandato

| Modo | Efeito mandato |
|------|----------------|
| Normal | balance padrão |
| Imprensa amiga | -scandal em eventos mídia |
| DATAHOLLE pesadelo | budget inicial 5, impeachment x1.2 |

---

## 21. Riscos e fora de escopo

### 21.1 Riscos

| Risco | Mitigação |
|-------|-----------|
| Save grande demais | Só IDs na fila; comprimir `history` |
| Escopo infinito | MVP 12 meses primeiro |
| Eventos repetitivos | Lotes + `lifetimeSeen` + chains |
| Tom pesado demais | Sempre opção “honesta” ou “técnica” |

### 21.2 Fora de escopo v2.0

- Multiplayer / ranking online  
- Mapa do Brasil interativo  
- Simulação econômica realista  
- Mandato jogável após **derrota** eleitoral  
- Tradução EN (pode ser v2.1)  

### 21.3 Futuro v2.1+

- Segundo mandato (8 anos total)  
- “Ex-presidente” como consultor em campanha 3  
- Modo “ministro simulador” (só um setor)  

---

## Apêndice A — Referência rápida `evM` completo

```js
evM(
  'man_001',
  'FOTO NO AVIÃO PRESIDENCIAL',
  'Você acena na escada enquanto o assessor esquece o discurso dentro do avião. Imprensa pergunta se já vai cumprir promessa do mês passado.',
  [
    { lbl: 'ACENO TRIUNFAL (CAR > 2)', req: { s: 'CARISMA', v: 2 }, approval: 4, res: 'Foto heroica. Metade irritada.', scandal: 2 },
    { lbl: 'PROMETER DE NOVO', approval: 2, promiseAdd: 'generic_wifi', res: 'Mais uma na pilha.' },
    { lbl: 'DIZER QUE AINDA É CANDIDATO', approval: -3, res: 'Confusão institucional.', scandal: 4 },
  ],
  {
    mandatePhase: ['honeymoon'],
    minMonth: 1,
    maxMonth: 6,
    tags: ['media'],
    npc: 'journalist',
  }
);
```

---

## Apêndice B — Integração com arquivos existentes

| Novo | Baseado em |
|------|------------|
| `mandate-picker.js` | `event-picker.js` |
| `schedule-mandate.js` | `schedule.js` |
| `mandate-chains.js` | `event-chains.js` |
| `turn-loader.js` | `campaign.js` `loadDay` |
| `mandate-endings.js` | `endings.js` |
| `finishMandateOrReelection` | `finishCampaign` |

---

## Apêndice C — README (trecho sugerido)

```markdown
## v2 — Mandato (em desenvolvimento)

Após vencer a eleição, governe 48 meses, cumpra promessas e tente a reeleição.
Save v2 persiste entre sessões e pode ser exportado.
Ver design completo: [docs/v2-mandate.md](docs/v2-mandate.md)
```

---

*Documento vivo. Ao implementar cada fase, marcar checkboxes na seção 18 e registrar desvios num changelog no topo.*
