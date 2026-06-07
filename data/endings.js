export function resolveEnding({
    playerVotes,
    leaderboard,
    scandal,
    promises,
    honestidade,
    earlyExit,
    runoffWon,
    thirdPlace,
}) {
    if (earlyExit) {
        return {
            header: 'DESISTENCIA DA CAMPANHA',
            result: '0% (ABANDONO)',
            msg: 'Sua campanha implodiu antes do dia da eleicao por falta de apoio.',
            type: 'exit',
        };
    }

    if (scandal >= 90) {
        return {
            header: 'APURACAO SUSPENSA',
            result: 'VOCE: ' + playerVotes + '% - PROCESSO EM CURSO',
            msg: 'A CPI pediu suspensao. Voce nao chegou a posse, mas chegou aos trending topics.',
            type: 'cpi',
        };
    }

    if (thirdPlace) {
        const leader = leaderboard?.[0];
        return {
            header: 'TERCEIRO LUGAR (OU PIOR)',
            result: 'VOCE: ' + playerVotes + '% - FORA DO 2o TURNO',
            msg: (leader?.name ?? 'O favorito') + ' segue para o segundo turno sem voce.',
            type: 'third',
        };
    }

    const sorted = leaderboard ?? [];
    const leader = sorted[0];
    const second = sorted[1];
    const isFirst = sorted[0]?.isPlayer;
    const wonMajority = playerVotes >= 50;

    if (wonMajority && isFirst) {
        if (promises >= 5 && honestidade >= 3) {
            return {
                header: 'VITORIA COBRADA',
                result: 'VOTOS: ' + playerVotes + '% - LAVADA',
                msg: 'Eleito, mas alguem leu suas promessas em voz alta na posse.',
                type: 'win_billed',
            };
        }
        return {
            header: 'VITORIA NO PRIMEIRO TURNO',
            result: 'VOTOS: ' + playerVotes + '%',
            msg: 'Vitoria direta. Nem precisou do segundo turno.',
            type: 'win_landslide',
        };
    }

    if (isFirst && runoffWon) {
        return {
            header: 'VITORIA NO SEGUNDO TURNO',
            result: 'VOCE: ' + playerVotes + '% | ' + (second?.name ?? 'rival') + ': ' + (second?.votes ?? 0) + '%',
            msg: 'Voce venceu o segundo turno no ultimo minuto.',
            type: 'win_runoff',
        };
    }

    if (isFirst && runoffWon === false) {
        return {
            header: 'DERROTA NO SEGUNDO TURNO',
            result: 'VOCE: ' + playerVotes + '% | VENCEDOR: ' + (second?.votes ?? 0) + '%',
            msg: 'Voce chegou ao segundo turno e tropecou na linha de chegada.',
            type: 'loss_runoff',
        };
    }

    return {
        header: 'DERROTA NAS URNAS',
        result: 'VOCE: ' + playerVotes + '% | LIDER: ' + (leader?.name ?? '?') + ' ' + (leader?.votes ?? 0) + '%',
        msg: 'A democracia escolheu outro candidato.',
        type: 'loss',
    };
}
