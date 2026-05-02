/* ========================================
   POINTER.JS - Çizim / İşaretçi Modu
   ======================================== */

window.initPointer = function() {
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');
    let isDrawing = false;
    let lastX = 0, lastY = 0;
    let fadeTimer = null;

    function resizeCanvas() {
        const sidebar = document.querySelector('.timeline-sidebar');
        const sidebarW = sidebar ? sidebar.offsetWidth : 300;
        canvas.width = window.innerWidth - sidebarW;
        canvas.height = window.innerHeight
            - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height') || '80')
            - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--footer-height') || '80');
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function getCanvasPos(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function drawLine(x1, y1, x2, y2) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(220, 50, 50, 0.85)';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }

    // Mouse events
    canvas.addEventListener('mousedown', e => {
        if (!APP.isPointerMode) return;
        isDrawing = true;
        lastX = e.offsetX;
        lastY = e.offsetY;
        if (fadeTimer) { clearTimeout(fadeTimer); canvas.style.opacity = '1'; }
    });

    canvas.addEventListener('mousemove', e => {
        if (!isDrawing || !APP.isPointerMode) return;
        drawLine(lastX, lastY, e.offsetX, e.offsetY);
        lastX = e.offsetX;
        lastY = e.offsetY;
    });

    canvas.addEventListener('mouseup', () => { isDrawing = false; });
    canvas.addEventListener('mouseleave', () => { isDrawing = false; });

    // Touch events (dokunmatik destek)
    canvas.addEventListener('touchstart', e => {
        if (!APP.isPointerMode) return;
        e.preventDefault();
        isDrawing = true;
        const pos = getCanvasPos(e.touches[0].clientX, e.touches[0].clientY);
        lastX = pos.x;
        lastY = pos.y;
        if (fadeTimer) { clearTimeout(fadeTimer); canvas.style.opacity = '1'; }
    }, { passive: false });

    canvas.addEventListener('touchmove', e => {
        if (!isDrawing || !APP.isPointerMode) return;
        e.preventDefault();
        const pos = getCanvasPos(e.touches[0].clientX, e.touches[0].clientY);
        drawLine(lastX, lastY, pos.x, pos.y);
        lastX = pos.x;
        lastY = pos.y;
    }, { passive: false });

    canvas.addEventListener('touchend', () => { isDrawing = false; });
    canvas.addEventListener('touchcancel', () => { isDrawing = false; });

    window.enablePointer = function() {
        APP.isPointerMode = true;
        resizeCanvas();
        canvas.classList.add('active');
        document.body.classList.add('pointer-active');

        let badge = document.querySelector('.pointer-mode-badge');
        if (!badge) {
            badge = document.createElement('div');
            badge.className = 'pointer-mode-badge';
            badge.innerHTML = '<span class="pointer-dot"></span> ÇİZİM MODU — Q: Temizle';
            document.body.appendChild(badge);
        }
        badge.classList.add('visible');
    };

    window.disablePointer = function() {
        APP.isPointerMode = false;
        canvas.classList.remove('active');
        document.body.classList.remove('pointer-active');

        const badge = document.querySelector('.pointer-mode-badge');
        if (badge) badge.classList.remove('visible');

        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
};
