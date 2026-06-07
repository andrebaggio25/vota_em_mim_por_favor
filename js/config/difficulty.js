export const DIFFICULTY_MODES = {
    normal: {
        id: 'normal',
        label: 'NORMAL',
        hint: 'Balance padrão da corrida.',
        startVotes: 7,
        startFund: 6,
        opponentDriftMult: 0.85,
        hardWeightMult: 1,
        scandalBonus: 0,
    },
    friendly: {
        id: 'friendly',
        label: 'IMPRENSA AMIGA',
        hint: 'Rivais sobem menos; menos eventos hard.',
        startVotes: 7,
        startFund: 6,
        opponentDriftMult: 0.75,
        hardWeightMult: 0.5,
        scandalBonus: 0,
    },
    nightmare: {
        id: 'nightmare',
        label: 'DATAHOLLE PESADELO',
        hint: 'Favoritos agressivos; mais hard; você começa com 6%.',
        startVotes: 6,
        startFund: 4,
        opponentDriftMult: 1.35,
        hardWeightMult: 1.4,
        scandalBonus: 1,
    },
};

export function getDifficultyModifiers(id) {
    return DIFFICULTY_MODES[id] ?? DIFFICULTY_MODES.normal;
}

export function getSelectedDifficulty() {
    const el = document.querySelector('.difficulty-btn.active');
    return el?.dataset?.difficulty ?? 'normal';
}
