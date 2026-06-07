/** Mapa de cadeias narrativas — flag + follow-ups. */
export const EVENT_CHAINS = {
    lixeira: {
        flag: 'lixeira',
        followUps: [{ id: 'lixeira_parte2', minDay: 11 }],
    },
    fake_apology: {
        flag: 'fake_apology',
        followUps: [{ id: 'chain_fake_apology_leak', minDay: 12 }],
    },
    promessa_pix: {
        flag: 'promessa_pix',
        followUps: [{ id: 'chain_pix_cobranca', minDay: 22 }],
    },
    aliado_traidor: {
        flag: 'aliado_traidor',
        followUps: [{ id: 'chain_aliado_cpi', minDay: 24 }],
    },
    bolinha_meme: {
        flag: 'bolinha_meme',
        followUps: [{ id: 'chain_bolinha_rouba', minDay: 23 }],
    },
    debate_gaffe: {
        flag: 'debate_gaffe',
        followUps: [{ id: 'chain_gaffe_factcheck', minDay: 21 }],
    },
    caixa_zero: {
        flag: 'caixa_zero',
        followUps: [{ id: 'chain_caixa_emprestimo', minDay: 25 }],
    },
};

export function getChainFollowUps(flags, seenIds, day) {
    const candidates = [];
    Object.values(EVENT_CHAINS).forEach((chain) => {
        if (!flags[chain.flag]) return;
        chain.followUps.forEach((fu) => {
            if (day >= fu.minDay && !seenIds.has(fu.id)) {
                candidates.push(fu.id);
            }
        });
    });
    return candidates;
}
