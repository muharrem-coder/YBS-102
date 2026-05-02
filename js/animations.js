/* ========================================
   ANIMATIONS.JS - SVG & İçerik Animasyonları
   ======================================== */

window.triggerAnimations = function(container) {
    triggerSVGAnimations(container);
    triggerContentAnimations(container);
    triggerBarAnimations(container);
    initCollapsibleNodes(container);
    initRACIHovers(container);
};

function triggerSVGAnimations(container) {
    const paths = container.querySelectorAll('.svg-path');
    paths.forEach((path, i) => {
        const length = path.getTotalLength ? path.getTotalLength() : 1000;
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
        path.style.animation = 'none';
        setTimeout(() => {
            path.style.transition = `stroke-dashoffset 1s ease-out ${i * 0.2}s, opacity 0.5s ease-out ${i * 0.2}s`;
            path.style.strokeDashoffset = '0';
            path.style.opacity = '1';
        }, 100);
    });

    const nodes = container.querySelectorAll('.svg-node');
    nodes.forEach((node, i) => {
        node.style.opacity = '0';
        node.style.transform = 'scale(0)';
        setTimeout(() => {
            node.style.transition = `all 0.4s cubic-bezier(0.34,1.56,0.64,1) ${0.3 + i * 0.15}s`;
            node.style.opacity = '1';
            node.style.transform = 'scale(1)';
        }, 100);
    });

    const cells = container.querySelectorAll('.svg-cell, .matrix-cell');
    cells.forEach((cell, i) => {
        cell.style.opacity = '0';
        cell.style.transform = 'scale(0.85)';
        setTimeout(() => {
            cell.style.transition = `all 0.35s ease-out ${0.2 + i * 0.06}s`;
            cell.style.opacity = '1';
            cell.style.transform = 'scale(1)';
        }, 50);
    });
}

function triggerContentAnimations(container) {
    const blocks = container.querySelectorAll('.content-block-anim, .anim-item');
    blocks.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        setTimeout(() => {
            el.style.transition = `opacity 0.5s ease-out ${0.15 + i * 0.12}s, transform 0.5s ease-out ${0.15 + i * 0.12}s`;
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 50);
    });
}

function triggerBarAnimations(container) {
    const bars = container.querySelectorAll('.gantt-bar, .progress-fill, .skill-bar');
    bars.forEach((bar, i) => {
        const targetWidth = bar.dataset.width || bar.style.width || '80%';
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.transition = `width 0.8s ease-out ${0.3 + i * 0.1}s`;
            bar.style.width = targetWidth;
        }, 100);
    });
}

function initCollapsibleNodes(container) {
    const toggles = container.querySelectorAll('[data-collapse-target]');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const targetId = toggle.dataset.collapseTarget;
            const target = document.getElementById(targetId);
            if (!target) return;
            const isOpen = target.style.maxHeight && target.style.maxHeight !== '0px';
            target.style.transition = 'max-height 0.4s ease, opacity 0.3s ease';
            if (isOpen) {
                target.style.maxHeight = '0';
                target.style.opacity = '0';
                toggle.textContent = toggle.textContent.replace('▼', '▶');
            } else {
                target.style.maxHeight = '1000px';
                target.style.opacity = '1';
                toggle.textContent = toggle.textContent.replace('▶', '▼');
            }
        });
    });
}

function initRACIHovers(container) {
    const raciCells = container.querySelectorAll('.raci-cell[data-info]');
    raciCells.forEach(cell => {
        cell.addEventListener('mouseenter', () => {
            const info = cell.dataset.info;
            let tip = document.getElementById('raci-tooltip');
            if (!tip) {
                tip = document.createElement('div');
                tip.id = 'raci-tooltip';
                tip.style.cssText = 'position:fixed;background:rgba(0,0,0,0.8);color:#fff;padding:8px 14px;border-radius:8px;font-size:13px;pointer-events:none;z-index:9999;max-width:250px;line-height:1.5;';
                document.body.appendChild(tip);
            }
            tip.textContent = info;
            tip.style.display = 'block';
        });
        cell.addEventListener('mousemove', e => {
            const tip = document.getElementById('raci-tooltip');
            if (tip) {
                tip.style.left = (e.clientX + 12) + 'px';
                tip.style.top = (e.clientY - 40) + 'px';
            }
        });
        cell.addEventListener('mouseleave', () => {
            const tip = document.getElementById('raci-tooltip');
            if (tip) tip.style.display = 'none';
        });
    });
}
