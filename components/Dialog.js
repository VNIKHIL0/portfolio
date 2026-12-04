import { attachRipple } from '../motion.js';
import { renderChip } from './Chip.js';

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

let dialogEl = null;
let backdropEl = null;
let lastTrigger = null;

function ensureDialogDom() {
    if (dialogEl) return;

    backdropEl = document.createElement('div');
    backdropEl.className = 'm3-dialog-backdrop';
    backdropEl.setAttribute('aria-hidden', 'true');

    dialogEl = document.createElement('div');
    dialogEl.id = 'project-dialog';
    dialogEl.className = 'm3-dialog';
    dialogEl.setAttribute('role', 'dialog');
    dialogEl.setAttribute('aria-modal', 'true');
    dialogEl.setAttribute('aria-labelledby', 'project-dialog-title');
    dialogEl.setAttribute('aria-hidden', 'true');

    document.body.appendChild(backdropEl);
    document.body.appendChild(dialogEl);

    backdropEl.addEventListener('click', closeProjectDialog);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && dialogEl.classList.contains('is-open')) {
            closeProjectDialog();
        }
    });
}

export function closeProjectDialog() {
    if (!dialogEl) return;
    dialogEl.classList.remove('is-open');
    backdropEl.classList.remove('is-open');
    dialogEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
    }
}

export function openProjectDialog(project, triggerEl) {
    ensureDialogDom();
    lastTrigger = triggerEl || document.activeElement;

    const cs = project.caseStudy || {};
    const slides = (cs.screenshots && cs.screenshots.length)
        ? cs.screenshots
        : [{ src: project.image, caption: project.title }];
    const isExternal = /^https?:\/\//i.test(project.link);
    const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';

    dialogEl.innerHTML = `
        <div class="m3-dialog__header">
            <div class="m3-dialog__header-left">
                <button type="button" id="dialog-close-btn" class="m3-icon-btn" aria-label="Close case study">
                    <span class="material-symbols-rounded" aria-hidden="true">close</span>
                </button>
                <h2 id="project-dialog-title" class="m3-dialog__title">${escapeHtml(project.title)}</h2>
                ${project.badge ? `<span class="m3-badge-live">${escapeHtml(project.badge)}</span>` : ''}
            </div>
            <a href="${escapeHtml(project.link)}"${targetAttrs} class="m3-btn m3-btn--tonal m3-btn--compact">
                <span class="m3-btn__label">${escapeHtml(project.linkText || 'View Project')}</span>
                <span class="material-symbols-rounded m3-btn__icon" aria-hidden="true">${isExternal ? 'open_in_new' : 'arrow_forward'}</span>
            </a>
        </div>
        <div class="m3-dialog__body">
            <div class="m3-dialog__grid">
                <div class="m3-carousel">
                    <div class="m3-carousel__viewport">
                        <div id="carousel-track" class="m3-carousel__track" style="--slide-idx: 0;">
                            ${slides.map((s) => `
                                <div class="m3-carousel__slide">
                                    <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.caption || project.title)}">
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="m3-carousel__controls">
                        <span id="carousel-caption" class="m3-carousel__caption">${escapeHtml(slides[0].caption || '')}</span>
                        <div class="m3-carousel__nav">
                            ${slides.length > 1 ? `
                                <div class="m3-carousel__dots" id="carousel-dots">
                                    ${slides.map((_, idx) => `<span class="m3-carousel__dot${idx === 0 ? ' is-active' : ''}"></span>`).join('')}
                                </div>
                                <button type="button" id="carousel-prev" class="m3-icon-btn" aria-label="Previous screenshot">
                                    <span class="material-symbols-rounded" aria-hidden="true">chevron_left</span>
                                </button>
                                <button type="button" id="carousel-next" class="m3-icon-btn" aria-label="Next screenshot">
                                    <span class="material-symbols-rounded" aria-hidden="true">chevron_right</span>
                                </button>
                            ` : ''}
                        </div>
                    </div>
                </div>

                <div class="m3-case-study">
                    <div class="m3-case-block">
                        <span class="m3-case-block__label">Problem</span>
                        <p class="m3-case-block__text">${escapeHtml(cs.problem || project.description)}</p>
                    </div>
                    <div class="m3-case-block">
                        <span class="m3-case-block__label">Solution</span>
                        <p class="m3-case-block__text">${escapeHtml(cs.solution || '')}</p>
                    </div>
                    <div class="m3-case-block">
                        <span class="m3-case-block__label">Stack</span>
                        <div class="m3-case-stack">
                            ${(cs.stack || project.tags || []).map((t) => renderChip(t)).join('')}
                        </div>
                    </div>
                    <div class="m3-case-block">
                        <span class="m3-case-block__label">Outcome</span>
                        <p class="m3-case-block__text">${escapeHtml(cs.outcome || '')}</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    const closeBtn = dialogEl.querySelector('#dialog-close-btn');
    attachRipple(closeBtn);
    closeBtn.addEventListener('click', closeProjectDialog);

    dialogEl.querySelectorAll('.m3-btn, .m3-icon-btn').forEach((btn) => attachRipple(btn));

    let slideIdx = 0;
    const track = dialogEl.querySelector('#carousel-track');
    const captionEl = dialogEl.querySelector('#carousel-caption');
    const dots = Array.from(dialogEl.querySelectorAll('#carousel-dots .m3-carousel__dot'));
    const prevBtn = dialogEl.querySelector('#carousel-prev');
    const nextBtn = dialogEl.querySelector('#carousel-next');

    function setSlide(next) {
        slideIdx = (next + slides.length) % slides.length;
        track.style.setProperty('--slide-idx', String(slideIdx));
        captionEl.textContent = slides[slideIdx].caption || '';
        dots.forEach((d, idx) => d.classList.toggle('is-active', idx === slideIdx));
    }

    prevBtn?.addEventListener('click', () => setSlide(slideIdx - 1));
    nextBtn?.addEventListener('click', () => setSlide(slideIdx + 1));

    requestAnimationFrame(() => {
        backdropEl.classList.add('is-open');
        dialogEl.classList.add('is-open');
        dialogEl.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    });
}
