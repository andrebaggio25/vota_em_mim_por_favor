import { opponents } from './opponents.js';

const STAT_SHORT = {
    CARISMA: 'CAR',
    INTELIGENCIA: 'INT',
    HONESTIDADE: 'HON',
    AMBICAO: 'AMB',
    MANIPULACAO: 'MAN',
};

/** Formata linha secundária de recursos alterados por uma opção. */
export function formatResourceDelta(before, after, opt, playerBefore = null, playerAfter = null) {
    const parts = [];
    const scandalD = (after.scandal ?? 0) - (before.scandal ?? 0);
    const fundD = (after.fund ?? 0) - (before.fund ?? 0);
    const promD = (after.promises ?? 0) - (before.promises ?? 0);
    const bonusD = (after.electionBonus ?? 0) - (before.electionBonus ?? 0);

    if (scandalD) parts.push(`${scandalD > 0 ? '+' : ''}${scandalD} ESCÂNDALO`);
    if (fundD) parts.push(`${fundD > 0 ? '+' : ''}${fundD} CAIXA`);
    if (promD) parts.push(`${promD > 0 ? '+' : ''}${promD} PROMESSA${Math.abs(promD) > 1 ? 'S' : ''}`);
    if (bonusD) parts.push(`${bonusD > 0 ? '+' : ''}${bonusD} BÔNUS APURAÇÃO`);
    if (opt?.setFlag) parts.push(`FLAG: ${opt.setFlag}`);

    if (opt?.statDelta && playerBefore?.stats && playerAfter?.stats) {
        for (const [key, delta] of Object.entries(opt.statDelta)) {
            if (!delta) continue;
            const applied = (playerAfter.stats[key] ?? 0) - (playerBefore.stats[key] ?? 0);
            if (applied) {
                const label = STAT_SHORT[key] ?? key;
                parts.push(`${applied > 0 ? '+' : ''}${applied} ${label}`);
            }
        }
    }

    if (opt?.opponentGain) {
        for (const [oid, gain] of Object.entries(opt.opponentGain)) {
            if (!gain) continue;
            const op = opponents.find((o) => o.id === oid);
            const name = op?.name?.split(' ')[0] ?? oid;
            parts.push(`${name} +${gain}%`);
        }
    }

    return parts.length ? parts.join(' | ') : '';
}

export { STAT_SHORT };
