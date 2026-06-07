import { ev } from './helpers.js';

export const SPECIAL_EVENTS = [
    ev('debate_regional', 'DEBATE REGIONAL',
        'Debate com cinco candidatos. Moderador pergunta sobre saneamento. Rival sorri quando microfone falha no seu turno.',
        [],
        {
            phase: ['mid'],
            forcedDay: 10,
            once: true,
            tags: ['debate'],
            npc: 'opponent',
            vsRival: true,
            debate: { themeId: 'regional_sanitation', scale: 'milestone' },
        }),

    ev('debate_nacional', 'DEBATE NACIONAL',
        'Debate nacional ao vivo. Tema: economia. Rival traz gráfico impresso. Você trouxe pasta vazia por engano.',
        [],
        {
            phase: ['late'],
            forcedDay: 20,
            once: true,
            tags: ['debate'],
            npc: 'opponent',
            vsRival: true,
            debate: { themeId: 'nacional_economy', scale: 'milestone' },
        }),
];
