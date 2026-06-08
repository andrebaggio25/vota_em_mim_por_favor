/**
 * Verificações pós-revisão — node scripts/verify-game.mjs
 */
import { player } from '../js/game/player.js';
import { normalizeVoteList, applyPlayerVoteDelta } from '../js/game/vote-shares.js';
import { createOpponents, opponents } from '../js/game/opponents.js';
import { campaign, createCampaignState, getSerializableState, restoreState } from '../js/game/campaign.js';
import { buildDayQueue } from '../js/game/event-picker.js';
import { MILESTONES, DAY_PHASES, getEventCountForDay } from '../data/schedule.js';
import { EARLY_C_EVENTS } from '../data/events/early-c.js';
import { EARLY_D_EVENTS } from '../data/events/early-d.js';
import { MID_C_EVENTS } from '../data/events/mid-c.js';
import { MID_D_EVENTS } from '../data/events/mid-d.js';
import { LATE_C_EVENTS } from '../data/events/late-c.js';
import { LATE_D_EVENTS } from '../data/events/late-d.js';
import { EARLY_E_EVENTS } from '../data/events/early-e.js';
import { getEventById, ALL_EVENTS, getEventsForPool, CAMPAIGN_EVENTS } from '../data/events/index.js';
import { restoreElectionState, serializeElectionState } from '../js/game/election-day.js';
import { restoreDaySummary, daySummary } from '../js/game/day-summary.js';
import { serializeDebateState, restoreDebateState, initDebate, finalizeDebate, activeDebate } from '../js/game/debate.js';
import { formatResourceDelta } from '../js/game/resource-delta.js';
import { saveLastRun, loadLastRun, formatLastRunLine } from '../js/game/last-run.js';
import {
    prepareEventForDisplay,
    buildEventPrepContext,
    formatEventText,
    textNeedsInterpolation,
} from '../js/game/event-prep.js';
import { formatPromisesLabel } from '../data/flag-labels.js';
import { applyOptionEffects, canSelectOption } from '../js/game/apply-effects.js';
import { canPickDebateChoice } from '../js/game/debate.js';
import { hasSelectableOption, ensurePlayableOpts } from '../js/game/option-safety.js';
import { isValidSave } from '../js/game/save.js';
import { EVENT_CHAINS } from '../data/event-chains.js';
import { DEBATE_THEMES } from '../data/debates/themes.js';
import { DEBATES_POOL_EVENTS } from '../data/events/debates-pool.js';
import { buildDailyHeadline } from '../data/headlines.js';

let passed = 0;
let failed = 0;

function ok(label) {
    passed++;
    console.log(`  OK  ${label}`);
}

function fail(label, detail) {
    failed++;
    console.error(`  FAIL ${label}: ${detail}`);
}

function sumVotes() {
    return campaign.votes + opponents.reduce((s, o) => s + o.votes, 0);
}

function uniqueLblCount(events) {
    const set = new Set();
    for (const e of events) {
        for (const o of e.opts ?? []) set.add(o.lbl);
    }
    return set.size;
}

const CHAIN_FOLLOWUP_IDS = new Set(
    Object.values(EVENT_CHAINS).flatMap((c) => c.followUps.map((fu) => fu.id))
);

console.log('\n=== Votos ===');
createCampaignState('normal');
if (sumVotes() === 100) ok('Inicial soma 100%');
else fail('Inicial', sumVotes());

applyPlayerVoteDelta(15);
if (sumVotes() === 100) ok('Após +15% soma 100%');
else fail('+15%', sumVotes());

const normalized = normalizeVoteList([45, 28, 22, 15, 8]);
if (normalized.reduce((a, b) => a + b, 0) === 100) ok('normalizeVoteList soma 100');
else fail('normalizeVoteList', normalized);

console.log('\n=== Milestones ===');
if (MILESTONES[10]?.includes('debate_regional')) ok('Dia 10 debate_regional');
else fail('Dia 10', JSON.stringify(MILESTONES[10]));
if (MILESTONES[20]?.includes('debate_nacional')) ok('Dia 20 debate_nacional');
else fail('Dia 20', JSON.stringify(MILESTONES[20]));

console.log('\n=== IDs únicos ===');
const idCounts = new Map();
for (const e of ALL_EVENTS) {
    idCounts.set(e.id, (idCounts.get(e.id) ?? 0) + 1);
}
const dupIds = [...idCounts.entries()].filter(([, n]) => n > 1).map(([id]) => id);
if (dupIds.length === 0) ok(`${ALL_EVENTS.length} eventos sem ID duplicado`);
else fail('IDs duplicados', dupIds.join(', '));

console.log('\n=== themeId debates ===');
let badThemes = 0;
for (const e of ALL_EVENTS) {
    const tid = e.debate?.themeId;
    if (tid && !DEBATE_THEMES[tid]) badThemes++;
}
if (badThemes === 0) ok('Todos themeId referenciam DEBATE_THEMES');
else fail('themeId inválidos', badThemes);

console.log('\n=== Schedule 2 eventos/dia ===');
if (DAY_PHASES.early.eventsMin === 2 && DAY_PHASES.early.eventsMax === 2
    && DAY_PHASES.mid.eventsMax === 2 && DAY_PHASES.late.eventsMin === 2 && DAY_PHASES.late.eventsMax === 3) {
    ok('DAY_PHASES: early/mid 2/dia, late 2–3/dia');
} else fail('DAY_PHASES', JSON.stringify(DAY_PHASES));

console.log('\n=== Deadlock eventos (stats=1, fund=0) ===');
const minimalPlayer = {
    stats: { CARISMA: 1, INTELIGENCIA: 1, HONESTIDADE: 1, AMBICAO: 1, MANIPULACAO: 1 },
    votes: 10,
};
const harshCampaign = { day: 15, promises: 0, scandal: 0, fund: 0, flags: {}, difficulty: 'normal' };
const deadlockEvents = [];
for (const event of ALL_EVENTS) {
    if (event.debate) continue;
    const ctx = buildEventPrepContext(harshCampaign, minimalPlayer, event);
    const display = prepareEventForDisplay(event, ctx);
    if (!hasSelectableOption(display.opts, harshCampaign, minimalPlayer)) {
        deadlockEvents.push(event.id);
    }
}
if (deadlockEvents.length === 0) ok('Nenhum evento sem opção livre (stats mínimos, fund=0)');
else fail('Eventos injogáveis', deadlockEvents.slice(0, 8).join(', ') + (deadlockEvents.length > 8 ? '…' : ''));

function allDebateRoundSets(theme) {
    const sets = [theme.rounds ?? []];
    for (const v of theme.variantSets ?? []) sets.push(v.rounds ?? []);
    return sets;
}

console.log('\n=== Deadlock debates (todas rodadas) ===');
const deadlockRounds = [];
for (const [themeId, theme] of Object.entries(DEBATE_THEMES)) {
    allDebateRoundSets(theme).forEach((rounds, vi) => {
        for (const round of rounds) {
            if (!(round.choices ?? []).some((c) => canPickDebateChoice(c))) {
                deadlockRounds.push(`${themeId}${vi ? `/v${vi}` : ''}/${round.label}`);
            }
        }
    });
}
if (deadlockRounds.length === 0) ok('Todas rodadas de debate têm escape (req:0 ou risk)');
else fail('Debate rounds injogáveis', deadlockRounds.join(', '));

console.log('\n=== Pool debate themeId cap ===');
const poolThemeCounts = new Map();
for (const e of DEBATES_POOL_EVENTS) {
    const tid = e.debate?.themeId;
    if (tid) poolThemeCounts.set(tid, (poolThemeCounts.get(tid) ?? 0) + 1);
}
const overCap = [...poolThemeCounts.entries()].filter(([, n]) => n > 3);
if (overCap.length === 0) ok(`Pool debate: máx 3 por themeId (${poolThemeCounts.size} temas)`);
else fail('themeId acima de 3 no pool', overCap.map(([t, n]) => `${t}:${n}`).join(', '));

console.log('\n=== variantSets por tema ===');
const hotThemes = ['health_default', 'security_default', 'nacional_economy', 'regional_sanitation', 'education_collapse', 'runoff_final'];
let variantOk = 0;
for (const tid of hotThemes) {
    const n = (DEBATE_THEMES[tid]?.variantSets ?? []).length;
    if (n >= 1) variantOk++;
}
if (variantOk === hotThemes.length) ok(`${variantOk}/${hotThemes.length} temas quentes com variantSets`);
else fail('variantSets temas quentes', `${variantOk}/${hotThemes.length}`);

console.log('\n=== Debate empate sem votos ===');
initDebate(getEventById('dp_tv_aberta'));
activeDebate.playerScore = 5;
activeDebate.opponentScore = 5;
const tieFin = finalizeDebate();
if (tieFin.votes === 0 && tieFin.outcome === 'tie') ok('Empate técnico (diff=0) não dá votos');
else fail('empate votos', tieFin.votes);

console.log('\n=== statDelta ===');
createCampaignState('normal');
player.stats.HONESTIDADE = 2;
applyOptionEffects(campaign, { statDelta: { HONESTIDADE: 1 }, votes: 0 }, null, player);
if (player.stats.HONESTIDADE === 3) ok('statDelta aplica +1 HONESTIDADE');
else fail('statDelta', player.stats.HONESTIDADE);

console.log('\n=== Cadeias fora do pool ===');
const poolWithFlags = getEventsForPool({ day: 15, seenIds: new Set(), flags: { caixa_zero: true }, promises: 0 });
const leaked = poolWithFlags.filter((e) => CHAIN_FOLLOWUP_IDS.has(e.id));
if (leaked.length === 0) ok('Follow-ups de cadeia excluídos do pool aleatório');
else fail('Follow-ups no pool', leaked.map((e) => e.id).join(', '));

console.log('\n=== Flags alinhadas ===');
const ebMetro = getEventById('eb_metro_fantasma');
if (ebMetro?.opts?.some((o) => o.setFlag === 'metro_fantasma')) ok('eb_metro_fantasma seta metro_fantasma');
else fail('eb_metro_fantasma', 'sem setFlag');

const hardCaixa = getEventById('hard_caixa_zero');
if (hardCaixa?.opts?.some((o) => o.setFlag === 'caixa_zero')) ok('hard_caixa_zero seta caixa_zero');
else fail('hard_caixa_zero', 'sem setFlag');

console.log('\n=== Save round-trip ===');
createCampaignState('normal');
campaign.day = 5;
campaign.awaitingNextDay = true;
campaign.eventIndex = 4;
campaign.eventTotal = 4;
campaign.currentEventId = 'entrevista_local';
campaign.feedbackSnapshot = {
    feedTitle: 'RESULTADO',
    feedDesc: 'Teste',
    feedChange: '+2% VOTOS',
    feedChangeColor: 'green',
    feedBtnText: 'PRÓXIMO',
    feedAction: 'nextEvent',
    daySummaryHidden: true,
};
daySummary.turns = [{ day: 5, title: 'Test', choiceLbl: 'A', votes: 2 }];
daySummary.totalDelta = 2;
restoreElectionState({
    electionQueueIds: ['eleicao_abre_urnas', 'eleicao_fila'],
    electionCurrentEventId: 'eleicao_abre_urnas',
    electionFeedbackPending: false,
    runoffQueueIds: [],
    runoffBonusTotal: 0,
    runoffOpponentId: null,
    finalTargets: [],
});
const snap = getSerializableState();
if (isValidSave(snap)) ok('getSerializableState passa isValidSave');
else fail('isValidSave snap', 'inválido');

createCampaignState('normal');
restoreState(snap);
if (campaign.awaitingNextDay === true) ok('awaitingNextDay restaurado');
else fail('awaitingNextDay', campaign.awaitingNextDay);
if (campaign.currentEventId === 'entrevista_local') ok('currentEventId restaurado');
else fail('currentEventId', campaign.currentEventId);
if (campaign.feedbackSnapshot?.feedAction === 'nextEvent') ok('feedbackSnapshot restaurado');
else fail('feedbackSnapshot', campaign.feedbackSnapshot);
if (daySummary.totalDelta === 2) ok('daySummary restaurado');
else fail('daySummary', daySummary.totalDelta);

console.log('\n=== applyOptionEffects (eleição) ===');
createCampaignState('normal');
const beforeVotes = campaign.votes;
const beforeScandal = campaign.scandal;
const beforeFund = campaign.fund;
const eleicaoEv = getEventById('eleicao_abre_urnas');
const scandalOpt = eleicaoEv?.opts?.find((o) => o.scandal != null) ?? {
    lbl: 'TEST', votes: 2, scandal: 5, fund: -1, promises: 1, res: 'x',
};
applyOptionEffects(campaign, scandalOpt, eleicaoEv);
if (campaign.votes !== beforeVotes || campaign.scandal !== beforeScandal || campaign.fund !== beforeFund || campaign.promises > 0) {
    ok('applyOptionEffects altera stats além de votes');
} else fail('applyOptionEffects', 'sem efeito');

console.log('\n=== Event picker ===');
const seen = new Set();
const mockPlayer = {
    votes: 20,
    stats: { CARISMA: 1, INTELIGENCIA: 1, HONESTIDADE: 1, AMBICAO: 1, MANIPULACAO: 1 },
};
let dupes = 0;
let badDaySize = 0;
for (let day = 1; day <= 29; day++) {
    const expected = getEventCountForDay(day);
    const milestoneCount = (MILESTONES[day] ?? []).length;
    const q = buildDayQueue(day, seen, {}, mockPlayer, {
        difficulty: 'normal',
        history: [],
        fund: 0,
        scandal: 0,
        promises: 0,
    });
    const ids = q.map((e) => e.id);
    if (new Set(ids).size !== ids.length) dupes++;
    const maxAllowed = expected + (milestoneCount > 0 ? 1 : 0);
    if (q.length > maxAllowed + 1) badDaySize++;
    ids.forEach((id) => seen.add(id));
}
if (dupes === 0) ok('Sem duplicatas no mesmo dia');
else fail('Duplicatas', dupes);
if (badDaySize === 0) ok('Filas diárias dentro do tamanho esperado (~2/dia)');
else fail('Filas oversized', badDaySize);

console.log('\n=== Smoke campanha (29 dias, build mínimo) ===');
createCampaignState('normal');
player.stats = { CARISMA: 1, INTELIGENCIA: 1, HONESTIDADE: 1, AMBICAO: 1, MANIPULACAO: 1 };
player.points = 0;
campaign.fund = 0;
const smokeSeen = new Set();
let smokeStuck = 0;
for (let day = 1; day <= 29; day++) {
    campaign.day = day;
    const q = buildDayQueue(day, smokeSeen, campaign.flags, player, {
        difficulty: campaign.difficulty,
        history: campaign.history,
        promises: campaign.promises,
        scandal: campaign.scandal,
        fund: campaign.fund,
    });
    for (const ev of q) {
        if (ev.debate) continue;
        const ctx = buildEventPrepContext(campaign, player, ev);
        const display = prepareEventForDisplay(ev, ctx);
        const opts = ensurePlayableOpts(display.opts, campaign, player);
        if (!hasSelectableOption(opts, campaign, player)) smokeStuck++;
    }
    q.forEach((e) => smokeSeen.add(e.id));
    applyPlayerVoteDelta(Math.random() > 0.4 ? 1 : 0);
}
if (smokeStuck === 0) ok('29 dias simulados sem soft-lock');
else fail('Smoke soft-lock', smokeStuck);

console.log('\n=== Pool variedade (lbls únicos) ===');
const ecLbls = uniqueLblCount(EARLY_C_EVENTS);
const edLbls = uniqueLblCount(EARLY_D_EVENTS);
if (ecLbls >= 35) ok(`early-c: ${ecLbls} lbls únicos`);
else fail('early-c lbls', ecLbls);
if (edLbls >= 35) ok(`early-d: ${edLbls} lbls únicos`);
else fail('early-d lbls', edLbls);

console.log('\n=== Pool D minDay early ===');
const earlyDSerious = EARLY_D_EVENTS.filter((e) => (e.minDay ?? 1) >= 21);
if (earlyDSerious.length === 0) ok('early-d sem minDay>=21 forçado');
else fail('early-d minDay', `${earlyDSerious.length} eventos com minDay>=21`);

console.log('\n=== Event prep / interpolação ===');
player.name = 'TESTADOR';
player.num = '42';
createCampaignState('normal');
campaign.promises = 6;
campaign.scandal = 55;
let ctx = buildEventPrepContext(campaign, player);
const formatted = formatEventText('Olá {name}, dia {day}, {promises} promessas.', ctx);
if (formatted.includes('TESTADOR') && formatted.includes('6 promessas')) ok('Interpolação name/promises');
else fail('Interpolação', formatted);

const promLabel = formatEventText('Total: {promisesLabel}.', ctx);
if (promLabel.includes('6 promessas')) ok('promisesLabel gramatical');
else fail('promisesLabel', promLabel);

campaign.flags.metro_fantasma = true;
campaign.flags.promessa_pix = true;
const flagCtx = buildEventPrepContext(campaign, player);
const flagText = formatEventText('Arco: {metro_fantasma}. Lista: {promiseFlags}.', flagCtx);
if (flagText.includes('metrô fantasma') && flagText.includes('PIX prometido')) ok('Flags narrativas no texto');
else fail('flag texto', flagText);

campaign.flags = {};
ctx = buildEventPrepContext(campaign, player);

if (textNeedsInterpolation('{rival}') && !textNeedsInterpolation('sem placeholder')) ok('textNeedsInterpolation VAR_RE reset');
else fail('VAR_RE', 'reset');

const legacy = getEventById('entrevista_local');
const legacyPrep = prepareEventForDisplay(legacy, ctx);
const legacyExpected = formatEventText(legacy.text, ctx);
if (legacyPrep.text === legacyExpected && legacyPrep.opts.length === legacy.opts.length) {
    ok('Evento sem runtime interpola texto e preserva opções');
} else fail('Legado', 'texto ou opts mudaram');

const ee = getEventById('ee_whats_mae_bancada');
const eePrep = prepareEventForDisplay(ee, ctx);
if (eePrep.text.includes('TESTADOR')) ok('early-e interpola nome');
else fail('early-e nome', eePrep.text);
if (eePrep.opts.length === 3) ok('Opt condicional hidden filtrada sem flag');
else fail('Opt hidden', eePrep.opts.length);

campaign.flags.metro_fantasma = true;
const eeFlag = prepareEventForDisplay(ee, buildEventPrepContext(campaign, player, ee));
if (eeFlag.opts.some((o) => o.lbl.includes('METÁFORA'))) ok('Opt condicional visível com flag');
else fail('Opt flag', eeFlag.opts.map((o) => o.lbl));

const hiddenEv = CAMPAIGN_EVENTS.find((e) => e.opts?.some((o) => o.hidden));
if (hiddenEv) {
    const prepHidden = prepareEventForDisplay(hiddenEv, buildEventPrepContext(campaign, player, hiddenEv));
    const rawHidden = hiddenEv.opts.filter((o) => o.hidden);
    const exposed = prepHidden.opts.filter((o) => rawHidden.some((h) => h.lbl === o.lbl.replace(/\{[^}]+\}/g, '').slice(0, 8)));
    if (exposed.length === 0) ok('Fallback não reexpõe opts hidden');
    else fail('Fallback hidden', exposed.length);
}

console.log('\n=== Headlines ===');
createCampaignState('normal');
player.name = 'CANDIDATO X';
daySummary.turns = [{ day: 3, title: 'Evento de {name}', choiceLbl: 'A', votes: 1 }];
daySummary.totalDelta = 1;
const headline = buildDailyHeadline(daySummary, campaign, player);
if (headline.includes('CANDIDATO X') || !headline.includes('{name}')) ok('buildDailyHeadline interpola título');
else fail('headline', headline);

console.log('\n=== early-e no catálogo ===');
if (EARLY_E_EVENTS.length >= 27) ok(`${EARLY_E_EVENTS.length} eventos early-e`);
else fail('early-e count', EARLY_E_EVENTS.length);
if (ALL_EVENTS.some((e) => e.id === 'ee_bolinha_podcast')) ok('early-e em ALL_EVENTS');
else fail('ALL_EVENTS', 'missing ee');
if (getEventById('ee_sticker_candidato')) ok('early-e expandido (mid)');
else fail('early-e mid', 'missing');

console.log('\n=== Novos temas debate ===');
for (const tid of ['whatsapp_fake', 'obra_inaugurada', 'filho_politico', 'transport_chaos', 'housing_rent', 'ai_governance', 'capivara_absurdo']) {
    if (DEBATE_THEMES[tid]) ok(`tema ${tid}`);
    else fail('tema novo', tid);
}
const debateThemeCount = Object.keys(DEBATE_THEMES).length;
if (debateThemeCount >= 28) ok(`${debateThemeCount} temas de debate no catálogo`);
else fail('temas debate', debateThemeCount);

console.log('\n=== Corpos duplicados C/D ===');
function poolTextOverlap(poolC, poolD) {
    const cTexts = new Set(poolC.map((e) => e.text?.trim()));
    return poolD.filter((e) => cTexts.has(e.text?.trim())).length;
}
const cdOverlaps = [
    ['early', poolTextOverlap(EARLY_C_EVENTS, EARLY_D_EVENTS)],
    ['mid', poolTextOverlap(MID_C_EVENTS, MID_D_EVENTS)],
    ['late', poolTextOverlap(LATE_C_EVENTS, LATE_D_EVENTS)],
];
const totalCdOverlap = cdOverlaps.reduce((n, [, v]) => n + v, 0);
if (totalCdOverlap === 0) ok('Pool C/D: zero overlap de text entre pares');
else fail('Corpos duplicados C/D', cdOverlaps.filter(([, v]) => v > 0).map(([k, v]) => `${k}:${v}`).join(', '));

console.log('\n=== Textos duplicados campanha ===');
const campaignTexts = new Map();
const dupCampaignTexts = [];
for (const e of CAMPAIGN_EVENTS) {
    if (e.debate || e.isFallback || e.forcedDay || e.phase?.includes('election')) continue;
    const t = e.text?.trim();
    if (!t) continue;
    if (campaignTexts.has(t)) dupCampaignTexts.push(`${campaignTexts.get(t)}/${e.id}`);
    else campaignTexts.set(t, e.id);
}
if (dupCampaignTexts.length === 0) ok('Eventos gerais: textos narrativos únicos');
else fail('Textos duplicados', dupCampaignTexts.slice(0, 6).join(', ') + (dupCampaignTexts.length > 6 ? '…' : ''));

const dupEventLbls = [];
for (const e of CAMPAIGN_EVENTS) {
    const lbls = (e.opts ?? []).map((o) => o.lbl);
    const seenLbls = new Set();
    for (const lbl of lbls) {
        if (seenLbls.has(lbl)) dupEventLbls.push(`${e.id}:${lbl}`);
        else seenLbls.add(lbl);
    }
}
if (dupEventLbls.length === 0) ok('Opts: lbl único por evento');
else fail('Lbls duplicados no evento', dupEventLbls.slice(0, 6).join(', ') + (dupEventLbls.length > 6 ? '…' : ''));

console.log('\n=== Election round-trip ===');
createCampaignState('normal');
campaign.day = 30;
restoreElectionState({
    electionQueueIds: [],
    electionCurrentEventId: null,
    electionFeedbackPending: true,
    runoffQueueIds: [],
    runoffBonusTotal: 0,
    runoffOpponentId: null,
    finalTargets: [
        { id: 'player', name: 'T', num: '1', votes: 42, isPlayer: true },
        { id: 'op_establishment', name: 'R', num: '2', votes: 38, isPlayer: false },
    ],
});
const eleSnap = getSerializableState().campaign.election;
createCampaignState('normal');
restoreElectionState(eleSnap);
if (eleSnap.finalTargets?.length === 2) ok('finalTargets serializados');
else fail('finalTargets', eleSnap.finalTargets?.length);

console.log('\n=== Debate round-trip ===');
createCampaignState('normal');
const debEv = getEventById('dp_tv_aberta');
initDebate(debEv);
const debSnap = serializeDebateState();
if (debSnap?.eventId === 'dp_tv_aberta') ok('debateSnapshot serializado');
else fail('debate snap', debSnap);
createCampaignState('normal');
if (restoreDebateState(debSnap, debEv)) ok('debateSnapshot restaurado');
else fail('debate restore', 'false');

console.log('\n=== Debate fund/statDelta ===');
initDebate(debEv);
activeDebate.choices = [{ choice: { fund: -2, statDelta: { HONESTIDADE: 1 }, scandal: 1 } }];
const fin = finalizeDebate();
if (fin.fund === -2 && fin.statDelta?.HONESTIDADE === 1) ok('finalizeDebate agrega fund/statDelta');
else fail('finalizeDebate effects', JSON.stringify(fin));

console.log('\n=== Tag debate vs minigame ===');
const debateTagNoTheme = CAMPAIGN_EVENTS.filter(
    (e) => (e.tags ?? []).includes('debate') && !e.debate?.themeId
);
if (debateTagNoTheme.length === 0) ok('tag debate implica themeId');
else fail('debate tag sem theme', debateTagNoTheme.map((e) => e.id).join(','));

console.log('\n=== Pool C/D por run ===');
createCampaignState('normal');
campaign.generatedPool = 'c';
const poolCOnly = getEventsForPool({ day: 8, seenIds: new Set(), flags: {}, generatedPool: 'c' });
const poolDOnly = getEventsForPool({ day: 8, seenIds: new Set(), flags: {}, generatedPool: 'd' });
if (!poolCOnly.some((e) => /^ed_|^md_|^ld_/.test(e.id))) ok('pool C exclui lote D');
else fail('pool C', 'contém D');
if (!poolDOnly.some((e) => /^ec_|^mc_|^lc_/.test(e.id))) ok('pool D exclui lote C');
else fail('pool D', 'contém C');

console.log('\n=== Marcos forçados ===');
createCampaignState('normal');
const seenMilestone = new Set(['debate_regional']);
const day10 = buildDayQueue(10, seenMilestone, {}, player, { generatedPool: 'c' });
if (day10.some((e) => e.id === 'debate_regional')) ok('marco debate_regional no dia 10');
else fail('marco regional', day10.map((e) => e.id));

console.log('\n=== resource-delta ===');
createCampaignState('normal');
const b = { scandal: 0, fund: 5, promises: 0, electionBonus: 0 };
campaign.scandal = 5;
campaign.fund = 3;
const line = formatResourceDelta(b, campaign, { setFlag: 'test' });
if (line.includes('ESCÂNDALO') && line.includes('CAIXA')) ok('formatResourceDelta');
else fail('resource-delta', line);

console.log('\n=== last-run ===');
const lrLine = formatLastRunLine({
    playerName: 'X', day: 30, votes: 51, endingType: 'win_landslide', endingTitle: 'Vitória no 1º turno', difficulty: 'normal',
});
if (lrLine.includes('X') && lrLine.includes('51%')) ok('formatLastRunLine');
else fail('formatLastRunLine', lrLine);
try {
    saveLastRun({ playerName: 'T', day: 1, votes: 10, endingType: 'loss', endingTitle: 'Derrota', difficulty: 'normal' });
    ok('saveLastRun não lança');
} catch (e) {
    fail('saveLastRun', e.message);
}

console.log('\n=== RUNOFF no index ===');
if (getEventById('runoff_debate_final')) ok('runoff_debate_final em getEventById');
else fail('runoff', 'missing');

console.log('\n=== Eleição dia 30 ===');
const { getElectionDayQueue, pickElectionMicroEvents, pickElectionOptionalEvents, ELECTION_MICRO_EVENTS } = await import('../data/events/election-day.js');
createCampaignState('normal');
campaign.day = 30;
const q = getElectionDayQueue(campaign);
if (q.every((id) => getEventById(id))) ok('getElectionDayQueue IDs válidos');
else fail('election queue ids', q.filter((id) => !getEventById(id)).join(','));
if (q.length >= 6 && q.length <= 9) ok(`fila eleição tamanho ${q.length} (6–9)`);
else fail('election queue size', q.length);
if (q[0] === 'eleicao_abre_urnas' && q[1] === 'eleicao_fila') ok('âncoras início da fila');
else fail('election anchors start', q.slice(0, 2).join(','));
if (q[q.length - 2] === 'eleicao_ultima_decisao' && q[q.length - 1] === 'eleicao_comicio_final') ok('âncoras fim da fila');
else fail('election anchors end', q.slice(-2).join(','));
const opt = pickElectionOptionalEvents(campaign);
if (opt.length >= 0 && opt.every((id) => getEventById(id)?.electionOptional)) ok('pickElectionOptionalEvents retorna opcionais');
else fail('election optional pick', opt.join(','));
const micros = pickElectionMicroEvents(ELECTION_MICRO_EVENTS, 3);
const microIds = new Set(micros.map((m) => m.id));
if (micros.length >= 2 && micros.length <= 3 && microIds.size === micros.length) ok('pickElectionMicroEvents sem repetição');
else fail('election micro pick', micros.map((m) => m.id).join(','));

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
