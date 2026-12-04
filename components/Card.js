import { attachRipple } from '../motion.js';

/**
 * Binds Material 3 press ripple to filled cards (.m3-card).
 */
export function initCards(root = document) {
    const cards = root.querySelectorAll('.m3-card');
    cards.forEach((card) => {
        if (card.dataset.m3CardBound === '1') return;
        card.dataset.m3CardBound = '1';
        attachRipple(card);
    });
}
