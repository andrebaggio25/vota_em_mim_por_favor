const LIFETIME_KEY = 'vempf_lifetime_seen_v1';

let cache = null;

function loadSet() {
    if (cache) return cache;
    try {
        const raw = localStorage.getItem(LIFETIME_KEY);
        cache = new Set(raw ? JSON.parse(raw) : []);
    } catch {
        cache = new Set();
    }
    return cache;
}

/** IDs de eventos já vistos em campanhas anteriores (meta entre runs). */
export function getLifetimeSeenIds() {
    return loadSet();
}

export function markLifetimeSeen(eventId) {
    if (!eventId) return;
    const set = loadSet();
    set.add(eventId);
    try {
        localStorage.setItem(LIFETIME_KEY, JSON.stringify([...set]));
    } catch {
        /* quota */
    }
}

export function isLifetimeFresh(eventId) {
    return !loadSet().has(eventId);
}

export function clearLifetimeSeen() {
    cache = new Set();
    localStorage.removeItem(LIFETIME_KEY);
}
