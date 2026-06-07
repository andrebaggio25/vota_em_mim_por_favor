import { EARLY_EVENTS } from './early.js';
import { EARLY_B_EVENTS } from './early-b.js';
import { MID_EVENTS } from './mid.js';
import { MID_B_EVENTS } from './mid-b.js';
import { LATE_EVENTS } from './late.js';
import { LATE_B_EVENTS } from './late-b.js';
import { HARD_EVENTS } from './hard.js';
import { EARLY_C_EVENTS } from './early-c.js';
import { MID_C_EVENTS } from './mid-c.js';
import { LATE_C_EVENTS } from './late-c.js';
import { EARLY_D_EVENTS } from './early-d.js';
import { MID_D_EVENTS } from './mid-d.js';
import { LATE_D_EVENTS } from './late-d.js';
import { EARLY_E_EVENTS } from './early-e.js';
import { DEBATES_POOL_EVENTS } from './debates-pool.js';
import { CHAIN_EVENTS } from './chains.js';
import { PROMISES_LATE_EVENTS } from './promises-late.js';
import { SPECIAL_EVENTS } from './special.js';
import { ELECTION_DAY_EVENTS, RUNOFF_EVENTS } from './election-day.js';
import { FALLBACK_EVENTS } from './fallback.js';
import { EVENT_CHAINS } from '../event-chains.js';

/** IDs que só entram via getChainFollowUps — nunca no pool aleatório. */
const CHAIN_FOLLOWUP_IDS = new Set(
    Object.values(EVENT_CHAINS).flatMap((chain) => chain.followUps.map((fu) => fu.id))
);

export const ALL_EVENTS = [
    ...EARLY_EVENTS,
    ...EARLY_B_EVENTS,
    ...MID_EVENTS,
    ...MID_B_EVENTS,
    ...LATE_EVENTS,
    ...LATE_B_EVENTS,
    ...HARD_EVENTS,
    ...EARLY_C_EVENTS,
    ...MID_C_EVENTS,
    ...LATE_C_EVENTS,
    ...EARLY_D_EVENTS,
    ...MID_D_EVENTS,
    ...LATE_D_EVENTS,
    ...EARLY_E_EVENTS,
    ...DEBATES_POOL_EVENTS,
    ...CHAIN_EVENTS,
    ...PROMISES_LATE_EVENTS,
    ...SPECIAL_EVENTS,
    ...ELECTION_DAY_EVENTS,
    ...RUNOFF_EVENTS,
];

export const CAMPAIGN_EVENTS = ALL_EVENTS.filter((e) => !e.isFallback);

const byId = new Map(ALL_EVENTS.map((e) => [e.id, e]));

export function getEventById(id) {
    return byId.get(id) ?? null;
}

const GENERATED_POOL_RE = /^(ec|ed|mc|md|lc|ld)_\d+$/;

function matchesGeneratedPool(event, variant) {
    if (!GENERATED_POOL_RE.test(event.id)) return true;
    if (!variant) return true;
    if (variant === 'c') return /^(ec|mc|lc)_/.test(event.id);
    if (variant === 'd') return /^(ed|md|ld)_/.test(event.id);
    return true;
}

export function getEventsForPool({ day, seenIds, flags, promises = 0, generatedPool = null }) {
    return CAMPAIGN_EVENTS.filter((e) => {
        if (e.phase?.includes('election')) return false;
        if (e.forcedDay) return false;
        if (CHAIN_FOLLOWUP_IDS.has(e.id)) return false;
        if (seenIds.has(e.id)) return false;
        if (e.once && seenIds.has(e.id)) return false;
        if (e.requiresFlag && !flags[e.requiresFlag]) return false;
        if (e.minPromises && promises < e.minPromises) return false;
        if (day < (e.minDay ?? 1) || day > (e.maxDay ?? 29)) return false;
        if (!matchesGeneratedPool(e, generatedPool)) return false;
        return true;
    });
}

export function getFallbackEvents({ day, phase }) {
    return FALLBACK_EVENTS.filter((e) => {
        if (e.phase?.includes(phase)) return true;
        return e.phase?.includes('early') && phase === 'mid';
    }).filter((e) => (e.minDay ?? 1) <= day && day <= (e.maxDay ?? 29));
}

export {
    ELECTION_DAY_EVENTS,
    ELECTION_MICRO_EVENTS,
    RUNOFF_EVENTS,
    getElectionDayQueue,
    pickElectionMicroEvents,
    pickElectionOptionalEvents,
} from './election-day.js';
