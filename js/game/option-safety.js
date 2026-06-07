import { canSelectOption } from './apply-effects.js';
import { canPickDebateChoice } from './debate.js';
import { prepareEventForDisplay } from './event-prep.js';

export const EMERGENCY_OPTION = {
    lbl: 'EVITAR CONFRONTO (SAÍDA SEGURA)',
    votes: -2,
    res: 'Você recuou com dignidade. A manchete do dia foi mais branda.',
    scandal: 2,
    _emergency: true,
};

export const EMERGENCY_DEBATE_CHOICE = {
    lbl: 'Pedir intervalo e reorganizar argumentos',
    stat: 'HONESTIDADE',
    req: 0,
    score: 0,
    risk: false,
    res: 'Moderador concedeu 30 segundos. Rival aproveitou para sorrir.',
};

export function countSelectableOpts(opts, campaign, playerObj) {
    return (opts ?? []).filter((opt) => canSelectOption(opt, campaign, playerObj)).length;
}

export function hasSelectableOption(opts, campaign, playerObj) {
    return countSelectableOpts(opts, campaign, playerObj) > 0;
}

export function injectEmergencyOption(opts) {
    const list = [...(opts ?? [])];
    if (!list.some((o) => o._emergency)) list.push({ ...EMERGENCY_OPTION });
    return list;
}

export function ensurePlayableOpts(opts, campaign, playerObj) {
    const list = opts ?? [];
    if (hasSelectableOption(list, campaign, playerObj)) return list;
    return injectEmergencyOption(list);
}

export function eventIsPlayable(event, ctx, campaign, playerObj) {
    if (!event || event.debate) return true;
    const display = prepareEventForDisplay(event, ctx);
    if (!display?.opts?.length) return false;
    return hasSelectableOption(display.opts, campaign, playerObj);
}

export function debateRoundIsPlayable(round) {
    return (round?.choices ?? []).some((c) => canPickDebateChoice(c));
}

export function ensureDebateRoundPlayable(round) {
    const choices = [...(round?.choices ?? [])];
    if (debateRoundIsPlayable({ choices })) return choices;
    if (!choices.some((c) => c._emergency)) {
        choices.push({ ...EMERGENCY_DEBATE_CHOICE, _emergency: true });
    }
    return choices;
}

export const EMERGENCY_MICRO_OPTION = {
    lbl: 'DEIXAR PASSAR (SEM AÇÃO)',
    apuracaoDelta: 0,
    res: 'Momento perdido; apuração segue.',
    _emergency: true,
};

export function ensureMicroPlayableOpts(opts, campaign, playerObj) {
    const list = opts ?? [];
    if (hasSelectableOption(list, campaign, playerObj)) return list;
    if (!list.some((o) => o._emergency)) {
        return [...list, { ...EMERGENCY_MICRO_OPTION }];
    }
    return list;
}

export function eventOnlyRequiresFund(opts, campaign) {
    const visible = opts ?? [];
    if (!visible.length) return false;
    return visible.every((opt) => {
        if (opt.req) return true;
        if (opt.cost && campaign.fund < opt.cost) return true;
        if (opt.fund && opt.fund < 0 && campaign.fund < Math.abs(opt.fund)) return true;
        return false;
    });
}
