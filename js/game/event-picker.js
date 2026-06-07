import { getEventById, getEventsForPool, getFallbackEvents } from '../../data/events/index.js';
import { MILESTONES, getPhaseForDay, getEventCountForDay } from '../../data/schedule.js';
import { getChainFollowUps } from '../../data/event-chains.js';
import { getDifficultyModifiers } from '../config/difficulty.js';
import { isLifetimeFresh, getLifetimeSeenIds } from './lifetime-seen.js';
import { buildEventPrepContext, prepareEventForDisplay } from './event-prep.js';
import { eventIsPlayable, eventOnlyRequiresFund } from './option-safety.js';

/** Lotes gerados automaticamente — usados só quando o pool principal esgota. */
const GENERATED_POOL_RE = /^(ec|ed|mc|md|lc|ld)_\d+$/;

const RARE_TAGS = new Set(['crisis', 'promise', 'rival', 'scandal']);

function eventHasSetFlagOpt(event) {
    return (event.opts ?? []).some((o) => o.setFlag);
}

function getRecentChoiceLabels(history = [], limit = 12) {
    return new Set(history.slice(-limit).map((h) => h.choiceLbl).filter(Boolean));
}

function eventMatchesRecentPattern(event, recentLabels) {
    if (!recentLabels.size) return false;
    return (event.opts ?? []).some((o) => recentLabels.has(o.lbl));
}

function isGeneratedPoolEvent(event) {
    return GENERATED_POOL_RE.test(event.id);
}

function getSeenDebateThemeIds(seenIds) {
    const themes = new Set();
    for (const id of seenIds) {
        const ev = getEventById(id);
        if (ev?.debate?.themeId) themes.add(ev.debate.themeId);
    }
    return themes;
}

function matchesPhase(event, phase) {
    if (event.phase.includes(phase)) return true;
    if (phase === 'mid' && event.phase.includes('early')) return true;
    if (phase === 'late' && (event.phase.includes('mid') || event.phase.includes('early'))) return true;
    return false;
}

function filterPool(day, seenIds, flags, promises, generatedPool) {
    const phase = getPhaseForDay(day);
    return getEventsForPool({ day, seenIds, flags, promises, generatedPool }).filter((e) => {
        if (e.forcedDay) return false;
        if (!matchesPhase(e, phase)) return false;
        return true;
    });
}

function isDebateEvent(event) {
    return !!event.debate;
}

function rankEvent(event, day, diffMods, recentLabels = null, seenThemes = null, scandal = 0) {
    let score = Math.random();
    if (isLifetimeFresh(event.id)) score += 2.5;
    if (getLifetimeSeenIds().size > 400 && isLifetimeFresh(event.id)) score += 0.5;
    if (day >= 15 && event.difficulty === 'hard') score += 0.6 * (diffMods.hardWeightMult ?? 1);
    if (day >= 8 && isDebateEvent(event)) score += 0.9;
    if (!isGeneratedPoolEvent(event)) score += 2;
    else {
        score -= 1.5;
        if (day < 15) score -= 2.5;
    }
    if (event.runtime?.layer === 'v1') score += 1.2;
    if (eventHasSetFlagOpt(event)) score += 0.8;
    if ((event.tags ?? []).some((t) => RARE_TAGS.has(t))) score += 0.5;
    if (scandal >= 80 && (event.tags ?? []).includes('recovery')) score += 2.5;
    if (recentLabels && eventMatchesRecentPattern(event, recentLabels)) score -= 1.5;
    if (seenThemes && event.debate?.themeId && seenThemes.has(event.debate.themeId)) score -= 2.5;
    return score;
}

/** Amostragem ponderada sem reposição — evita sempre pegar os mesmos do topo. */
function pickWeighted(pool, count, day, diffMods, recentLabels = null, seenThemes = null, scandal = 0) {
    const working = [...pool];
    const picked = [];

    while (picked.length < count && working.length > 0) {
        const scores = working.map((e) => Math.max(0.01, rankEvent(e, day, diffMods, recentLabels, seenThemes, scandal)));
        const total = scores.reduce((s, v) => s + v, 0);
        let roll = Math.random() * total;
        let idx = working.length - 1;
        for (let i = 0; i < scores.length; i++) {
            roll -= scores[i];
            if (roll <= 0) {
                idx = i;
                break;
            }
        }
        picked.push(working[idx]);
        working.splice(idx, 1);
    }

    return picked;
}

function partitionPool(pool) {
    const core = [];
    const generated = [];
    for (const e of pool) {
        (isGeneratedPoolEvent(e) ? generated : core).push(e);
    }
    return { core, generated };
}

function filterPlayablePool(pool, player, campaignCtx) {
    return pool.filter((event) => {
        if (event.debate) return true;
        const ctx = buildEventPrepContext(campaignCtx, player, event);
        if (!eventIsPlayable(event, ctx, campaignCtx, player)) return false;
        const display = prepareEventForDisplay(event, ctx);
        if ((campaignCtx.fund ?? 0) === 0 && eventOnlyRequiresFund(display.opts, campaignCtx)) return false;
        return true;
    });
}

function weightedSample(pool, count, player, day, playerVotes = 0, allowDebate = true, diffMods, recentLabels = null, seenThemes = null, scandal = 0, hasMilestone = false) {
    const { core, generated } = partitionPool(pool);
    let working = day < 15 && core.length >= count ? [...core] : (core.length >= count ? [...core] : [...core, ...generated]);
    const picked = [];

    if (allowDebate && !hasMilestone && day >= 8 && count >= 2) {
        const debateCandidates = working.filter((e) => isDebateEvent(e) && e.debate);
        if (debateCandidates.length > 0 && Math.random() < 0.25) {
            const debate = pickWeighted(debateCandidates, 1, day, diffMods, recentLabels, seenThemes, scandal)[0];
            picked.push(debate);
            working = working.filter((e) => e.id !== debate.id);
        }
    }

    const hardMult = diffMods.hardWeightMult ?? 1;
    if (day >= 15 && playerVotes > 25 && hardMult > 0) {
        const hard = working.filter((e) => e.difficulty === 'hard');
        const normal = working.filter((e) => e.difficulty !== 'hard');
        const hardPick = Math.min(
            hard.length,
            Math.max(hardMult >= 1 ? 1 : 0, Math.floor(((count - picked.length) / 2) * hardMult))
        );
        if (hardPick > 0) {
            picked.push(...pickWeighted(hard, hardPick, day, diffMods, recentLabels, seenThemes, scandal));
            working = normal.filter((e) => !picked.some((p) => p.id === e.id));
        }
    }

    const need = count - picked.length;
    if (need > 0) {
        const rest = working.filter((e) => !picked.some((p) => p.id === e.id));
        picked.push(...pickWeighted(rest, need, day, diffMods, recentLabels, seenThemes, scandal));
    }

    return picked.slice(0, count);
}

function fillWithFallback(pool, needed, day, phase, seenIds) {
    if (needed <= 0) return pool;
    const allFb = getFallbackEvents({ day, phase });
    let fb = allFb.filter((e) => !seenIds.has(e.id));
    if (fb.length < needed) {
        fb = [...fb, ...allFb.filter((e) => seenIds.has(e.id))];
    }
    const shuffled = [...fb].sort((a, b) => {
        const fa = isLifetimeFresh(a.id) ? 1 : 0;
        const fb2 = isLifetimeFresh(b.id) ? 1 : 0;
        return fb2 - fa || Math.random() - 0.5;
    });
    return [...pool, ...shuffled.slice(0, needed)];
}

function widenPool(day, seenIds, flags, promises, excludeIds, generatedPool) {
    return getEventsForPool({ day, seenIds, flags, promises, generatedPool }).filter(
        (e) => !e.forcedDay && !excludeIds.has(e.id)
    );
}

export function buildDayQueue(day, seenIds, flags, player, options = {}) {
    const queue = [];
    const phase = getPhaseForDay(day);
    const promises = options.promises ?? 0;
    const diffMods = getDifficultyModifiers(options.difficulty ?? 'normal');
    const milestones = MILESTONES[day] || [];
    const hasMilestone = milestones.length > 0;
    const campaignCtx = {
        day,
        promises,
        scandal: options.scandal ?? 0,
        fund: options.fund ?? 5,
        flags,
        difficulty: options.difficulty ?? 'normal',
    };
    const generatedPool = options.generatedPool ?? null;
    const queuedIds = new Set();
    for (const id of milestones) {
        const ev = getEventById(id);
        if (ev) {
            queue.push(ev);
            queuedIds.add(id);
        }
    }

    const chainIds = getChainFollowUps(flags, seenIds, day);
    if (chainIds.length > 0 && Math.random() < 0.85) {
        const cid = chainIds[Math.floor(Math.random() * chainIds.length)];
        const cev = getEventById(cid);
        if (cev && !seenIds.has(cid)) {
            queue.push(cev);
            queuedIds.add(cid);
        }
    }

    const recentLabels = getRecentChoiceLabels(options.history ?? []);
    const seenThemes = getSeenDebateThemeIds(seenIds);
    const dayHasDebate = queue.some((e) => isDebateEvent(e) && e.debate);
    const count = Math.max(0, getEventCountForDay(day) - queue.length);
    if (count > 0) {
        let pool = filterPool(day, seenIds, flags, promises, generatedPool).filter((e) => !queuedIds.has(e.id));
        pool = filterPlayablePool(pool, player, campaignCtx);
        let picked = weightedSample(pool, count, player, day, player.votes ?? 0, !dayHasDebate, diffMods, recentLabels, seenThemes, campaignCtx.scandal, hasMilestone);
        if (picked.length < count) {
            picked = fillWithFallback(picked, count - picked.length, day, phase, seenIds);
            picked = filterPlayablePool(picked, player, campaignCtx);
        }
        if (picked.length < count) {
            const exclude = new Set([...seenIds, ...picked.map((e) => e.id)]);
            const extra = filterPlayablePool(
                widenPool(day, seenIds, flags, promises, exclude, generatedPool),
                player,
                campaignCtx
            );
            const need = count - picked.length;
            picked.push(...pickWeighted(extra, need, day, diffMods, recentLabels, seenThemes, campaignCtx.scandal));
        }
        if (!dayHasDebate && picked.filter((e) => e.debate).length > 1) {
            const debates = picked.filter((e) => e.debate);
            const rest = picked.filter((e) => !e.debate);
            picked = [debates[0], ...rest.slice(0, count - 1)];
        }
        queue.push(...picked);
    }
    return queue;
}
