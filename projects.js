import { PORTFOLIO_CONTENT } from './data/content.js';
import { renderChip, renderFilterChips } from './components/Chip.js';
import { initButtons } from './components/Button.js';
import { initCards } from './components/Card.js';
import { openProjectDialog } from './components/Dialog.js';
import { initParallax, initScrollReveals } from './motion.js';

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function renderProjectActions(project) {
    const isExternal = /^https?:\/\//i.test(project.link);
    const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    const linkIcon = isExternal ? 'open_in_new' : 'arrow_forward';

    return `
        <div class="m3-project-actions">
            <a href="${escapeHtml(project.link)}"${targetAttrs} class="m3-btn m3-btn--tonal m3-btn--compact" data-stop-card-open>
                <span class="m3-btn__label">${escapeHtml(project.linkText || 'View Project')}</span>
                <span class="material-symbols-rounded m3-btn__icon" aria-hidden="true">${linkIcon}</span>
            </a>
            <button type="button" class="m3-btn m3-btn--text" data-open-details="${escapeHtml(project.id)}">
                <span class="m3-btn__label">Details</span>
                <span class="material-symbols-rounded m3-btn__icon m3-btn__arrow" aria-hidden="true">arrow_forward</span>
            </button>
        </div>
    `;
}

function renderProjectsGrid(activeFilter = 'All', isFilterUpdate = false) {
    const listEl = document.getElementById('projects-list');
    if (!listEl) return;

    const allItems = PORTFOLIO_CONTENT.projectsSection.items;
    const filtered = activeFilter === 'All'
        ? allItems
        : allItems.filter((p) => (p.categories || []).includes(activeFilter));

    const featured = filtered.find((p) => p.featured);
    const bentoItems = filtered.filter((p) => !p.featured);

    const featuredHtml = featured ? `
        <article class="m3-card m3-card--clickable m3-project-featured" data-project-id="${escapeHtml(featured.id)}" data-m3-reveal style="--m3-delay: 0ms;">
            <div class="m3-project-grid">
                <div class="m3-project-media">
                    <img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.title)}" loading="lazy" data-m3-parallax>
                </div>
                <div class="m3-project-body">
                    <div class="m3-project-title-row">
                        <h3 class="m3-title-large">${escapeHtml(featured.title)}</h3>
                        ${featured.badge ? `
                            <span class="m3-badge-live">
                                <span class="m3-badge-live__dot" aria-hidden="true"></span>
                                ${escapeHtml(featured.badge)}
                            </span>
                        ` : ''}
                    </div>
                    <p class="m3-body-large">${escapeHtml(featured.description)}</p>
                    <div class="m3-project-chips">
                        ${(featured.tags || []).map((t) => renderChip(t)).join('')}
                    </div>
                    ${renderProjectActions(featured)}
                </div>
            </div>
        </article>
    ` : '';

    const bentoHtml = bentoItems.length ? `
        <div class="m3-bento-grid">
            ${bentoItems.map((project, idx) => {
                const variantClass = project.variant === 'tall' ? ' m3-bento-card--tall' : '';
                const delay = (idx % 2) * 50;
                return `
                    <article class="m3-card m3-card--clickable${variantClass}" data-project-id="${escapeHtml(project.id)}" data-m3-reveal style="--m3-delay: ${delay}ms;">
                        <div class="m3-bento-card__inner">
                            <div class="m3-project-media">
                                <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy" data-m3-parallax>
                            </div>
                            <div class="m3-bento-card__body">
                                <div class="m3-project-title-row">
                                    <h3 class="m3-title-large">${escapeHtml(project.title)}</h3>
                                    ${project.badge ? `
                                        <span class="m3-badge-live">
                                            <span class="m3-badge-live__dot" aria-hidden="true"></span>
                                            ${escapeHtml(project.badge)}
                                        </span>
                                    ` : ''}
                                </div>
                                <p class="m3-body-large">${escapeHtml(project.description)}</p>
                                <div class="m3-project-chips">
                                    ${(project.tags || []).map((t) => renderChip(t)).join('')}
                                </div>
                                ${renderProjectActions(project)}
                            </div>
                        </div>
                    </article>
                `;
            }).join('')}
        </div>
    ` : '';

    listEl.innerHTML = `${featuredHtml}${bentoHtml}`;

    // Bind card clicks (opening M3 Case Study Dialog) while keeping external link clicks clean
    listEl.querySelectorAll('[data-project-id]').forEach((card) => {
        const project = allItems.find((p) => p.id === card.dataset.projectId);
        if (!project) return;

        card.addEventListener('click', (e) => {
            if (e.target.closest('[data-stop-card-open]')) return;
            openProjectDialog(project, card);
        });
    });

    initButtons(listEl);
    initCards(listEl);
    if (isFilterUpdate) {
        requestAnimationFrame(() => {
            listEl.querySelectorAll('[data-m3-reveal]').forEach((el) => el.classList.add('is-visible'));
        });
    } else {
        initScrollReveals();
    }
    initParallax();
}

export function initProjects() {
    let activeFilter = 'All';
    const filters = PORTFOLIO_CONTENT.projectsSection.filters;

    function updateFilter(next, isUpdate = false) {
        activeFilter = next;
        renderFilterChips(filters, activeFilter, (val) => updateFilter(val, true));
        renderProjectsGrid(activeFilter, isUpdate);
    }

    updateFilter(activeFilter, false);
}
