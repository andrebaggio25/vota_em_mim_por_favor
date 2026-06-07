export const daySummary = {
    turns: [],
    totalDelta: 0,
};

export function resetDaySummary() {
    daySummary.turns = [];
    daySummary.totalDelta = 0;
}

export function recordTurn({ day, event, opt, voteDelta = null }) {
    const votes = voteDelta ?? opt.votes ?? 0;
    daySummary.turns.push({
        day,
        eventId: event.id,
        title: event.title,
        choiceLbl: opt.lbl ?? '—',
        votes,
        res: opt.res,
    });
    daySummary.totalDelta += votes;
}

export function restoreDaySummary(turns, totalDelta) {
    daySummary.turns = turns ?? [];
    daySummary.totalDelta = totalDelta ?? 0;
}

export { buildDailyHeadline } from '../../data/headlines.js';

export function getHeadlineForDelta(delta) {
    if (delta >= 10) return 'MANCHETE: "CANDIDATO DOMINA AGENDA DO DIA"';
    if (delta >= 4) return 'MANCHETE: "DIA POSITIVO NA DATAHOLLE"';
    if (delta >= 0) return 'MANCHETE: "CAMPANHA SEGUE ESTÁVEL"';
    if (delta >= -5) return 'MANCHETE: "TROPEÇO MIDiÁTICO"';
    return 'MANCHETE: "DIA DE CRISE NO COMITÊ"';
}

export function renderSummaryList(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = daySummary.turns
        .map((t) => {
            const arrow = t.votes >= 0 ? '▲' : '▼';
            const sign = t.votes >= 0 ? '+' : '';
            return `<div class="day-summary-item">
                <strong>${t.title}</strong><br/>
                <span class="day-summary-choice">→ ${t.choiceLbl}</span>
                <span class="day-summary-delta">${arrow} ${sign}${t.votes}%</span>
            </div>`;
        })
        .join('');
}
