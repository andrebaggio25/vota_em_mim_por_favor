/** Catálogo de finais para galeria (type alinhado a endings.js). */
export const ENDINGS_CATALOG = [
    { type: 'win_landslide', title: 'Vitória no 1º turno', teaser: 'Lavada nas urnas. Nem precisou do segundo turno.', icon: '[1T]' },
    { type: 'win_billed', title: 'Vitória cobrada', teaser: 'Eleito, mas alguém leu suas promessas na posse.', icon: '[PROM]' },
    { type: 'win_runoff', title: 'Vitória no 2º turno', teaser: 'Virou no último minuto do segundo turno.', icon: '[2T+]' },
    { type: 'loss_runoff', title: 'Derrota no 2º turno', teaser: 'Chegou à final e tropeçou na linha de chegada.', icon: '[2T-]' },
    { type: 'third', title: 'Fora do 2º turno', teaser: 'Terceiro lugar ou pior. Favoritos seguem sem você.', icon: '[3O]' },
    { type: 'loss', title: 'Derrota nas urnas', teaser: 'A democracia escolheu outro nome.', icon: '[DER]' },
    { type: 'loss_paradox', title: 'Maioria sem vitória', teaser: 'Passou de 50%, mas não foi o mais votado.', icon: '[???]' },
    { type: 'cpi', title: 'CPI / apuração suspensa', teaser: 'Processo em curso. Trending garantido.', icon: '[CPI]' },
    { type: 'exit', title: 'Desistência', teaser: 'Campanha encerrada antes do dia 30.', icon: '[X]' },
];

export function getCatalogEntry(type) {
    return ENDINGS_CATALOG.find((e) => e.type === type) ?? null;
}
