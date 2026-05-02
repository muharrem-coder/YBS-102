/* ========================================
   MAIN.JS - Uygulama Başlatma
   ======================================== */

let APP = {
    modules: [],
    quizData: [],
    pageSequence: [],
    currentPageIndex: 0,
    currentPageId: '1-1',
    isPointerMode: false,
    timerInterval: null,
    timerSeconds: 0,
    timerPaused: false
};

async function initApp() {
    try {
        // Use pre-loaded globals (file:// compatible)
        if (window.MODULES_DATA && window.QUIZ_DATA) {
            APP.modules = window.MODULES_DATA.modules;
            APP.quizData = window.QUIZ_DATA.quizzes;
        } else {
            // Fallback: try fetch (works with HTTP server)
            const [modulesRes, quizRes] = await Promise.all([
                fetch('data/modules.json'),
                fetch('data/quiz-data.json')
            ]);
            const modulesData = await modulesRes.json();
            const quizDataRaw = await quizRes.json();
            APP.modules = modulesData.modules;
            APP.quizData = quizDataRaw.quizzes;
        }

        APP.pageSequence = [];
        APP.modules.forEach(mod => {
            mod.pages.forEach(page => {
                APP.pageSequence.push(page);
            });
        });

        window.initSidebar(APP.modules);
        window.initNavigation();
        window.initTimer();
        window.initPointer();
        window.initKeyboard();

        const hash = window.location.hash.replace('#', '');
        const startId = APP.pageSequence.some(p => p.id === hash) ? hash : '1-1';
        window.navigateTo(startId);

    } catch (err) {
        console.error('Uygulama başlatılamadı:', err);
        document.getElementById('slide-container').innerHTML = `
            <div style="text-align:center; padding: 60px; color: #e74c3c;">
                <h2>⚠️ Yükleme Hatası</h2>
                <p>Sunum yüklenemedi. Dosyaları bir HTTP sunucusundan açmayı deneyin.</p>
                <p style="margin-top:12px; font-family:monospace; background:#f5f5f5; padding:12px; border-radius:6px; display:inline-block;">
                    python -m http.server 8080<br>
                    <em>→ http://localhost:8080/index.html</em>
                </p>
                <p style="font-size:13px; opacity:0.6; margin-top:12px;">${err.message}</p>
            </div>`;
    }
}

document.addEventListener('DOMContentLoaded', initApp);
