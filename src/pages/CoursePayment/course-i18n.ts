export interface CourseModuleLesson {
  title: string;
  duration?: string;
}

export interface CourseModuleData {
  num: string;
  title: string;
  description: string;
  lessons: string[];
  tags: string[];
}

export interface AudienceOutcome {
  num: string;
  title: string;
  description: string;
}

export interface ShiftItem {
  before: string;
  after: string;
}

export interface CourseI18nData {
  meta: {
    tag: string;
    duration: string;
  };
  hero: {
    line1: string;
    line2: string;
    typewriterList: string[];
    lede: string;
    cta: string;
    cta2: string;
    scroll: string;
  };
  problem: {
    label: string;
    title: string;
    lede: string;
    cards: {
      num: string;
      title: string;
      description: string;
    }[];
  };
  oneSkill: {
    label: string;
    p1: string;
    p2: string;
    p3: string;
    foot: string;
    shiftTitle: string;
    shiftSubtitle: string;
    oldWayLabel: string;
    newWayLabel: string;
    shifts: ShiftItem[];
  };
  program: {
    label: string;
    title: string;
    lede: string;
    expandHint: string;
    collapseHint: string;
    modules: CourseModuleData[];
  };
  whom: {
    label: string;
    title: string;
    lede: string;
    personaPrefix: string;
    personas: {
      role: string;
      desc: string;
    }[];
    outcomes: AudienceOutcome[];
  };
  pricing: {
    label: string;
    title: string;
    lede: string;
    tag: string;
    name: string;
    sub: string;
    amount: string;
    oldPrice: string;
    currency: string;
    includes: string[];
    cta: string;
    guarantee: string;
  };
  faq: {
    label: string;
    title: string;
    lede: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  contact: {
    title: string;
    subtitle: string;
    response: string;
    timezone: string;
  };
}

export const COURSE_TRANSLATIONS: Record<'ru' | 'en', CourseI18nData> = {
  ru: {
    meta: {
      tag: 'Онлайн-курс · 2026',
      duration: '4 модуля · Бессрочный доступ',
    },
    hero: {
      line1: 'Теперь без опыта',
      line2: 'ты можешь',
      typewriterList: [
        'запустить сайт',
        'найти клиентов',
        'создать продукт',
        'зарабатывать'
      ],
      lede: 'Практический курс о том, как управлять ИИ, чтобы за недели, а не годы, собрать современный сайт — от идеи до деплоя на Vercel.',
      cta: 'Записаться на курс',
      cta2: 'Смотреть программу',
      scroll: 'Scroll',
    },
    problem: {
      label: 'Что не так',
      title: 'В чём проблема?',
      lede: 'Ты открываешь ИИ, пишешь промпт — и через минуту готов код. Магия. Но потом сайт лагает, ломается, и непонятно как всё это чинить.',
      cards: [
        {
          num: '01 / 03',
          title: 'Хаос в коде',
          description: 'ИИ пишет код очень уверенно, даже если он неверный. Всё, что ты не указал — он придумает сам. Количество ошибок растёт.',
        },
        {
          num: '02 / 03',
          title: 'Шаблонный дизайн',
          description: 'Без точных инструкций ИИ создаёт стандартные макеты, похожие друг на друга. Уникальность продукта теряется.',
        },
        {
          num: '03 / 03',
          title: 'Уязвимость',
          description: 'ИИ не подумает о безопасности кода, пока ты не попросишь. Это ведёт к рискам — и большим проблемам после запуска.',
        },
      ],
    },
    oneSkill: {
      label: 'Один навык',
      p1: 'Не нужно',
      p2: ' становиться программистом.',
      p3: 'Нужно научиться управлять ИИ.',
      foot: 'Тезис курса',
      shiftTitle: 'Смена парадигмы в веб-разработке',
      shiftSubtitle: 'Почему программирование больше не про синтаксис, а про системное мышление и управление ИИ-агентами',
      oldWayLabel: 'Старый путь (годы)',
      newWayLabel: 'Новый путь (недели)',
      shifts: [
        {
          before: '1–2 года на изучение синтаксиса JavaScript, React, хуков и сборщиков',
          after: '2–3 недели: от понимания основ до первого запущенного сайта',
        },
        {
          before: 'Дни на поиск опечаток, сломанных стилей и багов в консоли',
          after: 'Атомарные промпты, контекстные правила (Rules) и авто-исправление с ИИ',
        },
        {
          before: 'Случайные попытки сшить код и неуверенность в безопасности',
          after: 'Четкие чеклисты: Security Review, проверка зависимостей и архитектуры',
        },
        {
          before: 'Зависимость от дорогих агентств (от 150 000 ₽ за базовый лендинг)',
          after: 'Полная свобода: создаешь сайты себе, клиентам или для своих продуктов',
        },
      ],
    },
    program: {
      label: 'Программа',
      title: '4 модуля, от нуля до деплоя.',
      lede: 'Каждый урок — до 10 минут, без воды. Проходишь в своём темпе, всё в закрытом Telegram-канале с постоянными обновлениями.',
      expandHint: 'Смотреть модули',
      collapseHint: 'Свернуть',
      modules: [
        {
          num: '01 / 04',
          title: 'Введение',
          description: 'Приветствие, кто я такой. В чём заключается проблема. Для кого курс. Что ты получишь за обучение. Основы интернета. Что такое сайт. Как работает воркфлоу. Отличия фронт и бек. Какие сайты бывают.',
          lessons: [
            'Кто я такой и почему этот метод работает',
            'Как устроен современный интернет: клиент, сервер, деплой',
            'Анатомия сайта: фронтенд, бэкенд и базы данных',
            'Воркфлоу современной веб-разработки 2026'
          ],
          tags: ['Основы', 'Архитектура', 'Воркфлоу'],
        },
        {
          num: '02 / 04',
          title: 'Основы программирования',
          description: 'Что такое HTML и из чего он состоит. Что такое CSS. Упрощение с помощью Tailwind. Что такое JS. Основные принципы работы React, чем удобен. Зачем TS. На чём запускается Vite. Готовые библиотеки для упрощения: framer motion, lucide, three.js.',
          lessons: [
            'HTML5 & семантическая структура',
            'CSS и ускорение стилизации через Tailwind CSS',
            'JavaScript & TypeScript: суть без зубрежки',
            'Компонентная модель React и быстрая сборка с Vite',
            'Библиотеки для WOW-эффектов: Lucide, Framer Motion'
          ],
          tags: ['HTML5', 'Tailwind', 'React', 'TypeScript', 'Vite'],
        },
        {
          num: '03 / 04',
          title: 'Работа с ИИ',
          description: 'Как работает ИИ, AI IDE. Rules, Commands, MCP. Продумать идею с ИИ. Записать в файл, максимальные подробности. Сгенерировать дизайн: Stitch, 21st.dev, reactbits. Продумать план и Design.md. Техники промптинга. Атомарное создание сайта, сохранение изменений локально и в GitHub. Исправление ошибок и security review.',
          lessons: [
            'Настройка AI IDE (Cursor / Antigravity): Rules, Commands, MCP',
            'Формирование брифа и генерация дизайна (Stitch, 21st.dev, ReactBits)',
            'Создание дизайн-системы и Design.md',
            'Техники эффективного промптинга и атомарная разработка',
            'Контроль версий: Git & GitHub',
            'Поиск багов, безопасность и Security Review'
          ],
          tags: ['Cursor AI', 'MCP', 'Git / GitHub', 'Security Review'],
        },
        {
          num: '04 / 04',
          title: 'Публикация',
          description: 'Бесплатные быстрые варианты. Деплой на Vercel + env vars + logs. Платные варианты, где брать домен. Как обновлять сайт. SEO-оптимизация.',
          lessons: [
            'Бесплатный продакшн-деплой на Vercel',
            'Переменные окружения (Environment Variables) и логи',
            'Покупка домена, DNS и привязка SSL',
            'SEO-оптимизация, мета-теги и подготовка к продвижению',
            'Как развивать и обновлять сайт дальше'
          ],
          tags: ['Vercel', 'Custom Domain', 'SEO', 'Production'],
        },
      ],
    },
    whom: {
      label: 'Для кого',
      title: 'Что ты получишь после курса.',
      lede: 'Полный набор навыков для создания профессионального сайта под любой проект — свой бизнес, фриланс или веб-разработку.',
      personaPrefix: 'Курс создан для тебя, если ты:',
      personas: [
        { role: 'дизайнер', desc: 'Хочешь сам оживлять свои макеты в коде без разработчиков' },
        { role: 'предприниматель', desc: 'Нужен сайт для бизнеса быстро и без бюджета в 200 000 ₽' },
        { role: 'новичок в IT', desc: 'Хочешь запустить свой первый проект без годов зубрёжки' },
        { role: 'фрилансер', desc: 'Хочешь брать заказы на сайты под ключ и повысить чек' },
        { role: 'маркетолог', desc: 'Хочешь мгновенно запускать и тестировать любые гипотезы' },
      ],
      outcomes: [
        {
          num: '01',
          title: 'Собственный сайт за недели',
          description: 'Не годы обучения. Ты запустишь рабочий сайт, а не бесконечный туториал.',
        },
        {
          num: '02',
          title: 'Управление ИИ',
          description: 'Промптинг, атомарные изменения, security review — так, чтобы код действительно работал.',
        },
        {
          num: '03',
          title: 'Современный стек',
          description: 'React, TypeScript, Tailwind, Vite, Vercel — те же инструменты, что и у топовых команд.',
        },
        {
          num: '04',
          title: 'Продукт под ключ',
          description: 'От идеи до деплоя, домена и SEO — весь путь пройден с тобой.',
        },
      ],
    },
    pricing: {
      label: 'Оплата',
      title: 'Инвестиция в твои навыки и проекты.',
      lede: 'Полная пошаговая программа, готовые базы промптов и поддержка для самостоятельного запуска любых веб-сервисов.',
      tag: 'Полный курс',
      name: 'Web · AI · Launch',
      sub: 'Бессрочный доступ',
      amount: '14 900',
      oldPrice: '29 900',
      currency: '₽',
      includes: [
        'Все 4 модуля курса от нуля до деплоя',
        'Доступ к закрытому Telegram-каналу с видеоуроками',
        'Готовые инструменты, Rules и промпты для работы с ИИ',
        'Регулярные обновления материалов и базы знаний',
        '14 дней на возврат средств — без вопросов',
      ],
      cta: 'Записаться на курс',
      guarantee: '14 дней возврата · Оплата в Telegram',
    },
    faq: {
      label: 'FAQ',
      title: 'Частые вопросы',
      lede: 'Если после чтения что-то останется неясным — просто напиши в Telegram, отвечу лично.',
      items: [
        {
          q: 'Как проходит обучение?',
          a: 'После оплаты ты получаешь доступ к закрытому Telegram-каналу — это твой личный центр обучения. Внутри: пошаговые видеоуроки, готовые инструменты для работы с ИИ, которые я постоянно обновляю, и живое сообщество. Всё собрано в одном месте — заходишь и сразу работаешь.',
        },
        {
          q: 'Нужен ли опыт в программировании?',
          a: 'Нет. Курс рассчитан на полных новичков — даже если ты никогда не видел строчки кода, я объясню всё с нуля по ходу обучения.',
        },
        {
          q: 'Сколько времени займёт обучение?',
          a: 'Курс состоит из 4 модулей. Каждый урок — до 10 минут, без воды. Проходить можно в своём темпе, никаких дедлайнов нет.',
        },
        {
          q: 'Что я смогу делать после курса?',
          a: 'Ты получишь полный набор навыков для создания профессионального сайта под любой проект. Можешь запустить сайт для своего бизнеса, уйти во фриланс, или продолжить развиваться в веб-разработке — но уже с использованием самых современных инструментов.',
        },
        {
          q: 'Какие инструменты понадобятся?',
          a: 'Cursor (редактор кода с ИИ), Node.js, Git и аккаунты на GitHub и Vercel. Всё бесплатно или с бесплатным планом. Я покажу как установить каждый инструмент в начале курса.',
        },
        {
          q: 'Материалы обновляются?',
          a: 'Да. Инструменты для работы с ИИ меняются быстро — я регулярно обновляю материалы канала, чтобы они всегда оставались актуальными. Все обновления включены в стоимость.',
        },
        {
          q: 'Как долго будет доступ к материалам?',
          a: 'Бессрочно. Оплатил один раз — доступ навсегда, включая все будущие обновления.',
        },
        {
          q: 'Можно ли вернуть деньги?',
          a: 'Да. Если в течение 14 дней после покупки курс тебе не подойдёт — верну деньги без вопросов. Просто напиши на semyonlyam.business@gmail.com.',
        },
      ],
    },
    contact: {
      title: 'Свяжись со мной',
      subtitle: 'Открыт к интересным проектам и коллаборациям.',
      response: 'Отвечаю в течение 24 часов',
      timezone: 'GMT+2 · Калининград',
    },
  },
  en: {
    meta: {
      tag: 'Online course · 2026',
      duration: '4 modules · Lifetime access',
    },
    hero: {
      line1: 'Now without experience',
      line2: 'you can',
      typewriterList: [
        'launch a website',
        'find clients',
        'build a product',
        'earn'
      ],
      lede: 'A hands-on course on how to steer AI so that in weeks, not years, you can ship a modern site — from idea to Vercel deploy.',
      cta: 'Enroll now',
      cta2: 'See the program',
      scroll: 'Scroll',
    },
    problem: {
      label: "What's wrong",
      title: 'What is the problem?',
      lede: "You open AI, write a prompt — in a minute the code is ready. Magic. But then the site lags, breaks, and it's unclear how to fix it.",
      cards: [
        {
          num: '01 / 03',
          title: 'Code chaos',
          description: "AI writes code very confidently, even if it's wrong. Everything you don't tell it, it makes up. Bugs pile up.",
        },
        {
          num: '02 / 03',
          title: 'Template design',
          description: 'Without precise instructions AI produces standard layouts that look alike. Product uniqueness is lost.',
        },
        {
          num: '03 / 03',
          title: 'Vulnerability',
          description: "AI won't think about security unless you ask. That leads to risks — and big problems after launch.",
        },
      ],
    },
    oneSkill: {
      label: 'One skill',
      p1: "You don't need",
      p2: ' to become a programmer.',
      p3: 'You need to learn how to steer AI.',
      foot: 'Core thesis',
      shiftTitle: 'The Paradigm Shift in Web Development',
      shiftSubtitle: 'Why modern engineering is no longer about syntax memorization, but about architectural orchestration of AI agents',
      oldWayLabel: 'Old Way (Years)',
      newWayLabel: 'New Way (Weeks)',
      shifts: [
        {
          before: '1–2 years studying JavaScript syntax, React hooks, build tooling and APIs',
          after: '2–3 weeks: from understanding core mental models to shipping live sites',
        },
        {
          before: 'Days hunting typos, broken CSS, and cryptic runtime console bugs',
          after: 'Atomic prompting, custom project Rules, and automated AI self-correction',
        },
        {
          before: 'Patchwork code with zero confidence in security and performance',
          after: 'Structured checklists: Security Review, dependency audits, clean patterns',
        },
        {
          before: 'Dependency on expensive agencies ($2,000+ for a standard landing page)',
          after: 'Total autonomy: build sites for yourself, clients, or your own ventures',
        },
      ],
    },
    program: {
      label: 'Program',
      title: '4 modules, zero to deploy.',
      lede: 'Each lesson is under 10 minutes, no fluff. Your own pace, everything in a private Telegram channel with ongoing updates.',
      expandHint: 'View lessons',
      collapseHint: 'Collapse',
      modules: [
        {
          num: '01 / 04',
          title: 'Introduction',
          description: "Welcome, about me. What the actual problem is. Who this course is for. What you'll get. Basics of the internet. What a website is. How the workflow works. Frontend vs backend. Types of websites.",
          lessons: [
            'Who I am & why this AI-first method works',
            'How the modern web works: client, server, cloud',
            'Anatomy of a site: frontend, backend, and database',
            '2026 modern developer workflow'
          ],
          tags: ['Foundations', 'Architecture', 'Workflow'],
        },
        {
          num: '02 / 04',
          title: 'Programming fundamentals',
          description: 'What HTML is and how it works. What CSS is. Simplifying with Tailwind. What JS is. Core React principles and why it helps. Why TypeScript. What Vite does. Handy libraries: framer-motion, lucide, three.js.',
          lessons: [
            'HTML5 & semantic document architecture',
            'CSS made rapid with Tailwind utility classes',
            'JavaScript & TypeScript: mental models without rote memorization',
            'React component architecture & blazing fast Vite bundling',
            'Libraries for polished interaction: Lucide, Framer Motion'
          ],
          tags: ['HTML5', 'Tailwind', 'React', 'TypeScript', 'Vite'],
        },
        {
          num: '03 / 04',
          title: 'Working with AI',
          description: 'How AI and AI IDEs work. Rules, Commands, MCP. Shaping ideas with AI, writing them down with maximum detail. Generating design with Stitch, 21st.dev, reactbits. Planning and building a Design.md. Prompting techniques. Atomic changes, saving locally and to GitHub. Bug fixing and security review.',
          lessons: [
            'Setting up AI IDE (Cursor / Antigravity): Rules, Commands, MCP',
            'From prompt to UI design (Stitch, 21st.dev, ReactBits)',
            'Building a living Design System & Design.md',
            'Advanced prompting strategies & atomic commits',
            'Version control: Git & GitHub workflows',
            'Debugging, hardening code & Security Review'
          ],
          tags: ['Cursor AI', 'MCP', 'Git / GitHub', 'Security Review'],
        },
        {
          num: '04 / 04',
          title: 'Launch',
          description: 'Free & fast options. Deploy to Vercel with env vars and logs. Paid options, where to buy a domain. How to update the site. SEO optimization.',
          lessons: [
            'Zero-cost production deployment with Vercel',
            'Managing Environment Variables and production logs',
            'Domain setup, custom DNS records & automated SSL',
            'Search Engine Optimization (SEO) & social metadata',
            'Continuous iteration & maintaining your web product'
          ],
          tags: ['Vercel', 'Custom Domain', 'SEO', 'Production'],
        },
      ],
    },
    whom: {
      label: 'Outcomes',
      title: 'What you get after the course.',
      lede: 'A full toolkit to build a professional site for any project — your business, freelance, or continued web career.',
      personaPrefix: 'The course is tailored for you if you are:',
      personas: [
        { role: 'designer', desc: 'Bring your own UI designs to real production code without developers' },
        { role: 'entrepreneur', desc: 'Launch digital products and landing pages without spending $2,500+' },
        { role: 'beginner in IT', desc: 'Start building real projects immediately without years of syntax drills' },
        { role: 'freelancer', desc: 'Offer turnkey website creation to clients and raise your rates' },
        { role: 'marketer', desc: 'Ship and test new campaigns and landing pages in hours, not weeks' },
      ],
      outcomes: [
        {
          num: '01',
          title: 'Your own site in weeks',
          description: 'Not years of tutorials. You ship a real site, not an endless roadmap.',
        },
        {
          num: '02',
          title: 'Steering AI',
          description: 'Prompting, atomic changes, security review — so the code actually works.',
        },
        {
          num: '03',
          title: 'Modern stack',
          description: 'React, TypeScript, Tailwind, Vite, Vercel — the same tools top teams use.',
        },
        {
          num: '04',
          title: 'End-to-end product',
          description: 'From idea to deploy, domain and SEO — the full journey with you.',
        },
      ],
    },
    pricing: {
      label: 'Pricing',
      title: 'Invest in high-leverage skills.',
      lede: 'Comprehensive step-by-step blueprints, production prompts, and support to build and deploy any web service on your own.',
      tag: 'Full course',
      name: 'Web · AI · Launch',
      sub: 'Lifetime access',
      amount: '14 900',
      oldPrice: '29 900',
      currency: '₽',
      includes: [
        'All 4 course modules from foundations to launch',
        'Private Telegram channel access with video lessons',
        'Battle-tested AI prompts, Rules, and tooling blueprints',
        'Continuous material updates & expanding knowledge base',
        '14-day 100% money-back guarantee — no questions asked',
      ],
      cta: 'Enroll now',
      guarantee: '14-day refund · Pay via Telegram',
    },
    faq: {
      label: 'FAQ',
      title: 'Frequently asked',
      lede: 'If anything is unclear after reading — just message me on Telegram, I reply personally.',
      items: [
        {
          q: 'How does the course work?',
          a: "After payment you get access to a private Telegram channel — your personal learning hub. Inside: step-by-step video lessons, ready-to-use AI tools that I keep updated, and a live community. It's all in one place — you sign in and start working right away.",
        },
        {
          q: 'Do I need programming experience?',
          a: "No. The course is designed for complete beginners — even if you've never seen a line of code, I explain everything from scratch as we go.",
        },
        {
          q: 'How long will it take?',
          a: 'The course has 4 modules. Each lesson is under 10 minutes, no fluff. You go at your own pace, no deadlines.',
        },
        {
          q: 'What will I be able to do after?',
          a: "You'll get a full skill set to build a professional site for any project. Launch a site for your business, go freelance, or keep growing in web development — with modern tools.",
        },
        {
          q: 'What tools do I need?',
          a: 'Cursor (AI code editor), Node.js, Git, and accounts on GitHub and Vercel. All free or free-tier. I show how to install each tool at the start.',
        },
        {
          q: 'Are materials updated?',
          a: 'Yes. AI tools change fast — I keep the channel materials updated so they stay current. All updates are included in the price.',
        },
        {
          q: 'How long is access?',
          a: 'Lifetime. Pay once — access forever, including all future updates.',
        },
        {
          q: 'Can I get a refund?',
          a: 'Yes. If the course is not a fit within 14 days of purchase — full refund, no questions. Just email semyonlyam.business@gmail.com.',
        },
      ],
    },
    contact: {
      title: 'Get in touch',
      subtitle: 'Open for exciting projects and collaboration.',
      response: 'Usually respond within 24 hours',
      timezone: 'GMT+2 · Kaliningrad',
    },
  },
};
