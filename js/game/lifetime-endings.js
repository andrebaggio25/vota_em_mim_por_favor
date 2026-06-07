const KEY = 'vempf_endings_seen_v1';

let cache = null;

function loadSet() {
    if (cache) return cache;
    try {
        const raw = localStorage.getItem(KEY);
        cache = new Set(raw ? JSON.parse(raw) : []);
    } catch {
        cache = new Set();
    }
    return cache;
}

export function unlockEnding(type) {
    if (!type) return;
    const set = loadSet();
    set.add(type);
    try {
        localStorage.setItem(KEY, JSON.stringify([...set]));
    } catch {
        /* ignore */
    }
}

export function getUnlockedEndings() {
    return [...loadSet()];
}

export function isEndingUnlocked(type) {
    return loadSet().has(type);
}

export function clearLifetimeEndings() {
    cache = new Set();
    localStorage.removeItem(KEY);
}
