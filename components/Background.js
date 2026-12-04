import { canUseDesktopHover, isReducedMotion } from '../motion.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function buildScallopedCookiePath() {
    const N = 36;
    const pts = [];
    for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        const r = 42.5 + 5.2 * Math.cos(9 * a);
        pts.push([r * Math.cos(a), r * Math.sin(a)]);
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
    return `${d} Z`;
}

/**
 * Editable 3-Shape PixelOS Wallpaper Config
 * - Shapes stay anchored to outer viewport edges/corners so body copy sits on clean --surface.
 * - Includes one slow-rotating morphing "cookie" shape.
 */
export const BACKGROUND_SHAPES = [
    {
        id: 'cookie-morph',
        svgPath: buildScallopedCookiePath(),
        token: 'var(--primary-container)',
        opacity: 0.48,
        lightToken: 'primary-container',
        x: 1380,
        y: 120,
        size: 680,
        rotate: 0,
        slowRotate: true,
        mobileOffset: { x: -380, y: 10 },
        floatDur: '18s',
        floatX: '-8px',
        floatY: '8px',
        floatRot: '3deg',
        scrollRate: 52,
        pointerFactor: 9,
        section: {
            hero:     { x: 1330, y: 130, size: 700, rotate: 0,   token: 'var(--primary-container)', opacity: 0.48 },
            services: { x: 1360, y: 740, size: 680, rotate: 24,  token: 'var(--primary-container)', opacity: 0.36 },
            work:     { x: 30,   y: 130, size: 690, rotate: 48,  token: 'var(--primary-container)', opacity: 0.34 },
            about:    { x: 1370, y: 150, size: 700, rotate: 72,  token: 'var(--primary-container)', opacity: 0.38 },
            skills:   { x: 20,   y: 750, size: 670, rotate: 96,  token: 'var(--primary-container)', opacity: 0.36 },
            contact:  { x: 1340, y: 730, size: 720, rotate: 120, token: 'var(--primary-container)', opacity: 0.42 }
        }
    },
    {
        id: 'blob-secondary',
        svgPath: 'M -46 -12 C -48 -38, -22 -49, 8 -46 C 36 -43, 49 -24, 46 6 C 43 32, 22 48, -6 46 C -34 44, -44 16, -46 -12 Z',
        token: 'var(--secondary-container)',
        opacity: 0.42,
        lightToken: 'secondary-container',
        x: 20,
        y: 40,
        size: 640,
        rotate: -14,
        slowRotate: false,
        mobileOffset: { x: 460, y: -40 },
        floatDur: '16s',
        floatX: '7px',
        floatY: '-6px',
        floatRot: '2.5deg',
        scrollRate: 42,
        pointerFactor: 7,
        section: {
            hero:     { x: 20,   y: 40,  size: 640, rotate: -14, token: 'var(--secondary-container)', opacity: 0.42 },
            services: { x: 10,   y: 790, size: 680, rotate: 12,  token: 'var(--secondary-container)', opacity: 0.36 },
            work:     { x: 1380, y: 790, size: 700, rotate: 28,  token: 'var(--secondary-container)', opacity: 0.36 },
            about:    { x: 0,    y: 140, size: 650, rotate: -8,  token: 'var(--secondary-container)', opacity: 0.36 },
            skills:   { x: 1380, y: 140, size: 660, rotate: 16,  token: 'var(--secondary-container)', opacity: 0.38 },
            contact:  { x: 20,   y: 170, size: 680, rotate: -6,  token: 'var(--secondary-container)', opacity: 0.42 }
        }
    },
    {
        id: 'accent-tertiary',
        svgPath: 'M -44 4 C -48 -24, -26 -47, 6 -48 C 36 -49, 49 -24, 47 8 C 45 38, 22 49, -8 46 C -34 43, -40 26, -44 4 Z',
        token: 'var(--tertiary-container)',
        opacity: 0.44,
        lightToken: 'tertiary-container',
        x: 1370,
        y: 810,
        size: 600,
        rotate: 18,
        slowRotate: false,
        mobileOffset: { x: -460, y: 20 },
        floatDur: '14s',
        floatX: '-6px',
        floatY: '-8px',
        floatRot: '-2deg',
        scrollRate: 58,
        pointerFactor: 8,
        section: {
            hero:     { x: 1370, y: 810, size: 600, rotate: 18,  token: 'var(--tertiary-container)', opacity: 0.44 },
            services: { x: 1380, y: 110, size: 580, rotate: -10, token: 'var(--tertiary-container)', opacity: 0.36 },
            work:     { x: 0,    y: 800, size: 590, rotate: 24,  token: 'var(--tertiary-container)', opacity: 0.34 },
            about:    { x: 1370, y: 800, size: 600, rotate: 8,   token: 'var(--tertiary-container)', opacity: 0.38 },
            skills:   { x: 1380, y: 780, size: 580, rotate: -16, token: 'var(--tertiary-container)', opacity: 0.36 },
            contact:  { x: 10,   y: 800, size: 620, rotate: 12,  token: 'var(--tertiary-container)', opacity: 0.40 }
        }
    }
];

function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
}

export function initBackground() {
    if (document.getElementById('m3-background')) return;

    const root = document.createElement('div');
    root.id = 'm3-background';
    root.className = 'm3-bg';
    root.dataset.section = 'hero';
    root.setAttribute('aria-hidden', 'true');

    const svg = createSvgEl('svg', {
        class: 'm3-bg__svg',
        viewBox: '0 0 1440 900',
        preserveAspectRatio: 'xMidYMid slice'
    });

    const nodes = BACKGROUND_SHAPES.map((cfg) => {
        const shapeGroup = createSvgEl('g', {
            class: 'm3-bg__shape',
            'data-shape-id': cfg.id,
            'data-light-token': cfg.lightToken,
            transform: `translate(${cfg.x}, ${cfg.y})`
        });

        const parallaxG = createSvgEl('g', { class: 'm3-bg__parallax' });
        const morphG = createSvgEl('g', { class: 'm3-bg__morph' });
        const mobileG = createSvgEl('g', {
            class: 'm3-bg__mobile-offset',
            style: cfg.mobileOffset
                ? `--mob-x: ${cfg.mobileOffset.x}px; --mob-y: ${cfg.mobileOffset.y}px;`
                : ''
        });
        const floatG = createSvgEl('g', {
            class: 'm3-bg__float',
            style: `--float-dur: ${cfg.floatDur}; --float-x: ${cfg.floatX}; --float-y: ${cfg.floatY}; --float-rot: ${cfg.floatRot};`
        });

        const spinG = createSvgEl('g', { class: cfg.slowRotate ? 'm3-bg__spin' : '' });
        const unitG = createSvgEl('g', { transform: `scale(${(cfg.size / 100).toFixed(4)})` });
        const pathEl = createSvgEl('path', {
            class: 'm3-bg__path',
            d: cfg.svgPath,
            style: `--shape-fill: ${cfg.token}; --shape-opacity: ${cfg.opacity};`
        });

        const heroCfg = cfg.section.hero;
        morphG.style.setProperty('--sec-x', `${heroCfg.x - cfg.x}px`);
        morphG.style.setProperty('--sec-y', `${heroCfg.y - cfg.y}px`);
        morphG.style.setProperty('--sec-scale', (heroCfg.size / cfg.size).toFixed(4));
        morphG.style.setProperty('--sec-rot', `${heroCfg.rotate}deg`);

        unitG.appendChild(pathEl);
        spinG.appendChild(unitG);
        floatG.appendChild(spinG);
        mobileG.appendChild(floatG);
        morphG.appendChild(mobileG);
        parallaxG.appendChild(morphG);
        shapeGroup.appendChild(parallaxG);
        svg.appendChild(shapeGroup);

        return { cfg, parallaxG, morphG, pathEl };
    });

    root.appendChild(svg);
    document.body.insertBefore(root, document.body.firstChild);

    const sections = [
        { name: 'hero', el: document.querySelector('.m3-hero') },
        { name: 'services', el: document.getElementById('services') },
        { name: 'work', el: document.getElementById('work') },
        { name: 'about', el: document.getElementById('about') },
        { name: 'skills', el: document.getElementById('skills') },
        { name: 'contact', el: document.getElementById('contact') }
    ].filter((s) => s.el);

    let activeSection = 'hero';

    function applySectionLayout(name) {
        if (activeSection === name) return;
        activeSection = name;
        root.dataset.section = name;

        nodes.forEach(({ cfg, morphG, pathEl }) => {
            const target = cfg.section[name] || cfg.section.hero;
            morphG.style.setProperty('--sec-x', `${(target.x - cfg.x).toFixed(1)}px`);
            morphG.style.setProperty('--sec-y', `${(target.y - cfg.y).toFixed(1)}px`);
            morphG.style.setProperty('--sec-scale', (target.size / cfg.size).toFixed(4));
            morphG.style.setProperty('--sec-rot', `${target.rotate}deg`);
            pathEl.style.setProperty('--shape-fill', target.token);
            pathEl.style.setProperty('--shape-opacity', String(target.opacity));
        });
    }

    function updateOnScroll() {
        const probeY = window.scrollY + window.innerHeight * 0.4;
        let current = 'hero';
        for (const s of sections) {
            if (probeY >= s.el.offsetTop) current = s.name;
        }
        applySectionLayout(current);

        if (isReducedMotion()) return;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));

        nodes.forEach(({ cfg, parallaxG }) => {
            const scrollY = (-progress * cfg.scrollRate).toFixed(2);
            parallaxG.style.setProperty('--scroll-y', `${scrollY}px`);
        });
    }

    let scrollTicking = false;
    window.addEventListener('scroll', () => {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
            updateOnScroll();
            scrollTicking = false;
        });
    }, { passive: true });

    let targetX = 0, targetY = 0;
    let curX = 0, curY = 0, vx = 0, vy = 0;
    let ptrRaf = null;
    let lastTime = 0;

    function tickPointer(now) {
        if (!canUseDesktopHover() || window.innerWidth < 768) {
            nodes.forEach(({ parallaxG }) => {
                parallaxG.style.setProperty('--ptr-x', '0px');
                parallaxG.style.setProperty('--ptr-y', '0px');
            });
            ptrRaf = null;
            return;
        }

        const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.033) : 0.016;
        lastTime = now;

        const stiffness = 140;
        const damping = 2 * 0.85 * Math.sqrt(stiffness);
        const ax = stiffness * (targetX - curX) - damping * vx;
        const ay = stiffness * (targetY - curY) - damping * vy;
        vx += ax * dt;
        vy += ay * dt;
        curX += vx * dt;
        curY += vy * dt;

        nodes.forEach(({ cfg, parallaxG }) => {
            parallaxG.style.setProperty('--ptr-x', `${(curX * cfg.pointerFactor).toFixed(2)}px`);
            parallaxG.style.setProperty('--ptr-y', `${(curY * cfg.pointerFactor).toFixed(2)}px`);
        });

        if (
            Math.abs(targetX - curX) > 0.002 ||
            Math.abs(targetY - curY) > 0.002 ||
            Math.abs(vx) > 0.01 ||
            Math.abs(vy) > 0.01
        ) {
            ptrRaf = requestAnimationFrame(tickPointer);
        } else {
            lastTime = 0;
            ptrRaf = null;
        }
    }

    window.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || !canUseDesktopHover() || window.innerWidth < 768) return;
        targetX = -((e.clientX / Math.max(1, window.innerWidth)) * 2 - 1);
        targetY = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
        if (!ptrRaf) {
            lastTime = 0;
            ptrRaf = requestAnimationFrame(tickPointer);
        }
    }, { passive: true });

    updateOnScroll();
}
