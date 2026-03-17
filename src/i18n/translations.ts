export interface TranslationStructure {
    nav: {
        about: string;
        skills: string;
        contact: string;
        languageLabel: string;
        services: string;
        websiteCreation: string;
        aiPrompts: string;
        themeLabel: string;
        themeLight: string;
        themeDark: string;
    };
    hero: {
        greeting: string;
        name: string;
        title: string;
        subtitle: string;
    };
    about: {
        title: string;
        intro: string;
        experience: string;
        approach: string;
        age: string;
        freshPerspective: string;
        aiAssisted: string;
        professionalApproach: string;
    };
    skills: {
        title: string;
        frontend: {
            title: string;
            skills: string[];
        };
        backend: {
            title: string;
            skills: string[];
        };
        tools: {
            title: string;
            skills: string[];
        };
    };
    services: { // New
        heroTitleStart: string;
        heroTitleHighlight: string;
        heroSubtitle: string;
        whatIDoTitle: string;
        whatIDoItems: string[];
        limitationsTitle: string;
        limitationsSubtitle: string;
        limitationsItems: string[];
    };
    aiPrompts: { // New
        heroTitleStart: string;
        heroTitleHighlight: string;
        heroSubtitle: string;
        problemTitle: string;
        problemDescription: string;
        productTitle: string;
        productDescription: string;
        pricing: string;
        ctaText: string;
    };
    contact: {
        title: string;
        subtitle: string;
        telegram: string;
        instagram: string;
        linkedin: string;
        email: string;
        responseTime: string;
        timezone: string;
    };
    footer: {
        builtWith: string;
        legalName: string;
        inn: string;
        city: string;
        documents: string;
        userAgreement: string;
        deliveryAndReturns: string;
        privacyPolicy: string;
        copyright: string;
    };
}

export const translations: { ru: TranslationStructure; en: TranslationStructure } = {
    ru: {
        nav: {
            about: "Обо мне",
            skills: "Навыки",
            contact: "Контакты",
            languageLabel: "Язык",
            services: "Услуги",
            websiteCreation: "Создание сайтов",
            aiPrompts: "AI Промпты",
            themeLabel: "Тема",
            themeLight: "Светлая",
            themeDark: "Тёмная"
        },
        hero: {
            greeting: "Привет, меня зовут",
            name: "Семён Лямичев",
            title: "Frontend & Full-stack Разработчик",
            subtitle: "Создаю современные веб-приложения, ускоряя разработку с помощью AI-инструментов",
        },
        about: {
            title: "Обо мне",
            intro: "Привет! Я Семён, frontend-разработчик. Уже 2 года создаю современные веб-приложения на React и TypeScript. Сейчас активно развиваюсь в full-stack разработке и использую AI-инструменты для ускорения процесса разработки.",
            experience: "2 года опыта",
            approach: "Эффективность + современные технологии",
            age: "20 лет",
            freshPerspective: "Свежий взгляд",
            aiAssisted: "AI-Powered Development",
            professionalApproach: "Профессиональный и открытый",
        },
        skills: {
            title: "Навыки",
            frontend: {
                title: "Frontend",
                skills: ["React", "TypeScript", "Tailwind CSS"],
            },
            backend: {
                title: "Backend",
                skills: ["Express.js", "PostgreSQL", "Serverless Functions"],
            },
            tools: {
                title: "Tools & Workflow",
                skills: ["Git / GitHub", "AI-assisted Development", "Vite"],
            },
        },
        services: { // New
            heroTitleStart: "Создание сайтов ",
            heroTitleHighlight: "на заказ",
            heroSubtitle: "Быстрые, красивые и современные сайты для вашего бизнеса. От лендингов до простых магазинов-витрин с премиальным дизайном.",
            whatIDoTitle: "Что я делаю ✨",
            whatIDoItems: [
                "Современные Landing-страницы для конверсий",
                "Корпоративные сайты и визитки",
                "Простые магазины (витрины товаров без лк)",
                "Адаптивная верстка (Mobile First)",
                "Сложные и красивые UI/UX анимации"
            ],
            limitationsTitle: "Ограничения ⚠️",
            limitationsSubtitle: "На данный момент я сфокусирован на разработке исключительно локальных (Frontend) решений без обмена данными с бэкендом:",
            limitationsItems: [
                "Без систем авторизации (личные кабинеты)",
                "Без интеграции с базами данных",
                "Без онлайн-оплаты и корзины (только витрина)",
                "Без API-интеграций сторонних сервисов"
            ]
        },
        aiPrompts: {
            heroTitleStart: "Готовые шаблоны ",
            heroTitleHighlight: "AI Промптов",
            heroSubtitle: "Ускорьте свою работу с помощью проверенных и оптимизированных промптов для нейросетей.",
            problemTitle: "Проблема ❌",
            problemDescription: "Пишешь промпт — получаешь не то. Переформулируешь — снова мимо. Половина работы уходит не на задачу, а на то, чтобы объяснить AI что ты хочешь",
            productTitle: "Решение ✅",
            productDescription: "Готовые, протестированные шаблоны для быстрого старта и качественных результатов. Точные промпты, которые конкретно объясняют AI что ты хочешь получить",
            pricing: "Стоимость: 149 ₽",
            ctaText: "Получить шаблоны"
        },
        contact: {
            title: "Связаться со мной",
            subtitle: "Открыт для интересных проектов и сотрудничества",
            telegram: "Telegram",
            instagram: "Instagram",
            linkedin: "LinkedIn",
            email: "Email",
            responseTime: "Обычно отвечаю в течение 24 часов",
            timezone: "Временная зона: GMT+2 (Калининград)",
        },
        footer: {
            builtWith: "Сделано с использованием React, Tailwind CSS и AI",
            legalName: "Самозанятый Лямичев Семён Яковлевич",
            inn: "ИНН: 421719475841",
            city: "г. Калининград",
            documents: "Документы",
            userAgreement: "Пользовательское соглашение",
            deliveryAndReturns: "Доставка и возврат",
            privacyPolicy: "Политика обработки персональных данных",
            copyright: `© ${new Date().getFullYear()} Лямичев С.Я. Все права защищены.`,
        },
    },
    en: {
        nav: {
            about: "About",
            skills: "Skills",
            contact: "Contact",
            languageLabel: "Language",
            services: "Services",
            websiteCreation: "Website Creation",
            aiPrompts: "AI Prompt Templates",
            themeLabel: "Theme",
            themeLight: "Light",
            themeDark: "Dark"
        },
        hero: {
            greeting: "Hi, I am",
            name: "Semyon Lyamichev",
            title: "Frontend & Full-stack Developer",
            subtitle: "Building modern web applications using AI-powered workflows for speed and quality",
        },
        about: {
            title: "About Me",
            intro: "Hi! I'm Semyon, a frontend developer. For 2 years I've been building modern web applications with React and TypeScript. Currently expanding into full-stack development and leveraging AI-powered tools to accelerate my workflow.",
            experience: "2 years of experience",
            approach: "Efficiency + Modern Tech",
            age: "20 years old",
            freshPerspective: "Fresh Perspective",
            aiAssisted: "AI-Powered Development",
            professionalApproach: "Professional & Open",
        },
        skills: {
            title: "Skills",
            frontend: {
                title: "Frontend",
                skills: ["React", "TypeScript", "Tailwind CSS"],
            },
            backend: {
                title: "Backend",
                skills: ["Express.js", "PostgreSQL", "Serverless Functions"],
            },
            tools: {
                title: "Tools & Workflow",
                skills: ["Git / GitHub", "AI-assisted Development", "Vite"],
            },
        },
        services: { // New
            heroTitleStart: "Custom website ",
            heroTitleHighlight: "development",
            heroSubtitle: "Fast, beautiful, and modern websites for your business. From landing pages to simple storefronts with premium design.",
            whatIDoTitle: "What I do ✨",
            whatIDoItems: [
                "Modern Landing pages for conversions",
                "Corporate websites and portfolios",
                "Simple stores (product showcases without user accounts)",
                "Responsive design (Mobile First)",
                "Complex and beautiful UI/UX animations"
            ],
            limitationsTitle: "Limitations ⚠️",
            limitationsSubtitle: "At the moment, I am focused on developing exclusively local (Frontend) solutions without data exchange with a backend:",
            limitationsItems: [
                "No authorization systems (user accounts)",
                "No database integration",
                "No online payments or cart (showcase only)",
                "No third-party API integrations"
            ]
        },
        aiPrompts: {
            heroTitleStart: "Ready-to-use ",
            heroTitleHighlight: "AI Prompts",
            heroSubtitle: "Accelerate your workflow with proven and optimized prompts for neural networks.",
            problemTitle: "The Problem ❌",
            problemDescription: "You write a prompt — you get the wrong result. You rephrase — still not right. Half of the work goes not into the task, but into explaining to AI what you want.",
            productTitle: "The Solution ✅",
            productDescription: "Ready-tested templates for a quick start and high-quality results. Precise prompts that clearly explain to AI what you want to get.",
            pricing: "Price: 4.99 $",
            ctaText: "Get Templates"
        },
        contact: {
            title: "Get in Touch",
            subtitle: "Open for exciting projects and collaboration",
            telegram: "Telegram",
            instagram: "Instagram",
            linkedin: "LinkedIn",
            email: "Email",
            responseTime: "Usually respond within 24 hours",
            timezone: "Timezone: GMT+2 (Kaliningrad)",
        },
        footer: {
            builtWith: "Built with React, Tailwind CSS, and AI",
            legalName: "Self-employed Lyamichev Semyon Yakovlevich",
            inn: "TIN: 421719475841",
            city: "Kaliningrad, Russia",
            documents: "Documents",
            userAgreement: "User Agreement",
            deliveryAndReturns: "Delivery & Returns",
            privacyPolicy: "Privacy Policy",
            copyright: `© ${new Date().getFullYear()} Lyamichev S.Y. All rights reserved.`,
        },
    },
};
