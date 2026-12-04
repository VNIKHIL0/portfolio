import { attachRipple } from '../motion.js';

/**
 * Initializes the Material 3 Modal Navigation Drawer for mobile viewports.
 */
export function initNavigationDrawer() {
    const openBtn = document.getElementById('nav-drawer-open');
    const closeBtn = document.getElementById('nav-drawer-close');
    const drawer = document.getElementById('nav-drawer');
    const scrim = document.getElementById('nav-drawer-scrim');
    if (!openBtn || !drawer || !scrim) return;

    const items = Array.from(drawer.querySelectorAll('.m3-drawer__item'));
    items.forEach((item) => attachRipple(item));

    function setOpen(open) {
        drawer.classList.toggle('is-open', open);
        scrim.classList.toggle('is-open', open);
        drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
        openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';

        if (open) {
            (closeBtn || items[0])?.focus();
        } else {
            openBtn.focus();
        }
    }

    openBtn.addEventListener('click', () => setOpen(true));
    closeBtn?.addEventListener('click', () => setOpen(false));
    scrim.addEventListener('click', () => setOpen(false));

    items.forEach((item) => {
        item.addEventListener('click', () => {
            if (drawer.classList.contains('is-open')) {
                setOpen(false);
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
            setOpen(false);
        }
    });
}
