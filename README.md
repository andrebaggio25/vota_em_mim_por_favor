# Vote em Mim, Por Favor

Jogo de campanha política satírica (estética CRT P&B).

## Rodar

```bash
npx serve .
```

## Destaques

- **~730 eventos** + prioridade para conteúdo nunca visto (`lifetimeSeen`)
- **Runtime de eventos v1**: interpolação `{name}`, `{rival}`, `{day}`, `{promises}`, opções condicionais por flag/escândalo
- **15 eventos curados early-e** com arcos, 4 opções e payoffs narrativos
- **Pools C/D regenerados** com 18 padrões de opção, tópicos satíricos BR e 2–4 escolhas por evento
- **~39 debates** em 3 rodadas com falas por rival
- **4 oponentes** + apuração 5 candidatos + segundo turno
- **Galeria de finais** desbloqueáveis entre campanhas
- **Modos:** Normal, Imprensa amiga, DATAHOLLE pesadelo
- **Cadeias narrativas** (flags + eventos follow-up)
- **Promessas** com alerta e cobrança no `late`
- **Rivalidade** por oponente (GUERRA SUJA / TENSO)
- **Tutorial** skippable (3 passos)
- **Noticiário** dinâmico no resumo do dia

## Vitória

- **50%+** no 1º turno = vitória direta
- **Top 2** → segundo turno
- 3º ou pior = derrota

## Design v2 (mandato + save)

Especificação completa (save exportável, pós-eleição, promessas, recandidatura, ~490 eventos satíricos, roteiro incremental):

**[docs/v2-mandate.md](docs/v2-mandate.md)**

## Scripts

```bash
node scripts/generate-pool-c.mjs   # regerar lotes early-c / mid-c / late-c
node scripts/generate-pool-d.mjs   # regerar lotes early-d / mid-d / late-d
node scripts/verify-game.mjs       # testes de lógica + variedade de eventos
node scripts/patch-d-titles.mjs    # revisar manchetes dos lotes -d
node scripts/list-weak-titles.mjs
```

## Eventos — estrutura

- Schema retrocompatível em [`data/events/helpers.js`](data/events/helpers.js)
- Camada runtime em [`js/game/event-prep.js`](js/game/event-prep.js): `prepareEventForDisplay`, `materializeOpt`
- Eventos com `runtime: { layer: 'v1' }` ativam filtro de opções `hidden` / `requiresFlag`
- Placeholders: `{name}`, `{player}`, `{rival}`, `{rivalShort}`, `{day}`, `{promises}`, `{scandal}`, `{fund}`, `{num}`
