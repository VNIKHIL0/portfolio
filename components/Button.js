import { attachRipple, isReducedMotion } from '../motion.js';

/**
 * Attaches Material 3 Expressive ripple and press-morph state to buttons & icon buttons.
 */
export function initButtons(root = document) {
    const controls = root.querySelectorAll('.m3-btn, .m3-icon-btn');
    controls.forEach((btn) => {
        if (btn.dataset.m3Bound === '1') return;
        btn.dataset.m3Bound = '1';

        attachRipple(btn);

        btn.addEventListener('pointerdown', (e) => {
            if (isReducedMotion()) return;
            btn.classList.add('is-pressed');
            if (e.pointerType === 'touch' && typeof navigator.vibrate === 'function') {
                navigator.vibrate(10);
            }
        });

        const clearPress = () => btn.classList.remove('is-pressed');
        btn.addEventListener('pointerup', clearPress, { passive: true });
        btn.addEventListener('pointercancel', clearPress, { passive: true });
        btn.addEventListener('pointerleave', clearPress, { passive: true });
    });
}
