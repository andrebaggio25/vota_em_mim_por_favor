import { campaign, finishCampaign, buildFinalLeaderboard, getSerializableState, persist } from './campaign.js';
import { player } from './player.js';
import { opponents, getNpcVisual } from './opponents.js';
import { normalizeVoteList } from './vote-shares.js';
import { getEventById, ELECTION_MICRO_EVENTS } from '../../data/events/index.js';
import { getElectionDayQueue, pickElectionMicroEvents, RUNOFF_EVENTS } from '../../data/events/election-day.js';
import { resetDaySummary, recordTurn } from './day-summary.js';
import { switchScreen, typeWriter, setDateDisplay, setBriefing, refreshPollUI, cancelTypeWriter, pulsePoll, setFeedbackResources, markButtonAwaitTypewriter } from '../ui/screens.js';
import { renderPortrait } from '../portrait/assets.js';
import { saveGame } from './save.js';
import { runDebateEvent } from './debate-runner.js';
import { markLifetimeSeen, isLifetimeFresh } from './lifetime-seen.js';
import SFX from '../audio/sfx.js';
import { buildEventPrepContext, prepareEventForDisplay, prepareOptForResolve } from './event-prep.js';
import { applyOptionEffects, canSelectOption } from './apply-effects.js';
import { formatResourceDelta } from './resource-delta.js';
import { ensurePlayableOpts, ensureMicroPlayableOpts } from './option-safety.js';
import { buildOptionButtonContent, formatOptionPreview } from './option-preview.js';
import { showTutorial, shouldShowTutorial } from '../ui/tutorial.js';

let electionQueue = [];
let runoffQueue = [];
let apuracaoPaused = false;
let apuracaoFrame = null;
let finalTargets = [];
let runoffBonusTotal = 0;
let runoffOpponentId = null;
let electionCurrentEventId = null;
let electionFeedbackPending = false;

const ELECTION_ACT_LABELS = {
    1: 'DIA 30 — MANHÃ',
    2: 'DIA 30 — PRÉ-APURAÇÃO',
    3: 'DIA 30 — APURAÇÃO',
    4: 'DIA 30 — 2º TURNO',
};

export function getElectionActLabel(act) {
    return ELECTION_ACT_LABELS[act] ?? 'DIA 30 — ELEIÇÃO';
}

export function isElectionDayActive() {
    return campaign.day === 30;
}

export function setElectionMode(on) {
    document.getElementById('monitor')?.classList.toggle('monitor--election', on);
}

function getElectionBriefing() {
    if (campaign.scandal >= 70 && campaign.scandal < 90) {
        return 'DIA DECISIVO. Surpresas possíveis a qualquer hora. CPI ameaça suspensão — apuração só para se escândalo ≥ 90.';
    }
    return 'DIA DECISIVO. Surpresas possíveis a qualquer hora. Cada escolha conta.';
}

export function startElectionDay() {
    resetDaySummary();
    runoffBonusTotal = 0;
    electionCurrentEventId = null;
    electionFeedbackPending = false;
    campaign.electionAct = 1;
    electionQueue = getElectionDayQueue(campaign)
        .map((id) => getEventById(id))
        .filter(Boolean);
    campaign.eventTotal = electionQueue.length;
    campaign.eventIndex = 0;
    setDateDisplay(getElectionActLabel(1));
    setBriefing(getElectionBriefing());
    setElectionMode(true);
    refreshPollUI();
    switchScreen('screen-game');
    if (shouldShowTutorial('election_day')) {
        showTutorial('election_day', () => showElectionEvent());
    } else {
        showElectionEvent();
    }
    saveGame(getSerializableState());
}

function clearElectionCurrentEvent() {
    if (electionCurrentEventId && electionQueue[0]?.id === electionCurrentEventId) {
        electionQueue.shift();
    }
    electionCurrentEventId = null;
}

function showElectionApuracaoPendingFeedback() {
    electionFeedbackPending = true;
    campaign.electionAct = 2;
    campaign.activeScreen = 'feedback';
    setDateDisplay(getElectionActLabel(2));
    setElectionMode(true);
    setFeedbackResources('');
    switchScreen('screen-feedback');
    document.getElementById('feed-title').innerText = 'DIA DA ELEIÇÃO';
    document.getElementById('feed-desc').innerText = 'Manhã concluída. Apuração oficial aguarda seu sinal.';
    document.getElementById('feed-change').innerText = campaign.electionBonus
        ? `BÔNUS ACUMULADO: +${campaign.electionBonus}`
        : '—';
    document.getElementById('feed-btn').innerText = 'INICIAR APURAÇÃO >>';
    document.getElementById('feed-btn').onclick = () => {
        cancelTypeWriter();
        electionFeedbackPending = false;
        startApuracao(false);
    };
    saveGame(getSerializableState());
}

function showElectionEvent() {
    if (!electionCurrentEventId && electionQueue.length === 0) {
        if (campaign.electionAct === 2 || electionFeedbackPending) {
            showElectionApuracaoPendingFeedback();
        } else {
            startApuracao(false);
        }
        return;
    }

    let ev;
    if (electionCurrentEventId) {
        ev = getEventById(electionCurrentEventId);
        if (!ev) {
            electionCurrentEventId = null;
            ev = electionQueue[0];
            if (!ev) {
                showElectionApuracaoPendingFeedback();
                return;
            }
            electionCurrentEventId = ev.id;
        }
    } else {
        campaign.eventIndex++;
        ev = electionQueue[0];
        if (!ev) {
            showElectionApuracaoPendingFeedback();
            return;
        }
        electionCurrentEventId = ev.id;
        campaign.seenIds.add(ev.id);
    }

    const prepCtx = buildEventPrepContext(campaign, player, ev);
    const displayEv = prepareEventForDisplay(ev, prepCtx);
    const novo = isLifetimeFresh(ev.id) ? '  [NOVO]' : '';
    document.getElementById('event-title').innerText = `${displayEv.title}${novo}  [${campaign.eventIndex}/${campaign.eventTotal}]`;
    renderPortrait('npc-avatar-box', getNpcVisual(ev, prepCtx.rivalOpponent));

    const cont = document.getElementById('options-container');
    cont.innerHTML = '';
    const playableOpts = ensurePlayableOpts(displayEv.opts, campaign, player);
    playableOpts.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'btn-main';
        const statLocked = !canSelectOption(opt, campaign, player);
        let label = opt.lbl;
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
        if (!statLocked) btn.onclick = () => resolveElectionEvent(ev, opt, prepCtx, displayEv.title);
        cont.appendChild(btn);
    });
    typeWriter('event-text', displayEv.text, null, cont);
    saveGame(getSerializableState());
}

function resolveElectionEvent(event, opt, prepCtx = null, displayTitle = null) {
    SFX.play('select');
    cancelTypeWriter();
    const ctx = prepCtx ?? buildEventPrepContext(campaign, player, event);
    const resolvedOpt = prepareOptForResolve(opt, ctx);
    const titleForRecord = displayTitle ?? event.title;
    const votesBefore = campaign.votes;
    const before = { scandal: campaign.scandal, fund: campaign.fund, promises: campaign.promises, electionBonus: campaign.electionBonus };
    const playerBefore = { stats: { ...player.stats } };
    applyOptionEffects(campaign, resolvedOpt, event);
    const voteDelta = campaign.votes - votesBefore;
    const playerAfter = { stats: { ...player.stats } };
    const resourceLine = formatResourceDelta(before, campaign, resolvedOpt, playerBefore, playerAfter);

    clearElectionCurrentEvent();
    recordTurn({
        day: 30,
        event: { ...event, title: titleForRecord },
        opt: resolvedOpt,
        voteDelta,
    });

    if (electionQueue.length === 0) {
        campaign.electionAct = 2;
    }

    switchScreen('screen-feedback');
    document.getElementById('feed-title').innerText = 'DIA DA ELEIÇÃO';
    document.getElementById('feed-desc').innerText = resolvedOpt.res;
    const changeParts = [];
    if (voteDelta) changeParts.push(`${voteDelta >= 0 ? '+' : ''}${voteDelta}% VOTOS`);
    if (resolvedOpt.electionBonus) changeParts.push(`+${resolvedOpt.electionBonus} BÔNUS APURAÇÃO`);
    document.getElementById('feed-change').innerText = changeParts.length ? changeParts.join(' | ') : '—';
    setFeedbackResources(resourceLine);
    if (voteDelta) pulsePoll(voteDelta);
    document.getElementById('feed-btn').innerText =
        electionQueue.length > 0 ? 'PRÓXIMO MOMENTO >>' : 'INICIAR APURAÇÃO >>';
    document.getElementById('feed-btn').onclick = () => {
        cancelTypeWriter();
        switchScreen('screen-game');
        if (electionQueue.length > 0) showElectionEvent();
        else showElectionApuracaoPendingFeedback();
    };
    refreshPollUI();
    saveGame(getSerializableState());
}

function computeFinalTargets(useSaved = false) {
    if (useSaved && finalTargets.length > 0) {
        return finalTargets.map((e) => ({ ...e }));
    }

    const playerFinal = Math.min(
        100,
        Math.max(0, campaign.votes + campaign.electionBonus)
    );

    const rawVotes = [
        playerFinal,
        ...opponents.map((op) => {
            let v = op.votes + Math.floor(Math.random() * 3);
            if (op.tier === 'frontrunner') v += 1;
            return Math.max(2, v);
        }),
    ];
    const normalized = normalizeVoteList(rawVotes);

    const targets = [
        {
            id: 'player',
            name: player.name,
            num: player.num,
            votes: normalized[0],
            visual: player.visual,
            isPlayer: true,
        },
        ...opponents.map((op, i) => ({
            id: op.id,
            name: op.name,
            num: op.num,
            votes: normalized[i + 1],
            visual: op.visual,
            isPlayer: false,
        })),
    ];

    campaign.votes = normalized[0];
    player.votes = normalized[0];
    opponents.forEach((op, i) => {
        op.votes = normalized[i + 1];
    });

    finalTargets = targets.map((e) => ({ ...e }));
    return targets.sort((a, b) => b.votes - a.votes);
}

export function startApuracao(resume = false) {
    if (campaign.scandal >= 90) {
        setElectionMode(false);
        finishCampaign({ earlyExit: false, finalVotes: buildFinalLeaderboard() });
        return;
    }

    campaign.electionAct = 3;
    setElectionMode(true);
    electionFeedbackPending = false;
    switchScreen('screen-election');
    setDateDisplay(getElectionActLabel(3));
    finalTargets = computeFinalTargets(resume);
    renderApuracaoBoard(finalTargets, resume ? 100 : 0);

    if (resume) {
        const btn = document.getElementById('election-continue-btn');
        const reveal = document.getElementById('election-reveal');
        syncCampaignFromBoard(finalTargets);
        if (reveal) reveal.innerText = formatReveal(finalTargets);
        if (btn) {
            btn.disabled = false;
            btn.innerText = 'CONTINUAR >>';
            btn.onclick = () => onApuracaoComplete(finalTargets);
        }
    } else {
        runApuracaoAnimation(finalTargets);
    }
    saveGame(getSerializableState());
}

function renderApuracaoBoard(targets, animPct) {
    const el = document.getElementById('election-apuracao-list');
    if (!el) return;
    el.innerHTML = targets
        .map((entry) => {
            const pct = animPct > 0 ? Math.round((entry.votes * animPct) / 100) : 0;
            return `
            <div class="apuracao-row ${entry.isPlayer ? 'apuracao-row--player' : ''}" data-id="${entry.id}">
                <div class="photo-container photo-container--xs" id="apur-photo-${entry.id}"></div>
                <div class="apuracao-info">
                    <div class="apuracao-name">${entry.name} <span class="race-num">${entry.num}</span></div>
                    <div class="poll-bar-container apuracao-bar">
                        <div class="poll-fill ${entry.isPlayer ? '' : 'poll-fill--rival'}" id="apur-bar-${entry.id}" style="width:${pct}%"></div>
                    </div>
                </div>
                <div class="apuracao-pct" id="apur-pct-${entry.id}">${pct}%</div>
            </div>`;
        })
        .join('');
    targets.forEach((entry) => {
        if (entry.visual) renderPortrait(`apur-photo-${entry.id}`, entry.visual);
    });
}

function runApuracaoAnimation(targets) {
    const ticker = document.getElementById('election-ticker');
    const reveal = document.getElementById('election-reveal');
    const btn = document.getElementById('election-continue-btn');

    btn.disabled = true;
    reveal.innerText = '';
    ticker?.classList.add('animate');
    if (ticker) ticker.innerText = 'Apurando capitais... Conferindo urnas... DATAHOLLE ao vivo...';

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 1 : 10000;
    const start = performance.now();
    let apuracaoBonus = 0;
    let microShown = 0;
    const micros = pickElectionMicroEvents(ELECTION_MICRO_EVENTS, 3);
    const microWindows = [
        { idx: 0, min: 0.2, max: 0.35 },
        { idx: 1, min: 0.45, max: 0.6 },
        { idx: 2, min: 0.7, max: 0.85 },
    ];
    let lastTickStep = -1;

    const finishUI = () => {
        if (apuracaoFrame) {
            cancelAnimationFrame(apuracaoFrame);
            apuracaoFrame = null;
        }
        ticker?.classList.remove('animate');
        const board = applyApuracaoBonus(targets, apuracaoBonus);
        board.forEach((entry) => {
            const bar = document.getElementById(`apur-bar-${entry.id}`);
            const pctEl = document.getElementById(`apur-pct-${entry.id}`);
            if (bar) bar.style.width = `${entry.votes}%`;
            if (pctEl) pctEl.innerText = `${entry.votes}%`;
        });
        syncCampaignFromBoard(board);
        finalTargets = board.map((e) => ({ ...e }));
        reveal.innerText = formatReveal(board);
        btn.disabled = false;
        btn.innerText = 'CONTINUAR >>';
        btn.onclick = () => onApuracaoComplete(board);
        SFX.play('select');
        saveGame(getSerializableState());
    };

    if (reduced) {
        renderApuracaoBoard(targets, 100);
        finishUI();
        return;
    }

    function frame(now) {
        if (apuracaoPaused) {
            apuracaoFrame = requestAnimationFrame(frame);
            return;
        }
        const t = Math.min(1, (now - start) / duration);
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const progress = Math.round(ease * 100);
        const tickStep = Math.floor(progress / 10);
        if (tickStep > lastTickStep) {
            lastTickStep = tickStep;
            SFX.play('tick');
        }

        targets.forEach((entry) => {
            const pct = Math.min(entry.votes, Math.round((entry.votes * progress) / 100));
            const bar = document.getElementById(`apur-bar-${entry.id}`);
            const pctEl = document.getElementById(`apur-pct-${entry.id}`);
            if (bar) bar.style.width = `${pct}%`;
            if (pctEl) pctEl.innerText = `${pct}%`;
        });

        for (const win of microWindows) {
            if (microShown === win.idx && t > win.min && t < win.max && micros[win.idx]) {
                microShown = win.idx + 1;
                showMicroEvent(micros[win.idx], (d, opt) => {
                    apuracaoBonus += d;
                    if (opt?.scandal) {
                        campaign.scandal = Math.min(100, campaign.scandal + opt.scandal);
                    }
                });
                break;
            }
        }

        if (t < 1) {
            apuracaoFrame = requestAnimationFrame(frame);
        } else {
            finishUI();
        }
    }
    apuracaoFrame = requestAnimationFrame(frame);
}

function applyApuracaoBonus(targets, bonus) {
    const board = targets.map((e) => ({ ...e }));
    const playerEntry = board.find((e) => e.isPlayer);
    if (playerEntry && bonus) {
        const raw = board.map((e) => (e.isPlayer ? e.votes + bonus : e.votes));
        const normalized = normalizeVoteList(raw);
        board.forEach((entry, i) => {
            entry.votes = normalized[i];
        });
    }
    return board.sort((a, b) => b.votes - a.votes);
}

function syncCampaignFromBoard(board) {
    const p = board.find((e) => e.isPlayer);
    if (p) {
        campaign.votes = p.votes;
        player.votes = p.votes;
    }
    board.filter((e) => !e.isPlayer).forEach((row) => {
        const op = opponents.find((o) => o.id === row.id);
        if (op) op.votes = row.votes;
    });
}

function formatReveal(board) {
    return board.map((e, i) => `${i + 1}º ${e.name}: ${e.votes}%`).join('\n');
}

function pickRunoffFinalist(board) {
    const playerIdx = board.findIndex((e) => e.isPlayer);
    if (playerIdx === 0) return board[1] ?? board.find((e) => !e.isPlayer);
    if (playerIdx === 1) return board[0] ?? board.find((e) => !e.isPlayer);
    return board.find((e) => !e.isPlayer);
}

function onApuracaoComplete(board) {
    const playerEntry = board.find((e) => e.isPlayer);
    const playerVotes = playerEntry?.votes ?? 0;
    const playerRank = board.findIndex((e) => e.isPlayer) + 1;

    if (playerVotes >= 50 && playerRank === 1) {
        setElectionMode(false);
        finishCampaign({ finalVotes: board });
        return;
    }

    if (playerRank > 2) {
        setElectionMode(false);
        finishCampaign({ finalVotes: board, thirdPlace: true });
        return;
    }

    const finalist = pickRunoffFinalist(board);
    runoffOpponentId = finalist?.id;
    startRunoff(finalist);
}

function startRunoff(finalist) {
    campaign.electionAct = 4;
    setElectionMode(false);
    runoffQueue = [...RUNOFF_EVENTS];
    switchScreen('screen-game');
    setDateDisplay(getElectionActLabel(4));
    setBriefing(`SEGUNDO TURNO: ${player.name} vs ${finalist?.name ?? 'FINALISTA'}`);
    showRunoffEvent();
}

function showRunoffEvent() {
    if (runoffQueue.length === 0) {
        resolveRunoffOutcome();
        return;
    }
    const ev = runoffQueue.shift();
    markLifetimeSeen(ev.id);

    if (ev.debate) {
        runDebateEvent(ev, {
            campaignDay: 30,
            runoffMode: true,
            opponentId: runoffOpponentId ?? undefined,
            onPersist: () => saveGame(getSerializableState()),
            onResult: (result) => {
                runoffBonusTotal += result.runoffBonus ?? 0;
                if (result.scandal) {
                    campaign.scandal = Math.min(100, campaign.scandal + result.scandal);
                }
                if (result.promises) {
                    campaign.promises += result.promises;
                }
                if (result.fund) {
                    campaign.fund = Math.max(0, campaign.fund + result.fund);
                }
                if (result.statDelta) {
                    for (const [key, delta] of Object.entries(result.statDelta)) {
                        if (!delta) continue;
                        const current = player.stats[key] ?? 1;
                        player.stats[key] = Math.min(5, Math.max(1, current + delta));
                    }
                }
                switchScreen('screen-feedback');
                document.getElementById('feed-title').innerText = 'SEGUNDO TURNO — DEBATE';
                document.getElementById('feed-desc').innerText = result.summary;
                document.getElementById('feed-change').innerText =
                    result.runoffBonus > 0 ? `+${result.runoffBonus} impulso` : '—';
                document.getElementById('feed-btn').innerText =
                    runoffQueue.length > 0 ? 'PRÓXIMO >>' : 'FECHAR URNAS >>';
                document.getElementById('feed-btn').onclick = () => {
                    cancelTypeWriter();
                    switchScreen('screen-game');
                    showRunoffEvent();
                };
                saveGame(getSerializableState());
            },
        });
        return;
    }

    const prepCtx = buildEventPrepContext(campaign, player, ev);
    const displayEv = prepareEventForDisplay(ev, prepCtx);
    document.getElementById('event-title').innerText = displayEv.title;
    renderPortrait('npc-avatar-box', getNpcVisual(ev, prepCtx.rivalOpponent));

    const cont = document.getElementById('options-container');
    cont.innerHTML = '';
    const playableOpts = ensurePlayableOpts(displayEv.opts, campaign, player);
    playableOpts.forEach((rawOpt) => {
        const btn = document.createElement('button');
        btn.className = 'btn-main';
        const locked = !canSelectOption(rawOpt, campaign, player);
        let label = rawOpt.lbl;
        if (rawOpt.req && player.stats[rawOpt.req.s] < rawOpt.req.v) {
            label = `[REQ: ${rawOpt.req.s} ${rawOpt.req.v}] ${rawOpt.lbl}`;
        }
        if (rawOpt.fund && rawOpt.fund < 0 && campaign.fund < Math.abs(rawOpt.fund)) {
            label = `[CAIXA: ${Math.abs(rawOpt.fund)}] ${rawOpt.lbl}`;
        }
        if (rawOpt.cost && campaign.fund < rawOpt.cost) {
            label = `[CAIXA: ${rawOpt.cost}] ${rawOpt.lbl}`;
        }
        const preview = formatOptionPreview(rawOpt);
        btn.innerHTML = buildOptionButtonContent(label, preview);
        btn.disabled = locked;
        markButtonAwaitTypewriter(btn, locked);
        if (!locked) {
            btn.onclick = () => {
                const resolvedOpt = prepareOptForResolve(rawOpt, prepCtx);
                if (resolvedOpt.runoffBonus) runoffBonusTotal += resolvedOpt.runoffBonus;
                applyOptionEffects(campaign, resolvedOpt, ev);
                switchScreen('screen-feedback');
                document.getElementById('feed-title').innerText = 'SEGUNDO TURNO';
                document.getElementById('feed-desc').innerText = resolvedOpt.res;
                document.getElementById('feed-change').innerText =
                    resolvedOpt.runoffBonus ? `+${resolvedOpt.runoffBonus} impulso` : '—';
                document.getElementById('feed-btn').innerText =
                    runoffQueue.length > 0 ? 'PRÓXIMO >>' : 'FECHAR URNAS >>';
                document.getElementById('feed-btn').onclick = () => {
                    cancelTypeWriter();
                    switchScreen('screen-game');
                    showRunoffEvent();
                };
                saveGame(getSerializableState());
            };
        }
        cont.appendChild(btn);
    });
    typeWriter('event-text', displayEv.text, null, cont);
}

function resolveRunoffOutcome() {
    const board = buildFinalLeaderboard();
    const opponent = opponents.find((o) => o.id === runoffOpponentId) ?? opponents[0];

    const rawVotes = board.map((e) => {
        if (e.isPlayer) return e.votes + runoffBonusTotal;
        if (e.id === opponent.id) return Math.max(0, e.votes - Math.floor(runoffBonusTotal / 2));
        return e.votes;
    });
    const normalized = normalizeVoteList(rawVotes);

    const finalBoard = board.map((e, i) => ({ ...e, votes: normalized[i] }));
    finalBoard.sort((a, b) => b.votes - a.votes);

    campaign.votes = normalized[board.findIndex((e) => e.isPlayer)];
    player.votes = campaign.votes;
    opponents.forEach((op) => {
        const row = finalBoard.find((e) => e.id === op.id);
        if (row) op.votes = row.votes;
    });

    const won = finalBoard[0]?.isPlayer === true;

    setElectionMode(false);
    finishCampaign({
        finalVotes: finalBoard,
        runoffWon: won,
    });
}

function showMicroEvent(micro, onDelta) {
    apuracaoPaused = true;
    const overlay = document.getElementById('breaking-overlay');
    overlay?.classList.remove('hidden');
    document.getElementById('breaking-title').innerText = micro.title;
    document.getElementById('breaking-text').innerText =
        `${micro.text}\n\n(Escolha agora altera a apuração. Suspensão total só com escândalo ≥ 90.)`;
    const opts = document.getElementById('breaking-opts');
    opts.innerHTML = '';
    const playableOpts = ensureMicroPlayableOpts(micro.opts, campaign, player);
    playableOpts.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'btn-main';
        const locked = !canSelectOption(opt, campaign, player);
        let label = opt.lbl;
        if (opt.req && player.stats[opt.req.s] < opt.req.v) {
            label = `[REQ: ${opt.req.s} ${opt.req.v}] ${opt.lbl}`;
        }
        const previewParts = [];
        if (opt.apuracaoDelta) {
            previewParts.push(`${opt.apuracaoDelta > 0 ? '+' : ''}${opt.apuracaoDelta} APURAÇÃO`);
        }
        if (opt.scandal) previewParts.push(`${opt.scandal > 0 ? '+' : ''}${opt.scandal} ESCÂNDALO`);
        const preview = previewParts.join(' · ');
        btn.innerHTML = buildOptionButtonContent(label, preview);
        btn.disabled = locked;
        if (!locked) {
            btn.onclick = () => {
                onDelta(opt.apuracaoDelta ?? 0, opt);
                overlay?.classList.add('hidden');
                apuracaoPaused = false;
                SFX.play('select');
            };
        }
        opts.appendChild(btn);
    });
}

export function serializeElectionState() {
    return {
        electionQueueIds: electionQueue.map((e) => e.id),
        electionCurrentEventId,
        electionFeedbackPending,
        runoffQueueIds: runoffQueue.map((e) => e.id),
        runoffBonusTotal,
        runoffOpponentId,
        finalTargets: finalTargets.map((e) => ({
            id: e.id,
            name: e.name,
            num: e.num,
            votes: e.votes,
            isPlayer: e.isPlayer,
        })),
    };
}

export function restoreElectionState(data) {
    if (!data) return;
    electionQueue = (data.electionQueueIds ?? [])
        .map((id) => getEventById(id))
        .filter(Boolean);
    electionCurrentEventId = data.electionCurrentEventId ?? null;
    electionFeedbackPending = data.electionFeedbackPending ?? false;
    runoffQueue = (data.runoffQueueIds ?? [])
        .map((id) => getEventById(id))
        .filter(Boolean);
    runoffBonusTotal = data.runoffBonusTotal ?? 0;
    runoffOpponentId = data.runoffOpponentId ?? null;
    finalTargets = (data.finalTargets ?? []).map((e) => {
        const visual = e.isPlayer ? player.visual : opponents.find((o) => o.id === e.id)?.visual;
        return { ...e, visual };
    });
}

export function resumeElectionDay() {
    const act = campaign.electionAct ?? 0;

    if (act >= 4) {
        setElectionMode(false);
        switchScreen('screen-game');
        const finalist = opponents.find((o) => o.id === runoffOpponentId);
        setBriefing(`SEGUNDO TURNO: ${player.name} vs ${finalist?.name ?? 'FINALISTA'}`);
        showRunoffEvent();
        return;
    }

    if (act === 3) {
        setElectionMode(true);
        startApuracao(true);
        return;
    }

    if (act === 2 || electionFeedbackPending) {
        setElectionMode(true);
        showElectionApuracaoPendingFeedback();
        return;
    }

    setDateDisplay(getElectionActLabel(1));
    setBriefing(getElectionBriefing());
    setElectionMode(true);
    refreshPollUI();
    switchScreen('screen-game');
    showElectionEvent();
}
