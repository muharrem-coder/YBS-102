/* ========================================
   KEYBOARD.JS - Klavye Kısayolları
   ======================================== */

window.initKeyboard = function() {
    let helpOpen = false;

    document.addEventListener('keydown', e => {
        const tag = document.activeElement.tagName.toLowerCase();
        if (['input', 'textarea', 'select'].includes(tag)) return;

        switch (e.key) {
            case 'ArrowRight':
            case 'ArrowDown':
                e.preventDefault();
                window.goNext();
                break;

            case 'ArrowLeft':
            case 'ArrowUp':
                e.preventDefault();
                window.goPrev();
                break;

            case 'Home':
                e.preventDefault();
                window.goFirst();
                break;

            case 'End':
                e.preventDefault();
                window.goLast();
                break;

            case ' ':
                e.preventDefault();
                if (APP.isPointerMode) break;
                window.toggleTimer();
                break;

            case 'p':
            case 'P':
                if (APP.isPointerMode) break;
                window.enablePointer();
                break;

            case 'q':
            case 'Q':
                window.disablePointer();
                break;

            case 'r':
            case 'R':
                if (!APP.isPointerMode) window.resetTimer();
                break;

            case 'F5':
                e.preventDefault();
                if (!document.fullscreenElement) {
                    document.documentElement.requestFullscreen().catch(() => {});
                } else {
                    document.exitFullscreen().catch(() => {});
                }
                break;

            case 'Escape':
                if (document.fullscreenElement) {
                    document.exitFullscreen().catch(() => {});
                }
                if (APP.isPointerMode) {
                    window.disablePointer();
                }
                if (helpOpen) {
                    closeHelp();
                }
                break;

            case '?':
                e.preventDefault();
                helpOpen ? closeHelp() : openHelp();
                break;
        }
    });

    function openHelp() {
        const modal = document.getElementById('help-modal');
        if (modal) { modal.style.display = 'flex'; helpOpen = true; }
    }

    function closeHelp() {
        const modal = document.getElementById('help-modal');
        if (modal) { modal.style.display = 'none'; helpOpen = false; }
    }

    const closeBtn = document.querySelector('.close');
    if (closeBtn) closeBtn.addEventListener('click', closeHelp);

    const modal = document.getElementById('help-modal');
    if (modal) {
        modal.addEventListener('click', e => {
            if (e.target === modal) closeHelp();
        });
    }
};
