import { player } from './player.js';
import {
    opponents,
    createOpponents,
    advanceOpponentsAfterDay,
    getNpcVisual,
    getBriefingLeaderText,
    renderLeaderboardUI,
    migrateFromRival,
    getLeaderboard,
    normalizeVoteShares,
} from './opponents.js';
import { buildDayQueue } from './event-picker.js';
import { resetDaySummary, recordTurn, daySummary, renderSummaryList, restoreDaySummary } from './day-summary.js';
import { getEventById } from '../../data/events/index.js';
import { BRIEFING_TEMPLATES, getPhaseForDay } from '../../data/schedule.js';
import { resolveEnding } from '../../data/endings.js';
import { saveGame, clearSave } from './save.js';
import { switchScreen, typeWriter, setDateDisplay, setBriefing, updateResources, refreshPollUI, cancelTypeWriter, markButtonAwaitTypewriter } from '../ui/screens.js';
import { BOLINHA_VISUAL, renderPortrait } from '../portrait/assets.js';
import { startElectionDay, resumeElectionDay, serializeElectionState, restoreElectionState } from './election-day.js';
import { markLifetimeSeen } from './lifetime-seen.js';
import { runDebateEvent } from './debate-runner.js';
import { hideDebateHud } from '../ui/debate-ui.js';
import { serializeDebateState } from './debate.js';
import { getSelectedDifficulty, getDifficultyModifiers } from '../config/difficulty.js';
import { initOpponentRelations, restoreOpponentRelations } from './relations.js';
import { unlockEnding } from './lifetime-endings.js';
import { buildDailyHeadline } from '../../data/headlines.js';
import { showTutorial, shouldShowTutorial } from '../ui/tutorial.js';
import SFX from '../audio/sfx.js';
import { buildEventPrepContext, prepareEventForDisplay, prepareOptForResolve } from './event-prep.js';
import { applyOptionEffects, canSelectOption } from './apply-effects.js';
import { ensurePlayableOpts } from './option-safety.js';
import { formatResourceDelta } from './resource-delta.js';
import { buildOptionButtonContent, formatOptionPreview } from './option-preview.js';
import { saveLastRun } from './last-run.js';
import { getCatalogEntry } from '../../data/endings-catalog.js';
import { showEndScreen } from '../ui/end-screen.js';
import { refreshOverlayMeta } from '../ui/overlay-meta.js';
import { isLifetimeFresh } from './lifetime-seen.js';
import { showModal } from '../ui/modal.js';
import { pulsePoll, setFeedbackResources } from '../ui/screens.js';

export const campaign = {
    day: 1,
    votes: 7,
    history: [],
    eventQueue: [],
    eventIndex: 0,
    eventTotal: 0,
    seenIds: new Set(),
    flags: {},
    scandal: 0,
    fund: 5,
    promises: 0,
    electionBonus: 0,
    electionAct: 0,
    difficulty: 'normal',
    opponentRelations: {},
    tutorialDebateShown: false,
    awaitingNextDay: false,
    activeScreen: 'game',
    currentEventId: null,
    feedbackSnapshot: null,
    debateSnapshot: null,
    generatedPool: 'c',
    milestonesSeen: {},
};

export function createCampaignState(difficultyId) {
    const mods = getDifficultyModifiers(difficultyId ?? 'normal');
    campaign.day = 1;
    campaign.votes = mods.startVotes;
    player.votes = mods.startVotes;
    campaign.history = [];
    campaign.eventQueue = [];
    campaign.eventIndex = 0;
    campaign.eventTotal = 0;
    campaign.seenIds = new Set();
    campaign.flags = {};
    campaign.scandal = 0;
    campaign.fund = mods.startFund;
    campaign.promises = 0;
    campaign.electionBonus = 0;
    campaign.electionAct = 0;
    campaign.difficulty = difficultyId ?? 'normal';
    campaign.tutorialDebateShown = false;
    campaign.awaitingNextDay = false;
    campaign.activeScreen = 'game';
    campaign.currentEventId = null;
    campaign.feedbackSnapshot = null;
    campaign.debateSnapshot = null;
    campaign.debateLineHistory = [];
    campaign.generatedPool = Math.random() < 0.5 ? 'c' : 'd';
    campaign.milestonesSeen = {};
    initOpponentRelations(campaign);
    createOpponents();
}

export function getSerializableState() {
    const liveDebate = serializeDebateState();
    return {
        player: { ...player, visual: { ...player.visual }, stats: { ...player.stats }, votes: campaign.votes },
        opponents: opponents.map((o) => ({ ...o, visual: { ...o.visual } })),
        campaign: {
            ...campaign,
            seenIds: [...campaign.seenIds],
            eventQueue: campaign.eventQueue.map((e) => e.id),
            opponentRelations: { ...campaign.opponentRelations },
            daySummaryTurns: [...daySummary.turns],
            daySummaryDelta: daySummary.totalDelta,
            election: serializeElectionState(),
            debateSnapshot: liveDebate ?? campaign.debateSnapshot,
        },
    };
}

export function restoreState(data) {
    Object.assign(player, data.player);
    campaign.votes = data.player.votes ?? data.campaign.votes ?? 7;
    player.votes = campaign.votes;

    if (data.opponents?.length) {
        opponents.length = 0;
        data.opponents.forEach((o) => opponents.push({ ...o, visual: { ...o.visual } }));
        const bolinha = opponents.find((o) => o.id === 'op_spoiler');
        if (bolinha) bolinha.visual = { ...BOLINHA_VISUAL };
    } else if (data.rival) {
        migrateFromRival(data.rival);
    }

    const c = data.campaign;
    campaign.day = c.day;
    campaign.history = c.history || [];
    campaign.eventIndex = c.eventIndex;
    campaign.eventTotal = c.eventTotal;
    campaign.seenIds = new Set(c.seenIds || []);
    campaign.flags = c.flags || {};
    campaign.scandal = c.scandal ?? 0;
    campaign.promises = c.promises ?? 0;
    campaign.electionBonus = c.electionBonus ?? 0;
    campaign.electionAct = c.electionAct ?? 0;
    campaign.difficulty = c.difficulty ?? 'normal';
    campaign.tutorialDebateShown = c.tutorialDebateShown ?? false;
    campaign.awaitingNextDay = c.awaitingNextDay ?? false;
    campaign.activeScreen = c.activeScreen ?? 'game';
    campaign.currentEventId = c.currentEventId ?? null;
    campaign.feedbackSnapshot = c.feedbackSnapshot ?? null;
    campaign.debateSnapshot = c.debateSnapshot ?? null;
    campaign.generatedPool = c.generatedPool ?? 'c';
    campaign.milestonesSeen = c.milestonesSeen ?? {};
    const diffMods = getDifficultyModifiers(campaign.difficulty);
    campaign.fund = c.fund ?? diffMods.startFund;
    restoreOpponentRelations(campaign, c.opponentRelations);
    campaign.eventQueue = (c.eventQueue || []).map((id) => getEventById(id)).filter(Boolean);
    restoreDaySummary(c.daySummaryTurns, c.daySummaryDelta);
    restoreElectionState(c.election);
    normalizeVoteShares();
}

export function persist() {
    saveGame(getSerializableState());
}

function clearCurrentEvent() {
    if (campaign.currentEventId && campaign.eventQueue[0]?.id === campaign.currentEventId) {
        campaign.eventQueue.shift();
    }
    campaign.currentEventId = null;
    campaign.debateSnapshot = null;
}

function saveFeedbackSnapshot(action) {
    const list = document.getElementById('day-summary-list');
    campaign.feedbackSnapshot = {
        feedTitle: document.getElementById('feed-title')?.innerText ?? '',
        feedDesc: document.getElementById('feed-desc')?.innerText ?? '',
        feedChange: document.getElementById('feed-change')?.innerText ?? '',
        feedChangeColor: document.getElementById('feed-change')?.style.color ?? '',
        feedBtnText: document.getElementById('feed-btn')?.innerText ?? '',
        feedAction: action,
        daySummaryHidden: list?.classList.contains('hidden') ?? true,
    };
    campaign.activeScreen = 'feedback';
}

function restoreFeedbackFromSnapshot() {
    const s = campaign.feedbackSnapshot;
    if (!s) return false;

    document.getElementById('feed-title').innerText = s.feedTitle;
    document.getElementById('feed-desc').innerText = s.feedDesc;
    const valSpan = document.getElementById('feed-change');
    valSpan.innerText = s.feedChange;
    valSpan.style.color = s.feedChangeColor;

    const list = document.getElementById('day-summary-list');
    if (list) {
        if (s.daySummaryHidden) list.classList.add('hidden');
        else {
            list.classList.remove('hidden');
            renderSummaryList('day-summary-list');
        }
    }

    const feedBtn = document.getElementById('feed-btn');
    feedBtn.innerText = s.feedBtnText;

    if (s.feedAction === 'nextEvent') {
        feedBtn.onclick = () => {
            cancelTypeWriter();
            switchScreen('screen-game');
            showCurrentEvent();
            persist();
        };
    } else if (s.feedAction === 'daySummary') {
        feedBtn.onclick = () => showDaySummary();
    } else if (s.feedAction === 'nextDay') {
        feedBtn.onclick = () => nextDay();
    }
    return true;
}

export function startCampaign() {
    if (player.points > 0) {
        SFX.play('error');
        showModal({
            title: 'PONTOS RESTANTES',
            message: 'Distribua todos os 5 pontos de atributo antes de registrar a candidatura.',
        });
        return false;
    }
    player.name = document.getElementById('input-name')?.value?.trim() || 'CANDIDATO';
    const rawNum = parseInt(document.getElementById('input-num')?.value, 10);
    player.num = Number.isFinite(rawNum) ? String(Math.min(99, Math.max(1, rawNum))) : '99';
    createCampaignState(getSelectedDifficulty());
    document.getElementById('game-cand-name').innerText = player.name;
    document.getElementById('game-cand-num').innerText = player.num;
    const inline = document.getElementById('game-cand-name-inline');
    if (inline) inline.innerText = player.name;
    SFX.play('select');
    switchScreen('screen-game');
    loadDay();
    persist();
    return true;
}

export function resumeCampaign(data) {
    restoreState(data);
    document.getElementById('game-cand-name').innerText = player.name;
    document.getElementById('game-cand-num').innerText = player.num;
    const inline = document.getElementById('game-cand-name-inline');
    if (inline) inline.innerText = player.name;
    renderPortrait('player-photo', player.visual);
    refreshPollUI();
    updateResources(campaign);

    if (campaign.day === 30) {
        resumeElectionDay();
        return;
    }

    if (campaign.awaitingNextDay) {
        switchScreen('screen-feedback');
        showDaySummary();
        return;
    }

    if (campaign.activeScreen === 'feedback' && campaign.feedbackSnapshot) {
        switchScreen('screen-feedback');
        restoreFeedbackFromSnapshot();
        return;
    }

    switchScreen('screen-game');
    loadDay();
}

export function loadDay() {
    if (campaign.votes <= 0) {
        finishCampaign({ earlyExit: true });
        return;
    }
    if (campaign.day > 30) {
        finishCampaign({});
        return;
    }
    if (campaign.day === 30) {
        startElectionDay();
        return;
    }

    if (campaign.eventQueue.length === 0 && !campaign.currentEventId) {
        if (campaign.awaitingNextDay) {
            showDaySummary();
            return;
        }
        if (campaign.eventIndex > 0 && campaign.eventIndex >= campaign.eventTotal) {
            campaign.awaitingNextDay = true;
            showDaySummary();
            return;
        }
        resetDaySummary();
        player.votes = campaign.votes;
        campaign.eventQueue = buildDayQueue(campaign.day, campaign.seenIds, campaign.flags, player, {
            promises: campaign.promises,
            scandal: campaign.scandal,
            fund: campaign.fund,
            difficulty: campaign.difficulty,
            history: campaign.history,
            generatedPool: campaign.generatedPool,
        });
        campaign.eventTotal = campaign.eventQueue.length;
        campaign.eventIndex = 0;
        campaign.awaitingNextDay = false;
        const phase = getPhaseForDay(campaign.day);
        setBriefing(`DIA ${campaign.day}/30 — ${BRIEFING_TEMPLATES[phase]} | ${getBriefingLeaderText()}`);
        setDateDisplay(`DIA ${campaign.day}/30`);
        refreshPollUI();
        updateResources(campaign);
        persist();
    }

    campaign.activeScreen = 'game';

    if (campaign.day === 1 && campaign.eventIndex === 0 && !campaign.currentEventId && shouldShowTutorial('day1_race')) {
        showTutorial('day1_race', () => {
            if (shouldShowTutorial('day1_resources')) {
                showTutorial('day1_resources', () => showCurrentEvent());
            } else {
                showCurrentEvent();
            }
        });
        return;
    }
    showCurrentEvent();
}

function renderEventUI(ev, prepCtx, displayEv) {
    hideDebateHud();
    const fresh = isLifetimeFresh(ev.id);
    const novo = fresh ? '  [NOVO]' : '';
    document.getElementById('event-title').innerText = `${displayEv.title}${novo}  [${campaign.eventIndex}/${campaign.eventTotal}]`;
    renderPortrait('npc-avatar-box', getNpcVisual(ev, prepCtx.rivalOpponent));

    const cont = document.getElementById('options-container');
    cont.innerHTML = '';
    const playableOpts = ensurePlayableOpts(displayEv.opts, campaign, player);
    playableOpts.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'btn-main';
        let label = opt.lbl;
        const statLocked = !canSelectOption(opt, campaign, player);
        if (opt.req && player.stats[opt.req.s] < opt.req.v) {
            label = `[REQ: ${opt.req.s} ${opt.req.v}] ${opt.lbl}`;
        }
        if (opt.fund && opt.fund < 0 && campaign.fund < Math.abs(opt.fund)) {
            label = `[CAIXA: ${Math.abs(opt.fund)}] ${opt.lbl}`;
        }
        if (opt.cost && campaign.fund < opt.cost) {
            label = `[CAIXA: ${opt.cost}] ${opt.lbl}`;
        }
        const preview = formatOptionPreview(opt);
        btn.innerHTML = buildOptionButtonContent(label, preview);
        btn.disabled = statLocked;
        markButtonAwaitTypewriter(btn, statLocked);
        if (!statLocked) btn.onclick = () => resolveTurn(ev, opt, prepCtx, displayEv.title);
        cont.appendChild(btn);
    });
    typeWriter('event-text', displayEv.text, null, cont);

    if (shouldShowTutorial('option_previews')) {
        showTutorial('option_previews');
    }
}

function showCurrentEvent() {
    if (!campaign.currentEventId && campaign.eventQueue.length === 0) {
        showDaySummary();
        return;
    }

    let ev;
    if (campaign.currentEventId) {
        ev = getEventById(campaign.currentEventId);
        if (!ev) {
            campaign.currentEventId = null;
            if (campaign.eventQueue.length === 0) {
                showDaySummary();
                return;
            }
            ev = campaign.eventQueue[0];
            campaign.currentEventId = ev.id;
        }
    } else {
        campaign.eventIndex++;
        ev = campaign.eventQueue[0];
        if (!ev) {
            showDaySummary();
            return;
        }
        campaign.currentEventId = ev.id;
        campaign.seenIds.add(ev.id);
        markLifetimeSeen(ev.id);
    }

    campaign.activeScreen = 'game';
    campaign.feedbackSnapshot = null;

    if (ev.debate) {
        if (!campaign.tutorialDebateShown && shouldShowTutorial('first_debate') && !campaign.debateSnapshot) {
            campaign.tutorialDebateShown = true;
            showTutorial('first_debate', () => runDebateFlow(ev));
            persist();
            return;
        }
        runDebateFlow(ev);
        persist();
        return;
    }

    const prepCtx = buildEventPrepContext(campaign, player, ev);
    const displayEv = prepareEventForDisplay(ev, prepCtx);
    renderEventUI(ev, prepCtx, displayEv);
    persist();
}

function runDebateFlow(event) {
    document.getElementById('event-title').innerText = `${event.title}  [${campaign.eventIndex}/${campaign.eventTotal}]`;
    runDebateEvent(event, {
        campaignDay: campaign.day,
        debateSnapshot: campaign.debateSnapshot?.eventId === event.id ? campaign.debateSnapshot : null,
        onPersist: () => {
            campaign.debateSnapshot = serializeDebateState();
            persist();
        },
        onResult: (result) => {
            const prepCtx = buildEventPrepContext(campaign, player, event);
            const opt = {
                lbl: 'Resultado do debate',
                votes: result.votes,
                scandal: result.scandal,
                promises: result.promises,
                fund: result.fund,
                statDelta: result.statDelta,
                res: result.summary,
                opponentGain: result.opponentGain,
            };
            resolveTurn(event, opt, prepCtx, event.title);
        },
    });
}

export function resolveTurn(event, opt, prepCtx = null, displayTitle = null) {
    SFX.play('select');
    cancelTypeWriter();
    const ctx = prepCtx ?? buildEventPrepContext(campaign, player, event);
    const resolvedOpt = prepareOptForResolve(opt, ctx);
    const titleForHistory = displayTitle ?? formatDisplayTitle(event, ctx);
    const votesBefore = campaign.votes;
    const before = { scandal: campaign.scandal, fund: campaign.fund, promises: campaign.promises, electionBonus: campaign.electionBonus };
    const playerBefore = { stats: { ...player.stats } };
    applyOptionEffects(campaign, resolvedOpt, event);
    const playerAfter = { stats: { ...player.stats } };
    const resourceLine = formatResourceDelta(before, campaign, resolvedOpt, playerBefore, playerAfter);
    clearCurrentEvent();
    const netDelta = campaign.votes - votesBefore;
    recordTurn({ day: campaign.day, event: { ...event, title: titleForHistory }, opt: resolvedOpt, voteDelta: netDelta });
    campaign.history.push({
        day: campaign.day,
        eventId: event.id,
        title: titleForHistory,
        choiceLbl: resolvedOpt.lbl,
        votes: netDelta,
        res: resolvedOpt.res,
    });

    const isLastEvent = campaign.eventQueue.length === 0;
    switchScreen('screen-feedback');
    document.getElementById('day-summary-list')?.classList.add('hidden');
    document.getElementById('feed-title').innerText = 'RESULTADO DO EVENTO';
    document.getElementById('feed-desc').innerText = resolvedOpt.res;
    const sign = netDelta >= 0 ? '+' : '';
    const valSpan = document.getElementById('feed-change');
    valSpan.innerText = `${sign}${netDelta}% VOTOS`;
    valSpan.style.color = netDelta >= 0 ? 'var(--phosphor-main)' : 'var(--phosphor-dim)';
    setFeedbackResources(resourceLine);
    pulsePoll(netDelta);

    if (netDelta >= 3) SFX.play('win');
    else if (netDelta <= -3) SFX.play('error');

    const feedBtn = document.getElementById('feed-btn');
    if (isLastEvent) {
        feedBtn.innerText = 'VER RESUMO DO DIA >>';
        saveFeedbackSnapshot('daySummary');
        feedBtn.onclick = () => showDaySummary();
    } else {
        feedBtn.innerText = `PRÓXIMO EVENTO [${campaign.eventIndex + 1}/${campaign.eventTotal}] >>`;
        saveFeedbackSnapshot('nextEvent');
        feedBtn.onclick = () => {
            cancelTypeWriter();
            switchScreen('screen-game');
            showCurrentEvent();
            persist();
        };
    }
    refreshPollUI();
    updateResources(campaign);
    persist();
}

function formatDisplayTitle(event, ctx) {
    return prepareEventForDisplay(event, ctx)?.title ?? event.title;
}

function showDaySummary() {
    campaign.awaitingNextDay = true;
    campaign.currentEventId = null;
    campaign.feedbackSnapshot = null;
    setFeedbackResources('');
    switchScreen('screen-feedback');
    document.getElementById('feed-title').innerText = 'RESUMO DO DIA';
    document.getElementById('feed-desc').innerHTML = buildDailyHeadline(daySummary, campaign, player);
    const sign = daySummary.totalDelta >= 0 ? '+' : '';
    document.getElementById('feed-change').innerText = `${sign}${daySummary.totalDelta}% NO DIA`;
    document.getElementById('feed-change').style.color =
        daySummary.totalDelta >= 0 ? 'var(--phosphor-main)' : 'var(--phosphor-dim)';

    const list = document.getElementById('day-summary-list');
    if (list) {
        list.classList.remove('hidden');
        renderSummaryList('day-summary-list');
    }

    document.getElementById('feed-btn').innerText = 'PRÓXIMO DIA DE CAMPANHA >>';
    saveFeedbackSnapshot('nextDay');
    document.getElementById('feed-btn').onclick = () => nextDay();
    persist();
}

export function nextDay() {
    SFX.play('blip');
    cancelTypeWriter();
    advanceOpponentsAfterDay(daySummary.totalDelta, campaign.votes);
    campaign.day++;
    campaign.eventQueue = [];
    campaign.awaitingNextDay = false;
    campaign.eventIndex = 0;
    campaign.eventTotal = 0;
    campaign.activeScreen = 'game';
    campaign.currentEventId = null;
    campaign.feedbackSnapshot = null;
    campaign.debateSnapshot = null;
    switchScreen('screen-game');
    loadDay();
    persist();
}

export function finishCampaign({ earlyExit = false, finalVotes = null, runoffWon = null, thirdPlace = false }) {
    cancelTypeWriter();
    const board = finalVotes ?? buildFinalLeaderboard();
    const playerEntry = board.find((e) => e.isPlayer);
    const pv = playerEntry?.votes ?? campaign.votes;

    const ending = resolveEnding({
        playerVotes: pv,
        leaderboard: board,
        scandal: campaign.scandal,
        promises: campaign.promises,
        honestidade: player.stats.HONESTIDADE,
        earlyExit,
        runoffWon,
        thirdPlace,
    });

    if (['win_landslide', 'win_billed', 'win_runoff'].includes(ending.type)) SFX.play('win');
    else SFX.play('error');

    unlockEnding(ending.type);
    clearSave();

    const catalog = getCatalogEntry(ending.type);
    saveLastRun({
        playerName: player.name,
        day: campaign.day,
        votes: pv,
        endingType: ending.type,
        endingTitle: catalog?.title ?? ending.header,
        difficulty: campaign.difficulty,
    });

    showEndScreen(ending, board);
    refreshOverlayMeta();
}

export function buildFinalLeaderboard() {
    return getLeaderboard().map((e) => ({ ...e }));
}

export function syncVotesFromCampaign() {
    player.votes = campaign.votes;
}
