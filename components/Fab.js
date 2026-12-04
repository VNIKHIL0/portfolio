import { attachRipple, isReducedMotion } from '../motion.js';

/**
 * Back-to-top M3 Small FAB appearing once user scrolls past Hero.
 */
export function initBackToTopFab() {
    const fab = document.getElementById('back-to-top-fab');
    const hero = document.querySelector('.m3-hero');
    if (!fab) return;

    attachRipple(fab);

    function update() {
        const threshold = hero ? hero.offsetHeight * 0.65 : 420;
        fab.classList.toggle('is-visible', window.scrollY > threshold);
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            update();
            ticking = false;
        });
    }, { passive: true });

    fab.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: isReducedMotion() ? 'auto' : 'smooth'
        });
    });

    update();
}
