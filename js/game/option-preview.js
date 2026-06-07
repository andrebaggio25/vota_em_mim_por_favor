export function getOptionPreviewContext() {
    return {};
}

function fundCost(opt) {
    let cost = 0;
    if (opt.fund && opt.fund < 0) cost += Math.abs(opt.fund);
    if (opt.cost) cost += opt.cost;
    return cost;
}

function fundGain(opt) {
    let gain = 0;
    if (opt.fund && opt.fund > 0) gain += opt.fund;
    return gain;
}

/** Preview compacto: apenas caixa, escândalo e promessas. */
export function formatOptionPreview(opt) {
    if (!opt) return '';
    const parts = [];

    const netFund = fundGain(opt) - fundCost(opt);
    if (netFund > 0) parts.push(`+${netFund} CAIXA`);
    else if (netFund < 0) parts.push(`${netFund} CAIXA`);

    if (opt.scandal) {
        const sign = opt.scandal > 0 ? '+' : '';
        parts.push(`${sign}${opt.scandal} ESCÂNDALO`);
    }

    if (opt.promises) {
        parts.push(`+${opt.promises} PROMESSA${opt.promises > 1 ? 'S' : ''}`);
    }

    return parts.join(' · ');
}

/** Monta botão de opção com label + preview (mobile-first). */
export function buildOptionButtonContent(label, preview) {
    if (!preview) return label;
    return `<span class="option-label">${escapeHtml(label)}</span><span class="option-preview">${escapeHtml(preview)}</span>`;
}

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

/** Preview de debate: mesmos efeitos visíveis das opções comuns. */
export function formatDebateChoicePreview(choice) {
    return formatOptionPreview(choice);
}
