/**
 * Material 3 Expressive Motion System (TypeScript Source)
 * - Spatial spring: stiffness 380, damping ratio 0.8 (position, shape, size)
 * - Effects spring: stiffness 1600, damping ratio 1 (color, opacity)
 */

export interface SpringPreset {
    readonly stiffness: number;
    readonly dampingRatio: number;
    readonly damping: number;
    readonly durationMs: number;
    readonly cssEasing: string;
}

export const SPATIAL_SPRING: SpringPreset = {
    stiffness: 380,
    dampingRatio: 0.8,
    damping: 2 * 0.8 * Math.sqrt(380), // ~31.19
    durationMs: 420,
    cssEasing: 'var(--spring-spatial)'
};

export const EFFECTS_SPRING: SpringPreset = {
    stiffness: 1600,
    dampingRatio: 1,
    damping: 2 * 1 * Math.sqrt(1600), // 80
    durationMs: 180,
    cssEasing: 'var(--spring-effects)'
};

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktopPointerQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
let touchDetected = false;

window.addEventListener('touchstart', () => {
    touchDetected = true;
}, { passive: true, once: true });

export function isReducedMotion(): boolean {
    return reducedMotionQuery.matches;
}

export function canUseDesktopHover(): boolean {
    return !isReducedMotion() && !touchDetected && desktopPointerQuery.matches;
}

/**
 * Centered/Origin Material Ripple using transform & opacity only
 */
export function attachRipple(host: HTMLElement): void {
    host.addEventListener('pointerdown', (e: PointerEvent) => {
        if (isReducedMotion()) return;
        const rect = host.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
        const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
        const radius = Math.hypot(
            Math.max(x, rect.width - x),
            Math.max(y, rect.height - y)
        );
        const diameter = Math.ceil(radius * 2);

        const ripple = document.createElement('span');
        ripple.className = 'm3-ripple';
        ripple.style.width = `${diameter}px`;
        ripple.style.height = `${diameter}px`;
        ripple.style.left = `${x - radius}px`;
        ripple.style.top = `${y - radius}px`;
        host.appendChild(ripple);

        const expand = ripple.animate(
            [
                { transform: 'scale(0)', opacity: 0.14 },
                { transform: 'scale(1)', opacity: 0.1 }
            ],
            {
                duration: 360,
                easing: 'cubic-bezier(0.2, 0, 0, 1)',
                fill: 'forwards'
            }
        );

        let cleared = false;
        const dismiss = () => {
            if (cleared) return;
            cleared = true;
            expand.finished.catch(() => {}).then(() => {
                const fade = ripple.animate(
                    [{ opacity: 0.1 }, { opacity: 0 }],
                    { duration: 180, easing: 'linear', fill: 'forwards' }
                );
                fade.finished.catch(() => {}).then(() => ripple.remove());
            });
        };

        const endEvents = ['pointerup', 'pointercancel', 'pointerleave'] as const;
        const onEnd = () => {
            endEvents.forEach((ev) => host.removeEventListener(ev, onEnd));
            dismiss();
        };
        endEvents.forEach((ev) => host.addEventListener(ev, onEnd, { passive: true }));
        setTimeout(dismiss, 450);
    });
}

/**
 * Page load hero entrance: translateY 32px -> 0 and opacity, staggered 60ms
 */
export function initHeroReveal(): void {
    const items = document.querySelectorAll<HTMLElement>('[data-m3-hero]');
    if (!items.length) return;

    if (isReducedMotion()) {
        items.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            items.forEach((el) => el.classList.add('is-visible'));
        });
    });
}

/**
 * Scroll reveals: translateY 24px -> 0 and opacity, staggered 50ms, triggered once at 20% visibility
 */
export function initScrollReveals(): void {
    const items = document.querySelectorAll<HTMLElement>('[data-m3-reveal]');
    if (!items.length) return;

    if (isReducedMotion() || !('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2 }
    );

    items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const visiblePx = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
        const ratio = rect.height > 0 ? visiblePx / rect.height : 0;
        if (ratio >= 0.2) {
            el.classList.add('is-visible');
        } else {
            observer.observe(el);
        }
    });
}

/**
 * Shared-axis / container-transform feel on anchor jump ("View My Work", "Start a Project")
 */
export function initSharedAxisScroll(): void {
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e: MouseEvent) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector<HTMLElement>(href);
            if (!target) return;

            e.preventDefault();
            target.scrollIntoView({
                behavior: isReducedMotion() ? 'auto' : 'smooth',
                block: 'start'
            });

            if (isReducedMotion()) return;
            const heading = target.querySelector<HTMLElement>('.m3-section-header, h2');
            if (heading) {
                heading.classList.remove('is-shared-target');
                void heading.offsetWidth;
                heading.classList.add('is-shared-target');
                heading.addEventListener(
                    'animationend',
                    () => heading.classList.remove('is-shared-target'),
                    { once: true }
                );
            }
        });
    });
}

/**
 * Project media parallax: max 12px translate, transform only
 */
export function initParallax(): void {
    const mediaItems = Array.from(document.querySelectorAll<HTMLElement>('[data-m3-parallax]'));
    if (!mediaItems.length || isReducedMotion()) return;

    const active = new Set<HTMLElement>();
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                const el = entry.target as HTMLElement;
                if (entry.isIntersecting) {
                    active.add(el);
                } else {
                    active.delete(el);
                }
            });
            update();
        },
        { threshold: 0, rootMargin: '40px 0px 40px 0px' }
    );

    mediaItems.forEach((el) => observer.observe(el));

    function update(): void {
        if (isReducedMotion() || !active.size) return;
        const vh = window.innerHeight || 800;
        active.forEach((el) => {
            const rect = el.getBoundingClientRect();
            const center = rect.top + rect.height / 2;
            const norm = Math.max(-1, Math.min(1, (center - vh / 2) / (vh * 0.65)));
            const offset = (-norm * 12).toFixed(2);
            el.style.setProperty('--parallax-y', `${offset}px`);
        });
    }

    let ticking = false;
    window.addEventListener(
        'scroll',
        () => {
            if (ticking || !active.size || isReducedMotion()) return;
            ticking = true;
            requestAnimationFrame(() => {
                update();
                ticking = false;
            });
        },
        { passive: true }
    );
}

/**
 * Magnetic pull on primary (filled) buttons only, max 6px, Spatial Spring physics
 */
export function initMagneticPrimary(): void {
    const primaries = Array.from(document.querySelectorAll<HTMLElement>('.m3-btn--filled'));
    if (!primaries.length) return;

    interface MagState {
        tx: number;
        ty: number;
        x: number;
        y: number;
        vx: number;
        vy: number;
    }

    const states = new Map<HTMLElement, MagState>();
    primaries.forEach((el) => states.set(el, { tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0 }));

    let rafId: number | null = null;
    let lastTime = 0;

    function tick(now: number): void {
        if (!canUseDesktopHover()) {
            states.forEach((st, el) => {
                st.tx = st.ty = st.x = st.y = st.vx = st.vy = 0;
                el.style.removeProperty('--mag-x');
                el.style.removeProperty('--mag-y');
            });
            rafId = null;
            return;
        }

        const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.033) : 0.016;
        lastTime = now;
        let moving = false;

        states.forEach((st, el) => {
            const ax = SPATIAL_SPRING.stiffness * (st.tx - st.x) - SPATIAL_SPRING.damping * st.vx;
            const ay = SPATIAL_SPRING.stiffness * (st.ty - st.y) - SPATIAL_SPRING.damping * st.vy;
            st.vx += ax * dt;
            st.vy += ay * dt;
            st.x += st.vx * dt;
            st.y += st.vy * dt;

            if (Math.abs(st.x) > 0.04 || Math.abs(st.y) > 0.04 || st.tx !== 0 || st.ty !== 0) {
                el.style.setProperty('--mag-x', `${st.x.toFixed(2)}px`);
                el.style.setProperty('--mag-y', `${st.y.toFixed(2)}px`);
                if (
                    Math.abs(st.tx - st.x) > 0.05 ||
                    Math.abs(st.ty - st.y) > 0.05 ||
                    Math.abs(st.vx) > 0.25 ||
                    Math.abs(st.vy) > 0.25
                ) {
                    moving = true;
                }
            } else {
                el.style.removeProperty('--mag-x');
                el.style.removeProperty('--mag-y');
            }
        });

        if (moving) {
            rafId = requestAnimationFrame(tick);
        } else {
            lastTime = 0;
            rafId = null;
        }
    }

    function ensureLoop(): void {
        if (!rafId && canUseDesktopHover()) {
            lastTime = 0;
            rafId = requestAnimationFrame(tick);
        }
    }

    const RADIUS = 56;
    const MAX_PULL = 6;

    window.addEventListener(
        'pointermove',
        (e: PointerEvent) => {
            if (e.pointerType !== 'mouse' || !canUseDesktopHover()) return;
            states.forEach((st, el) => {
                const rect = el.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const cx = Math.max(rect.left, Math.min(e.clientX, rect.right));
                const cy = Math.max(rect.top, Math.min(e.clientY, rect.bottom));
                const dist = Math.hypot(e.clientX - cx, e.clientY - cy);

                if (dist <= RADIUS) {
                    const midX = rect.left + rect.width / 2;
                    const midY = rect.top + rect.height / 2;
                    const strength = 1 - dist / RADIUS;
                    const nx = (e.clientX - midX) / Math.max(1, rect.width / 2 + RADIUS);
                    const ny = (e.clientY - midY) / Math.max(1, rect.height / 2 + RADIUS);
                    st.tx = Math.max(-MAX_PULL, Math.min(MAX_PULL, nx * MAX_PULL * (0.7 + strength * 0.5)));
                    st.ty = Math.max(-MAX_PULL, Math.min(MAX_PULL, ny * MAX_PULL * (0.7 + strength * 0.5)));
                } else {
                    st.tx = 0;
                    st.ty = 0;
                }
            });
            ensureLoop();
        },
        { passive: true }
    );

    document.addEventListener('pointerleave', () => {
        states.forEach((st) => {
            st.tx = 0;
            st.ty = 0;
        });
        ensureLoop();
    });
}

/**
 * Theme toggle with circular reveal transition from button center.
 * Defaults to system preference, persists explicit choice in localStorage.
 */
export function initThemeToggle(): void {
    const STORAGE_KEY = 'nv-theme';
    const toggleButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]'));
    if (!toggleButtons.length) return;

    const systemLightQuery = window.matchMedia('(prefers-color-scheme: light)');

    function getCurrentTheme(): 'light' | 'dark' {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === 'light' || stored === 'dark') return stored;
        return systemLightQuery.matches ? 'light' : 'dark';
    }

    function applyTheme(theme: 'light' | 'dark'): void {
        if (theme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        toggleButtons.forEach((btn) => {
            const icon = btn.querySelector('.material-symbols-rounded');
            if (icon) icon.textContent = theme === 'light' ? 'dark_mode' : 'light_mode';
            btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
            btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
        });
    }

    applyTheme(getCurrentTheme());

    systemLightQuery.addEventListener('change', (e) => {
        if (!localStorage.getItem(STORAGE_KEY)) {
            applyTheme(e.matches ? 'light' : 'dark');
        }
    });

    toggleButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const nextTheme: 'light' | 'dark' = getCurrentTheme() === 'light' ? 'dark' : 'light';
            localStorage.setItem(STORAGE_KEY, nextTheme);

            const rect = btn.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const endRadius = Math.hypot(
                Math.max(cx, window.innerWidth - cx),
                Math.max(cy, window.innerHeight - cy)
            );

            const docAny = document as unknown as {
                startViewTransition?: (cb: () => void) => { ready: Promise<void> };
            };

            if (!isReducedMotion() && typeof docAny.startViewTransition === 'function') {
                const transition = docAny.startViewTransition(() => applyTheme(nextTheme));
                transition.ready.then(() => {
                    document.documentElement.animate(
                        {
                            clipPath: [
                                `circle(0px at ${cx}px ${cy}px)`,
                                `circle(${endRadius}px at ${cx}px ${cy}px)`
                            ]
                        },
                        {
                            duration: 440,
                            easing: 'cubic-bezier(0.2, 0, 0, 1)',
                            pseudoElement: '::view-transition-new(root)'
                        }
                    );
                }).catch(() => {});
            } else {
                applyTheme(nextTheme);
            }
        });
    });
}

/**
 * Google Pixel / Material 3 Expressive continuous avatar shape morph + rotation on hover.
 * Smooth C1 Catmull-Rom -> Cubic Bezier SVG path driven by Spatial Spring (stiffness 380, dampingRatio 0.8).
 * Keeps the portrait upright while rotating and morphing through Pixel shapes.
 */
export function initAvatarMorph(): void {
    const container = document.getElementById('avatar-morph');
    const clipPathEl = document.getElementById('m3-avatar-clip-path');
    const strokePathEl = document.getElementById('m3-avatar-stroke-path');
    if (!container || !clipPathEl || !strokePathEl) return;

    const N = 48;
    const TWO_PI = Math.PI * 2;
    const REST_RADIUS = 0.49;

    const shapeFns: Array<(theta: number) => number> = [
        () => REST_RADIUS,
        // 1: 9-lobe Material 3 Expressive Cookie
        (t) => 0.442 + 0.044 * Math.cos(9 * t) + 0.005 * Math.cos(18 * t),
        // 2: 4-leaf Clover
        (t) => 0.422 + 0.062 * Math.cos(4 * t) + 0.012 * Math.cos(8 * t),
        // 3: Soft Squircle / Cushion
        (t) => 0.415 / Math.pow(Math.pow(Math.abs(Math.cos(t)), 3.6) + Math.pow(Math.abs(Math.sin(t)), 3.6), 1 / 3.6),
        // 4: 7-petal Sunny / Bloom
        (t) => 0.436 + 0.052 * Math.cos(7 * t) + 0.007 * Math.cos(14 * t),
        // 5: 6-scallop Flower
        (t) => 0.440 + 0.048 * Math.cos(6 * t) + 0.007 * Math.cos(12 * t)
    ];

    const profiles = shapeFns.map((fn) => {
        const arr = new Float64Array(N);
        for (let i = 0; i < N; i++) {
            arr[i] = fn((i / N) * TWO_PI);
        }
        return arr;
    });

    const curR = new Float64Array(profiles[1]);
    const velR = new Float64Array(N);
    let targetShapeIdx = 1;
    let isInView = true;
    let rotation = 0;
    let cycleElapsed = 0;
    let rafId: number | null = null;
    let lastTime = 0;

    function buildSmoothBezierPaths(radii: Float64Array, angleOffset: number): { unit: string; view100: string } {
        const ptsX = new Float64Array(N);
        const ptsY = new Float64Array(N);
        for (let i = 0; i < N; i++) {
            const a = (i / N) * TWO_PI + angleOffset;
            ptsX[i] = 0.5 + radii[i] * Math.cos(a);
            ptsY[i] = 0.5 + radii[i] * Math.sin(a);
        }

        let dUnit = `M ${ptsX[0].toFixed(4)} ${ptsY[0].toFixed(4)}`;
        let d100 = `M ${(ptsX[0] * 100).toFixed(2)} ${(ptsY[0] * 100).toFixed(2)}`;

        for (let i = 0; i < N; i++) {
            const i0 = (i - 1 + N) % N;
            const i1 = i;
            const i2 = (i + 1) % N;
            const i3 = (i + 2) % N;

            const cp1x = ptsX[i1] + (ptsX[i2] - ptsX[i0]) / 6;
            const cp1y = ptsY[i1] + (ptsY[i2] - ptsY[i0]) / 6;
            const cp2x = ptsX[i2] - (ptsX[i3] - ptsX[i1]) / 6;
            const cp2y = ptsY[i2] - (ptsY[i3] - ptsY[i1]) / 6;
            const ex = ptsX[i2];
            const ey = ptsY[i2];

            dUnit += ` C ${cp1x.toFixed(4)} ${cp1y.toFixed(4)}, ${cp2x.toFixed(4)} ${cp2y.toFixed(4)}, ${ex.toFixed(4)} ${ey.toFixed(4)}`;
            d100 += ` C ${(cp1x * 100).toFixed(2)} ${(cp1y * 100).toFixed(2)}, ${(cp2x * 100).toFixed(2)} ${(cp2y * 100).toFixed(2)}, ${(ex * 100).toFixed(2)} ${(ey * 100).toFixed(2)}`;
        }

        return { unit: dUnit + ' Z', view100: d100 + ' Z' };
    }

    function applyPaths(angleOffset: number): void {
        const { unit, view100 } = buildSmoothBezierPaths(curR, angleOffset);
        clipPathEl.setAttribute('d', unit);
        strokePathEl.setAttribute('d', view100);
    }

    function step(now: number): void {
        if (isReducedMotion()) {
            curR.set(profiles[0]);
            velR.fill(0);
            applyPaths(0);
            rafId = null;
            return;
        }

        if (!isInView) {
            lastTime = 0;
            rafId = null;
            return;
        }

        const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.033) : 0.016;
        lastTime = now;

        rotation = (rotation + 0.52 * dt) % TWO_PI;
        cycleElapsed += dt;
        if (cycleElapsed >= 1.35) {
            cycleElapsed = 0;
            targetShapeIdx = (targetShapeIdx % (profiles.length - 1)) + 1;
        }

        const target = profiles[targetShapeIdx];
        for (let i = 0; i < N; i++) {
            const diff = target[i] - curR[i];
            const acc = SPATIAL_SPRING.stiffness * diff - SPATIAL_SPRING.damping * velR[i];
            velR[i] += acc * dt;
            curR[i] += velR[i] * dt;
        }

        applyPaths(rotation);
        rafId = requestAnimationFrame(step);
    }

    function startLoop(): void {
        if (!rafId && isInView && !isReducedMotion()) {
            lastTime = 0;
            rafId = requestAnimationFrame(step);
        }
    }

    if (isReducedMotion()) {
        curR.set(profiles[0]);
        applyPaths(0);
        return;
    }

    applyPaths(0);

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                isInView = entry.isIntersecting;
                if (isInView) startLoop();
            });
        }, { threshold: 0.05 });
        observer.observe(container);
    }

    startLoop();
}
