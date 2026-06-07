import SFX from '../audio/sfx.js';

let activeResolve = null;

function getModal() {
    return document.getElementById('game-modal');
}

/**
 * Modal in-game estilo CRT.
 * @returns {Promise<boolean|string|null>} true = primary, false = secondary, null = dismissed
 */
export function showModal({ title, message, primaryLabel = 'OK', secondaryLabel = null, copyText = null }) {
    const el = getModal();
    if (!el) {
        return Promise.resolve(window.confirm(message));
    }

    document.getElementById('modal-title').innerText = title ?? 'AVISO';
    document.getElementById('modal-message').innerText = message ?? '';
    const primary = document.getElementById('modal-btn-primary');
    const secondary = document.getElementById('modal-btn-secondary');
    const copyBtn = document.getElementById('modal-btn-copy');

    primary.innerText = primaryLabel;
    primary.classList.remove('hidden');
    if (secondaryLabel) {
        secondary.innerText = secondaryLabel;
        secondary.classList.remove('hidden');
    } else {
        secondary.classList.add('hidden');
    }
    if (copyText) {
        copyBtn.classList.remove('hidden');
        copyBtn.onclick = () => {
            navigator.clipboard?.writeText(copyText).catch(() => {});
            SFX.play('blip');
        };
    } else {
        copyBtn.classList.add('hidden');
    }

    el.classList.remove('hidden');
    SFX.play('blip');

    return new Promise((resolve) => {
        activeResolve = resolve;
        primary.onclick = () => closeModal(true);
        secondary.onclick = () => closeModal(false);
    });
}

export function closeModal(result = true) {
    const el = getModal();
    el?.classList.add('hidden');
    if (activeResolve) {
        const r = activeResolve;
        activeResolve = null;
        r(result);
    }
}

export function confirmModal(message, { title = 'CONFIRMAR', confirmLabel = 'SIM', cancelLabel = 'NÃO' } = {}) {
    return showModal({ title, message, primaryLabel: confirmLabel, secondaryLabel: cancelLabel });
}
