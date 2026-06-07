import { player } from './player.js';
import { applyPlayerVoteDelta, applyOpponentGain } from './opponents.js';
import { getDifficultyModifiers } from '../config/difficulty.js';
import { processRelationFromOption, scaleOpponentGain } from './relations.js';

/** Aplica efeitos de opção (campanha, eleição, runoff). */
export function applyOptionEffects(campaign, opt, event = null, playerObj = player) {
    const diffMods = getDifficultyModifiers(campaign.difficulty);
    let voteDelta = opt.votes ?? 0;
    if (opt.promisesDebt && campaign.promises >= 5) {
        voteDelta -= Math.min(4, Math.floor(campaign.promises / 2));
    }
    applyPlayerVoteDelta(voteDelta);
    let scandalDelta = opt.scandal ?? 0;
    if (scandalDelta > 0) scandalDelta += diffMods.scandalBonus ?? 0;
    if (scandalDelta) campaign.scandal = Math.min(100, Math.max(0, campaign.scandal + scandalDelta));
    if (opt.fund) campaign.fund = Math.max(0, campaign.fund + opt.fund);
    if (opt.promises) campaign.promises += opt.promises;
    if (opt.electionBonus) campaign.electionBonus += opt.electionBonus;
    if (opt.setFlag) campaign.flags[opt.setFlag] = true;
    if (opt.clearFlag) delete campaign.flags[opt.clearFlag];
    if (opt.cost) campaign.fund = Math.max(0, campaign.fund - opt.cost);
    if (opt.opponentGain) applyOpponentGain(scaleOpponentGain(campaign, opt.opponentGain));
    if (opt.statDelta) {
        for (const [key, delta] of Object.entries(opt.statDelta)) {
            if (!delta) continue;
            const current = playerObj.stats[key] ?? 1;
            playerObj.stats[key] = Math.min(5, Math.max(1, current + delta));
        }
    }
    processRelationFromOption(campaign, opt, event);
}

export function canSelectOption(opt, campaign, playerObj = player) {
    if (opt.req && playerObj.stats[opt.req.s] < opt.req.v) return false;
    if (opt.cost && campaign.fund < opt.cost) return false;
    if (opt.fund && opt.fund < 0 && campaign.fund < Math.abs(opt.fund)) return false;
    return true;
}
