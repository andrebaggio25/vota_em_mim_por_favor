import { player } from '../game/player.js';
import {
    activeDebate,
    getCurrentRound,
    canPickDebateChoice,
    applyDebateChoice,
    isDebateComplete,
} from '../game/debate.js';
import { renderPortrait } from '../portrait/assets.js';
import { typeWriter, markButtonAwaitTypewriter } from './screens.js';
import { getOpponentLine, resolveDebateLineContext } from '../../data/opponents/lines.js';
import { buildEventPrepContext, formatEventText } from '../game/event-prep.js';
import { campaign } from '../game/campaign.js';
import { ensureDebateRoundPlayable } from '../game/option-safety.js';
import { buildOptionButtonContent, formatDebateChoicePreview } from '../game/option-preview.js';
import SFX from '../audio/sfx.js';

export function setDebateMode(on) {
    document.getElementById('screen-game')?.classList.toggle('screen-game--debate', on);
}

export function renderDebateUI({ onChoice, onComplete, onRoundComplete }) {
    setDebateMode(true);
    const round = getCurrentRound();
    if (!round || isDebateComplete()) {
        onComplete?.();
        return;
    }

    const ev = activeDebate.event;
    const op = activeDebate.opponent;
    const total = activeDebate.theme.rounds.length;
    const idx = activeDebate.roundIndex + 1;
    const ctx = buildEventPrepContext(campaign, player, ev);

    document.getElementById('event-title').innerText =
        `${formatEventText(ev.title, ctx)} — ${round.label} [${idx}/${total}]`;
    let intro = idx === 1 ? `${formatEventText(activeDebate.theme.intro, ctx)}\n\n` : '';
    if (idx === 1 && op?.id) {
        if (!campaign.debateLineHistory) campaign.debateLineHistory = [];
        intro += `${getOpponentLine(op.id, 'intro', { history: campaign.debateLineHistory, mutateHistory: true })}\n\n`;
    }
    const lastChoice = activeDebate.choices[activeDebate.choices.length - 1];
    const rivalName = op?.name ?? 'Rival';
    let prompt = formatEventText(round.prompt, ctx).replace(/\bRival\b/g, rivalName);
    if (lastChoice && op?.id) {
        if (!campaign.debateLineHistory) campaign.debateLineHistory = [];
        const lineCtx = resolveDebateLineContext({
            roundLabel: round.label,
            lastGain: lastChoice.gain,
        });
        prompt = `${getOpponentLine(op.id, lineCtx, { history: campaign.debateLineHistory, mutateHistory: true })}\n\n${prompt}`;
    }
    if (op?.visual) renderPortrait('npc-avatar-box', op.visual);

    const scoreEl = document.getElementById('debate-score-hud');
    if (scoreEl) {
        scoreEl.classList.remove('hidden');
        const themeLabel = activeDebate.theme.themeLabel
            ?? ev.debate?.themeId?.replace(/_/g, ' ').toUpperCase()
            ?? 'TEMA GERAL';
        const runoffNote = activeDebate.runoffMode ? '<br><span class="debate-round-delta">2º turno: impulso, não % direto</span>' : '';
        scoreEl.innerHTML =
            `<span class="debate-live-tag">DEBATE AO VIVO</span> TEMA: ${themeLabel}<br>` +
            `PLACAR: VOCÊ ${activeDebate.playerScore} × ${op?.name?.split(' ')[0] ?? 'RIVAL'} ${activeDebate.opponentScore}` +
            (lastChoice ? `<br><span class="debate-round-delta">Rodada: você +${lastChoice.gain} × rival +${lastChoice.opponentRoundGain ?? '?'}</span>` : '') +
            runoffNote;
    }

    const cont = document.getElementById('options-container');
    cont.innerHTML = '';
    const choices = ensureDebateRoundPlayable(round);
    choices.forEach((choice) => {
        const btn = document.createElement('button');
        btn.className = 'btn-main';
        const locked = !canPickDebateChoice(choice);
        let label = formatEventText(choice.lbl, ctx);
        if (locked && choice.req > 0) {
            label = `[REQ: ${choice.stat} ${choice.req}] ${choice.lbl}`;
        }
        const preview = formatDebateChoicePreview(choice);
        btn.innerHTML = buildOptionButtonContent(label, preview);
        btn.disabled = locked;
        markButtonAwaitTypewriter(btn, locked);
        if (!locked) {
            btn.onclick = () => {
                SFX.play('select');
                const step = applyDebateChoice(choice);
                activeDebate.choices[activeDebate.choices.length - 1].opponentRoundGain = step.opponentRoundGain;
                onChoice?.(step);
                if (isDebateComplete()) onComplete?.();
                else {
                    onRoundComplete?.();
                    renderDebateUI({ onChoice, onComplete, onRoundComplete });
                }
            };
        }
        cont.appendChild(btn);
    });
    typeWriter('event-text', `${intro}${prompt}`, null, cont);
}

export function hideDebateHud() {
    document.getElementById('debate-score-hud')?.classList.add('hidden');
    setDebateMode(false);
}
