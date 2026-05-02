/* ========================================
   NAVIGATION.JS - Sayfa Navigasyonu
   ======================================== */

window.initNavigation = function() {
    document.getElementById('btn-prev').addEventListener('click', window.goPrev);
    document.getElementById('btn-next').addEventListener('click', window.goNext);
    document.getElementById('btn-first').addEventListener('click', window.goFirst);
    document.getElementById('btn-last').addEventListener('click', window.goLast);
};

window.goPrev = function() {
    if (APP.currentPageIndex > 0) {
        window.navigateTo(APP.pageSequence[APP.currentPageIndex - 1].id);
    }
};

window.goNext = function() {
    if (APP.currentPageIndex < APP.pageSequence.length - 1) {
        window.navigateTo(APP.pageSequence[APP.currentPageIndex + 1].id);
    }
};

window.goFirst = function() {
    window.navigateTo(APP.pageSequence[0].id);
};

window.goLast = function() {
    window.navigateTo(APP.pageSequence[APP.pageSequence.length - 1].id);
};

window.updateNavButtons = function() {
    const prevBtn = document.getElementById('btn-prev');
    const nextBtn = document.getElementById('btn-next');
    const firstBtn = document.getElementById('btn-first');
    const lastBtn = document.getElementById('btn-last');

    prevBtn.disabled = APP.currentPageIndex === 0;
    firstBtn.disabled = APP.currentPageIndex === 0;
    nextBtn.disabled = APP.currentPageIndex === APP.pageSequence.length - 1;
    lastBtn.disabled = APP.currentPageIndex === APP.pageSequence.length - 1;
};
