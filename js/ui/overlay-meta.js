import { hasSave, loadGame } from '../game/save.js';
import { loadLastRun, formatLastRunLine } from '../game/last-run.js';

const DIFF_LABELS = { normal: 'NORMAL', friendly: 'IMPRENSA AMIGA', nightmare: 'PESADELO' };

/** Atualiza hints do menu inicial (save ativo + última run). */
export function refreshOverlayMeta() {
    const btnContinue = document.getElementById('btn-continue');
    const hint = document.getElementById('save-continue-hint');
    const lastRunEl = document.getElementById('last-run-meta');

    const lastRun = loadLastRun();
    if (lastRunEl) {
        lastRunEl.innerText = lastRun ? formatLastRunLine(lastRun) : '';
        lastRunEl.classList.toggle('hidden', !lastRun);
    }

    if (hasSave()) {
        const data = loadGame();
        btnContinue?.classList.remove('hidden');
        if (data && hint) {
            const day = data.campaign?.day ?? 1;
            const name = data.player?.name ?? 'CANDIDATO';
            const diff = DIFF_LABELS[data.campaign?.difficulty] ?? 'NORMAL';
            hint.innerText = `DIA ${day}/30 — ${name} (${diff})`;
            hint.classList.remove('hidden');
        }
    } else {
        btnContinue?.classList.add('hidden');
        hint?.classList.add('hidden');
    }
}
