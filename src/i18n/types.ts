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
        webAiCourse: string;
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
}
