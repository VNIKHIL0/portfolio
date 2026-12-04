import { attachRipple } from '../motion.js';

/**
 * Initializes the Material 3 Top App Bar:
 * - Transparent at top, transitions to surface-container + outline-variant border on scroll
 * - Sliding active tab indicator across Services, Work, About, Skills
 */
export function initAppBar() {
    const appBar = document.getElementById('header');
    const tabsWrap = document.getElementById('nav-tabs');
    const indicator = document.getElementById('nav-indicator');
    const tabs = tabsWrap ? Array.from(tabsWrap.querySelectorAll('.m3-tab')) : [];

    tabs.forEach((tab) => attachRipple(tab));

    const tracked = tabs
        .map((tab) => ({ tab, section: document.querySelector(tab.getAttribute('href')) }))
        .filter((item) => item.section);

    function update() {
        if (appBar) {
            appBar.classList.toggle('is-scrolled', window.scrollY > 8);
        }

        if (!tabsWrap || !indicator || !tracked.length) return;
        const probeY = window.scrollY + window.innerHeight * 0.35;
        let current = null;

        for (const item of tracked) {
            const top = item.section.offsetTop;
            const bottom = top + item.section.offsetHeight;
            if (probeY >= top && probeY < bottom) {
                current = item;
                break;
            }
        }

        tabs.forEach((tab) => tab.classList.toggle('is-active', Boolean(current && current.tab === tab)));
        const activeHref = current ? current.tab.getAttribute('href') : null;
        document.querySelectorAll('.m3-drawer__item').forEach((item) => {
            item.classList.toggle('is-active', Boolean(activeHref && item.getAttribute('href') === activeHref));
        });

        if (current) {
            const wrapRect = tabsWrap.getBoundingClientRect();
            const tabRect = current.tab.getBoundingClientRect();
            if (wrapRect.width > 0 && tabRect.width > 0) {
                indicator.style.setProperty('--ind-x', `${(tabRect.left - wrapRect.left).toFixed(1)}px`);
                indicator.style.setProperty('--ind-w', `${tabRect.width.toFixed(1)}px`);
                indicator.classList.add('is-visible');
                return;
            }
        }
        indicator.classList.remove('is-visible');
    }

    let ticking = false;
    const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            update();
            ticking = false;
        });
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update, { passive: true });
}
