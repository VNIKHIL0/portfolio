/**
 * Single Source of Truth for Portfolio Content
 * Edit hero text, stats, about/experience, services, skills, projects, and contact info here.
 */
export const PORTFOLIO_CONTENT = {
    meta: {
        name: 'Nikhil V',
        brand: 'NV',
        role: 'AI Developer, Android Developer & Software Developer',
        email: 'vnikhilpatil@gmail.com',
        footerCredit: 'Designed and built by Nikhil V',
        year: 2026
    },

    navItems: [
        { id: 'services', label: 'Services', href: '#services' },
        { id: 'work', label: 'Work', href: '#work' },
        { id: 'about', label: 'About', href: '#about' },
        { id: 'skills', label: 'Skills', href: '#skills' }
    ],

    socials: [
        { name: 'GitHub', href: 'https://github.com/VNIKHIL0', icon: 'github' },
        { name: 'LinkedIn', href: 'https://www.linkedin.com/in/nikhil-v-/', icon: 'linkedin' },
        { name: 'Instagram', href: 'https://instagram.com/nik_gud_soul', icon: 'instagram' },
        { name: 'Email', href: 'mailto:vnikhilpatil@gmail.com', icon: 'mail' }
    ],

    hero: {
        headline: 'Building Intelligent Solutions with AI.',
        subtext: "I'm Nikhil V — an AI Developer, Android Developer, and Software Developer crafting intelligent mobile, web, and on-device AI solutions.",
        primaryCta: { label: 'Start a Project', href: '#contact' },
        secondaryCta: { label: 'View My Work', href: '#work' },
        portrait: {
            src: './images/myphoto.jpg',
            alt: 'Nikhil V — AI Developer, Android Developer, and Software Developer'
        },
        stats: [
            { value: '4+', label: 'Projects shipped' },
            { value: 'diqe.in', label: 'Live product' },
            { value: 'AI & DS', label: 'Final-year degree' }
        ]
    },

    services: {
        eyebrow: 'Services',
        title: 'What I Do',
        subtitle: 'I specialize in turning complex problems into elegant, AI-driven solutions.',
        items: [
            {
                icon: 'smart_toy',
                title: 'LLM & Agent Integration',
                description: 'Develop intelligent agents and integrate LLMs to automate tasks and improve user engagement.'
            },
            {
                icon: 'smartphone',
                title: 'Android & Cross-Platform Apps',
                description: 'Build native-grade Android apps with Kotlin, Flutter, and on-device AI models that run offline and scale seamlessly.'
            },
            {
                icon: 'devices',
                title: 'Full-Stack Software Engineering',
                description: 'Design end-to-end software products from scalable FastAPI & Node.js backends to responsive modern web apps.'
            }
        ]
    },

    projectsSection: {
        eyebrow: 'Work',
        title: 'Projects',
        filters: ['All', 'AI', 'Mobile', 'Web'],
        items: [
            {
                id: 'dentb',
                variant: 'featured',
                palette: '#E6A100',
                icon: 'medical_services',
                category: 'Clinic software',
                status: 'Live',
                shape: 'cookie',
                categories: ['Mobile', 'Web'],
                title: 'DentB',
                description: 'Dental clinic management suite paired with an edge-deployed product landing page.',
                tags: ['Flutter', 'Firebase', 'Cloudflare Workers'],
                highlights: ['Flutter + Firebase', 'Cloudflare Workers', 'Edge landing'],
                link: 'https://dentb-landingpage.vnikhilpatil.workers.dev',
                linkText: 'View Live',
                image: './images/projects/dentb-showcase.png',
                useCustomImage: true,
                caseStudy: {
                    problem: 'Independent dental practices needed unified chair scheduling, treatment plans, and a fast web presence without bloated legacy software.',
                    solution: 'Shipped a Flutter clinic management app backed by Firebase alongside an edge-cached landing page hosted on Cloudflare Workers.',
                    stack: ['Flutter', 'Firebase', 'Cloudflare Workers'],
                    outcome: 'Live landing experience at Cloudflare edge paired with streamlined appointment & patient workflow management.',
                    screenshots: [
                        { src: './images/projects/dentb-hero.jpg', caption: 'DentB Overview — Real-Time Practice Pulse' },
                        { src: './images/projects/dentb-showcase.png', caption: 'DentB Clinic Dashboard & WhatsApp Patient Confirmation' }
                    ]
                }
            },
            {
                id: 'diqe',
                variant: 'standard',
                palette: '#00897B',
                icon: 'local_hospital',
                category: 'Healthcare',
                status: 'Live',
                shape: 'cookie',
                categories: ['Mobile', 'Web'],
                title: 'DIQE',
                description: 'Digital queue and token system for hospitals and clinics — hospital dashboard plus patient app.',
                tags: ['Flutter', 'FastAPI', 'Firebase'],
                highlights: ['Flutter + FastAPI', 'Realtime queue', 'diqe.in'],
                link: 'https://diqe.in',
                linkText: 'View Live',
                image: './images/projects/diqe-showcase.jpg',
                useFullBleedImage: true,
                caseStudy: {
                    problem: 'Outpatient clinics and hospitals rely on paper tokens and crowded waiting areas, leaving patients blind to wait times and receptionists overwhelmed.',
                    solution: 'Built a real-time two-sided system: a FastAPI + Firebase backend synchronizing doctor counters with a Flutter patient mobile pass and clinic dashboard.',
                    stack: ['Flutter', 'FastAPI', 'Firebase', 'Cloud Firestore', 'REST APIs'],
                    outcome: 'Deployed live at diqe.in with sub-second queue updates, live token position tracking, and reduced front-desk check-in friction.',
                    screenshots: [
                        { src: './images/projects/diqe-showcase.jpg', caption: 'DIQE — Live Clinic Queue & Token App' },
                        { src: './images/projects/diqe.svg', caption: 'Patient Live Token & Queue Pass' }
                    ]
                }
            },
            {
                id: 'qexi',
                variant: 'standard',
                palette: '#1A73E8',
                icon: 'memory',
                category: 'On-device AI',
                status: 'Open source',
                shape: 'blob',
                categories: ['AI', 'Mobile'],
                title: 'QEXI',
                description: '"Ollama for Android" — run quantized local LLMs fully on-device with zero cloud dependency.',
                tags: ['Flutter', 'Kotlin', 'Local LLMs'],
                highlights: ['Flutter + Kotlin', 'Offline-first', 'Zero cloud'],
                link: '#', // TODO: Replace with GitHub link
                linkText: 'GitHub',
                image: './images/projects/qexi-showcase.jpg',
                useFullBleedImage: true,
                caseStudy: {
                    problem: 'Running open-weight language models privately on mobile requires navigating native C++/JNI runtimes, model quantization, and thermal memory limits.',
                    solution: 'Engineered a Flutter UI bridged to native Kotlin inference bindings, letting users download, manage, and chat with quantized models completely offline.',
                    stack: ['Flutter', 'Kotlin', 'JNI / Native Inference', 'Quantized GGUF'],
                    outcome: 'Achieves private, zero-latency-to-cloud token streaming on mid-range and flagship Android hardware.',
                    screenshots: [
                        { src: './images/projects/qexi-showcase.jpg', caption: 'QEXI — Private AI on Desktop & Mobile' },
                        { src: './images/projects/qexi.svg', caption: 'On-Device Chat & Model Switcher' }
                    ]
                }
            }
        ]
    },

    about: {
        eyebrow: 'About',
        title: 'Engineering with Clarity & Craft',
        summary: "I'm Nikhil V, a final-year AI & Data Science student, Android Developer, and Software Developer focused on shipping production apps—from on-device Android LLMs (QEXI) to real-time healthcare platforms (DIQE & DentB).",
        experience: [
            {
                period: '2024 — Present',
                role: 'Founder, Android & AI Software Developer',
                place: 'DentB · DIQE · QEXI',
                detail: 'Designed, built, and shipped live healthcare queueing (diqe.in), dental clinic management (DentB), and offline Android LLM tooling (QEXI).'
            },
            {
                period: '2023 — 2026',
                role: 'B.Tech in AI & Data Science',
                place: 'Final Year',
                detail: 'Focused on applied machine learning, Android native inference, distributed APIs, and human-centered software engineering.'
            }
        ]
    },

    skills: {
        eyebrow: 'Skills',
        title: 'Technical Stack',
        subtitle: 'Tools and technologies I use to ship production AI and cross-platform software.',
        groups: [
            {
                icon: 'neurology',
                title: 'AI & Local LLMs',
                items: ['Python', 'PyTorch', 'LLM APIs', 'LoRA Fine-Tuning', 'On-Device Inference', 'RAG & Agents']
            },
            {
                icon: 'smartphone',
                title: 'Android & Frontend',
                items: ['Kotlin', 'Flutter', 'Android SDK', 'JavaScript / TypeScript', 'HTML & CSS', 'Material 3 UI']
            },
            {
                icon: 'cloud',
                title: 'Backend & Infra',
                items: ['FastAPI', 'Node.js', 'Firebase', 'PostgreSQL', 'Cloudflare Workers', 'GitHub Actions']
            }
        ]
    },

    contact: {
        eyebrow: 'Contact',
        title: "Let's Build the Future",
        subtitle: "Have an idea? I'd love to hear about it. Let's discuss how AI can transform your business and create value for your users.",
        email: 'vnikhilpatil@gmail.com'
    }
};
