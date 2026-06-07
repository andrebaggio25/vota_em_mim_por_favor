import { OPPONENT_DEFS } from './opponents.js';

const DEFAULT_RELATION = 10;

export function initOpponentRelations(campaign) {
    campaign.opponentRelations = {};
    OPPONENT_DEFS.forEach((d) => {
        campaign.opponentRelations[d.id] = DEFAULT_RELATION;
    });
}

export function restoreOpponentRelations(campaign, data) {
    if (data && typeof data === 'object') {
        campaign.opponentRelations = { ...data };
        OPPONENT_DEFS.forEach((d) => {
            if (campaign.opponentRelations[d.id] == null) {
                campaign.opponentRelations[d.id] = DEFAULT_RELATION;
            }
        });
        return;
    }
    initOpponentRelations(campaign);
}

export function bumpRelation(campaign, opponentId, amount = 8) {
    if (!opponentId || !campaign.opponentRelations) return;
    const cur = campaign.opponentRelations[opponentId] ?? DEFAULT_RELATION;
    campaign.opponentRelations[opponentId] = Math.min(100, Math.max(0, cur + amount));
}

export function getRelation(campaign, opponentId) {
    return campaign.opponentRelations?.[opponentId] ?? DEFAULT_RELATION;
}

export function getRelationIcon(campaign, opponentId) {
    const r = getRelation(campaign, opponentId);
    if (r >= 60) return '⚔';
    if (r >= 35) return '⚡';
    return '';
}

export function getRelationTooltip(campaign, opponentId) {
    const label = getRelationLabel(campaign, opponentId);
    if (!label) return '';
    if (label === 'GUERRA SUJA') return 'Guerra suja: rivais ganham mais quando você erra contra eles.';
    if (label === 'TENSO') return 'Tensão: conflitos recentes amplificam ganhos do rival.';
    return label;
}

export function getRelationLabel(campaign, opponentId) {
    const r = getRelation(campaign, opponentId);
    if (r >= 60) return 'GUERRA SUJA';
    if (r >= 35) return 'TENSO';
    if (r >= 20) return 'FRIAZINHO';
    return '';
}

export function getRelationMultiplier(campaign, opponentId) {
    const r = getRelation(campaign, opponentId);
    if (r >= 60) return 1.5;
    if (r >= 35) return 1.25;
    return 1;
}

export function scaleOpponentGain(campaign, gains) {
    if (!gains) return gains;
    const scaled = {};
    Object.entries(gains).forEach(([id, delta]) => {
        const mult = getRelationMultiplier(campaign, id);
        scaled[id] = Math.round(delta * mult);
    });
    return scaled;
}

export function processRelationFromOption(campaign, opt, event) {
    const targetId = opt.opponentId ?? event?.opponentId;
    if (opt.attackOpponent) bumpRelation(campaign, opt.attackOpponent, 12);
    if (opt.vsRival && targetId) bumpRelation(campaign, targetId, 10);
    else if (opt.vsRival) {
        bumpRelation(campaign, 'op_establishment', 6);
        bumpRelation(campaign, 'op_populist', 6);
    }
    if (opt.opponentGain) {
        Object.keys(opt.opponentGain).forEach((id) => bumpRelation(campaign, id, 4));
    }
}

export function getRelationsBriefingSuffix(campaign) {
    const parts = OPPONENT_DEFS.map((d) => {
        const label = getRelationLabel(campaign, d.id);
        if (!label) return null;
        const short = d.name.split(' ').pop();
        return `${short}: ${label}`;
    }).filter(Boolean);
    if (parts.length === 0) return '';
    return ' | ' + parts.slice(0, 2).join(' | ');
}
