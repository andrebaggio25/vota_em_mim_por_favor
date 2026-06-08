import { player } from './player.js';
import { getOpponentById, getOpponentForEvent } from './opponents.js';
import { resolveDebateTheme } from '../../data/debates/index.js';

export const activeDebate = {
    event: null,
    opponent: null,
    theme: null,
    roundIndex: 0,
    playerScore: 0,
    opponentScore: 0,
    choices: [],
    scale: 'normal',
    runoffMode: false,
};

export function initDebate(event, options = {}) {
    const theme = resolveDebateTheme(event, options.campaignDay ?? null);
    const opponent = event.debate?.opponentId
        ? getOpponentById(event.debate.opponentId)
        : getOpponentForEvent(event) ?? getOpponentById('op_establishment');

    activeDebate.event = event;
    activeDebate.opponent = opponent;
    activeDebate.theme = theme;
    activeDebate.roundIndex = 0;
    activeDebate.playerScore = 0;
    activeDebate.opponentScore = event.difficulty === 'hard' ? 2 : 0;
    activeDebate.choices = [];
    activeDebate.scale = event.debate?.scale ?? 'normal';
    activeDebate.runoffMode = options.runoffMode ?? false;

    return activeDebate;
}

export function getCurrentRound() {
    return activeDebate.theme?.rounds?.[activeDebate.roundIndex] ?? null;
}

function statValue(statKey) {
    return player.stats[statKey] ?? 0;
}

export function canPickDebateChoice(choice) {
    if (!choice) return false;
    const req = choice.req ?? 0;
    if (req > 0 && statValue(choice.stat) < req) return false;
    return true;
}

export function applyDebateChoice(choice) {
    let gain = choice.score ?? 1;
    const stat = statValue(choice.stat);
    const req = choice.req ?? 0;
    if (req > 0 && stat >= req) gain += 1;
    if (stat >= req + 2) gain += 1;
    if (choice.risk && stat < req) gain -= 2;

    activeDebate.playerScore += gain;
    const opponentRoundGain = gain >= 3
        ? 2
        : gain >= 2
            ? Math.floor(Math.random() * 2)
            : 1 + Math.floor(Math.random() * 2);
    activeDebate.opponentScore += opponentRoundGain;
    if (choice.risk && gain <= 0) activeDebate.opponentScore += 1;

    activeDebate.choices.push({ choice, gain, res: choice.res });
    activeDebate.roundIndex += 1;

    return {
        roundDone: true,
        gain,
        opponentRoundGain,
        res: choice.res,
        scandal: choice.scandal ?? 0,
        promises: choice.promises ?? 0,
        runoffBonus: choice.runoffBonus ?? 0,
    };
}

export function isDebateComplete() {
    return activeDebate.roundIndex >= (activeDebate.theme?.rounds?.length ?? 3);
}

/** Resultado final: deltas de % e efeitos colaterais. */
export function finalizeDebate() {
    const diff = activeDebate.playerScore - activeDebate.opponentScore;
    const scale = activeDebate.scale;
    const runoffMode = activeDebate.runoffMode;

    let votes = 0;
    let scandal = 0;
    let promises = 0;
    let fund = 0;
    let runoffBonus = 0;
    const opponentGain = {};
    const statDelta = {};

    activeDebate.choices.forEach((c) => {
        scandal += c.choice.scandal ?? 0;
        promises += c.choice.promises ?? 0;
        runoffBonus += c.choice.runoffBonus ?? 0;
        fund += c.choice.fund ?? 0;
        if (c.choice.statDelta) {
            for (const [key, delta] of Object.entries(c.choice.statDelta)) {
                if (!delta) continue;
                statDelta[key] = (statDelta[key] ?? 0) + delta;
            }
        }
    });

    if (runoffMode) {
        if (diff >= 3) runoffBonus += 4;
        else if (diff >= 1) runoffBonus += 2;
        else if (diff <= -2) runoffBonus -= 1;
        return {
            votes: 0,
            scandal,
            promises,
            fund,
            statDelta,
            runoffBonus: Math.max(0, runoffBonus),
            opponentGain,
            outcome: diff >= 1 ? 'win' : diff <= -2 ? 'loss' : 'tie',
            summary: buildSummary(diff, runoffMode),
            diff,
        };
    }

    if (scale === 'milestone') {
        if (diff >= 4) votes = 6;
        else if (diff >= 2) votes = 4;
        else if (diff >= 1) votes = 3;
        else if (diff >= 0) votes = 0;
        else if (diff >= -2) votes = -3;
        else votes = -5;
    } else {
        if (diff >= 4) votes = 5;
        else if (diff >= 2) votes = 3;
        else if (diff >= 1) votes = 1;
        else if (diff >= 0) votes = 0;
        else if (diff >= -2) votes = -3;
        else votes = -5;
    }

    if (diff <= -2) {
        const oid = activeDebate.opponent?.id;
        if (oid) opponentGain[oid] = 2 + Math.floor(Math.random() * 2);
        if (diff <= -4) {
            opponentGain.op_establishment = (opponentGain.op_establishment ?? 0) + 1;
            opponentGain.op_populist = (opponentGain.op_populist ?? 0) + 1;
        }
    }

    if (scandal > 12) votes -= 2;

    return {
        votes,
        scandal,
        promises,
        fund,
        statDelta,
        runoffBonus: 0,
        opponentGain,
        outcome: diff >= 2 ? 'win' : diff <= -2 ? 'loss' : 'tie',
        summary: buildSummary(diff, runoffMode),
        diff,
    };
}

function buildSummary(diff, runoffMode) {
    if (runoffMode) {
        if (diff >= 3) return 'Debate decisivo a seu favor. Base comemora antes da urna.';
        if (diff >= 1) return 'Leve vantagem no confronto final.';
        if (diff <= -2) return 'Finalista domina o debate. Redes explodem.';
        return 'Empate tensivo — tudo decidido na apuração.';
    }
    if (diff >= 4) return 'Vitória clara no debate. Pesquisa reage amanhã.';
    if (diff >= 2) return 'Bom desempenho. Narrativa a seu favor.';
    if (diff >= 0) return 'Empate técnico. Ninguém sai herói.';
    if (diff >= -2) return 'Rival levou vantagem. Cortes já viralizam.';
    return 'Desastre no debate. Hashtag negativa em alta.';
}

export function resetDebate() {
    activeDebate.event = null;
    activeDebate.opponent = null;
    activeDebate.theme = null;
    activeDebate.roundIndex = 0;
    activeDebate.playerScore = 0;
    activeDebate.opponentScore = 0;
    activeDebate.choices = [];
}

export function serializeDebateState() {
    if (!activeDebate.event) return null;
    return {
        eventId: activeDebate.event.id,
        opponentId: activeDebate.opponent?.id ?? null,
        roundIndex: activeDebate.roundIndex,
        playerScore: activeDebate.playerScore,
        opponentScore: activeDebate.opponentScore,
        scale: activeDebate.scale,
        runoffMode: activeDebate.runoffMode,
    };
}

export function restoreDebateState(snapshot, event) {
    if (!snapshot || !event) return false;
    initDebate(event, { runoffMode: snapshot.runoffMode ?? false });
    if (snapshot.opponentId) {
        const op = getOpponentById(snapshot.opponentId);
        if (op) activeDebate.opponent = op;
    }
    activeDebate.roundIndex = snapshot.roundIndex ?? 0;
    activeDebate.playerScore = snapshot.playerScore ?? 0;
    activeDebate.opponentScore = snapshot.opponentScore ?? 0;
    activeDebate.scale = snapshot.scale ?? activeDebate.scale;
    return true;
}

export function isDebateInProgress() {
    return !!activeDebate.event && !isDebateComplete();
}
