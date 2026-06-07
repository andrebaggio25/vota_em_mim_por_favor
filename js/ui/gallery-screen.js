import { ENDINGS_CATALOG } from '../../data/endings-catalog.js';
import { getUnlockedEndings } from '../game/lifetime-endings.js';
import { switchScreen } from './screens.js';
import SFX from '../audio/sfx.js';
import { hideTutorial, showWelcomeTutorial } from './tutorial.js';
import { refreshOverlayMeta } from './overlay-meta.js';

export function renderGallery(highlightType = null) {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    const unlocked = new Set(getUnlockedEndings());

    grid.innerHTML = ENDINGS_CATALOG.map((entry) => {
        const open = unlocked.has(entry.type);
        const highlight = highlightType === entry.type ? ' gallery-card--highlight' : '';
        return `
        <div class="gallery-card ${open ? '' : 'gallery-card--locked'}${highlight}">
            <div class="gallery-card-icon">${open ? entry.icon : '[???]'}</div>
            <div class="gallery-card-title">${open ? entry.title : 'FINAL SECRETO'}</div>
            <div class="gallery-card-teaser">${open ? entry.teaser : 'Complete uma campanha para revelar.'}</div>
        </div>`;
    }).join('');
}

export function openGallery(highlightType = null) {
    hideTutorial();
    document.getElementById('start-overlay')?.classList.add('hidden');
    SFX.play('select');
    renderGallery(highlightType);
    switchScreen('screen-gallery');
}

export function initGallery() {
    document.getElementById('btn-gallery')?.addEventListener('click', (e) => {
        e.stopPropagation();
        SFX.init();
        openGallery();
    });
    document.getElementById('btn-gallery-back')?.addEventListener('click', () => {
        SFX.play('blip');
        const overlay = document.getElementById('start-overlay');
        overlay?.classList.remove('hidden');
        document.querySelectorAll('.screen-content').forEach((el) => el.classList.remove('active'));
        refreshOverlayMeta();
        showWelcomeTutorial();
    });
}
