import { getCatalogEntry } from '../../data/endings-catalog.js';
import { renderPortrait } from '../portrait/assets.js';
import { player } from '../game/player.js';
import { switchScreen } from './screens.js';
import { renderGallery } from './gallery-screen.js';
import SFX from '../audio/sfx.js';

let lastEndingType = null;

export function showEndScreen(ending, board) {
    lastEndingType = ending.type;
    const catalog = getCatalogEntry(ending.type);

    document.getElementById('end-header').innerText = ending.header;
    document.getElementById('end-result').innerText = ending.result;
    document.getElementById('end-msg').innerText = ending.msg;

    const card = document.getElementById('end-unlocked-card');
    if (card) {
        if (catalog) {
            card.classList.remove('hidden');
            document.getElementById('end-unlocked-icon').innerText = catalog.icon;
            document.getElementById('end-unlocked-title').innerText = catalog.title;
            document.getElementById('end-unlocked-teaser').innerText = catalog.teaser;
        } else {
            card.classList.add('hidden');
        }
    }

    const portraitsEl = document.getElementById('end-portraits');
    if (portraitsEl) {
        portraitsEl.innerHTML = board
            .slice(0, 5)
            .map(
                (e) => `
            <div class="end-cand-mini">
                <div class="photo-container photo-container--sm" id="end-photo-${e.id}"></div>
                <div style="font-weight:bold;margin-top:6px;font-size:0.9rem;">${e.name}</div>
                <div style="font-weight:900;">${e.votes}%</div>
            </div>`
            )
            .join('');
        board.slice(0, 5).forEach((e) => {
            if (e.visual) renderPortrait(`end-photo-${e.id}`, e.visual);
        });
    }

    switchScreen('screen-end');
}

export function initEndScreen({ onNewCampaign, onClearProgress }) {
    document.getElementById('btn-end-gallery')?.addEventListener('click', () => {
        SFX.play('select');
        renderGallery(lastEndingType);
        switchScreen('screen-gallery');
    });

    document.getElementById('btn-end-new')?.addEventListener('click', () => {
        SFX.play('select');
        onNewCampaign?.();
    });

    document.getElementById('btn-end-share')?.addEventListener('click', async () => {
        const catalog = getCatalogEntry(lastEndingType);
        const text = `VOTE EM MIM, POR FAVOR — ${catalog?.title ?? 'Campanha'}: ${player.name} (${document.getElementById('end-result')?.innerText ?? ''})`;
        try {
            await navigator.clipboard.writeText(text);
            SFX.play('blip');
        } catch {
            SFX.play('error');
        }
    });

    document.getElementById('btn-end-clear')?.addEventListener('click', () => {
        onClearProgress?.();
    });
}

export function getLastEndingType() {
    return lastEndingType;
}
