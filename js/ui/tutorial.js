const KEY_DONE = 'vempf_tutorial_done_v1';
const KEY_SEEN = 'vempf_tutorial_seen_v1';

const STEPS = {
    welcome: {
        title: 'TUTORIAL — BEM-VINDO',
        body: 'Simulador de campanha em 30 dias. NOVA CAMPANHA cria seu candidato. CONTINUAR retoma o save. GALERIA mostra finais que você já desbloqueou.',
        anchor: 'overlay-actions',
    },
    create_intro: {
        title: 'TUTORIAL — FICHA',
        body: 'Monte rosto, cabelo e acessórios nas setas. Defina nome de urna e número. O botão ALEATÓRIO sorteia o visual.',
        anchor: 'player-photo',
    },
    create_stats: {
        title: 'TUTORIAL — ATRIBUTOS',
        body: 'Distribua 5 pontos entre Carisma, Inteligência, Ambição, Manipulação e Honestidade. Cada escolha na campanha pode exigir um atributo mínimo.',
        anchor: 'stats-container',
    },
    create_difficulty: {
        title: 'TUTORIAL — MODO',
        body: 'NORMAL é o equilíbrio padrão. IMPRENSA AMIGA facilita a corrida. DATAHOLLE PESADELO é mais duro — você começa com 6% de intenção.',
        anchor: 'difficulty-panel',
    },
    day1_race: {
        title: 'TUTORIAL — CORRIDA',
        body: 'Painel DATAHOLLE mostra 5 candidatos. Dois favoritos lideram. Meta: 1º lugar — 50% no 1º turno é vitória direta; senão lute pelo 2º turno.',
        anchor: 'race-leaderboard',
    },
    first_debate: {
        title: 'TUTORIAL — DEBATE',
        body: 'Debates têm 3 rodadas. Placar compara você e o rival. Opções com [REQ] precisam de atributo. Vitória ou derrota altera seus %.',
        anchor: 'debate-score-hud',
    },
    day1_resources: {
        title: 'TUTORIAL — RECURSOS',
        body: 'ESCÂNDALO sobe com manchetes ruins (CPI ameaça ≥70; suspensão real ≥90). CAIXA paga ações. PROMESSAS ≥5 geram penalidade de votos em escolhas futuras.',
        anchor: 'resource-display',
    },
    option_previews: {
        title: 'TUTORIAL — PRÉVIAS',
        body: 'Cada botão mostra consequências estimadas (% votos, caixa, escândalo). Leia antes de clicar — não dá para desfazer.',
        anchor: 'options-container',
    },
    election_day: {
        title: 'TUTORIAL — DIA 30',
        body: 'Manhã com escolhas finais → apuração animada → breaking news → 2º turno se necessário. BÔNUS APURAÇÃO soma na contagem oficial.',
        anchor: 'resource-display',
    },
};

const CREATE_FLOW = ['create_intro', 'create_stats', 'create_difficulty'];

let overlayEl = null;

function getSeenSteps() {
    try {
        const raw = localStorage.getItem(KEY_SEEN);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function markStepSeen(stepId) {
    const seen = getSeenSteps();
    if (!seen.includes(stepId)) {
        seen.push(stepId);
        localStorage.setItem(KEY_SEEN, JSON.stringify(seen));
    }
}

export function isTutorialDone() {
    return localStorage.getItem(KEY_DONE) === '1';
}

export function skipTutorial() {
    localStorage.setItem(KEY_DONE, '1');
    localStorage.setItem(KEY_SEEN, JSON.stringify(Object.keys(STEPS)));
    hideTutorial();
}

export function shouldShowTutorial(stepId) {
    return !isTutorialDone() && !!STEPS[stepId] && !getSeenSteps().includes(stepId);
}

function ensureOverlay() {
    if (overlayEl) return overlayEl;
    overlayEl = document.createElement('div');
    overlayEl.id = 'tutorial-overlay';
    overlayEl.className = 'tutorial-overlay hidden';
    overlayEl.innerHTML = `
        <div class="tutorial-box">
            <h3 id="tutorial-title"></h3>
            <p id="tutorial-body"></p>
            <div class="tutorial-actions">
                <button type="button" id="tutorial-skip" class="btn-main">PULAR TUTORIAL</button>
                <button type="button" id="tutorial-next" class="btn-main">PRÓXIMO</button>
            </div>
        </div>`;
    document.body.appendChild(overlayEl);
    overlayEl.querySelector('#tutorial-skip')?.addEventListener('click', skipTutorial);
    return overlayEl;
}

function scrollToAnchor(anchorId) {
    const anchor = document.getElementById(anchorId);
    if (anchor) anchor.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

export function hideTutorial() {
    overlayEl?.classList.add('hidden');
}

export function showTutorial(stepId, onDone) {
    const step = STEPS[stepId];
    if (!step || isTutorialDone() || getSeenSteps().includes(stepId)) {
        onDone?.();
        return;
    }
    const el = ensureOverlay();
    el.classList.remove('hidden');
    document.getElementById('tutorial-title').innerText = step.title;
    document.getElementById('tutorial-body').innerText = step.body;
    scrollToAnchor(step.anchor);

    const nextBtn = document.getElementById('tutorial-next');
    nextBtn.innerText = onDone ? 'PRÓXIMO' : 'ENTENDI';
    nextBtn.onclick = () => {
        markStepSeen(stepId);
        hideTutorial();
        onDone?.();
    };
}

function showTutorialChain(stepIds, onDone) {
    const pending = stepIds.filter((id) => shouldShowTutorial(id));
    if (!pending.length) {
        onDone?.();
        return;
    }
    let idx = 0;
    const advance = () => {
        if (idx >= pending.length) {
            onDone?.();
            return;
        }
        showTutorial(pending[idx++], advance);
    };
    advance();
}

export function showWelcomeTutorial() {
    const start = document.getElementById('start-overlay');
    if (!start || start.classList.contains('hidden')) return;
    if (!shouldShowTutorial('welcome')) return;
    requestAnimationFrame(() => {
        setTimeout(() => showTutorial('welcome'), 350);
    });
}

export function showCreateTutorials() {
    showTutorialChain(CREATE_FLOW);
}

export function showTutorialHelp() {
    const steps = ['day1_resources', 'option_previews', 'first_debate', 'election_day'];
    let idx = 0;
    const advance = () => {
        if (idx >= steps.length) return;
        const stepId = steps[idx++];
        const step = STEPS[stepId];
        if (!step) {
            advance();
            return;
        }
        const el = ensureOverlay();
        el.classList.remove('hidden');
        document.getElementById('tutorial-title').innerText = step.title;
        document.getElementById('tutorial-body').innerText = step.body;
        scrollToAnchor(step.anchor);
        const nextBtn = document.getElementById('tutorial-next');
        nextBtn.innerText = idx >= steps.length ? 'ENTENDI' : 'PRÓXIMO';
        nextBtn.onclick = () => {
            hideTutorial();
            advance();
        };
    };
    advance();
}
