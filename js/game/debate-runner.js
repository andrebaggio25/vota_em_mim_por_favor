import { initDebate, finalizeDebate, resetDebate, restoreDebateState, isDebateInProgress, activeDebate } from './debate.js';
import { renderDebateUI, hideDebateHud } from '../ui/debate-ui.js';
import { renderPortrait } from '../portrait/assets.js';
import { getOpponentById } from './opponents.js';
import { getOpponentLine } from '../../data/opponents/lines.js';

/**
 * Executa minigame de debate de 3 rodadas.
 * @param {object} event
 * @param {{ runoffMode?: boolean, opponentId?: string, debateSnapshot?: object, onPersist?: () => void, onResult: (result) => void }} handlers
 */
export function runDebateEvent(event, handlers) {
    if (handlers.opponentId) {
        event = { ...event, debate: { ...event.debate, opponentId: handlers.opponentId } };
    }

    if (handlers.debateSnapshot?.eventId === event.id) {
        restoreDebateState(handlers.debateSnapshot, event);
    } else {
        initDebate(event, {
            runoffMode: handlers.runoffMode ?? false,
            campaignDay: handlers.campaignDay ?? null,
        });
    }

    const op = event.debate?.opponentId
        ? getOpponentById(event.debate.opponentId)
        : null;
    if (op?.visual) renderPortrait('npc-avatar-box', op.visual);

    const finish = () => {
        const rival = activeDebate.opponent;
        const closingLine = rival?.id ? getOpponentLine(rival.id, 'closing') : '';
        const result = finalizeDebate();
        if (closingLine) {
            result.summary = `${closingLine}\n\n${result.summary}`;
        }
        hideDebateHud();
        resetDebate();
        handlers.onResult(result);
    };

    renderDebateUI({
        onComplete: finish,
        onRoundComplete: () => {
            if (isDebateInProgress()) handlers.onPersist?.();
        },
    });
}
