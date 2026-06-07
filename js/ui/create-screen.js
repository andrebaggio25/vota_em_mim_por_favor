import { player, modStat, resetPlayer } from '../game/player.js';
import { ASSETS, CUST, renderPortrait, randomVisual } from '../portrait/assets.js';
import SFX from '../audio/sfx.js';

const STAT_HINTS = {
    CARISMA: 'Debates, comícios e viradas de narrativa.',
    INTELIGENCIA: 'Respostas técnicas, fact-check e planilhas.',
    HONESTIDADE: 'Transparência — pode doer no curto prazo.',
    MANIPULACAO: 'Operações sujas e controle de crise.',
    AMBICAO: 'Ataques, dossiês e jogadas de risco.',
};

export function buildCust() {
    const container = document.getElementById('cust-container');
    if (!container) return;
    container.innerHTML = '';
    CUST.forEach((c) => {
        const row = document.createElement('div');
        row.className = 'cust-row';
        row.innerHTML = `
            <span>${c.label}</span>
            <div style="display:flex; gap:10px; align-items:center;">
                <button type="button" class="arrow-btn" data-cust="${c.key}" data-dir="-1">&lt;</button>
                <span id="cust-val-${c.key}" style="min-width:42px; text-align:center; font-size:1rem;">1/${ASSETS[c.key].length}</span>
                <button type="button" class="arrow-btn" data-cust="${c.key}" data-dir="1">&gt;</button>
            </div>`;
        container.appendChild(row);
    });
    container.querySelectorAll('.arrow-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            changeAsset(btn.dataset.cust, parseInt(btn.dataset.dir, 10));
        });
    });
    updateCustLabels();
}

function updateCustLabels() {
    CUST.forEach((c) => {
        const el = document.getElementById(`cust-val-${c.key}`);
        if (el) el.innerText = `${player.visual[c.key] + 1}/${ASSETS[c.key].length}`;
    });
}

function changeAsset(type, dir) {
    SFX.play('blip');
    const max = ASSETS[type].length;
    player.visual[type] += dir;
    if (player.visual[type] < 0) player.visual[type] = max - 1;
    if (player.visual[type] >= max) player.visual[type] = 0;
    renderPortrait('player-photo', player.visual);
    updateCustLabels();
}

export function randomizePlayer() {
    SFX.play('select');
    player.visual = randomVisual();
    renderPortrait('player-photo', player.visual);
    updateCustLabels();
}

export function initStats() {
    const container = document.getElementById('stats-container');
    if (!container) return;
    container.innerHTML = '';
    Object.keys(player.stats).forEach((key) => {
        const row = document.createElement('div');
        row.className = 'stat-row';
        let dotsHtml = '';
        for (let i = 1; i <= 5; i++) {
            dotsHtml += `<div class="dot ${i <= player.stats[key] ? 'filled' : ''}"></div>`;
        }
        row.innerHTML = `
            <div class="stat-label">${key}<div class="stat-hint">${STAT_HINTS[key] ?? ''}</div></div>
            <div class="stat-dots">${dotsHtml}</div>
            <div style="margin-left:auto; display:flex; gap:10px;">
                <button type="button" class="arrow-btn stat-minus" data-stat="${key}">-</button>
                <button type="button" class="arrow-btn stat-plus" data-stat="${key}">+</button>
            </div>`;
        container.appendChild(row);
    });
    container.querySelectorAll('.stat-minus').forEach((b) => {
        b.addEventListener('click', () => handleModStat(b.dataset.stat, -1));
    });
    container.querySelectorAll('.stat-plus').forEach((b) => {
        b.addEventListener('click', () => handleModStat(b.dataset.stat, 1));
    });
    document.getElementById('points-left').innerText = player.points;
    const sticky = document.getElementById('points-left-sticky');
    if (sticky) sticky.innerText = player.points;
}

function handleModStat(key, val) {
    if (modStat(key, val)) SFX.play('blip');
    else SFX.play('error');
    initStats();
}

function initDifficultyButtons() {
    const btns = document.querySelectorAll('.difficulty-btn');
    btns.forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
        btn.addEventListener('click', () => {
            SFX.play('blip');
            btns.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
        });
    });
}

export function initCreateScreen() {
    resetPlayer();
    buildCust();
    renderPortrait('player-photo', player.visual);
    initStats();
    initDifficultyButtons();
    document.getElementById('btn-randomize')?.addEventListener('click', randomizePlayer);
}
