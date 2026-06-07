import { randomVisual } from '../portrait/assets.js';

const RIVAL_NAMES = ['ADVOGADO SILVA', 'DOUTORA MENDES', 'CORONEL BRITO', 'PROFESSOR LIMA', 'DONA HELENA'];

export const rival = {
    name: '',
    num: '13',
    visual: null,
    votes: 48,
};

export function createRival() {
    rival.name = RIVAL_NAMES[Math.floor(Math.random() * RIVAL_NAMES.length)];
    rival.num = String(10 + Math.floor(Math.random() * 80));
    rival.visual = randomVisual();
    rival.votes = 48 + Math.floor(Math.random() * 5);
}

export function advanceRivalAfterDay(dayDelta, playerDayDelta) {
    let gain = 1 + Math.floor(Math.random() * 3);
    if (playerDayDelta >= 8) gain += 2;
    if (playerDayDelta <= -3) gain -= 1;
    if (dayDelta < 0) gain += 1;
    rival.votes = Math.min(100, Math.max(5, rival.votes + gain));
}

export function getRivalDayDrift(electionBonus = 0) {
    return Math.floor(Math.random() * 2);
}
