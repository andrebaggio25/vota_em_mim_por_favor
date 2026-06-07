import { STAT_SHORT } from './resource-delta.js';
import { opponents } from './opponents.js';

function opponentLabelMap() {
    const map = {};
    for (const op of opponents) {
        map[op.id] = op.name?.split(' ')[0] ?? op.id;
    }
    return map;
}

export function getOptionPreviewContext() {
    return { opponentLabels: opponentLabelMap() };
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

/** Preview compacto de consequências. */
export function formatOptionPreview(opt, campaign, options = {}) {
    if (!opt) return '';
    const parts = [];
    const isDebate = options.isDebate ?? false;

    if (opt.votes != null && opt.votes !== 0 && !isDebate) {
        parts.push(`${opt.votes > 0 ? '+' : ''}${opt.votes}% VOTOS`);
    }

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

    if (opt.statDelta) {
        for (const [key, delta] of Object.entries(opt.statDelta)) {
            if (!delta) continue;
            const label = STAT_SHORT[key] ?? key;
            parts.push(`${delta > 0 ? '+' : ''}${delta} ${label}`);
        }
    }

    if (isDebate && opt.risk) parts.push('RISCO');

    if (opt.promisesDebt) {
        const debt = Math.min(4, Math.floor((campaign?.promises ?? 0) / 2));
        if ((campaign?.promises ?? 0) >= 5 && debt > 0) {
            parts.push(`DÍVIDA PROMESSAS -${debt}% (≥5 promessas)`);
        } else if ((campaign?.promises ?? 0) >= 3) {
            parts.push('RISCO DÍVIDA se ≥5 promessas');
        }
    }

    if (opt.opponentGain && options.opponentLabels) {
        for (const [oid, gain] of Object.entries(opt.opponentGain)) {
            if (!gain) continue;
            const name = options.opponentLabels[oid] ?? oid;
            parts.push(`${name} +${gain}%`);
        }
    } else if (opt.vsRival || opt.attackOpponent) {
        parts.push('IMPACTO NO RIVAL');
    }

    if (opt.runoffBonus) parts.push(`+${opt.runoffBonus} BÔNUS 2º TURNO`);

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

/** Preview de debate: stat usado + faixa aproximada. */
export function formatDebateChoicePreview(choice, campaign) {
    const base = formatOptionPreview(choice, campaign, { isDebate: true });
    const stat = choice.stat;
    const req = choice.req ?? 0;
    const statParts = [];
    if (stat && req > 0) statParts.push(`${STAT_SHORT[stat] ?? stat} ≥ ${req}`);
    else if (stat) statParts.push(STAT_SHORT[stat] ?? stat);
    const scoreHint = choice.score != null ? `~${choice.score}–${(choice.score ?? 1) + 2} pts` : '';
    const meta = [statParts.join(' '), scoreHint].filter(Boolean).join(' · ');
    return [meta, base].filter(Boolean).join(' · ');
}
