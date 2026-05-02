/* ========================================
   SIDEBAR.JS - Timeline Kenar Çubuğu
   ======================================== */

window.initSidebar = function(modules) {
    const nav = document.getElementById('timeline-nav');
    nav.innerHTML = '';

    // Hamburger toggle — initSidebar çağrıldığında DOM kesinlikle hazır
    const toggleBtn = document.getElementById('sidebar-toggle');
    const backdrop = document.getElementById('sidebar-backdrop');
    const sidebar = document.querySelector('.timeline-sidebar');

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', function() {
            const isOpen = sidebar.classList.toggle('open');
            if (backdrop) backdrop.classList.toggle('visible', isOpen);
        });
    }
    if (backdrop) {
        backdrop.addEventListener('click', closeMobileSidebar);
    }

    modules.forEach(mod => {
        const modEl = document.createElement('div');
        modEl.className = 'timeline-module';
        modEl.dataset.moduleId = mod.id;

        const titleEl = document.createElement('div');
        titleEl.className = 'timeline-module-title';
        titleEl.textContent = `${mod.icon} Modül ${mod.id}: ${mod.title}`;
        titleEl.style.borderBottomColor = mod.color;
        modEl.appendChild(titleEl);

        mod.pages.forEach(page => {
            const item = document.createElement('div');
            item.className = 'timeline-item';
            item.dataset.pageId = page.id;
            item.textContent = page.isQuiz ? `📝 ${page.title}` : page.title;
            item.addEventListener('click', () => window.navigateTo(page.id));
            modEl.appendChild(item);
        });

        nav.appendChild(modEl);
    });
};

window.updateSidebar = function(pageId) {
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.classList.toggle('active', item.dataset.pageId === pageId);
    });

    const activeItem = document.querySelector(`.timeline-item[data-page-id="${pageId}"]`);
    if (activeItem) {
        activeItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    // Mobilde sayfa geçişinde sidebar'ı kapat
    closeMobileSidebar();
};

function closeMobileSidebar() {
    const sidebar = document.querySelector('.timeline-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('visible');
}

