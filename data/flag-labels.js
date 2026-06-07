/** Rótulos legíveis para flags narrativas (cadeias / promessas). */
export const NARRATIVE_FLAG_LABELS = {
    metro_fantasma: 'metrô fantasma',
    promessa_pix: 'PIX prometido',
    lixeira: 'linha Premium Azul',
    fake_apology: 'fake apology',
    bolinha_meme: 'apoio da Bolinha',
    aliado_traidor: 'aliado traidor',
    debate_gaffe: 'gaffe no debate',
    caixa_zero: 'caixa zerada',
};

export function formatPromisesLabel(count) {
    const n = count ?? 0;
    if (n === 0) return 'nenhuma promessa';
    if (n === 1) return '1 promessa';
    return `${n} promessas`;
}

/** Lista curta de arcos de promessa ativos para UI / texto. */
export function getActiveNarrativeFlagLabels(flags = {}) {
    return Object.entries(NARRATIVE_FLAG_LABELS)
        .filter(([id]) => flags[id])
        .map(([, label]) => label);
}

/** Expõe flags ativas como placeholders `{metro_fantasma}`, etc. */
export function buildFlagTextFields(flags = {}) {
    const fields = {};
    for (const [id, label] of Object.entries(NARRATIVE_FLAG_LABELS)) {
        fields[id] = flags[id] ? label : '';
    }
    fields.promiseFlags = getActiveNarrativeFlagLabels(flags).join(', ');
    fields.promiseArcs = fields.promiseFlags;
    fields.promiseArcsSuffix = fields.promiseFlags ? ` — arcos: ${fields.promiseFlags}` : '';
    return fields;
}
