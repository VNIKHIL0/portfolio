import { isReducedMotion } from '../motion.js';

/**
 * Page-load splash: "NV." scales in with spring, reveals page under 800ms, skippable.
 */
export function initSplash(onComplete) {
    const splash = document.getElementById('m3-splash');
    if (!splash || isReducedMotion()) {
        splash?.remove();
        onComplete?.();
        return;
    }

    let finished = false;
    const dismiss = () => {
        if (finished) return;
        finished = true;
        splash.classList.add('is-leaving');
        onComplete?.();
        setTimeout(() => splash.remove(), 260);
    };

    const timer = setTimeout(dismiss, 520);
    splash.addEventListener('click', () => {
        clearTimeout(timer);
        dismiss();
    }, { once: true });

    const onKey = () => {
        clearTimeout(timer);
        dismiss();
    };
    document.addEventListener('keydown', onKey, { once: true });
}
