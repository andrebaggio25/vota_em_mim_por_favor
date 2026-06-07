import { BOLINHA_VISUAL, randomVisual, renderPortrait } from '../portrait/assets.js';
import { player } from './player.js';
import { campaign } from './campaign.js';
import { getDifficultyModifiers } from '../config/difficulty.js';
import { getRelationLabel, getRelationsBriefingSuffix, getRelationIcon, getRelationTooltip } from './relations.js';
import {
    normalizeVoteShares,
    drainForOpponentGain,
    applyOpponentDayDrift,
    distributeInitialOpponentShares,
} from './vote-shares.js';

export { normalizeVoteShares, applyPlayerVoteDelta } from './vote-shares.js';

export const OPPONENT_DEFS = [
    { id: 'op_establishment', name: 'SEN. CARTOLA', num: '45', tier: 'frontrunner', votesMin: 24, votesMax: 28 },
    { id: 'op_populist', name: 'CORONEL BRITO', num: '22', tier: 'frontrunner', votesMin: 22, votesMax: 26 },
    { id: 'op_media', name: 'DOUTORA TREND', num: '77', tier: 'mid', votesMin: 14, votesMax: 18 },
    { id: 'op_spoiler', name: 'BOLINHA (CÃO)', num: '01', tier: 'spoiler', votesMin: 6, votesMax: 10 },
];

export const opponents = [];

export function createOpponents() {
    opponents.length = 0;
    OPPONENT_DEFS.forEach((def) => {
        opponents.push({
            ...def,
            votes: 0,
            visual: def.id === 'op_spoiler' ? { ...BOLINHA_VISUAL } : randomVisual(),
        });
    });
    distributeInitialOpponentShares(campaign.votes ?? player.votes ?? 7);
}

export function getOpponentById(id) {
    return opponents.find((o) => o.id === id) ?? opponents[0];
}

export function getLeaderboard() {
    const pv = player.votes ?? 0;
    const entries = [
        { id: 'player', name: player.name, num: player.num, votes: pv, tier: 'player', visual: player.visual, isPlayer: true },
        ...opponents.map((o) => ({ ...o, isPlayer: false })),
    ];
    return entries.sort((a, b) => b.votes - a.votes);
}

export function getPlayerRank() {
    const board = getLeaderboard();
    return board.findIndex((e) => e.isPlayer) + 1;
}

export function getFrontRunners() {
    return opponents.filter((o) => o.tier === 'frontrunner').sort((a, b) => b.votes - a.votes);
}

export function getOpponentForEvent(event) {
    if (event.opponentId) return getOpponentById(event.opponentId);
    if (event.vsRival || event.npc === 'rival' || event.npc === 'opponent') {
        const fr = getFrontRunners();
        return fr[Math.floor(Math.random() * fr.length)] ?? opponents[0];
    }
    return null;
}

function resolveOpponentVisual(op) {
    if (!op) return randomVisual();
    if (op.id === 'op_spoiler') return { ...BOLINHA_VISUAL };
    return op.visual ?? randomVisual();
}

export function getNpcVisual(event, fixedOpponent = null) {
    if (fixedOpponent) return resolveOpponentVisual(fixedOpponent);
    const op = getOpponentForEvent(event);
    return resolveOpponentVisual(op);
}

export function applyOpponentGain(gains) {
    if (!gains) return;
    const mult = getDifficultyModifiers(campaign.difficulty ?? 'normal').opponentDriftMult ?? 1;
    drainForOpponentGain(gains, mult);
}

export function advanceOpponentsAfterDay(playerDayDelta, playerVotes) {
    const driftMult = getDifficultyModifiers(campaign.difficulty ?? 'normal').opponentDriftMult ?? 1;
    applyOpponentDayDrift(playerDayDelta, playerVotes, driftMult);
}

export function getBriefingLeaderText() {
    const board = getLeaderboard();
    const leader = board[0];
    const rank = getPlayerRank();
    const you = board.find((e) => e.isPlayer);
    return `Líder: ${leader.name} ${leader.votes}% | Você: ${you?.votes ?? 0}% (${rank}º)${getRelationsBriefingSuffix(campaign)}`;
}

export function renderLeaderboardUI(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const board = getLeaderboard();
    el.innerHTML = board
        .map((entry, i) => {
            const isFav = !entry.isPlayer && entry.tier === 'frontrunner' && i < 3;
            const rowClass = `race-row ${entry.isPlayer ? 'race-row--player' : ''} ${isFav ? 'race-row--fav' : ''}`;
            const label = isFav ? ' <span class="race-fav-tag">FAVORITO</span>' : '';
            const rel = !entry.isPlayer ? getRelationLabel(campaign, entry.id) : '';
            const relIcon = !entry.isPlayer ? getRelationIcon(campaign, entry.id) : '';
            const relTip = !entry.isPlayer ? getRelationTooltip(campaign, entry.id) : '';
            const relTag = rel ? `<div class="race-rel-tag" title="${relTip}">${relIcon ? `${relIcon} ` : ''}${rel}</div>` : '';
            const photoId = `race-photo-${entry.id}`;
            return `
            <div class="${rowClass}">
                <div class="race-photo photo-container photo-container--xs" id="${photoId}"></div>
                <div class="race-info">
                    <div class="race-name">${entry.name}${label} <span class="race-num">${entry.num}</span>${relTag}</div>
                    <div class="poll-bar-container race-bar">
                        <div class="poll-fill ${entry.isPlayer ? '' : 'poll-fill--rival'}" style="width:${entry.votes}%"></div>
                    </div>
                </div>
                <div class="race-pct">${entry.votes}%</div>
            </div>`;
        })
        .join('');
    board.forEach((entry) => {
        const pid = `race-photo-${entry.id}`;
        const visual = entry.id === 'op_spoiler' ? BOLINHA_VISUAL : entry.visual;
        if (visual) renderPortrait(pid, visual);
    });

    syncMobileRacePanel();
}

function syncMobileRacePanel() {
    const el = document.getElementById('race-leaderboard');
    const toggle = document.getElementById('btn-toggle-race');
    if (!el || !toggle || !window.matchMedia('(max-width: 639px)').matches) return;
    el.classList.add('race-leaderboard--open');
    toggle.innerText = 'OCULTAR CORRIDA ▲';
}

/** Migra save antigo com rival único */
export function migrateFromRival(rival) {
    createOpponents();
    if (!rival) return;
    opponents[0].votes = rival.votes ?? 26;
    opponents[0].name = rival.name ?? opponents[0].name;
    opponents[0].num = rival.num ?? opponents[0].num;
    opponents[0].visual = rival.visual ?? opponents[0].visual;
}
