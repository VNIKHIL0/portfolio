import { attachRipple } from '../motion.js';

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

export function renderChip(label) {
    return `<span class="m3-chip">${escapeHtml(label)}</span>`;
}

export function renderFilterChips(filters, activeFilter, onSelect) {
    const container = document.getElementById('project-filters');
    if (!container) return;

    container.innerHTML = filters
        .map((filter) => {
            const isSelected = filter === activeFilter;
            return `
                <button type="button"
                    class="m3-filter-chip${isSelected ? ' is-selected' : ''}"
                    data-filter="${escapeHtml(filter)}"
                    aria-pressed="${isSelected ? 'true' : 'false'}">
                    <span class="material-symbols-rounded m3-filter-chip__check" aria-hidden="true">check</span>
                    <span>${escapeHtml(filter)}</span>
                </button>
            `;
        })
        .join('');

    container.querySelectorAll('.m3-filter-chip').forEach((btn) => {
        attachRipple(btn);
        btn.addEventListener('click', () => {
            const selected = btn.dataset.filter;
            onSelect(selected);
        });
    });
}
