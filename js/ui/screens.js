import SFX from '../audio/sfx.js';
import { campaign } from '../game/campaign.js';
import { player } from '../game/player.js';
import { renderLeaderboardUI } from '../game/opponents.js';
import { formatPromisesLabel, getActiveNarrativeFlagLabels } from '../../data/flag-labels.js';

let typewriterTimer = null;
let typewriterSkipHandler = null;

export function enablePendingOptionButtons(container) {
    container?.querySelectorAll('button[data-await-typewriter="1"]').forEach((btn) => {
        btn.disabled = false;
        btn.removeAttribute('data-await-typewriter');
    });
}

export function markButtonAwaitTypewriter(btn, statLocked) {
    if (!statLocked) {
        btn.disabled = true;
        btn.dataset.awaitTypewriter = '1';
    }
}

export function switchScreen(id) {
    cancelTypeWriter();
    document.querySelectorAll('.screen-content').forEach((el) => el.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
}

export function cancelTypeWriter() {
    if (typewriterTimer) {
        clearTimeout(typewriterTimer);
        typewriterTimer = null;
    }
    if (typewriterSkipHandler) {
        const el = document.getElementById('event-text');
        el?.removeEventListener('click', typewriterSkipHandler);
        typewriterSkipHandler = null;
    }
    document.getElementById('typewriter-hint')?.classList.add('hidden');
}

export function typeWriter(id, text, onComplete, optionsContainer = null) {
    cancelTypeWriter();
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = '';
    const hint = document.getElementById('typewriter-hint');
    hint?.classList.remove('hidden');
    let i = 0;
    const full = text;

    const finish = () => {
        hint?.classList.add('hidden');
        if (optionsContainer) enablePendingOptionButtons(optionsContainer);
        if (onComplete) onComplete();
    };

    const skip = () => {
        cancelTypeWriter();
        el.textContent = full;
        finish();
    };
    typewriterSkipHandler = skip;
    el.addEventListener('click', skip, { once: true });

    function type() {
        if (i < full.length) {
            el.textContent += full.charAt(i);
            i++;
            if (i % 2 === 0) SFX.play('type');
            typewriterTimer = setTimeout(type, 25);
        } else {
            const skipEl = document.getElementById('event-text');
            if (typewriterSkipHandler && skipEl) {
                skipEl.removeEventListener('click', typewriterSkipHandler);
            }
            typewriterSkipHandler = null;
            hint?.classList.add('hidden');
            finish();
        }
    }
    type();
}

export function pulsePoll(delta) {
    const fill = document.getElementById('poll-fill');
    const val = document.getElementById('poll-val');
    const cls = delta >= 0 ? 'poll-pulse--up' : 'poll-pulse--down';
    [fill, val].forEach((el) => {
        if (!el) return;
        el.classList.remove('poll-pulse--up', 'poll-pulse--down');
        void el.offsetWidth;
        el.classList.add(cls);
    });
}

export function setFeedbackResources(line) {
    const el = document.getElementById('feed-resources');
    if (!el) return;
    if (line) {
        el.innerText = line;
        el.classList.remove('hidden');
    } else {
        el.innerText = '';
        el.classList.add('hidden');
    }
}

export function refreshPollUI() {
    player.votes = campaign.votes;
    renderLeaderboardUI('race-leaderboard');
    const pv = document.getElementById('poll-val');
    const pf = document.getElementById('poll-fill');
    if (pv) pv.innerText = `${campaign.votes}%`;
    if (pf) pf.style.width = `${campaign.votes}%`;
}

/** @deprecated use refreshPollUI */
export function updatePollBars(playerVotes, rivalVotes) {
    campaign.votes = playerVotes;
    refreshPollUI();
}

export function setDateDisplay(text) {
    const el = document.getElementById('date-display');
    if (el) el.innerText = text;
}

export function setBriefing(text) {
    const el = document.getElementById('day-briefing');
    if (el) {
        el.innerText = text;
        el.classList.toggle('hidden', !text);
    }
}

function setResourceBar(el, pct) {
    if (!el) return;
    el.style.width = `${Math.max(0, Math.min(100, pct))}%`;
}

export function updateResources(c) {
    const el = document.getElementById('resource-display');
    if (!el) return;

    const scandal = c.scandal ?? 0;
    const fund = c.fund ?? 0;
    const p = c.promises ?? 0;
    const arcs = getActiveNarrativeFlagLabels(c.flags);

    const scandalVal = el.querySelector('[data-resource="scandal"]');
    const fundVal = el.querySelector('[data-resource="fund"]');
    const promVal = el.querySelector('[data-resource="promises"]');
    if (scandalVal) scandalVal.textContent = scandal;
    if (fundVal) fundVal.textContent = fund;
    if (promVal) promVal.textContent = p;

    setResourceBar(el.querySelector('[data-bar="scandal"]'), scandal);
    setResourceBar(el.querySelector('[data-bar="fund"]'), Math.min(100, (fund / 10) * 100));
    setResourceBar(el.querySelector('[data-bar="promises"]'), Math.min(100, (p / 8) * 100));

    const scandalStat = el.querySelector('.resource-stat--scandal');
    scandalStat?.classList.toggle('resource-stat--hot', scandal >= 60);
    scandalStat?.classList.toggle('resource-stat--warm', scandal >= 30 && scandal < 60);

    const arcsEl = document.getElementById('resource-arcs');
    if (arcsEl) {
        if (arcs.length) {
            arcsEl.classList.remove('hidden');
            arcsEl.innerHTML = `<span class="resource-arcs__label">ARCOS ATIVOS</span>${arcs.map((a) => `<span class="resource-tag">${a}</span>`).join('')}`;
        } else {
            arcsEl.classList.add('hidden');
            arcsEl.innerHTML = '';
        }
    }

    const promStat = el.querySelector('.resource-stat--promises');
    const promStatus = document.getElementById('resource-prom-status');
    promStat?.classList.remove('resource-stat--warn', 'resource-stat--danger');
    el.classList.remove('resource-panel--warn', 'resource-panel--danger');
    el.title = '';

    let statusText = '';
    if (p >= 5) {
        statusText = 'COBRANÇA IMINENTE';
        promStat?.classList.add('resource-stat--danger');
        el.classList.add('resource-panel--danger');
        el.title = '≥5 promessas: penalidade promisesDebt em escolhas futuras (- até 4% votos).'
            + (arcs.length ? ` Arcos ativos: ${arcs.join(', ')}.` : '');
    } else if (p >= 3) {
        statusText = 'ALERTA';
        promStat?.classList.add('resource-stat--warn');
        el.classList.add('resource-panel--warn');
        el.title = 'Promessas em alta: rivais e imprensa podem cobrar cumprimento.'
            + (arcs.length ? ` Arcos: ${arcs.join(', ')}.` : '');
    } else if (p > 0 || arcs.length) {
        el.title = [
            p > 0 ? `${formatPromisesLabel(p)} acumuladas.` : '',
            arcs.length ? `Arcos narrativos: ${arcs.join(', ')}.` : '',
        ].filter(Boolean).join(' ');
    }

    if (promStatus) {
        promStatus.textContent = statusText;
        promStatus.classList.toggle('hidden', !statusText);
    }
}
