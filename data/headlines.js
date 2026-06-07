import { buildEventPrepContext, formatEventText } from '../js/game/event-prep.js';
import { player } from '../js/game/player.js';

const TEMPLATES = {
    scandal_high: [
        'DATAHOLLE — Escândalo no comitê: índice de ruído político dispara.',
        'DATAHOLLE — CPI ameaça convocar; assessores pedem modo avião.',
    ],
    promises_high: [
        'DATAHOLLE — Com {promises} promessas em aberto, eleitores cobram planilha.',
        'DATAHOLLE — Promessas empilhadas viram pauta única do noticiário.',
    ],
    positive_day: [
        'DATAHOLLE — Dia positivo: candidato domina manchetes locais.',
        'DATAHOLLE — Agenda favorável; rivais reclamam de pouco espaço.',
    ],
    negative_day: [
        'DATAHOLLE — Tropeço midiático fecha o dia no vermelho.',
        'DATAHOLLE — Comitê em modo contenção de danos.',
    ],
    stable: [
        'DATAHOLLE — Campanha estável; nenhum grande estrondo.',
        'DATAHOLLE — Dia sem silêncio, mas também sem virada.',
    ],
    last_event: [
        'Último capítulo: "{title}" define o tom da noite.',
    ],
};

function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

export function buildDailyHeadline(daySummary, campaign, playerObj = player) {
    const delta = daySummary.totalDelta ?? 0;
    const promises = campaign.promises ?? 0;
    const scandal = campaign.scandal ?? 0;
    const last = daySummary.turns?.[daySummary.turns.length - 1];
    const ctx = buildEventPrepContext(campaign, playerObj);

    if (scandal >= 70) return pick(TEMPLATES.scandal_high);
    if (promises >= 6) {
        return formatEventText(pick(TEMPLATES.promises_high), ctx);
    }
    if (promises >= 3 && delta < 0) {
        return formatEventText(pick(TEMPLATES.promises_high), ctx)
            + ` Fechou em ${delta}%.`;
    }
    if (delta >= 6) return pick(TEMPLATES.positive_day) + ` (+${delta}% no dia).`;
    if (delta <= -5) return pick(TEMPLATES.negative_day) + ` (${delta}% no dia).`;
    if (last?.title) {
        const title = formatEventText(last.title, ctx);
        return pick(TEMPLATES.last_event).replace('{title}', title.slice(0, 40))
            + ` Saldo: ${delta >= 0 ? '+' : ''}${delta}%.`;
    }
    return pick(TEMPLATES.stable) + ` (${delta >= 0 ? '+' : ''}${delta}%).`;
}
