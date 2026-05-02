/* ========================================
   ROUTER.JS - Sayfa Yönlendirme
   ======================================== */

window.navigateTo = async function(pageId) {
    const page = APP.pageSequence.find(p => p.id === pageId);
    if (!page) return;

    const idx = APP.pageSequence.indexOf(page);
    APP.currentPageIndex = idx;
    APP.currentPageId = pageId;

    const moduleId = parseInt(pageId.split('-')[0]);
    const pageNum = parseInt(pageId.split('-')[1]);

    document.getElementById('current-module').textContent = moduleId;
    document.getElementById('current-page').textContent = pageId;
    document.getElementById('page-number').textContent = idx + 1;
    document.getElementById('total-pages').textContent = APP.pageSequence.length;

    window.location.hash = pageId;

    window.updateSidebar(pageId);
    window.updateNavButtons();

    const container = document.getElementById('slide-container');

    container.style.opacity = '0';
    container.style.transform = 'translateX(-30px)';
    container.style.transition = 'opacity 0.15s ease, transform 0.15s ease';

    await new Promise(r => setTimeout(r, 150));

    if (page.isQuiz) {
        renderQuizPage(page.quizModule, container);
    } else {
        await loadPageContent(page, container, moduleId);
    }

    container.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    container.style.opacity = '1';
    container.style.transform = 'translateX(0)';
};

async function loadPageContent(page, container, moduleId) {
    try {
        // Try pre-bundled content first (works with file:// protocol)
        if (window.PAGE_CONTENT && window.PAGE_CONTENT[page.id]) {
            container.innerHTML = window.PAGE_CONTENT[page.id];
            setTimeout(() => window.triggerAnimations(container), 50);
            return;
        }

        // Fallback: fetch from server (works with HTTP server)
        const res = await fetch(page.file);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const html = await res.text();
        container.innerHTML = html;
        setTimeout(() => window.triggerAnimations(container), 50);
    } catch (err) {
        const mod = APP.modules.find(m => m.id === moduleId);
        container.innerHTML = buildFallbackPage(page, mod);
        setTimeout(() => window.triggerAnimations(container), 50);
    }
}

function buildFallbackPage(page, mod) {
    const color = mod ? mod.color : '#A8D8EA';
    const icon = mod ? mod.icon : '📄';
    return `
    <div style="padding: 20px;">
      <h1 class="slide-title" style="color: ${color}; margin-bottom: 16px;">
        ${icon} ${page.title}
      </h1>
      <p style="opacity:0.6; font-size:13px; margin-bottom: 32px;">
        Modül ${mod ? mod.id : ''}: ${mod ? mod.title : ''}
      </p>
      <div class="content-grid">
        <div class="content-block blue content-block-anim" style="animation-delay:0.2s">
          <h3>📌 Ana Kavramlar</h3>
          <p>Bu sayfa için içerik hazırlanmaktadır. Lütfen <strong>${page.file}</strong> dosyasını oluşturun.</p>
        </div>
      </div>
    </div>`;
}

function renderQuizPage(moduleId, container) {
    const quizData = APP.quizData.find(q => q.moduleId === moduleId);
    if (!quizData) {
        container.innerHTML = '<p>Quiz verisi bulunamadı.</p>';
        return;
    }

    let state = { current: 0, score: 0, answered: false, answers: [] };

    function renderQuestion() {
        const q = quizData.questions[state.current];
        const total = quizData.questions.length;
        const progress = ((state.current) / total) * 100;

        container.innerHTML = `
        <div class="quiz-container">
            <div class="quiz-header">
                <h1 class="slide-title">${quizData.title}</h1>
                <p class="quiz-subtitle">Modülü ne kadar anladığını test et!</p>
            </div>
            <div class="quiz-progress">
                <div class="quiz-progress-bar">
                    <div class="quiz-progress-fill" style="width: ${progress}%"></div>
                </div>
                <div class="quiz-progress-text">Soru ${state.current + 1} / ${total}</div>
            </div>
            <div class="quiz-question-card">
                <div class="question-number">Soru ${state.current + 1}</div>
                <div class="question-text">${q.text}</div>
                <div class="quiz-options">
                    ${q.options.map((opt, i) => `
                    <button class="quiz-option" data-index="${i}">
                        <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                        <span>${opt}</span>
                    </button>`).join('')}
                </div>
                <div class="quiz-feedback" id="quiz-feedback"></div>
            </div>
            <button class="quiz-next-btn" id="quiz-next">
                ${state.current < total - 1 ? 'Sonraki Soru →' : 'Sonuçları Gör 🎉'}
            </button>
        </div>`;

        container.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', () => {
                if (state.answered) return;
                state.answered = true;
                const chosen = parseInt(btn.dataset.index);
                const correct = q.correct;
                state.answers.push({ chosen, correct, isCorrect: chosen === correct });
                if (chosen === correct) state.score++;

                container.querySelectorAll('.quiz-option').forEach((b, i) => {
                    b.disabled = true;
                    if (i === correct) b.classList.add('correct');
                    else if (i === chosen) b.classList.add('wrong');
                });

                const fb = document.getElementById('quiz-feedback');
                fb.className = `quiz-feedback show ${chosen === correct ? 'correct-feedback' : 'wrong-feedback'}`;
                fb.innerHTML = chosen === correct
                    ? `✅ <strong>Doğru!</strong> ${q.explanation}`
                    : `❌ <strong>Yanlış.</strong> Doğru cevap: <strong>${q.options[correct]}</strong>. ${q.explanation}`;

                document.getElementById('quiz-next').classList.add('visible');
            });
        });

        document.getElementById('quiz-next').addEventListener('click', () => {
            state.current++;
            state.answered = false;
            if (state.current >= total) {
                showResult();
            } else {
                renderQuestion();
            }
        });
    }

    function showResult() {
        const total = quizData.questions.length;
        const pct = Math.round((state.score / total) * 100);
        const icon = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚';
        const msg = pct >= 80
            ? 'Mükemmel! Bu modülü çok iyi anladınız.'
            : pct >= 60
            ? 'İyi iş! Birkaç konuyu gözden geçirebilirsiniz.'
            : 'Bu modülü tekrar incelemenizi öneririz.';

        container.innerHTML = `
        <div class="quiz-container">
            <div class="quiz-result">
                <div class="result-icon">${icon}</div>
                <div class="result-score">${pct}%</div>
                <div class="result-label">${state.score} / ${total} Doğru</div>
                <p class="result-message">${msg}</p>
                <div class="score-breakdown">
                    <div class="score-item correct-score">
                        <span class="score-num">${state.score}</span>
                        <span class="score-desc">Doğru</span>
                    </div>
                    <div class="score-item wrong-score">
                        <span class="score-num">${total - state.score}</span>
                        <span class="score-desc">Yanlış</span>
                    </div>
                    <div class="score-item total-score">
                        <span class="score-num">${total}</span>
                        <span class="score-desc">Toplam</span>
                    </div>
                </div>
                <div class="result-actions">
                    <button class="result-btn secondary" onclick="renderQuizPage(${moduleId}, document.getElementById('slide-container'))">
                        🔄 Tekrar Dene
                    </button>
                    <button class="result-btn primary" onclick="window.goNext()">
                        Sonraki Modül →
                    </button>
                </div>
            </div>
        </div>`;
    }

    window.renderQuizPage = renderQuizPage;
    renderQuestion();
}
