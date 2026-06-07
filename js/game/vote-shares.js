import { player } from './player.js';
import { campaign } from './campaign.js';
import { opponents } from './opponents.js';

/** Normaliza inteiros para somarem exatamente 100 (método do maior resto). */
export function normalizeVoteList(raw) {
    const entries = raw.map((v) => Math.max(0, v));
    const total = entries.reduce((s, v) => s + v, 0);

    if (total <= 0) {
        const base = Math.floor(100 / entries.length);
        return entries.map((_, i) => (i === 0 ? 100 - base * (entries.length - 1) : base));
    }

    const scaled = entries.map((v) => (v / total) * 100);
    const floored = scaled.map((v) => Math.floor(v));
    let remainder = 100 - floored.reduce((s, v) => s + v, 0);
    const order = scaled
        .map((v, i) => ({ i, frac: v - floored[i] }))
        .sort((a, b) => b.frac - a.frac);

    for (let k = 0; k < remainder; k++) {
        floored[order[k % order.length].i]++;
    }

    return floored;
}

/** Garante que jogador + rivais somem exatamente 100% de intenção de voto. */
export function normalizeVoteShares() {
    const entries = [
        {
            set: (v) => {
                campaign.votes = v;
                player.votes = v;
            },
            get: () => campaign.votes,
        },
        ...opponents.map((op) => ({
            set: (v) => {
                op.votes = v;
            },
            get: () => op.votes,
        })),
    ];

    const raw = entries.map((e) => Math.max(0, e.get()));
    let total = raw.reduce((s, v) => s + v, 0);

    if (total <= 0) {
        const base = Math.floor(100 / entries.length);
        entries.forEach((e, i) => {
            e.set(i === 0 ? 100 - base * (entries.length - 1) : base);
        });
        return;
    }

    const scaled = raw.map((v) => (v / total) * 100);
    const floored = scaled.map((v) => Math.floor(v));
    let remainder = 100 - floored.reduce((s, v) => s + v, 0);
    const order = scaled
        .map((v, i) => ({ i, frac: v - floored[i] }))
        .sort((a, b) => b.frac - a.frac);

    for (let k = 0; k < remainder; k++) {
        floored[order[k % order.length].i]++;
    }

    entries.forEach((e, i) => e.set(floored[i]));
}

function takeFromOpponents(amount) {
    let remaining = amount;
    const pool = opponents.filter((o) => o.votes > 0);
    if (!pool.length || remaining <= 0) return;

    const total = pool.reduce((s, o) => s + o.votes, 0);
    pool.forEach((op, idx) => {
        const take =
            idx === pool.length - 1
                ? remaining
                : Math.round((op.votes / total) * amount);
        const applied = Math.min(take, op.votes, remaining);
        op.votes -= applied;
        remaining -= applied;
    });
}

function giveToOpponents(amount, preferFrontrunners = true) {
    let remaining = amount;
    let pool = preferFrontrunners
        ? opponents.filter((o) => o.tier === 'frontrunner')
        : [...opponents];
    if (!pool.length) pool = [...opponents];
    if (!pool.length || remaining <= 0) return;

    const total = pool.reduce((s, o) => s + o.votes, 0) || pool.length;
    pool.forEach((op, idx) => {
        const share =
            idx === pool.length - 1
                ? remaining
                : Math.round(((op.votes || 1) / total) * amount);
        const applied = Math.min(share, remaining);
        op.votes += applied;
        remaining -= applied;
    });
}

/** Aplica delta do jogador redistribuindo entre rivais (pool fechado em 100%). */
export function applyPlayerVoteDelta(delta) {
    if (!delta) {
        normalizeVoteShares();
        return;
    }

    campaign.votes = Math.max(0, campaign.votes + delta);
    player.votes = campaign.votes;

    if (delta > 0) takeFromOpponents(delta);
    else if (delta < 0) giveToOpponents(-delta);

    normalizeVoteShares();
}

/** Rivais ganham intenção — retirada primeiro do jogador, depois de outros rivais. */
export function drainForOpponentGain(gains, mult = 1) {
    if (!gains) return;

    Object.entries(gains).forEach(([id, delta]) => {
        const op = opponents.find((o) => o.id === id);
        if (!op || !delta) return;

        const scaled = Math.round(delta * mult);
        if (scaled <= 0) {
            op.votes = Math.max(0, op.votes + scaled);
            return;
        }

        let remaining = scaled;
        const fromPlayer = Math.min(remaining, Math.max(0, campaign.votes - 1));
        campaign.votes -= fromPlayer;
        player.votes = campaign.votes;
        op.votes += fromPlayer;
        remaining -= fromPlayer;

        if (remaining > 0) {
            const others = opponents.filter((o) => o.id !== id && o.votes > 1);
            const total = others.reduce((s, o) => s + o.votes, 0);
            others.forEach((other, idx) => {
                if (remaining <= 0) return;
                const take =
                    idx === others.length - 1
                        ? remaining
                        : Math.round((other.votes / total) * remaining);
                const applied = Math.min(take, other.votes - 1, remaining);
                other.votes -= applied;
                op.votes += applied;
                remaining -= applied;
            });
        }
    });

    normalizeVoteShares();
}

/** Drift diário dos rivais — ganhos saem do jogador/outros, sem inflar o total. */
export function applyOpponentDayDrift(playerDayDelta, playerVotes, driftMult = 1) {
    opponents.forEach((op) => {
        let gain = 0;
        if (op.tier === 'frontrunner') {
            gain = Math.random() > 0.45 ? 1 : 0;
            if (playerDayDelta >= 4 && playerVotes > 25) gain += 1;
            if (playerVotes > 35) gain += 1;
        } else if (op.tier === 'mid') {
            gain = Math.random() > 0.5 ? 1 : 0;
            if (playerDayDelta < 0) gain += 1;
        } else if (op.tier === 'spoiler') {
            gain = Math.random() > 0.7 ? 1 : 0;
        }
        if (playerDayDelta <= -5) gain -= 1;
        gain = Math.round(gain * driftMult);
        if (gain === 0) return;

        if (gain > 0) {
            drainForOpponentGain({ [op.id]: gain }, 1);
        } else {
            op.votes = Math.max(1, op.votes + gain);
        }
    });

    normalizeVoteShares();
}

/** Inicializa rivais ocupando o que sobra após a fatia do jogador. */
export function distributeInitialOpponentShares(playerShare) {
    const remaining = Math.max(0, 100 - playerShare);
    const weights = opponents.map(
        (op) => op.votesMin + Math.floor(Math.random() * (op.votesMax - op.votesMin + 1))
    );
    const weightTotal = weights.reduce((s, w) => s + w, 0) || 1;

    opponents.forEach((op, i) => {
        op.votes = Math.max(2, Math.round((weights[i] / weightTotal) * remaining));
    });

    normalizeVoteShares();
}
