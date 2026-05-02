/* ========================================
   TIMER.JS - Sunum Sayacı
   ======================================== */

window.initTimer = function() {
    const widget = document.getElementById('timer-widget');
    const controls = document.getElementById('timer-controls');
    const pauseBtn = document.getElementById('timer-pause');
    const resetBtn = document.getElementById('timer-reset');

    widget.addEventListener('mouseenter', () => {
        controls.style.display = 'flex';
    });
    widget.addEventListener('mouseleave', () => {
        controls.style.display = 'none';
    });

    pauseBtn.addEventListener('click', e => {
        e.stopPropagation();
        window.toggleTimer();
    });

    resetBtn.addEventListener('click', e => {
        e.stopPropagation();
        window.resetTimer();
    });

    startTimer();
};

function startTimer() {
    if (APP.timerInterval) clearInterval(APP.timerInterval);
    APP.timerPaused = false;
    APP.timerInterval = setInterval(tickTimer, 1000);
    document.getElementById('timer-widget').classList.add('running');
    document.getElementById('timer-widget').classList.remove('paused');
}

function tickTimer() {
    if (APP.timerPaused) return;
    APP.timerSeconds++;
    updateTimerDisplay();

    const remainingSlides = APP.pageSequence.length - APP.currentPageIndex;
    const avgSecondsPerSlide = APP.timerSeconds / Math.max(APP.currentPageIndex + 1, 1);
    const estimatedRemaining = avgSecondsPerSlide * remainingSlides;

    if (estimatedRemaining < 300 && APP.timerSeconds > 60) {
        document.getElementById('timer-widget').classList.add('warning');
    }
}

function updateTimerDisplay() {
    const h = Math.floor(APP.timerSeconds / 3600);
    const m = Math.floor((APP.timerSeconds % 3600) / 60);
    const s = APP.timerSeconds % 60;
    const formatted = [h, m, s].map(n => String(n).padStart(2, '0')).join(':');
    document.getElementById('timer-value').textContent = formatted;
}

window.toggleTimer = function() {
    APP.timerPaused = !APP.timerPaused;
    const widget = document.getElementById('timer-widget');
    const pauseBtn = document.getElementById('timer-pause');

    if (APP.timerPaused) {
        widget.classList.add('paused');
        widget.classList.remove('running');
        pauseBtn.textContent = '▶';
        pauseBtn.title = 'Resume (Space)';
    } else {
        widget.classList.remove('paused');
        widget.classList.add('running');
        pauseBtn.textContent = '⏸';
        pauseBtn.title = 'Pause (Space)';
    }
};

window.resetTimer = function() {
    APP.timerSeconds = 0;
    APP.timerPaused = false;
    updateTimerDisplay();
    document.getElementById('timer-widget').classList.remove('warning', 'paused');
    document.getElementById('timer-widget').classList.add('running');
    document.getElementById('timer-pause').textContent = '⏸';
};
