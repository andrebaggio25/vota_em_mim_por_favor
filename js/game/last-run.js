const LAST_RUN_KEY = 'vempf_last_run_v1';

/** Snapshot da última campanha concluída (para menu inicial). */
export function saveLastRun({ playerName, day, votes, endingType, endingTitle, difficulty }) {
    try {
        localStorage.setItem(LAST_RUN_KEY, JSON.stringify({
            playerName,
            day,
            votes,
            endingType,
            endingTitle,
            difficulty,
            at: Date.now(),
        }));
    } catch (_) { /* ignore */ }
}

export function loadLastRun() {
    try {
        const raw = localStorage.getItem(LAST_RUN_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

export function formatLastRunLine(run) {
    if (!run) return '';
    const diffLabel = { normal: 'NORMAL', friendly: 'IMPRENSA AMIGA', nightmare: 'PESADELO' }[run.difficulty] ?? run.difficulty?.toUpperCase() ?? '';
    return `Última: ${run.endingTitle ?? run.endingType} — ${run.playerName} ${run.votes}% (D${run.day})${diffLabel ? ` [${diffLabel}]` : ''}`;
}
