import { PORTFOLIO_CONTENT } from './data/content.js';
import { initBackground } from './components/Background.js';
import { initAppBar } from './components/AppBar.js';
import { initNavigationDrawer } from './components/NavigationDrawer.js';
import { initButtons } from './components/Button.js';
import { initCards } from './components/Card.js';
import { renderChip } from './components/Chip.js';
import { initContactForm } from './components/TextField.js';
import { initBackToTopFab } from './components/Fab.js';
import { initSplash } from './components/Splash.js';
import { showSnackbar } from './components/Snackbar.js';
import { initProjects } from './projects.js';
import {
    initHeroReveal,
    initScrollReveals,
    initSharedAxisScroll,
    initMagneticPrimary,
    initThemeToggle,
    initAvatarMorph
} from './motion.js';

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function getSocialSvg(icon) {
    switch (icon) {
        case 'github':
            return '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>';
        case 'linkedin':
            return '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>';
        case 'instagram':
            return '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>';
        default:
            return '<span class="material-symbols-rounded" aria-hidden="true">mail</span>';
    }
}

function renderSocialButtons(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = PORTFOLIO_CONTENT.socials.map((s) => {
        const isWeb = /^https?:/i.test(s.href);
        const attrs = isWeb ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${escapeHtml(s.href)}"${attrs} aria-label="${escapeHtml(s.name)}" class="m3-icon-btn">${getSocialSvg(s.icon)}</a>`;
    }).join('');
}

function renderDynamicContent() {
    const { hero, services, about, skills } = PORTFOLIO_CONTENT;

    // Hero stats
    const statsEl = document.getElementById('hero-stats');
    if (statsEl) {
        statsEl.innerHTML = hero.stats.map((st) => `
            <div class="m3-stat-tile">
                <span class="m3-display-small">${escapeHtml(st.value)}</span>
                <span class="m3-stat-tile__label">${escapeHtml(st.label)}</span>
            </div>
        `).join('');
    }

    // Services cards
    const servicesEl = document.getElementById('services-grid');
    if (servicesEl) {
        servicesEl.innerHTML = services.items.map((item, idx) => `
            <article class="m3-card" data-m3-reveal style="--m3-delay: ${idx * 50}ms;">
                <div class="m3-card__content">
                    <span class="m3-card__icon" aria-hidden="true">
                        <span class="material-symbols-rounded">${escapeHtml(item.icon)}</span>
                    </span>
                    <h3 class="m3-title-large m3-service-card__title">${escapeHtml(item.title)}</h3>
                    <p class="m3-body-large">${escapeHtml(item.description)}</p>
                </div>
            </article>
        `).join('');
    }

    // About summary & experience timeline
    const aboutSummaryEl = document.getElementById('about-summary');
    if (aboutSummaryEl) {
        aboutSummaryEl.textContent = about.summary;
    }

    const aboutTimelineEl = document.getElementById('about-timeline');
    if (aboutTimelineEl) {
        aboutTimelineEl.innerHTML = about.experience.map((exp, idx) => `
            <article class="m3-card" data-m3-reveal style="--m3-delay: ${idx * 50}ms;">
                <div class="m3-card__content">
                    <span class="m3-label-large m3-timeline-item__period">${escapeHtml(exp.period)}</span>
                    <h3 class="m3-title-large">${escapeHtml(exp.role)}</h3>
                    <p class="m3-body-medium m3-timeline-item__place">${escapeHtml(exp.place)}</p>
                    <p class="m3-body-large">${escapeHtml(exp.detail)}</p>
                </div>
            </article>
        `).join('');
    }

    // Skills cards
    const skillsEl = document.getElementById('skills-grid');
    if (skillsEl) {
        skillsEl.innerHTML = skills.groups.map((grp, idx) => `
            <article class="m3-card" data-m3-reveal style="--m3-delay: ${idx * 50}ms;">
                <div class="m3-card__content">
                    <span class="m3-card__icon" aria-hidden="true">
                        <span class="material-symbols-rounded">${escapeHtml(grp.icon)}</span>
                    </span>
                    <h3 class="m3-title-large">${escapeHtml(grp.title)}</h3>
                    <div class="m3-skill-chips">
                        ${grp.items.map((skill) => renderChip(skill)).join('')}
                    </div>
                </div>
            </article>
        `).join('');
    }

    renderSocialButtons('contact-socials');
    renderSocialButtons('footer-socials');
}

function copyEmailToClipboard(email) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(email).catch(() => fallbackCopy(email));
    }
    return Promise.resolve(fallbackCopy(email));
}

function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand('copy');
    } finally {
        ta.remove();
    }
}

function initCopyEmailButton() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', () => {
        const email = PORTFOLIO_CONTENT.contact.email;
        copyEmailToClipboard(email).then(() => {
            showSnackbar(`Copied ${email} to clipboard`);
        });
    });
}

function bootstrap() {
    initBackground();
    renderDynamicContent();
    initProjects();
    initAppBar();
    initNavigationDrawer();
    initThemeToggle();
    initButtons();
    initCards();
    initBackToTopFab();
    initScrollReveals();
    initSharedAxisScroll();
    initMagneticPrimary();
    initAvatarMorph();
    initCopyEmailButton();
    initContactForm((msg) => showSnackbar(msg));

    initSplash(() => {
        initHeroReveal();
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
} else {
    bootstrap();
}
