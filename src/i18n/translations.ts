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
    services: {
        heroTitleStart: string;
        heroTitleHighlight: string;
        heroSubtitle: string;
    };
    pricing: {
        title: string;
        subtitle: string;
        allPricesEstimateNote: string;
        contactForDetailedQuoteNote: string;
        tiers: {
            name: string;
            priceRange: string;
            description: string;
            deliveryTime: string;
            buttonText: string;
            features: string[];
            mostPopular?: string;
            isPopular?: boolean;
        }[];
    };
    faq: {
        title: string;
        subtitle: string;
        items: {
            question: string;
            answer: string;
        }[];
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
    coursePayment: {
        heroTitleStart: string;
        heroTitleHighlight: string;
        heroSubtitle: string;
        aboutTitle: string;
        aboutDescription: string;
        priceLabel: string;
        buyButton: string;
        successTitle: string;
        successMessage: string;
        failTitle: string;
        failMessage: string;
        tryAgain: string;
        contactSupport: string;
        goToWhop: string;
        goToHome: string;
    };
    telegramPayment: {
        successTitle: string;
        successMessage: string;
        failTitle: string;
        failMessage: string;
        tryAgain: string;
        contactSupport: string;
        backToBot: string;
        goToHome: string;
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
        services: {
            heroTitleStart: "Создание сайтов ",
            heroTitleHighlight: "на заказ",
            heroSubtitle: "Быстрые, красивые и современные сайты для вашего бизнеса. От лендингов до простых магазинов-витрин с премиальным дизайном.",
        },
        pricing: {
            title: "Варианты реализации",
            subtitle: "Выберите подходящий формат проекта под ваши задачи и бюджет",
            allPricesEstimateNote: "Все цены являются ориентировочными и могут меняться в зависимости от сложности проекта.",
            contactForDetailedQuoteNote: "Свяжитесь со мной для получения точного расчёта под ваши требования.",
            tiers: [
                {
                    name: "Сайт-визитка",
                    priceRange: "15 000 ₽ — 25 000 ₽",
                    description: "Идеально для представления себя или своей компании в интернете",
                    deliveryTime: "Срок: 5-10 рабочих дней",
                    buttonText: "Заказать сайт",
                    features: [
                        "1-3 страницы",
                        "Адаптивная верстка",
                        "Контакты, услуги, о компании",
                        "Базовые анимации"
                    ]
                },
                {
                    name: "Лендинг",
                    priceRange: "25 000 ₽ — 45 000 ₽",
                    description: "Эффективный инструмент для привлечения клиентов и продаж",
                    deliveryTime: "Срок: 7-14 рабочих дней",
                    isPopular: true,
                    mostPopular: "Популярный",
                    buttonText: "Выбрать этот тариф",
                    features: [
                        "1 продающая страница",
                        "Сложные UI/UX анимации",
                        "Адаптив Mobile First",
                        "Форма обратной связи",
                        "Базовая SEO-разметка"
                    ]
                },
                {
                    name: "Корпоративный сайт",
                    priceRange: "45 000 ₽ — 80 000 ₽",
                    description: "Многостраничный сайт для представления вашей компании",
                    deliveryTime: "Срок: 14-25 рабочих дней",
                    buttonText: "Заказать проект",
                    features: [
                        "5-10 страниц",
                        "Индивидуальный дизайн",
                        "Полный адаптив",
                        "Сложные анимации и UI",
                        "Витрина товаров (без корзины)"
                    ]
                }
            ]
        },
        faq: {
            title: "Часто задаваемые вопросы",
            subtitle: "Ответы на популярные вопросы о процессе работы, стоимости и гарантиях",
            items: [
                {
                    question: "Как определяется итоговая стоимость?",
                    answer: "Итоговая стоимость определяется индивидуально по итогам обсуждения проекта и зависит от количества страниц, сложности дизайна и анимаций. После согласования техзадания выставляется фиксированный счёт."
                },
                {
                    question: "Как оформить заказ и как проходит оплата?",
                    answer: "Для оформления заказа напишите мне в Telegram или на Email. После обсуждения я составляю краткое ТЗ и выставляю счёт. Работа начинается после оплаты 50% предоплаты."
                },
                {
                    question: "Можно ли вернуть предоплату?",
                    answer: "Возврат предоплаты возможен до начала работ. После старта разработки предоплата не возвращается. При неудовлетворённости результатом — бесплатные правки в рамках согласованного ТЗ."
                },
                {
                    question: "Как я узнаю о прогрессе работы?",
                    answer: "На протяжении всего проекта я регулярно отправляю обновления о статусе работы. По договорённости можно организовать доступ к задаче в трекере, где видно что сделано и что в работе. Вы всегда можете написать мне напрямую — отвечаю в течение дня."
                },
                {
                    question: "Что я получу на выходе?",
                    answer: "По завершении проекта вы получаете: исходный код сайта (через репозиторий или архивом), готовый задеплоенный сайт по вашему домену, и помощь с подключением домена если нужно. Домен приобретается отдельно на ваше имя — я помогу с настройкой."
                }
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
            pricing: "Стоимость: 149 ₽",
            ctaText: "Получить шаблоны"
        },
        coursePayment: {
            heroTitleStart: "Курс ",
            heroTitleHighlight: "Web AI",
            heroSubtitle: "Научитесь создавать современные веб-приложения с помощью AI-инструментов. Ускорьте свою разработку в разы.",
            aboutTitle: "О курсе",
            aboutDescription: "В этом курсе мы разберем весь процесс разработки: от идеи и дизайна до деплоя готового приложения, используя передовые нейросети и AI-ассистенты для написания кода.",
            priceLabel: "Стоимость: 1000 ₽ (Единоразово)",
            buyButton: "Оплатить и получить доступ",
            successTitle: "Оплата прошла успешно!",
            successMessage: "Благодарю за покупку! Код для получения доступа отправлен на Вашу почту",
            failTitle: "Ошибка оплаты курса",
            failMessage: "Не удалось завершить оплату курса. Пожалуйста, попробуйте еще раз или свяжитесь с поддержкой.",
            tryAgain: "Попробовать еще раз",
            contactSupport: "Написать в поддержку",
            goToWhop: "Перейти к курсу",
            goToHome: "Вернуться на главную"
        },
        telegramPayment: {
            successTitle: "Покупка завершена!",
            successMessage: "Ваша оплата прошла успешно. Файл отправлен Вам чат ботом",
            failTitle: "Ошибка оплаты",
            failMessage: "К сожалению, платеж не был завершен. Попробуйте еще раз или свяжитесь с поддержкой.",
            tryAgain: "Попробовать еще раз",
            contactSupport: "Написать в поддержку",
            backToBot: "Вернуться в Telegram",
            goToHome: "Вернуться на главную"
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
        services: {
            heroTitleStart: "Custom website ",
            heroTitleHighlight: "development",
            heroSubtitle: "Fast, beautiful, and modern websites for your business. From landing pages to simple storefronts with premium design.",
        },
        pricing: {
            title: "Implementation Options",
            subtitle: "Choose the perfect project format for your goals and budget",
            allPricesEstimateNote: "All prices are estimates and may vary based on project complexity.",
            contactForDetailedQuoteNote: "Contact me for an exact quote tailored to your requirements.",
            tiers: [
                {
                    name: "Business Card",
                    priceRange: "$250 — $450",
                    description: "Ideal for presenting yourself or your company on the internet",
                    deliveryTime: "Delivery: 5-10 business days",
                    buttonText: "Order Website",
                    features: [
                        "1-3 pages",
                        "Responsive design",
                        "Contact, about, services",
                        "Basic animations"
                    ]
                },
                {
                    name: "Landing Page",
                    priceRange: "$450 — $900",
                    description: "Effective tool for attracting customers and sales",
                    deliveryTime: "Delivery: 7-14 business days",
                    isPopular: true,
                    mostPopular: "Most Popular",
                    buttonText: "Choose this plan",
                    features: [
                        "Single conversion page",
                        "Advanced UI/UX animations",
                        "Mobile First responsive",
                        "Contact form",
                        "Basic SEO markup"
                    ]
                },
                {
                    name: "Corporate Website",
                    priceRange: "$900 — $1800",
                    description: "Multipage website for presenting your company",
                    deliveryTime: "Delivery: 14-25 business days",
                    buttonText: "Order Project",
                    features: [
                        "5-10 pages",
                        "Custom design",
                        "Full responsive",
                        "Complex animations & UI",
                        "Product showcase (no cart)"
                    ]
                }
            ]
        },
        faq: {
            title: "Frequently Asked Questions",
            subtitle: "Answers to common questions about process, cost, and guarantees",
            items: [
                {
                    question: "How is the final cost determined?",
                    answer: "The final cost is determined individually based on project discussion and depends on the number of pages, design complexity, and animations. A fixed invoice is issued after agreeing on the technical assignment."
                },
                {
                    question: "How to order and how does payment work?",
                    answer: "To order, please message me in Telegram or via Email. After discussion, I will create a brief TA and issue an invoice. Work begins after a 50% deposit."
                },
                {
                    question: "Is the deposit refundable?",
                    answer: "A deposit refund is possible before work starts. Once development begins, the deposit is non-refundable. If unsatisfied with the result — free revisions within the agreed TA."
                },
                {
                    question: "How do I know about the work progress?",
                    answer: "Throughout the project, I regularly send updates on the work status. By agreement, we can organize access to the task in a tracker where you can see what's done and what's in progress. You can always message me directly — I reply within the day."
                },
                {
                    question: "What will I receive at the end?",
                    answer: "Upon project completion, you receive: the source code of the site (via repository or archive), the ready deployed site on your domain, and help with domain connection if needed. The domain is purchased separately in your name — I will help with the setup."
                }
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
            pricing: "Price: 4.99 $",
            ctaText: "Get Templates"
        },
        coursePayment: {
            heroTitleStart: "Course ",
            heroTitleHighlight: "Web AI",
            heroSubtitle: "Learn how to build modern web applications using AI tools. Accelerate your development significantly.",
            aboutTitle: "About the Course",
            aboutDescription: "In this course, we will cover the entire development process: from idea and design to deploying a finished application, using advanced neural networks and AI assistants for coding.",
            priceLabel: "Price: 1000 RUB (One-time payment)",
            buyButton: "Pay and Get Access",
            successTitle: "Payment Successful!",
            successMessage: "Thank you for your purchase! The code to get access has been sent to your email.",
            failTitle: "Course Payment Failed",
            failMessage: "We couldn't complete your course payment. Please try again or contact support.",
            tryAgain: "Try Again",
            contactSupport: "Contact Support",
            goToWhop: "Go to Course",
            goToHome: "Back to Home"
        },
        telegramPayment: {
            successTitle: "Purchase Complete!",
            successMessage: "Your payment was successful. The file has been sent to your Telegram chat bot.",
            failTitle: "Payment Failed",
            failMessage: "Unfortunately, the payment was not completed. Please try again or contact support.",
            tryAgain: "Try Again",
            contactSupport: "Contact Support",
            backToBot: "Back to Telegram",
            goToHome: "Back to Home"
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
