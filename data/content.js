/**
 * Single Source of Truth for Portfolio Content
 * Edit hero text, stats, about/experience, services, skills, projects, and contact info here.
 */
export const PORTFOLIO_CONTENT = {
    meta: {
        name: 'Nikhil V',
        brand: 'NV',
        role: 'AI Engineer & Solutions Developer',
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
        subtext: "I'm an AI Engineer and Full-Stack Developer, crafting intelligent, high-performance web solutions that drive business growth and efficiency.",
        primaryCta: { label: 'Start a Project', href: '#contact' },
        secondaryCta: { label: 'View My Work', href: '#work' },
        portrait: {
            src: './images/myphoto.jpg',
            alt: 'Nikhil V'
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
                icon: 'model_training',
                title: 'Custom AI Models',
                description: 'Train and deploy machine learning models for tasks like recommendation engines, predictive analytics, and data classification to unlock business insights.'
            },
            {
                icon: 'devices',
                title: 'Full-Stack AI Applications',
                description: 'Build end-to-end web applications with intelligent features, from a scalable backend API to a responsive, modern frontend.'
            }
        ]
    },

    projectsSection: {
        eyebrow: 'Work',
        title: 'Projects',
        filters: ['All', 'AI', 'Mobile', 'Web'],
        items: [
            {
                id: 'diqe',
                featured: true,
                badge: 'Live',
                categories: ['Mobile', 'Web'],
                title: 'DIQE',
                description: 'Digital queue and token system for hospitals and clinics — hospital dashboard plus patient app.',
                tags: ['Flutter', 'FastAPI', 'Firebase'],
                link: 'https://diqe.in',
                linkText: 'View Live',
                image: './images/projects/diqe.svg',
                caseStudy: {
                    problem: 'Outpatient clinics and hospitals rely on paper tokens and crowded waiting areas, leaving patients blind to wait times and receptionists overwhelmed.',
                    solution: 'Built a real-time two-sided system: a FastAPI + Firebase backend synchronizing doctor counters with a Flutter patient mobile pass and clinic dashboard.',
                    stack: ['Flutter', 'FastAPI', 'Firebase', 'Cloud Firestore', 'REST APIs'],
                    outcome: 'Deployed live at diqe.in with sub-second queue updates, live token position tracking, and reduced front-desk check-in friction.',
                    screenshots: [
                        { src: './images/projects/diqe.svg', caption: 'Patient Live Token & Queue Pass' },
                        { src: './images/projects/dentb.svg', caption: 'Clinic Counter & Scheduling Flow' }
                    ]
                }
            },
            {
                id: 'qexi',
                featured: false,
                variant: 'tall',
                categories: ['AI', 'Mobile'],
                title: 'QEXI',
                description: '"Ollama for Android" — run quantized local LLMs fully on-device with zero cloud dependency.',
                tags: ['Flutter', 'Kotlin', 'Local LLMs'],
                link: '#', // TODO: Replace with GitHub link
                linkText: 'View GitHub',
                image: './images/projects/qexi.svg',
                caseStudy: {
                    problem: 'Running open-weight language models privately on mobile requires navigating native C++/JNI runtimes, model quantization, and thermal memory limits.',
                    solution: 'Engineered a Flutter UI bridged to native Kotlin inference bindings, letting users download, manage, and chat with quantized models completely offline.',
                    stack: ['Flutter', 'Kotlin', 'JNI / Native Inference', 'Quantized GGUF'],
                    outcome: 'Achieves private, zero-latency-to-cloud token streaming on mid-range and flagship Android hardware.',
                    screenshots: [
                        { src: './images/projects/qexi.svg', caption: 'On-Device Chat & Model Switcher' },
                        { src: './images/projects/finetune-studio.svg', caption: 'Model Quantization & Telemetry' }
                    ]
                }
            },
            {
                id: 'gitops-agent',
                featured: false,
                variant: 'standard',
                categories: ['AI', 'Web'],
                title: 'GitOps Agent',
                description: 'Autonomous CI/CD agent that diagnoses pipeline failures and suggests or applies fixes.',
                tags: ['Python', 'LLM APIs', 'GitHub Actions'],
                link: '#', // TODO: Replace with GitHub link
                linkText: 'View GitHub',
                image: './images/projects/gitops-agent.svg',
                caseStudy: {
                    problem: 'Broken CI builds interrupt engineering flow with repetitive log triage across dependencies, environment mismatches, and test regressions.',
                    solution: 'Created a Python agent triggered by GitHub Actions webhooks that parses failure logs, isolates root-cause diffs via structured LLM reasoning, and opens verified PR fixes.',
                    stack: ['Python', 'LLM APIs', 'GitHub Actions', 'GitHub REST/GraphQL'],
                    outcome: 'Automates failure root-cause analysis and generates actionable patch PRs directly inside existing workflows.',
                    screenshots: [
                        { src: './images/projects/gitops-agent.svg', caption: 'Failure Triage & Patch Pull Request' }
                    ]
                }
            },
            {
                id: 'dentb',
                featured: false,
                variant: 'standard',
                categories: ['Mobile', 'Web'],
                title: 'DentB',
                description: 'Dental clinic management suite paired with an edge-deployed product landing page.',
                tags: ['Flutter', 'Firebase', 'Cloudflare Workers'],
                link: 'https://dentb-landingpage.vnikhilpatil.workers.dev',
                linkText: 'View Live',
                image: './images/projects/dentb.svg',
                caseStudy: {
                    problem: 'Independent dental practices needed unified chair scheduling, treatment plans, and a fast web presence without bloated legacy software.',
                    solution: 'Shipped a Flutter clinic management app backed by Firebase alongside an edge-cached landing page hosted on Cloudflare Workers.',
                    stack: ['Flutter', 'Firebase', 'Cloudflare Workers'],
                    outcome: 'Live landing experience at Cloudflare edge paired with streamlined appointment & patient workflow management.',
                    screenshots: [
                        { src: './images/projects/dentb.svg', caption: 'Daily Chair Schedule & Booking View' }
                    ]
                }
            },
            {
                id: 'finetune-studio',
                featured: false,
                variant: 'tall',
                categories: ['AI'],
                title: 'FineTune Studio',
                description: 'Desktop workbench for configuring, monitoring, and exporting local LoRA LLM fine-tunes.',
                tags: ['Python', 'PyTorch', 'LoRA'],
                link: '#', // TODO: Replace with project link
                linkText: 'View Project',
                image: './images/projects/finetune-studio.svg',
                caseStudy: {
                    problem: 'Fine-tuning open models locally involves brittle CLI scripts, manual VRAM tuning, and scattered training logs.',
                    solution: 'Designed a visual desktop studio exposing LoRA rank, 4-bit quantization presets, dataset validation, and live loss curves in one workflow.',
                    stack: ['Python', 'PyTorch', 'PEFT / LoRA', '4-bit Quantization'],
                    outcome: 'Turns multi-step local fine-tuning experiments into a reproducible visual pipeline.',
                    screenshots: [
                        { src: './images/projects/finetune-studio.svg', caption: 'Live LoRA Training & Loss Curve' }
                    ]
                }
            }
        ]
    },

    about: {
        eyebrow: 'About',
        title: 'Engineering with Clarity & Craft',
        summary: "I'm a final-year AI & Data Science student and full-stack builder focused on taking intelligent systems from model prototype to shipped product—spanning mobile on-device LLMs, autonomous developer agents, and real-time healthcare tools.",
        experience: [
            {
                period: '2024 — Present',
                role: 'Founder & Full-Stack AI Builder',
                place: 'DIQE · QEXI · DentB',
                detail: 'Designed, built, and shipped live healthcare queueing (diqe.in), dental clinic management, and offline Android LLM tooling.'
            },
            {
                period: '2023 — 2026',
                role: 'B.Tech in AI & Data Science',
                place: 'Final Year',
                detail: 'Focused on applied machine learning, local model optimization, distributed APIs, and human-centered product engineering.'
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
                title: 'Mobile & Frontend',
                items: ['Flutter', 'Kotlin', 'JavaScript / TypeScript', 'HTML & CSS', 'Material 3 UI', 'Responsive Web']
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
