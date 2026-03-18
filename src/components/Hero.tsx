import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion, type Variants } from 'framer-motion';
import { Send } from 'lucide-react';
import { BGPattern } from '@/components/ui/bg-pattern';

import { SectionReveal } from './ui/section-reveal';

const Hero: React.FC = () => {
    const { t } = useLanguage();

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.5, // Slightly more delay to let SectionReveal start
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
        },
    };

    return (
        <section
            id="hero"
            className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden z-0"
        >
            <BGPattern 
                variant="grid" 
                mask="fade-edges" 
                size={80} 
                fill="var(--color-border)"
                className="opacity-50" 
            />

            <SectionReveal triggerOnInit>
                <motion.div
                    className="max-w-4xl mx-auto w-full flex flex-col md:flex-row items-center gap-8 md:gap-12 relative z-10"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Text Content */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
                        <motion.p
                            variants={itemVariants}
                            className="text-lg text-muted-foreground font-medium"
                        >
                            {t.hero.greeting} <span className="wave inline-block origin-[70%_70%] animate-pulse">👋</span>
                        </motion.p>

                        <motion.h1
                            variants={itemVariants}
                            className="text-5xl md:text-6xl font-bold bg-linear-to-r from-accent to-teal-400 bg-clip-text text-transparent"
                        >
                            {t.hero.name}
                        </motion.h1>

                        <motion.h2
                            variants={itemVariants}
                            className="text-2xl md:text-3xl text-foreground font-semibold"
                        >
                            {t.hero.title}
                        </motion.h2>

                        <motion.p
                            variants={itemVariants}
                            className="text-lg text-muted-foreground max-w-lg"
                        >
                            {t.hero.subtitle}
                        </motion.p>

                        <motion.div variants={itemVariants} className="pt-4">
                            <a
                                href="https://t.me/WorkNFlow" // Updated telegram link
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg"
                            >
                                <Send size={20} />
                                {t.contact.telegram}
                            </a>
                        </motion.div>
                    </div>
                </motion.div>
            </SectionReveal>
        </section>
    );
};

export default Hero;
