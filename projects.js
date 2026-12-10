import { PORTFOLIO_CONTENT } from './data/content.js';
import { renderFilterChips } from './components/Chip.js';
import { renderProjectCard, initProjectCards } from './components/ProjectCard.js';
import { openProjectDialog } from './components/Dialog.js';

function renderProjectsGrid(activeFilter = 'All', isFilterUpdate = false) {
    const listEl = document.getElementById('projects-list');
    if (!listEl) return;

    const allItems = PORTFOLIO_CONTENT.projectsSection.items;
    const filtered = activeFilter === 'All'
        ? allItems
        : allItems.filter((p) => (p.categories || []).includes(activeFilter));

    const featured = filtered.find((p) => (p.variant || (p.featured ? 'featured' : 'standard')) === 'featured');
    const bentoItems = filtered.filter((p) => p !== featured);

    const featuredHtml = featured
        ? renderProjectCard(featured, { variant: 'featured', index: 0 })
        : '';

    const hasTall = bentoItems.some((p) => p.variant === 'tall');
    const useStagger = bentoItems.length >= 2;
    const startIdx = featured ? 1 : 0;

    let col2Count = 0;
    const bentoHtml = bentoItems.length ? `
        <div class="pcard-bento${useStagger ? ' has-stagger' : ''}">
            ${bentoItems.map((project, idx) => {
                const variant = hasTall && bentoItems.length >= 3 && project.variant === 'tall' ? 'tall' : 'standard';
                let bentoSlotClass = '';
                if (hasTall && bentoItems.length >= 3 && variant !== 'tall') {
                    bentoSlotClass = col2Count === 0 ? 'pcard--col2-top' : 'pcard--col2-next';
                    col2Count += 1;
                } else if (!hasTall && bentoItems.length === 2 && idx === 1) {
                    bentoSlotClass = 'pcard--col2-top';
                }
                const tiltVariantClass = idx % 2 === 0 ? 'pcard--secondary-a' : 'pcard--secondary-b';
                return renderProjectCard(project, {
                    variant,
                    index: startIdx + idx,
                    bentoSlotClass,
                    tiltVariantClass
                });
            }).join('')}
        </div>
    ` : '';

    listEl.innerHTML = `${featuredHtml}${bentoHtml}`;

    initProjectCards(listEl, {
        immediateReveal: isFilterUpdate,
        onOpen: (projectId, triggerEl) => {
            const project = allItems.find((p) => p.id === projectId);
            if (project) openProjectDialog(project, triggerEl);
        }
    });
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
