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

function debateScoreRange(choice) {
    const base = choice?.score ?? 1;
    const req = choice?.req ?? 0;
    let min = base;
    let max = base + (req > 0 ? 2 : 1);
    if (choice?.risk) {
        min = Math.min(min, base - 2);
    }
    return `~${min}–${max} pts`;
}

/** Preview de debate: stat exigido, faixa de placar e efeitos de campanha. */
export function formatDebateChoicePreview(choice) {
    if (!choice) return '';
    const parts = [];
    if (choice.stat) {
        const req = choice.req ?? 0;
        parts.push(req > 0 ? `${choice.stat} ≥${req}` : `${choice.stat} livre`);
    }
    parts.push(debateScoreRange(choice));
    const effects = formatOptionPreview(choice);
    if (effects) parts.push(effects);
    return parts.join(' · ');
}
