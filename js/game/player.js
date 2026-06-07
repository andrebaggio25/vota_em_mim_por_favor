export const player = {
    name: '',
    num: '99',
    visual: { face: 0, hair: 0, eyes: 0, mouth: 0, beard: 0, acc: 0 },
    stats: {
        CARISMA: 1,
        INTELIGENCIA: 1,
        HONESTIDADE: 1,
        AMBICAO: 1,
        MANIPULACAO: 1,
    },
    points: 5,
};

export function resetPlayer() {
    player.name = '';
    player.num = '99';
    player.visual = { face: 0, hair: 0, eyes: 0, mouth: 0, beard: 0, acc: 0 };
    player.stats = {
        CARISMA: 1,
        INTELIGENCIA: 1,
        HONESTIDADE: 1,
        AMBICAO: 1,
        MANIPULACAO: 1,
    };
    player.points = 5;
}

export function canAffordStat(key, delta) {
    if (delta > 0) return player.points > 0 && player.stats[key] < 5;
    return player.stats[key] > 1;
}

export function modStat(key, delta) {
    if (delta > 0 && player.points > 0 && player.stats[key] < 5) {
        player.stats[key]++;
        player.points--;
        return true;
    }
    if (delta < 0 && player.stats[key] > 1) {
        player.stats[key]--;
        player.points++;
        return true;
    }
    return false;
}
