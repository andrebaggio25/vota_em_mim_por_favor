import SFX from './audio/sfx.js';
import { initCreateScreen } from './ui/create-screen.js';
import { startCampaign, resumeCampaign } from './game/campaign.js';
import { hasSave, loadGame, clearSave } from './game/save.js';
import { clearLifetimeSeen } from './game/lifetime-seen.js';
import { clearLifetimeEndings } from './game/lifetime-endings.js';
import { initGallery } from './ui/gallery-screen.js';
import { initEndScreen } from './ui/end-screen.js';
import { switchScreen } from './ui/screens.js';
import { hideTutorial, showWelcomeTutorial, showCreateTutorials, showTutorialHelp } from './ui/tutorial.js';
import { confirmModal, showModal } from './ui/modal.js';
import { refreshOverlayMeta } from './ui/overlay-meta.js';

function initAudio() {
    SFX.init();
    document.getElementById('start-overlay').classList.add('hidden');
    SFX.play('select');
}

function openMobileCreatePortrait() {
    if (!window.matchMedia('(max-width: 639px)').matches) return;
    const portraitWrap = document.getElementById('create-portrait-wrap');
    const togglePortrait = document.getElementById('btn-toggle-portrait');
    portraitWrap?.classList.add('create-portrait-wrap--open');
    if (togglePortrait) togglePortrait.innerText = 'EDITAR RETRATO ▲';
}

function openMobileRacePanel() {
    if (!window.matchMedia('(max-width: 639px)').matches) return;
    const raceBoard = document.getElementById('race-leaderboard');
    const raceToggle = document.getElementById('btn-toggle-race');
    raceBoard?.classList.add('race-leaderboard--open');
    if (raceToggle) raceToggle.innerText = 'OCULTAR CORRIDA ▲';
}

function goNewCampaign() {
    hideTutorial();
    initAudio();
    switchScreen('screen-create');
    openMobileCreatePortrait();
    requestAnimationFrame(() => showCreateTutorials());
}

async function clearAllProgress() {
    const ok = await confirmModal(
        'Apaga a campanha em andamento e o histórico de eventos/finais vistos entre runs. Continuar?',
        { title: 'APAGAR PROGRESSO', confirmLabel: 'APAGAR TUDO', cancelLabel: 'CANCELAR' }
    );
    if (!ok) return;
    clearSave();
    clearLifetimeSeen();
    clearLifetimeEndings();
    refreshOverlayMeta();
    SFX.play('blip');
    document.getElementById('start-overlay')?.classList.remove('hidden');
    document.querySelectorAll('.screen-content').forEach((el) => el.classList.remove('active'));
    showWelcomeTutorial();
}

function setupOverlay() {
    const overlay = document.getElementById('start-overlay');
    const btnContinue = document.getElementById('btn-continue');
    const btnNew = document.getElementById('btn-new-game');

    refreshOverlayMeta();

    overlay?.addEventListener('click', (e) => {
        if (e.target.closest('#btn-new-game')) {
            goNewCampaign();
        }
    });

    btnNew?.addEventListener('click', (e) => {
        e.stopPropagation();
        goNewCampaign();
    });

    btnContinue?.addEventListener('click', async (e) => {
        e.stopPropagation();
        const data = loadGame();
        if (!data) {
            clearSave();
            await showModal({
                title: 'SAVE INVÁLIDO',
                message: 'Save corrompido ou inválido. Inicie uma nova campanha.',
            });
            refreshOverlayMeta();
            return;
        }
        hideTutorial();
        initAudio();
        resumeCampaign(data);
    });
}

function setupHeader() {
    document.getElementById('btn-sfx-toggle')?.addEventListener('click', () => {
        const on = SFX.toggle();
        document.getElementById('btn-sfx-toggle').innerText = on ? 'SFX ON' : 'SFX OFF';
        if (on) SFX.play('blip');
    });

    document.getElementById('btn-help')?.addEventListener('click', () => {
        SFX.play('blip');
        showTutorialHelp();
    });

    document.getElementById('btn-start-campaign')?.addEventListener('click', () => {
        startCampaign();
    });
    document.getElementById('btn-start-campaign-sticky')?.addEventListener('click', () => {
        startCampaign();
    });
}

function setupMobileUi() {
    const portraitWrap = document.getElementById('create-portrait-wrap');
    const togglePortrait = document.getElementById('btn-toggle-portrait');
    togglePortrait?.addEventListener('click', () => {
        const open = portraitWrap?.classList.toggle('create-portrait-wrap--open');
        togglePortrait.innerText = open ? 'EDITAR RETRATO ▲' : 'EDITAR RETRATO ▼';
        SFX.play('blip');
    });

    const raceBoard = document.getElementById('race-leaderboard');
    const raceToggle = document.getElementById('btn-toggle-race');
    raceToggle?.addEventListener('click', () => {
        const open = raceBoard?.classList.toggle('race-leaderboard--open');
        raceToggle.innerText = open ? 'OCULTAR CORRIDA ▲' : 'VER CORRIDA ▼';
        SFX.play('blip');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initCreateScreen();
    initGallery();
    initEndScreen({
        onNewCampaign: goNewCampaign,
        onClearProgress: clearAllProgress,
    });
    setupOverlay();
    setupHeader();
    setupMobileUi();
    showWelcomeTutorial();
    const saved = localStorage.getItem('vempf_sfx');
    if (saved === '0') {
        SFX.enabled = false;
        const btn = document.getElementById('btn-sfx-toggle');
        if (btn) btn.innerText = 'SFX OFF';
    }
});

export { refreshOverlayMeta, goNewCampaign, clearAllProgress };
