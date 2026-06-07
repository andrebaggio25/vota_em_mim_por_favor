const SAVE_KEY = 'vempf_save_v1';

export function saveGame(state) {
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (_) { /* ignore */ }
}

export function loadGame() {
    try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (!isValidSave(data)) {
            clearSave();
            return null;
        }
        return data;
    } catch (_) {
        clearSave();
        return null;
    }
}

export function isValidSave(data) {
    if (!data || typeof data !== 'object') return false;
    if (!data.player || typeof data.player !== 'object') return false;
    if (!data.campaign || typeof data.campaign !== 'object') return false;
    if (typeof data.campaign.day !== 'number') return false;
    return true;
}

export function clearSave() {
    localStorage.removeItem(SAVE_KEY);
}

export function hasSave() {
    try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return false;
        return isValidSave(JSON.parse(raw));
    } catch (_) {
        return false;
    }
}
