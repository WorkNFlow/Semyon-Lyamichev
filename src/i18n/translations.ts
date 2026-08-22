export interface TranslationStructure {
    nav: {
        about: string;
        skills: string;
        projects: string;
        experience: string;
        services: string;
        contact: string;
        languageLabel: string;
        websiteCreation: string;
        aiPrompts: string;
        themeLabel: string;
        themeLight: string;
        themeDark: string;
    };
    awwwards: {
        status: string;
        location: string;
        timezone: string;
        heroTitleLine1: string;
        heroTitleLine2: string;
        heroPitch: string;
        heroCta: string;
        heroCtaSecondary: string;
        marqueeItems: string[];
        about: {
            eyebrow: string;
            title: string;
            p1: string;
            p2: string;
            p3: string;
            stats: {
                n: string;
                l: string;
            }[];
        };
        skills: {
            eyebrow: string;
            title: string;
            groups: {
                name: string;
                items: string[];
            }[];
        };
        projects: {
            eyebrow: string;
            title: string;
            items: {
                name: string;
                tag: string;
                year: string;
                desc: string;
                stack: string[];
                link: string;
            }[];
        };
        experience: {
            eyebrow: string;
            title: string;
            items: {
                year: string;
                title: string;
                desc: string;
            }[];
        };
        services: {
            eyebrow: string;
            title: string;
            items: {
                name: string;
                desc: string;
                tags: string[];
            }[];
        };
        testimonials: {
            eyebrow: string;
            title: string;
            items: {
                text: string;
                author: string;
                role: string;
            }[];
        };
        contact: {
            eyebrow: string;
            title: string;
            subtitle: string;
            cta: string;
            channels: {
                label: string;
                value: string;
                href: string;
            }[];
        };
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
        hero: {
            title: string;
            subtitle: string;
            cta: string;
        };
        problem: {
            title: string;
            description: string;
        };
        targetAudience: {
            title: string;
            items: string[];
            notFor: string;
        };
        differences: {
            title: string;
            description: string;
        };
        program: {
            title: string;
            modules: {
                title: string;
                description: string;
            }[];
        };
        format: {
            title: string;
            items: string[];
        };
        pricing: {
            title: string;
            analysis: string;
            priceLabel: string;
            launchNote: string;
        };
        howToAccess: {
            title: string;
            steps: string[];
        };
        faq: {
            title: string;
            items: {
                question: string;
                answer: string;
            }[];
        };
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
    landing: {
        heroBadge: string;
        heroTitle: string;
        heroSubtitle: string;
        heroCTA: string;
        heroSubtext: string;
        heroTypewriterPrefix: string;
        heroTypewriterList: string[];
        problemTitle: string;
        problemSubtitle: string;
        problemList: {
            title: string;
            description: string;
        }[];
        audienceTitle: string;
        audienceList: {
            title: string;
            description: string;
        }[];
        diffTitle: string;
        diffList: {
            usual: string;
            onCourse: string;
        }[];
        programTitle: string;
        programList: {
            title: string;
            description: string;
        }[];
        formatTitle: string;
        formatPlatform: {
            title: string;
            description: string;
        };
        formatSupport: {
            title: string;
            description: string;
        };
        formatAccess: {
            title: string;
            description: string;
        };
        priceTitle: string;
        priceAmount: string;
        priceOld: string;
        priceFeatures: string[];
        priceCTA: string;
        priceSubtext: string;
        howTitle: string;
        howList: string[];
        faqTitle: string;
        faqSubtitle: string;
        faqList: {
            q: string;
            a: string;
        }[];
    };
}

export const translations: { ru: TranslationStructure; en: TranslationStructure } = {
    ru: {
        nav: {
            about: "Обо мне",
            skills: "Стек",
            projects: "Проекты",
            experience: "Опыт",
            services: "Услуги",
            contact: "Контакты",
            languageLabel: "Язык",
            websiteCreation: "Создание сайтов",
            aiPrompts: "AI Промпты",
            themeLabel: "Тема",
            themeLight: "Светлая",
            themeDark: "Тёмная"
        },
        awwwards: {
            status: "Открыт для новых проектов",
            location: "Калининград",
            timezone: "GMT+2",
            heroTitleLine1: "Frontend",
            heroTitleLine2: "& Full-stack",
            heroPitch: "Создаю современные веб-приложения, ускоряя разработку с помощью AI-инструментов — быстро и без потери качества",
            heroCta: "Заказать сайт",
            heroCtaSecondary: "Смотреть проекты",
            marqueeItems: ["React", "TypeScript", "Next.js", "Node.js", "Python", "PostgreSQL", "REST API", "Tailwind", "AI Tools"],
            about: {
                eyebrow: "Обо мне",
                title: "Инженер & партнёр",
                p1: "Я Семён. Начинал с Python и ботов в 2023-м — сегодня пишу коммерческие продукты на React, TypeScript, Node.js и работаю с базами данных. Путь от backend-скриптов до full-stack разработчика прошёл за 3 года.",
                p2: "Использую AI-инструменты как часть процесса, а не замену мышлению. Это ускоряет прототипирование, ревью и рутину — но архитектура, UX и стиль кода остаются за мной.",
                p3: "Живу в Калининграде, работаю с клиентами по всему миру. Пишу код, который приятно читать и легко поддерживать.",
                stats: [
                    { n: "3+", l: "года в разработке" },
                    { n: "10+", l: "коммерческих проектов" },
                    { n: "<24h", l: "время ответа" },
                    { n: "GMT+2", l: "Калининград, Россия" },
                ],
            },
            skills: {
                eyebrow: "Стек",
                title: "Технологии",
                groups: [
                    { name: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Vite", "Framer Motion"] },
                    { name: "Backend", items: ["Node.js", "Python", "PostgreSQL", "REST API", "GraphQL", "Prisma"] },
                    { name: "Инструменты", items: ["Git / GitHub", "Figma", "Docker", "Vercel", "AI Copilots", "CI / CD"] },
                ],
            },
            projects: {
                eyebrow: "Избранные работы",
                title: "Портфолио",
                items: [
                    { name: "Picturesque", tag: "Портфолио", year: "2024", desc: "Портфолио фотографа — минималистичный дизайн, галерея работ с плавными переходами и авторским стилем.", stack: ["React", "Vite", "CSS Animations"], link: "https://picturesque-worknflow.netlify.app/" },
                    { name: "Simon Limon", tag: "3D Portfolio", year: "2024", desc: "Портфолио 3D-дизайнера с интерактивными сценами и иммерсивным визуальным повествованием.", stack: ["React", "Three.js", "GSAP"], link: "https://simon-limon.netlify.app/" },
                    { name: "Metaversus", tag: "Landing", year: "2024", desc: "Концептуальный лендинг метавселенной с кинематографичными анимациями и параллакс-эффектами.", stack: ["React", "Framer Motion", "Tailwind"], link: "https://madness-versus.netlify.app/" },
                ],
            },
            experience: {
                eyebrow: "Таймлайн",
                title: "Мой путь",
                items: [
                    { year: "2023", title: "Python & Backend", desc: "Освоил Python до профессионального уровня: разработка Telegram-ботов, автоматизация процессов, первые шаги в backend на Django. Фундамент серверного мышления." },
                    { year: "2024", title: "Frontend-сертификация", desc: "Сертифицированный frontend-разработчик: HTML, CSS, JavaScript, React. Глубокое погружение в экосистему — TypeScript, библиотеки анимаций, 3D с Three.js." },
                    { year: "2025", title: "Коммерческие проекты", desc: "Погружение в backend-разработку и работу с базами данных. Создание первых коммерческих продуктов — от проектирования до деплоя." },
                    { year: "2026", title: "AI-driven разработка", desc: "Внедрение AI в каждый этап разработки. Освоение новых технологий для ускорения процесса и создания продуктов нового уровня." },
                ],
            },
            services: {
                eyebrow: "Услуги",
                title: "Разработка сайтов",
                items: [
                    { name: "Сайт-визитка", desc: "1–3 страницы для представления себя или компании. Адаптивная вёрстка, базовые анимации. Срок: 5–10 рабочих дней.", tags: ["Визитка", "Лендинг", "Адаптив"] },
                    { name: "Лендинг", desc: "Продающая страница с продвинутыми анимациями, Mobile First и базовой SEO-разметкой. Срок: 7–14 рабочих дней.", tags: ["Landing", "UI/UX", "SEO"] },
                    { name: "Корпоративный сайт", desc: "5–10 страниц с индивидуальным дизайном, сложным UI и витриной товаров. Срок: 14–25 рабочих дней.", tags: ["Многостраничный", "Корпоратив", "Витрина"] },
                ],
            },
            testimonials: {
                eyebrow: "Отзывы",
                title: "Что говорят клиенты",
                items: [
                    { text: "Семён быстро вник в бизнес-задачу и предложил решение, до которого мы сами не додумались. Сделал раньше срока.", author: "CEO, SaaS стартап", role: "Alpha Ventures" },
                    { text: "Работать одно удовольствие: понимает дизайн, пишет чистый код и не боится задавать неудобные вопросы. Рекомендую.", author: "Product Manager", role: "Beta Digital" },
                    { text: "Полностью закрыл техническую сторону запуска MVP. Через 6 недель у нас были платящие пользователи.", author: "Founder", role: "Gamma AI" },
                ],
            },
            contact: {
                eyebrow: "Свяжитесь со мной",
                title: "Обсудим ваш проект",
                subtitle: "Открыт для интересных задач и коллабораций. Отвечаю в течение суток.",
                cta: "Заказать сайт",
                channels: [
                    { label: "Telegram", value: "@semyon_lyamichev", href: "https://t.me/WorkNFlow" },
                    { label: "Email", value: "semyonlyam.business@gmail.com", href: "mailto:semyonlyam.business@gmail.com" },
                    { label: "LinkedIn", value: "semyon-lyamichev", href: "https://www.linkedin.com/in/semyon-lyamichev" },
                    { label: "Instagram", value: "@semyon.webdev", href: "https://www.instagram.com/semyon.webdev?igsh=MTFkbm0yeWNiZzJlNw%3D%3D&utm_source=qr" },
                ],
            },
        },
        hero: {
            greeting: "AI-Powered Разработка",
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
            hero: {
                title: "Запусти свой первый сайт с помощью ИИ — без опыта в программировании с Web AI",
                subtitle: "Практический курс, который даёт систему: как думать, как ставить задачи ИИ и как довести проект до результата — даже если ты никогда не писал код",
                cta: "Получить доступ к курсу"
            },
            problem: {
                title: "Большинство людей застревают не потому что они «не технари»",
                description: "Они застревают потому что не понимают, как устроена система. Ты даёшь ИИ задачу — он делает что-то непонятное. Ты правишь — ломается другое. Ты смотришь туториалы — они устаревают быстрее, чем ты их досматриваешь. Проблема не в инструменте. Проблема в том, что никто не объяснил базу: как устроен сайт, как с ним работает ИИ, и как выстроить рабочий процесс, который даёт результат. Этот курс закрывает именно этот пробел."
            },
            targetAudience: {
                title: "Этот курс для тебя, если:",
                items: [
                    "Ты хочешь запустить сайт, приложение или цифровой продукт, но не знаешь с чего начать",
                    "Ты уже пробовал работать с ИИ, но результат был случайным — иногда работает, чаще нет",
                    "Ты понимаешь, что будущее за теми, кто умеет строить продукты с ИИ, и хочешь войти в это число прямо сейчас",
                    "Тебе от 18 до 30, у тебя есть идея или желание — но нет 2 лет на изучение разработки с нуля"
                ],
                notFor: "Не подойдёт, если: Ты ищешь курс по конкретному фреймворку или хочешь стать профессиональным разработчиком в классическом смысле. Здесь мы строим продукты, а не карьеру джуна."
            },
            differences: {
                title: "Чем этот курс отличается",
                description: "Большинство AI-курсов учат инструментам. Через 3 месяца эти инструменты меняются — и курс устаревает. Этот курс учит системе мышления, которая работает независимо от того, какой ИИ-редактор ты используешь сейчас или будешь использовать завтра. Ты поймёшь, как устроен сайт изнутри — не чтобы писать код самому, а чтобы говорить с ИИ на одном языке и получать именно то, что задумал."
            },
            program: {
                title: "Программа курса",
                modules: [
                    {
                        title: "Модуль 0 — Среда и инструменты",
                        description: "Настройка рабочего пространства. Что понадобится, где могут быть сложности и как их обойти сразу — без головной боли в процессе."
                    },
                    {
                        title: "Модуль 1 — Как устроен сайт",
                        description: "Что такое HTML, CSS, JavaScript, компоненты, роутинг, база данных — объяснение на уровне, достаточном для уверенной работы с ИИ. Не теория ради теории, а словарь для диалога."
                    },
                    {
                        title: "Модуль 2 — Архитектура до кода",
                        description: "Как думать о проекте перед тем, как начать. Структура данных, пользовательские состояния, экраны и переходы. Почему без этого этапа ИИ генерирует хаос."
                    },
                    {
                        title: "Модуль 3 — Техники промптинга для разработки",
                        description: "Как формулировать задачи, которые ИИ выполняет правильно. Системные промпты, контекст, итеративная правка, работа с ошибками. Практические шаблоны."
                    },
                    {
                        title: "Модуль 4 — Воркфлоу: от идеи до готового сайта",
                        description: "Полный процесс создания проекта шаг за шагом. Как не потеряться, не сломать всё на середине и довести до результата, который реально работает."
                    },
                    {
                        title: "Модуль 5 — Проверка и запуск",
                        description: "Как убедиться, что всё работает так, как задумано. Деплой, базовые проверки, что делать дальше."
                    }
                ]
            },
            format: {
                title: "Формат",
                items: [
                    "Видеоуроки — смотришь в своём темпе, возвращаешься к нужным моментам",
                    "Весь курс размещён на платформе Whop — удобный доступ с любого устройства",
                    "Пожизненный доступ ко всем материалам и будущим обновлениям курса"
                ]
            },
            pricing: {
                title: "Цена",
                analysis: "Анализ рынка: Русскоязычные IT/AI курсы для начинающих — от 5 000 до 25 000 ₽. Зарубежные аналоги на Whop/Gumroad в этой нише — $49–$149. Курсы с фокусом на AI-разработку без опыта — редкость, средний чек $79–$97.",
                priceLabel: "2 490 ₽ / $27",
                launchNote: "Это осознанно низкая цена для первого запуска. Цена первого потока — 2 490 ₽. После старта — повышение до 4 990 ₽. Покупатели по стартовой цене получают доступ навсегда, включая все обновления."
            },
            howToAccess: {
                title: "Как получить доступ",
                steps: [
                    "Нажми кнопку «Получить доступ»",
                    "Зарегистрируйся или войди в аккаунт на Whop",
                    "Оплати — принимаются карты РФ",
                    "На твою почту придёт письмо с кодом доступа к курсу",
                    "Активируй код на Whop и начинай"
                ]
            },
            faq: {
                title: "FAQ",
                items: [
                    {
                        question: "Нужен ли опыт в программировании?",
                        answer: "Нет. Курс построен для людей, которые никогда не писали код. Базовые понятия объясняются с нуля — ровно в том объёме, который нужен для работы с ИИ."
                    },
                    {
                        question: "Какой инструмент используется в курсе?",
                        answer: "Воркфлоу показан на конкретных AI-редакторах, но курс намеренно построен так, чтобы подход работал с любым инструментом — сегодняшним и завтрашним."
                    },
                    {
                        question: "Как долго у меня будет доступ?",
                        answer: "Пожизненно. Включая все будущие обновления курса."
                    },
                    {
                        question: "Где проходит обучение?",
                        answer: "Весь курс размещён на платформе Whop. После оплаты ты получишь код активации на почту и сможешь войти в любое удобное время."
                    },
                    {
                        question: "Я оплатил, но не получил письмо с кодом. Что делать?",
                        answer: "Проверь папку «Спам». Если письма нет — напиши на semyon.lyam@gmail.com, разберёмся быстро."
                    },
                    {
                        question: "Можно ли вернуть деньги?",
                        answer: "Если ты оплатил, но ещё не активировал доступ — напиши на почту, рассмотрим индивидуально. После активации возврат не предусмотрен: это цифровой продукт с немедленным доступом к материалам."
                    },
                    {
                        question: "Подойдёт ли курс, если я хочу сделать сайт для своего бизнеса, а не стартап?",
                        answer: "Да. Принципы одинаковые — неважно, лендинг это, портфолио или внутренний инструмент компании."
                    }
                ]
            },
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
        landing: {
            heroBadge: "AI-Workflow Course",
            heroTitle: "Запусти свой первый сайт с помощью ИИ — без опыта в программировании с Web AI",
            heroSubtitle: "Практический курс, который даёт систему: как думать, как ставить задачи ИИ и как довести проект до результата — даже если ты никогда не писал код",
            heroCTA: "Получить доступ к курсу",
            heroSubtext: "Старт обучения сразу после оплаты. Доступ навсегда.",
            heroTypewriterPrefix: "Теперь без опыта можно ",
            heroTypewriterList: [
                "запустить сайт",
                "найти первого клиента",
                "создать продукт",
                "начать зарабатывать"
            ],
            problemTitle: "В чем заключается проблема?",
            problemSubtitle: "Открываешь ИИ, пишешь запрос - через минуту готовый код. Магия. Но затем сайт тормозит, ломается и не понятно как это все исправить",
            problemList: [
                {
                    title: "Хаос в коде",
                    description: "ИИ пишет код очень уверенно, даже если неправильно. Все что ты ему не сообщаешь, он додумывает сам. Количество ошибок увеличивается"
                },
                {
                    title: "Шаблонный дизайн",
                    description: "Без точных указаний ИИ создает стандартизированные макеты, которые очень похожи друг на друга. Теряется уникальность продукта"
                },
                {
                    title: "Уязвимость",
                    description: "ИИ не подумает о безопасность кода, если ты его об этом не попросишь. Это приводит к риску взлома, а значит большим проблемам после запуска"
                }
            ],
            audienceTitle: "Кому подойдёт этот курс?",
            audienceList: [
                {
                    title: "Новичкам",
                    description: "Кто хочет создать свой проект, но боится кода и сложных терминов."
                },
                {
                    title: "Предпринимателям",
                    description: "Кому нужно быстро и дешево собрать MVP или лендинг для теста гипотезы."
                },
                {
                    title: "Дизайнерам",
                    description: "Кто хочет перестать зависеть от разработчиков и собирать свои макеты в коде."
                }
            ],
            diffTitle: "Как мы будем учиться?",
            diffList: [
                {
                    usual: "Теория без практики",
                    onCourse: "Сразу создаем реальный проект"
                },
                {
                    usual: "Сложные лекции по JS",
                    onCourse: "Только то, что нужно для работы с ИИ"
                },
                {
                    usual: "Бесполезные промпты",
                    onCourse: "Системное мышление и логика ИИ"
                }
            ],
            programTitle: "Программа курса",
            programList: [
                {
                    title: "Фундамент",
                    description: "Как устроены сайты, как работает связка React + Tailwind и почему это важно знать."
                },
                {
                    title: "Мышление разработчика",
                    description: "Как декомпозировать задачи и объяснять ИИ, что именно вы хотите получить."
                },
                {
                    title: "Практика: Landing Page",
                    description: "Пошаговое создание современного адаптивного сайта с анимациями."
                },
                {
                    title: "Деплой и запуск",
                    description: "Как выложить сайт в сеть за 5 минут и привязать свой домен."
                }
            ],
            formatTitle: "Формат обучения",
            formatPlatform: {
                title: "Платформа Whop",
                description: "Удобный личный кабинет со всеми материалами и обновлениями."
            },
            formatSupport: {
                title: "Поддержка",
                description: "Возможность задавать вопросы и получать помощь в процессе обучения."
            },
            formatAccess: {
                title: "Навсегда",
                description: "Доступ к материалам не ограничен по времени."
            },
            priceTitle: "Стоимость курса",
            priceAmount: "2 900 ₽",
            priceOld: "5 900 ₽",
            priceFeatures: [
                "Доступ ко всем 6 модулям курса",
                "Библиотека промптов и шаблонов",
                "Доступ в закрытый чат (Whop)",
                "Пожизненный доступ и обновления"
            ],
            priceCTA: "Получить доступ",
            priceSubtext: "Безопасная оплата через Robokassa",
            howTitle: "Как получить доступ?",
            howList: [
                "Нажимаешь кнопку оплаты",
                "Проходишь регистрацию в Whop",
                "Оплачиваешь любым удобным способом",
                "Получаешь код доступа на почту"
            ],
            faqTitle: "FAQ",
            faqSubtitle: "Ответы на часто задаваемые вопросы",
            faqList: [
                {
                    q: "Как проходит обучение?",
                    a: "После оплаты ты получаешь доступ к закрытому Telegram-каналу - это твой личный центр обучения. Внутри: пошаговые видеоуроки, готовые инструменты для работы с ИИ которые я постоянно обновляю, и живое сообщество. Всё собрано в одном месте - заходишь и сразу работаешь."
                },
                {
                    q: "Нужен ли опыт в программировании?",
                    a: "Нет. Курс рассчитан на полных новичков - даже если ты никогда не видел строчки кода, я объясню всё с нуля по ходу обучения."
                },
                {
                    q: "Сколько времени займёт обучение?",
                    a: "Курс состоит из 4 модулей. Каждый урок - до 10 минут, без воды. Проходить можно в своём темпе, никаких дедлайнов нет."
                },
                {
                    q: "Что я смогу делать после курса?",
                    a: "Ты получишь полный набор навыков для создания профессионального сайта под любой проект. Можешь запустить сайт для своего бизнеса, уйти во фриланс, или продолжить развиваться в веб-разработке - но уже с использованием самых современных инструментов."
                },
                {
                    q: "Какие инструменты понадобятся?",
                    a: "Cursor (редактор кода с ИИ), Node.js, Git и аккаунты на GitHub и Vercel. Всё бесплатно или с бесплатным планом. Я покажу как установить каждый инструмент в начале курса."
                },
                {
                    q: "Материалы обновляются?",
                    a: "Да. Инструменты для работы с ИИ меняются быстро - я регулярно обновляю материалы канала чтобы они всегда оставались актуальными. Все обновления включены в стоимость."
                },
                {
                    q: "Как долго будет доступ к материалам?",
                    a: "Бессрочно. Оплатил один раз - доступ навсегда, включая все будущие обновления."
                },
                {
                    q: "Можно ли вернуть деньги?",
                    a: "Да. Если в течение 14 дней после покупки курс тебе не подойдёт - верну деньги без вопросов. Просто напиши на semyonlyam.business@gmail.com."
                }
            ]
        },
    },
    en: {
        nav: {
            about: "About",
            skills: "Stack",
            projects: "Projects",
            experience: "Experience",
            services: "Services",
            contact: "Contact",
            languageLabel: "Language",
            websiteCreation: "Website Creation",
            aiPrompts: "AI Prompt Templates",
            themeLabel: "Theme",
            themeLight: "Light",
            themeDark: "Dark"
        },
        awwwards: {
            status: "Open for new projects",
            location: "Kaliningrad",
            timezone: "GMT+2",
            heroTitleLine1: "Frontend",
            heroTitleLine2: "& Full-stack",
            heroPitch: "Building modern web applications with AI-powered workflows — for speed without compromising quality",
            heroCta: "Order a website",
            heroCtaSecondary: "See projects",
            marqueeItems: ["React", "TypeScript", "Next.js", "Node.js", "Python", "PostgreSQL", "REST API", "Tailwind", "AI Tools"],
            about: {
                eyebrow: "About",
                title: "Engineer & Partner",
                p1: "I'm Semyon. Started with Python and bots in 2023 — today I ship commercial products in React, TypeScript, Node.js and work with databases. Full-stack in 3 years.",
                p2: "I use AI tools as part of the process, not a replacement for thinking. It speeds up prototyping, review, and busywork — but architecture, UX and code style stay with me.",
                p3: "Based in Kaliningrad, working with clients around the world. I write code that's pleasant to read and easy to maintain.",
                stats: [
                    { n: "3+", l: "years in development" },
                    { n: "10+", l: "commercial projects" },
                    { n: "<24h", l: "response time" },
                    { n: "GMT+2", l: "Kaliningrad, EU" },
                ],
            },
            skills: {
                eyebrow: "Stack",
                title: "Technologies",
                groups: [
                    { name: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Vite", "Framer Motion"] },
                    { name: "Backend", items: ["Node.js", "Python", "PostgreSQL", "REST API", "GraphQL", "Prisma"] },
                    { name: "Tools", items: ["Git / GitHub", "Figma", "Docker", "Vercel", "AI Copilots", "CI / CD"] },
                ],
            },
            projects: {
                eyebrow: "Selected Work",
                title: "Portfolio",
                items: [
                    { name: "Picturesque", tag: "Portfolio", year: "2024", desc: "Photographer portfolio — minimalist design, curated gallery with smooth transitions and a distinct visual identity.", stack: ["React", "Vite", "CSS Animations"], link: "https://picturesque-worknflow.netlify.app/" },
                    { name: "Simon Limon", tag: "3D Portfolio", year: "2024", desc: "3D designer portfolio with interactive scenes and immersive visual storytelling.", stack: ["React", "Three.js", "GSAP"], link: "https://simon-limon.netlify.app/" },
                    { name: "Metaversus", tag: "Landing", year: "2024", desc: "Cinematic metaverse landing page with parallax effects and scroll-driven animations.", stack: ["React", "Framer Motion", "Tailwind"], link: "https://madness-versus.netlify.app/" },
                ],
            },
            experience: {
                eyebrow: "Timeline",
                title: "The Journey",
                items: [
                    { year: "2023", title: "Python & Backend", desc: "Mastered Python to a professional level: Telegram bots, process automation, first backend steps with Django. Built the foundation of server-side thinking." },
                    { year: "2024", title: "Frontend Certification", desc: "Certified frontend developer: HTML, CSS, JavaScript, React. Deep dive into the ecosystem — TypeScript, animation libraries, 3D with Three.js." },
                    { year: "2025", title: "Commercial Projects", desc: "Expanded into backend development and databases. Delivered first commercial products end-to-end — from architecture to deployment." },
                    { year: "2026", title: "AI-driven Development", desc: "Integrating AI at every stage of the workflow. Mastering new technologies to accelerate delivery and build products at a new level of quality." },
                ],
            },
            services: {
                eyebrow: "Services",
                title: "Website Development",
                items: [
                    { name: "Business Card Site", desc: "1–3 pages to present yourself or your business. Responsive, clean, and ready to go. Delivery: 5–10 business days.", tags: ["Business Card", "Landing", "Responsive"] },
                    { name: "Landing Page", desc: "Conversion-focused page with advanced animations, Mobile First approach and SEO markup. Delivery: 7–14 business days.", tags: ["Landing", "UI/UX", "SEO"] },
                    { name: "Corporate Website", desc: "5–10 pages with custom design, complex UI, and a product showcase. Delivery: 14–25 business days.", tags: ["Multipage", "Corporate", "Showcase"] },
                ],
            },
            testimonials: {
                eyebrow: "Testimonials",
                title: "What clients say",
                items: [
                    { text: "Semyon quickly grasped the business problem and proposed a solution we hadn't thought of ourselves. Shipped ahead of schedule.", author: "CEO, SaaS startup", role: "Alpha Ventures" },
                    { text: "A pleasure to work with: understands design, writes clean code, and isn't afraid to ask uncomfortable questions. Highly recommend.", author: "Product Manager", role: "Beta Digital" },
                    { text: "Fully owned the technical side of our MVP launch. Six weeks later we had paying users.", author: "Founder", role: "Gamma AI" },
                ],
            },
            contact: {
                eyebrow: "Get in touch",
                title: "Let's talk about your project",
                subtitle: "Open for exciting work and collaborations. I respond within 24 hours.",
                cta: "Order a website",
                channels: [
                    { label: "Telegram", value: "@semyon_lyamichev", href: "https://t.me/WorkNFlow" },
                    { label: "Email", value: "semyonlyam.business@gmail.com", href: "mailto:semyonlyam.business@gmail.com" },
                    { label: "LinkedIn", value: "semyon-lyamichev", href: "https://www.linkedin.com/in/semyon-lyamichev" },
                    { label: "Instagram", value: "@semyon_webdev", href: "https://www.instagram.com/semyon_webdev?igsh=dDYxb3NoZGN4bnYw&utm_source=qr" },
                ],
            },
        },
        hero: {
            greeting: "AI-Powered Development",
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
            hero: {
                title: "Launch your first website with AI — no coding experience required with Web AI",
                subtitle: "A practical course that gives you a system: how to think, how to prompt AI, and how to bring a project to completion — even if you've never written code",
                cta: "Get access to the course"
            },
            problem: {
                title: "Most people get stuck not because they aren't 'techies'",
                description: "They get stuck because they don't understand how the system works. You give AI a task — it does something incomprehensible. You fix it — something else breaks. You watch tutorials — they become obsolete faster than you can finish them. The problem isn't the tool. The problem is that no one explained the basics: how a website is built, how AI works with it, and how to build a workflow that delivers results. This course fills exactly that gap."
            },
            targetAudience: {
                title: "This course is for you if:",
                items: [
                    "You want to launch a website, app, or digital product but don't know where to start",
                    "You've already tried working with AI, but the results were hit-or-miss",
                    "You understand that the future belongs to those who can build products with AI",
                    "You're 18-30, have an idea or desire — but don't have 2 years to learn development from scratch"
                ],
                notFor: "Not for you if: You're looking for a course on a specific framework or want to become a professional developer in the classical sense. Here we build products, not junior careers."
            },
            differences: {
                title: "How this course is different",
                description: "Most AI courses teach tools. In 3 months, those tools change — and the course becomes obsolete. This course teaches a system of thinking that works regardless of which AI editor you use today or tomorrow. You'll understand how a website is built from the inside — not to write code yourself, but to speak the same language as AI and get exactly what you intended."
            },
            program: {
                title: "Course Program",
                modules: [
                    {
                        title: "Module 0 — Environment and Tools",
                        description: "Setting up your workspace. What you'll need, potential hurdles, and how to bypass them immediately."
                    },
                    {
                        title: "Module 1 — How a Website Works",
                        description: "What are HTML, CSS, JavaScript, components, routing, databases — explanation at a level sufficient for confident work with AI."
                    },
                    {
                        title: "Module 2 — Architecture Before Code",
                        description: "How to think about a project before starting. Data structure, user states, screens, and transitions."
                    },
                    {
                        title: "Module 3 — Prompting Techniques for Development",
                        description: "How to formulate tasks that AI executes correctly. System prompts, context, iterative fixing, handling errors."
                    },
                    {
                        title: "Module 4 — Workflow: From Idea to Finished Site",
                        description: "The complete process of creating a project step-by-step. How to stay on track and deliver a result that actually works."
                    },
                    {
                        title: "Module 5 — Testing and Launch",
                        description: "How to ensure everything works as intended. Deployment, basic checks, what to do next."
                    }
                ]
            },
            format: {
                title: "Format",
                items: [
                    "Video lessons — watch at your own pace, return to key moments",
                    "The entire course is hosted on Whop — easy access from any device",
                    "Lifetime access to all materials and future course updates"
                ]
            },
            pricing: {
                title: "Price",
                analysis: "Market Analysis: Russian-language IT/AI courses for beginners — from 5,000 to 25,000 RUB. International alternatives on Whop/Gumroad — $49–$149. AI-focused development courses for beginners are rare, average check $79–$97.",
                priceLabel: "$27 / 2,490 RUB",
                launchNote: "This is a deliberately low price for the first launch. Price for the first cohort — 2,490 RUB. After launch — increase to 4,990 RUB. Early buyers get lifetime access including all updates."
            },
            howToAccess: {
                title: "How to Get Access",
                steps: [
                    "Click the 'Get Access' button",
                    "Register or log in to your Whop account",
                    "Pay — international and RU cards accepted",
                    "You'll receive an email with the access code",
                    "Activate the code on Whop and begin"
                ]
            },
            faq: {
                title: "FAQ",
                items: [
                    {
                        question: "Do I need programming experience?",
                        answer: "No. The course is built for people who have never written code. Basic concepts are explained from scratch — exactly in the amount needed for AI-assisted work."
                    },
                    {
                        question: "What tool is used in the course?",
                        answer: "The workflow is shown on specific AI editors, but the course is intentionally built so the approach works with any tool — today's and tomorrow's."
                    },
                    {
                        question: "How long will I have access?",
                        answer: "For life. Including all future course updates."
                    },
                    {
                        question: "Where does the training take place?",
                        answer: "The entire course is hosted on the Whop platform. After payment, you'll receive an activation code by email."
                    },
                    {
                        question: "I paid but didn't receive the email. What should I do?",
                        answer: "Check your 'Spam' folder. If it's not there — write to semyon.lyam@gmail.com, we'll sort it out quickly."
                    },
                    {
                        question: "Can I get a refund?",
                        answer: "If you've paid but haven't activated access yet — write to us. After activation, no refunds are provided as it's a digital product with immediate access."
                    },
                    {
                        question: "Will the course work if I want to make a site for my business?",
                        answer: "Yes. The principles are the same — whether it's a landing page, portfolio, or internal company tool."
                    }
                ]
            },
            successTitle: "Payment Successful!",
            successMessage: "Thank you for your purchase! The access code has been sent to your email.",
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
        landing: {
            heroBadge: "New intake open",
            heroTitle: "Launch your first website with AI — no coding experience required with Web AI",
            heroSubtitle: "A practical course that gives you a system: how to think, how to prompt AI, and how to bring a project to completion",
            heroCTA: "Get access to the course",
            heroSubtext: "Payment via Robokassa • Instant access",
            heroTypewriterPrefix: "Now without experience you can ",
            heroTypewriterList: [
                "launch a website",
                "find your first client",
                "create a product",
                "start earning"
            ],
            problemTitle: "What is the problem?",
            problemSubtitle: "You open AI, write a prompt - a minute later the code is ready. Magic. But then the site lags, breaks, and it's unclear how to fix all of this.",
            problemList: [
                {
                    title: "Code chaos",
                    description: "AI writes code very confidently, even if it is wrong. Everything you don't tell it, it makes up itself. The number of errors increases."
                },
                {
                    title: "Template design",
                    description: "Without precise instructions, AI creates standardized layouts that look very similar to each other. The uniqueness of the product is lost."
                },
                {
                    title: "Vulnerability",
                    description: "AI won't think about code security unless you ask it. This leads to security risks, which means big problems after launch."
                }
            ],
            audienceTitle: "This course is for you if:",
            audienceList: [
                {
                    title: "Want to launch a product",
                    description: "You have an idea for a site or app but don't know where to start."
                },
                {
                    title: "Tired of chaos",
                    description: "You've tried AI, but the results were random and unreliable."
                },
                {
                    title: "Value your time",
                    description: "You're 18-30 and don't want to spend 2 years on traditional learning."
                },
                {
                    title: "Looking for a system",
                    description: "You understand that the future belongs to those who can build with AI."
                }
            ],
            diffTitle: "How this course is different",
            diffList: [
                {
                    usual: "They teach specific tools that become obsolete in 3 months.",
                    onCourse: "We teach a system of thinking and architecture that always works."
                },
                {
                    usual: "They give code snippets that are hard to adapt.",
                    onCourse: "We teach you to speak the same language as AI and understand site logic."
                }
            ],
            programTitle: "Course Program",
            programList: [
                {
                    title: "Module 0 — Environment",
                    description: "Setting up your workspace and bypassing common hurdles immediately."
                },
                {
                    title: "Module 1 — How a Site Works",
                    description: "HTML, CSS, JS, components — a dictionary for confident dialogue with AI."
                },
                {
                    title: "Module 2 — Architecture",
                    description: "Data structure and user states. Why AI generates chaos without this."
                },
                {
                    title: "Module 3 — Prompting Techniques",
                    description: "How to formulate tasks that AI executes correctly. Practical templates."
                },
                {
                    title: "Module 4 — Workflow",
                    description: "The complete process of creating a project step-by-step from idea to launch."
                },
                {
                    title: "Module 5 — Launch & Beyond",
                    description: "Deployment, basic checks, and a plan for project development after the course."
                }
            ],
            formatTitle: "Learning Format",
            formatPlatform: {
                title: "Whop Platform",
                description: "Convenient access to video lessons and materials from any device."
            },
            formatSupport: {
                title: "Support",
                description: "Answers to questions and help in a private student community."
            },
            formatAccess: {
                title: "Lifetime",
                description: "Lifetime access to all materials and future course updates."
            },
            priceTitle: "Course Price",
            priceAmount: "$27",
            priceOld: "$49",
            priceFeatures: [
                "Access to all 6 course modules",
                "Prompt & template library",
                "Private community access (Whop)",
                "Lifetime access & updates"
            ],
            priceCTA: "Get access to the course",
            priceSubtext: "Secure payment • Instant access after purchase",
            howTitle: "How to get access",
            howList: [
                "Click the payment button",
                "Register on the Whop platform",
                "Pay using any convenient method",
                "Get your access code via email"
            ],
            faqTitle: "FAQ",
            faqSubtitle: "Frequently Asked Questions",
            faqList: [
                {
                    q: "How does the training go?",
                    a: "After payment, you get access to a private Telegram channel - this is your personal learning center. Inside: step-by-step video lessons, ready-made AI tools that I constantly update, and a live community. Everything is in one place - you enter and start working immediately."
                },
                {
                    q: "Do I need coding experience?",
                    a: "No. The course is designed for absolute beginners - even if you have never seen a line of code, I will explain everything from scratch as you learn."
                },
                {
                    q: "How long will the training take?",
                    a: "The course consists of 4 modules. Each lesson is up to 10 minutes, no fluff. You can study at your own pace, there are no deadlines."
                },
                {
                    q: "What will I be able to do after the course?",
                    a: "You will get a complete set of skills to create a professional website for any project. You can launch a website for your business, go freelance, or continue developing in web development - but already using the most modern tools."
                },
                {
                    q: "What tools will be needed?",
                    a: "Cursor (AI code editor), Node.js, Git, and GitHub & Vercel accounts. Everything is free or has a free tier. I will show you how to install each tool at the beginning of the course."
                },
                {
                    q: "Are the materials updated?",
                    a: "Yes. AI tools change fast - I regularly update the channel materials so that they always remain relevant. All updates are included in the price."
                },
                {
                    q: "How long will I have access to the materials?",
                    a: "Indefinitely. Pay once - access forever, including all future updates."
                },
                {
                    q: "Can I get a refund?",
                    a: "Yes. If within 14 days after purchase the course does not suit you - I will refund the money without questions. Just write to semyonlyam.business@gmail.com."
                }
            ]
        },
    },
};
