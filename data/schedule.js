/** Meta replay ~3 runs: ~58 slots/run com 2 eventos/dia + debates milestone. */
export const DAY_PHASES = {
    early: { min: 1, max: 10, eventsMin: 2, eventsMax: 2 },
    mid: { min: 11, max: 20, eventsMin: 2, eventsMax: 2 },
    late: { min: 21, max: 29, eventsMin: 2, eventsMax: 3 },
};

export const MILESTONES = {
    10: ['debate_regional'],
    20: ['debate_nacional'],
};

export function getPhaseForDay(day) {
    if (day <= 10) return 'early';
    if (day <= 20) return 'mid';
    return 'late';
}

export function getEventCountForDay(day) {
    const phase = getPhaseForDay(day);
    const { eventsMin, eventsMax } = DAY_PHASES[phase];
    return eventsMin + Math.floor(Math.random() * (eventsMax - eventsMin + 1));
}

export const BRIEFING_TEMPLATES = {
    early: 'Início de campanha — cada manchete conta.',
    mid: 'Meio da corrida — o país já te conhece (infelizmente).',
    late: 'Reta final — promessas e memes em alta velocidade.',
};
