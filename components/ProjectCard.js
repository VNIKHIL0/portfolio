import { attachRipple, isReducedMotion } from '../motion.js';

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

/* ==========================================================================
   Dynamic M3 Tonal Palette Generator from Seed Hex (WCAG AA enforced)
   ========================================================================== */
function hexToRgb(hex) {
    const clean = hex.replace('#', '').trim();
    const full = clean.length === 3
        ? clean.split('').map((c) => c + c).join('')
        : clean;
    const num = parseInt(full, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h = 0;
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    return [h * 60, s, l];
}

function hslToRgb(h, s, l) {
    const hn = ((h % 360) + 360) % 360 / 360;
    const hue2rgb = (p, q, t) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
    };
    if (s === 0) {
        const v = Math.round(l * 255);
        return [v, v, v];
    }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    return [
        Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
        Math.round(hue2rgb(p, q, hn) * 255),
        Math.round(hue2rgb(p, q, hn - 1 / 3) * 255)
    ];
}

function rgbToHex([r, g, b]) {
    return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
}

function relLum([r, g, b]) {
    const ch = (v) => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

function contrastRatio(c1, c2) {
    const l1 = relLum(c1);
    const l2 = relLum(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function generateTonalPalette(seedHex = '#00897B') {
    const [h, s] = rgbToHsl(...hexToRgb(seedHex));

    // Dark scheme (container tone ~22, media tone ~15)
    const dContainer = hslToRgb(h, Math.min(s, 0.36), 0.17);
    const dMedia = hslToRgb(h, Math.min(s, 0.38), 0.12);
    const dOn = hslToRgb(h, 0.32, 0.91);
    const dMuted = hslToRgb(h, 0.22, 0.79);
    const dAccent = hslToRgb(h, Math.min(Math.max(s, 0.65), 0.82), 0.72);
    const dOnAccent = hslToRgb(h, 0.55, 0.13);

    // Light scheme (container tone 90, media tone ~82)
    const lContainer = hslToRgb(h, Math.min(Math.max(s, 0.45), 0.58), 0.89);
    const lMedia = hslToRgb(h, Math.min(Math.max(s, 0.48), 0.62), 0.82);
    const lOn = hslToRgb(h, 0.62, 0.14);
    const lMuted = hslToRgb(h, 0.42, 0.27);
    const white = [255, 255, 255];

    // Enforce >= 5.0:1 contrast on filled pill CTA in light mode
    let lAccL = 0.34;
    let lAccent = hslToRgb(h, Math.min(Math.max(s, 0.70), 0.85), lAccL);
    while (contrastRatio(lAccent, white) < 5.0 && lAccL > 0.14) {
        lAccL -= 0.02;
        lAccent = hslToRgb(h, Math.min(Math.max(s, 0.70), 0.85), lAccL);
    }

    return {
        dContainer: rgbToHex(dContainer),
        dMedia: rgbToHex(dMedia),
        dOn: rgbToHex(dOn),
        dMuted: rgbToHex(dMuted),
        dAccent: rgbToHex(dAccent),
        dOnAccent: rgbToHex(dOnAccent),
        lContainer: rgbToHex(lContainer),
        lMedia: rgbToHex(lMedia),
        lOn: rgbToHex(lOn),
        lMuted: rgbToHex(lMuted),
        lAccent: rgbToHex(lAccent),
        lOnAccent: '#FFFFFF'
    };
}

/* ==========================================================================
   Flat Background Shapes (cookie | blob | circle)
   ========================================================================== */
function buildShapeSvg(shape = 'cookie') {
    if (shape === 'circle') {
        return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/></svg>';
    }
    if (shape === 'blob') {
        return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M 18 28 C 28 8, 62 4, 78 20 C 94 36, 92 70, 74 84 C 56 98, 24 92, 12 72 C 0 52, 8 44, 18 28 Z"/></svg>';
    }
    // Smooth 8-lobe cookie
    const N = 32;
    const pts = [];
    for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        const r = 41 + 5.5 * Math.cos(8 * a);
        pts.push([50 + r * Math.cos(a), 50 + r * Math.sin(a)]);
    }
    let d = `M ${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
    for (let i = 0; i < N; i++) {
        const p0 = pts[(i - 1 + N) % N];
        const p1 = pts[i];
        const p2 = pts[(i + 1) % N];
        const p3 = pts[(i + 2) % N];
        const c1x = p1[0] + (p2[0] - p0[0]) / 6;
        const c1y = p1[1] + (p2[1] - p0[1]) / 6;
        const c2x = p2[0] - (p3[0] - p1[0]) / 6;
        const c2y = p2[1] - (p3[1] - p1[1]) / 6;
        d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
    }
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${d} Z"/></svg>`;
}

/* ==========================================================================
   Transparent Pixel Phone Frame Mockups (per project UI)
   ========================================================================== */
function buildPhoneScreenContent(project, pal) {
    const id = project.id;
    const accent = pal.dAccent;
    const onAcc = pal.dOnAccent;

    if (id === 'diqe') {
        return `
            <text x="38" y="68" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="13" font-weight="600">DIQE Queue</text>
            <rect x="144" y="56" width="38" height="16" rx="8" fill="${accent}" opacity="0.22"/>
            <text x="153" y="67" fill="${accent}" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="9" font-weight="600">Live</text>
            <rect x="34" y="84" width="152" height="96" rx="18" fill="#1A211F"/>
            <text x="48" y="106" fill="#BEC9C5" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="9.5">Current Token</text>
            <text x="48" y="140" fill="${accent}" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="30" font-weight="600">A-42</text>
            <text x="48" y="160" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="10.5">Cardiology · 2 ahead</text>
            <rect x="48" y="169" width="124" height="4" rx="2" fill="#2F3634"/>
            <rect x="48" y="169" width="88" height="4" rx="2" fill="${accent}"/>
            <rect x="34" y="190" width="152" height="46" rx="14" fill="#242B2A"/>
            <text x="48" y="210" fill="#BEC9C5" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="9.5">Estimated wait</text>
            <text x="48" y="226" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="12" font-weight="500">6 minutes</text>
            <rect x="34" y="246" width="152" height="34" rx="12" fill="#1A211F"/>
            <circle cx="49" cy="263" r="4.5" fill="${accent}"/>
            <text x="61" y="267" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="10.5">A-40 · Now serving</text>
        `;
    }

    if (id === 'qexi') {
        return `
            <text x="38" y="68" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="13" font-weight="600">QEXI</text>
            <rect x="112" y="55" width="70" height="18" rx="9" fill="#242B2A"/>
            <circle cx="123" cy="64" r="3" fill="${accent}"/>
            <text x="131" y="67" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="9">On-device</text>
            <rect x="64" y="88" width="122" height="40" rx="16" fill="#242B2A"/>
            <text x="76" y="106" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="10">Summarize notes</text>
            <text x="76" y="120" fill="#BEC9C5" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="9.5">without internet.</text>
            <rect x="34" y="138" width="152" height="96" rx="18" fill="#1A211F"/>
            <rect x="46" y="150" width="72" height="16" rx="8" fill="${accent}" opacity="0.2"/>
            <text x="54" y="161" fill="${accent}" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="8.5" font-weight="600">Qwen 2.5 · 3B</text>
            <rect x="46" y="176" width="124" height="7" rx="3.5" fill="#DDE4E1" opacity="0.8"/>
            <rect x="46" y="189" width="108" height="7" rx="3.5" fill="#BEC9C5" opacity="0.5"/>
            <rect x="46" y="202" width="116" height="7" rx="3.5" fill="#BEC9C5" opacity="0.5"/>
            <text x="46" y="224" fill="${accent}" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="9" font-weight="500">Offline inference active</text>
            <rect x="34" y="246" width="152" height="32" rx="16" fill="#242B2A"/>
            <text x="48" y="265" fill="#899390" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="10">Ask locally...</text>
            <circle cx="170" cy="262" r="10" fill="${accent}"/>
        `;
    }

    if (id === 'gitops-agent') {
        return `
            <text x="38" y="68" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="12.5" font-weight="600">GitOps Agent</text>
            <rect x="34" y="84" width="152" height="62" rx="16" fill="#1A211F"/>
            <text x="48" y="104" fill="#BEC9C5" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="9.5">Workflow · Main</text>
            <text x="48" y="123" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="11.5" font-weight="500">CI failure diagnosed</text>
            <rect x="48" y="133" width="124" height="4" rx="2" fill="${accent}"/>
            <rect x="34" y="156" width="152" height="92" rx="18" fill="#242B2A"/>
            <rect x="46" y="168" width="84" height="16" rx="8" fill="${accent}" opacity="0.22"/>
            <text x="55" y="179" fill="${accent}" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="8.5" font-weight="600">Patch prepared</text>
            <rect x="46" y="194" width="124" height="7" rx="3.5" fill="#DDE4E1" opacity="0.8"/>
            <rect x="46" y="207" width="96" height="7" rx="3.5" fill="#BEC9C5" opacity="0.5"/>
            <rect x="46" y="222" width="128" height="18" rx="9" fill="${accent}"/>
            <text x="80" y="234" fill="${onAcc}" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="9" font-weight="600">Open Pull Request</text>
        `;
    }

    // DentB
    return `
        <text x="38" y="68" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="13" font-weight="600">DentB Clinic</text>
        <rect x="34" y="84" width="152" height="68" rx="18" fill="#1A211F"/>
        <text x="48" y="105" fill="#BEC9C5" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="9.5">Today's Chairs</text>
        <text x="48" y="133" fill="${accent}" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="22" font-weight="600">Schedule</text>
        <rect x="34" y="162" width="152" height="46" rx="14" fill="#242B2A"/>
        <rect x="46" y="175" width="4" height="20" rx="2" fill="${accent}"/>
        <text x="58" y="183" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="10.5" font-weight="500">Aligner Review</text>
        <text x="58" y="197" fill="#BEC9C5" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="9">10:30 AM · Chair 01</text>
        <rect x="34" y="216" width="152" height="46" rx="14" fill="#1A211F"/>
        <rect x="46" y="229" width="4" height="20" rx="2" fill="#DDE4E1" opacity="0.5"/>
        <text x="58" y="237" fill="#DDE4E1" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="10.5" font-weight="500">Patient Follow-up</text>
        <text x="58" y="251" fill="#BEC9C5" font-family="Google Sans Flex, Roboto, system-ui, sans-serif" font-size="9">11:15 AM · Chair 02</text>
    `;
}

function buildPhoneMockupSvg(project, pal) {
    const clipId = `pcard-screen-${escapeHtml(project.id)}`;
    return `
        <svg class="pcard__phone-svg" viewBox="0 0 220 340" aria-hidden="true">
            <defs>
                <clipPath id="${clipId}">
                    <rect x="20" y="20" width="180" height="310" rx="28"/>
                </clipPath>
            </defs>
            <!-- Pixel Phone Outer Bezel -->
            <rect x="10" y="10" width="200" height="330" rx="38" fill="#111615" stroke="#3F4947" stroke-width="1.5"/>
            <rect x="210" y="88" width="2.5" height="30" rx="1.25" fill="#3F4947"/>
            <rect x="210" y="128" width="2.5" height="46" rx="1.25" fill="#3F4947"/>
            <g clip-path="url(#${clipId})">
                <rect x="20" y="20" width="180" height="310" fill="#0E1513"/>
                <circle cx="110" cy="34" r="4" fill="#1A211F"/>
                ${buildPhoneScreenContent(project, pal)}
            </g>
        </svg>
    `;
}

/* ==========================================================================
   ProjectCard Component Renderer
   variant: 'featured' | 'standard' | 'tall'
   ========================================================================== */
export function renderProjectCard(project, options = {}) {
    const {
        variant = project.variant || (project.featured ? 'featured' : 'standard'),
        index = 0,
        bentoSlotClass = '',
        tiltVariantClass = ''
    } = options;

    const pal = generateTonalPalette(project.palette);
    const styleVars = [
        `--pc-d-container: ${pal.dContainer}`,
        `--pc-d-media: ${pal.dMedia}`,
        `--pc-d-on: ${pal.dOn}`,
        `--pc-d-muted: ${pal.dMuted}`,
        `--pc-d-accent: ${pal.dAccent}`,
        `--pc-d-on-accent: ${pal.dOnAccent}`,
        `--pc-l-container: ${pal.lContainer}`,
        `--pc-l-media: ${pal.lMedia}`,
        `--pc-l-on: ${pal.lOn}`,
        `--pc-l-muted: ${pal.lMuted}`,
        `--pc-l-accent: ${pal.lAccent}`,
        `--pc-l-on-accent: ${pal.lOnAccent}`,
        `--pcard-delay: ${index * 70}ms`
    ].join('; ');

    const isExternal = /^https?:\/\//i.test(project.link);
    const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    const linkIcon = isExternal ? 'open_in_new' : 'arrow_forward';
    const statusText = project.status || project.badge || 'Shipped';
    const isLive = statusText.toLowerCase() === 'live';

    const variantClass = `pcard--${variant}`;
    const fullMediaClass = project.useFullBleedImage ? 'pcard--full-media' : '';
    const classes = ['pcard', variantClass, fullMediaClass, bentoSlotClass, tiltVariantClass].filter(Boolean).join(' ');

    const highlightsHtml = (project.highlights || [])
        .map((item, idx) => `${idx > 0 ? '<span class="pcard__dot" aria-hidden="true">·</span>' : ''}<span>${escapeHtml(item)}</span>`)
        .join('');

    let mediaHtml = '';
    if (project.useFullBleedImage) {
        mediaHtml = `
            <div class="pcard__full-parallax" data-pcard-parallax>
                <img class="pcard__full-img" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" loading="lazy">
            </div>
        `;
    } else if (project.useCustomImage) {
        mediaHtml = `
            <div class="pcard__showcase-wrap" data-pcard-parallax>
                <div class="pcard__phone-lift">
                    <img class="pcard__showcase-img" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" loading="lazy">
                </div>
            </div>
        `;
    } else {
        mediaHtml = `
            <div class="pcard__phone-parallax" data-pcard-parallax>
                <div class="pcard__phone-lift">
                    ${buildPhoneMockupSvg(project, pal)}
                </div>
            </div>
        `;
    }

    return `
        <article class="${classes}"
            role="button"
            tabindex="0"
            aria-label="Open case study for ${escapeHtml(project.title)}"
            data-project-id="${escapeHtml(project.id)}"
            data-pcard-reveal
            style="${styleVars}">
            <div class="pcard__media">
                <div class="pcard__shape">
                    ${buildShapeSvg(project.shape || 'cookie')}
                </div>
                ${mediaHtml}
            </div>

            <div class="pcard__body">
                <div class="pcard__top">
                    <div class="pcard__cat-group">
                        <span class="pcard__icon-badge" aria-hidden="true">
                            ${project.icon
                                ? `<span class="material-symbols-rounded" style="font-size:18px;">${escapeHtml(project.icon)}</span>`
                                : escapeHtml((project.title || 'P')[0])
                            }
                        </span>
                        <span class="pcard__category">${escapeHtml(project.category || 'Project')}</span>
                    </div>
                    <span class="pcard__status">
                        ${isLive ? '<span class="pcard__status-dot" aria-hidden="true"></span>' : ''}
                        <span>${escapeHtml(statusText)}</span>
                    </span>
                </div>

                <h3 class="pcard__title">${escapeHtml(project.title)}</h3>
                <p class="pcard__desc">${escapeHtml(project.description)}</p>

                <div class="pcard__chips">
                    ${(project.tags || []).map((t) => `<span class="pcard__chip">${escapeHtml(t)}</span>`).join('')}
                </div>

                <div class="pcard__actions">
                    <a href="${escapeHtml(project.link)}"${targetAttrs} class="pcard__cta" data-stop-card-open>
                        <span>${escapeHtml(project.linkText || 'View Project')}</span>
                        <span class="material-symbols-rounded" style="font-size:18px;" aria-hidden="true">${linkIcon}</span>
                    </a>
                    <button type="button" class="pcard__details-btn" data-open-details="${escapeHtml(project.id)}" aria-label="View details for ${escapeHtml(project.title)}">
                        <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>
                    </button>
                </div>

                ${highlightsHtml ? `<div class="pcard__highlights">${highlightsHtml}</div>` : ''}
            </div>
        </article>
    `;
}

/**
 * Binds ripple, press morph, keyboard Enter/Space open, scroll reveal (32px, 70ms stagger),
 * and phone mockup scroll parallax (max 10px) for rendered ProjectCards.
 */
export function initProjectCards(root, { onOpen, immediateReveal = false } = {}) {
    const cards = Array.from(root.querySelectorAll('.pcard'));
    if (!cards.length) return;

    cards.forEach((card) => {
        attachRipple(card);
        card.querySelectorAll('.pcard__cta, .pcard__details-btn').forEach((btn) => attachRipple(btn));

        card.addEventListener('pointerdown', (e) => {
            if (isReducedMotion() || e.target.closest('[data-stop-card-open]')) return;
            card.classList.add('is-pressed');
        });
        const release = () => card.classList.remove('is-pressed');
        card.addEventListener('pointerup', release, { passive: true });
        card.addEventListener('pointercancel', release, { passive: true });
        card.addEventListener('pointerleave', release, { passive: true });

        card.addEventListener('click', (e) => {
            if (e.target.closest('[data-stop-card-open]')) return;
            onOpen?.(card.dataset.projectId, card);
        });

        card.addEventListener('keydown', (e) => {
            if (e.target !== card) return;
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpen?.(card.dataset.projectId, card);
            }
        });
    });

    // Entrance reveal (32px rise, fade in, 70ms stagger, spring)
    const revealCards = (list) => {
        list.forEach((card) => {
            card.classList.add('is-visible');
            setTimeout(() => card.classList.add('is-settled'), 520);
        });
    };

    if (immediateReveal || isReducedMotion() || !('IntersectionObserver' in window)) {
        requestAnimationFrame(() => revealCards(cards));
    } else {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    revealCards([entry.target]);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        cards.forEach((card) => {
            const r = card.getBoundingClientRect();
            if (r.top < window.innerHeight * 0.9) {
                revealCards([card]);
            } else {
                obs.observe(card);
            }
        });
    }

    // Media parallax (max 10px translate, transform only)
    const parallaxEls = Array.from(root.querySelectorAll('[data-pcard-parallax]'));
    if (!parallaxEls.length || isReducedMotion()) return;

    const active = new Set();
    const pObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) active.add(entry.target);
            else active.delete(entry.target);
        });
        updateParallax();
    }, { threshold: 0, rootMargin: '40px 0px 40px 0px' });

    parallaxEls.forEach((el) => pObs.observe(el));

    function updateParallax() {
        if (isReducedMotion() || !active.size) return;
        const vh = window.innerHeight || 800;
        active.forEach((el) => {
            const rect = el.getBoundingClientRect();
            const center = rect.top + rect.height / 2;
            const norm = Math.max(-1, Math.min(1, (center - vh / 2) / (vh * 0.65)));
            const offset = (-norm * 10).toFixed(2);
            el.style.setProperty('--pcard-px-y', `${offset}px`);
        });
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking || !active.size || isReducedMotion()) return;
        ticking = true;
        requestAnimationFrame(() => {
            updateParallax();
            ticking = false;
        });
    }, { passive: true });
}
