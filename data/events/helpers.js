/**
 * Cria evento com schema estendido.
 * Campos opcionais de runtime (retrocompat): runtime, topic, textTemplate.
 * Opções podem usar requiresFlag, requiresScandalGte, hidden, resIf, effectsIf.
 */
export function ev(id, title, text, opts, meta = {}) {
    return {
        id,
        title,
        text,
        opts,
        phase: meta.phase ?? ['early', 'mid', 'late'],
        once: meta.once ?? false,
        tags: meta.tags ?? [],
        npc: meta.npc ?? 'random',
        minDay: meta.minDay ?? 1,
        maxDay: meta.maxDay ?? 29,
        chain: meta.chain ?? null,
        requiresFlag: meta.requiresFlag ?? null,
        vsRival: meta.vsRival ?? false,
        vsOpponent: meta.vsOpponent ?? null,
        forcedDay: meta.forcedDay ?? null,
        difficulty: meta.difficulty ?? null,
        isFallback: meta.isFallback ?? false,
        opponentId: meta.opponentId ?? null,
        runoffBonus: meta.runoffBonus ?? null,
        debate: meta.debate ?? null,
        minPromises: meta.minPromises ?? null,
        minScandal: meta.minScandal ?? null,
        electionOptional: meta.electionOptional ?? false,
        runtime: meta.runtime ?? null,
        topic: meta.topic ?? null,
        textTemplate: meta.textTemplate ?? null,
    };
}
