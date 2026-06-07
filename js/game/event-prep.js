import { getOpponentForEvent } from './opponents.js';
import { injectEmergencyOption } from './option-safety.js';
import {
    formatPromisesLabel,
    buildFlagTextFields,
} from '../../data/flag-labels.js';

const CORE_VAR_RE = /\{(player|name|rival|rivalShort|day|promises|promisesLabel|promiseFlags|promiseArcs|scandal|fund|num|topic)\}/;
const ANY_VAR_RE = /\{([a-zA-Z0-9_]+)\}/g;

function optHasConditional(opt) {
    return !!(opt.hidden || opt.requiresFlag || opt.requiresScandalGte != null
        || opt.requiresPromisesGte != null || opt.requiresFundGte != null);
}

/** Monta contexto de interpolação a partir do estado da campanha. */
export function buildEventPrepContext(campaign, playerObj, event = null) {
    const rival = event ? getOpponentForEvent(event) : null;
    return {
        player: playerObj?.name ?? 'CANDIDATO',
        name: playerObj?.name ?? 'CANDIDATO',
        num: playerObj?.num ?? '99',
        rival: rival?.name ?? 'Rival',
        rivalShort: rival?.name?.split(' ').pop() ?? 'Rival',
        rivalOpponent: rival,
        day: campaign?.day ?? 1,
        promises: campaign?.promises ?? 0,
        promisesLabel: formatPromisesLabel(campaign?.promises ?? 0),
        scandal: campaign?.scandal ?? 0,
        fund: campaign?.fund ?? 0,
        flags: campaign?.flags ?? {},
        topic: event?.topic ?? '',
        campaign,
        playerObj,
        ...buildFlagTextFields(campaign?.flags ?? {}),
    };
}

/** Substitui {player}, {rival}, {promisesLabel}, {metro_fantasma}, etc. */
export function formatEventText(text, ctx) {
    if (!text || typeof text !== 'string') return text ?? '';
    ANY_VAR_RE.lastIndex = 0;
    return text.replace(ANY_VAR_RE, (_, key) => {
        const val = ctx[key];
        if (val !== undefined && val !== null && val !== '') return String(val);
        if (val === '') return '';
        return `{${key}}`;
    });
}

function optMeetsRequirements(opt, ctx) {
    if (opt.requiresFlag && !ctx.flags?.[opt.requiresFlag]) return false;
    if (opt.requiresScandalGte != null && (ctx.scandal ?? 0) < opt.requiresScandalGte) return false;
    if (opt.requiresPromisesGte != null && (ctx.promises ?? 0) < opt.requiresPromisesGte) return false;
    if (opt.requiresFundGte != null && (ctx.fund ?? 0) < opt.requiresFundGte) return false;
    return true;
}

function pickRes(opt, ctx) {
    if (Array.isArray(opt.resIf)) {
        for (const rule of opt.resIf) {
            if (rule.scandalGte != null && (ctx.scandal ?? 0) >= rule.scandalGte) {
                return rule.text;
            }
            if (rule.promisesGte != null && (ctx.promises ?? 0) >= rule.promisesGte) {
                return rule.text;
            }
            if (rule.flag && ctx.flags?.[rule.flag]) {
                return rule.text;
            }
        }
    }
    return opt.resTemplate ?? opt.res ?? '';
}

function mergeEffectsIf(opt, ctx) {
    const merged = { ...opt };
    if (!Array.isArray(opt.effectsIf)) return merged;

    for (const rule of opt.effectsIf) {
        let match = false;
        if (rule.flag && ctx.flags?.[rule.flag]) match = true;
        if (rule.scandalGte != null && (ctx.scandal ?? 0) >= rule.scandalGte) match = true;
        if (rule.promisesGte != null && (ctx.promises ?? 0) >= rule.promisesGte) match = true;
        if (match && rule.merge) {
            Object.assign(merged, rule.merge);
        }
    }

    if (opt.opponentGainIfFlag && ctx.flags?.[opt.opponentGainIfFlag.flag]) {
        merged.opponentGain = { ...merged.opponentGain, ...opt.opponentGainIfFlag.gains };
    }

    return merged;
}

/** Materializa uma opção: efeitos condicionais + texto interpolado. */
export function materializeOpt(opt, ctx) {
    const base = mergeEffectsIf(opt, ctx);
    const res = formatEventText(pickRes(base, ctx), ctx);
    const lbl = formatEventText(base.lbl ?? '', ctx);
    const { resIf, resTemplate, effectsIf, opponentGainIfFlag, hidden, requiresFlag, requiresScandalGte, requiresPromisesGte, requiresFundGte, ...effects } = base;
    return { ...effects, lbl, res };
}

function filterOpts(rawOpts, ctx) {
    return (rawOpts ?? [])
        .filter((opt) => !optHasConditional(opt) || optMeetsRequirements(opt, ctx))
        .map((opt) => materializeOpt(opt, ctx));
}

/** Prepara evento para exibição: interpola textos, filtra opts condicionais. */
export function prepareEventForDisplay(event, ctx) {
    if (!event) return null;

    const text = formatEventText(event.textTemplate ?? event.text, ctx);
    const title = formatEventText(event.title, ctx);

    let opts = filterOpts(event.opts, ctx);

    if (opts.length === 0 && (event.opts ?? []).length > 0) {
        opts = (event.opts ?? [])
            .filter((opt) => !optHasConditional(opt))
            .map((opt) => materializeOpt(opt, ctx));
    }

    if (opts.length === 0) {
        opts = injectEmergencyOption([]).map((opt) => materializeOpt(opt, ctx));
    }

    return { ...event, title, text, opts };
}

/** Resolve opção escolhida (para feedback/efeitos) com interpolação final. */
export function prepareOptForResolve(opt, ctx) {
    return materializeOpt(opt, ctx);
}

/** Indica se texto bruto tem placeholders (útil em testes). */
export function textNeedsInterpolation(text) {
    ANY_VAR_RE.lastIndex = 0;
    return typeof text === 'string' && CORE_VAR_RE.test(text);
}
