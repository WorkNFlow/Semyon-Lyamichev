import React, { useEffect } from 'react';
import Contact from '../../components/Contact';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import MinimalHero from '../../components/ui/hero-minimalism';
import { ArrowRight } from 'lucide-react';

const AIPrompts: React.FC = () => {
    const { t, language } = useLanguage();
    const promptsT = t.aiPrompts;

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white dark:bg-[#141414]">
            {/* Hero Section */}
            <MinimalHero
                titleStart={promptsT.heroTitleStart}
                titleHighlight={promptsT.heroTitleHighlight}
                subtitle={promptsT.heroSubtitle}
            />

            {/* AI Prompts Info */}
            <section className="py-16 px-4">
                <div className="max-w-5xl mx-auto space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Problem */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="p-8 bg-red-50 dark:bg-red-950/20 rounded-3xl border border-red-100 dark:border-red-900/30 shadow-sm"
                        >
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                {promptsT.problemTitle}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                                {promptsT.problemDescription}
                            </p>
                        </motion.div>

                        {/* Solution */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="p-8 bg-green-50 dark:bg-green-950/20 rounded-3xl border border-green-100 dark:border-green-900/30 shadow-sm"
                        >
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                {promptsT.productTitle}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                                {promptsT.productDescription}
                            </p>
                        </motion.div>
                    </div>

                    {/* Pricing & CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col items-center justify-center p-12 bg-gray-50 dark:bg-zinc-900/50 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm text-center"
                    >
                        <h4 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
                            {promptsT.pricing}
                        </h4>
                        <a
                            href={language === 'ru' ? 'https://t.me/semyon_webdev_bot' : 'https://whop.com/web-ai-673e/ai-prompt-templates-16/'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent/90 text-white rounded-full font-bold text-lg transition-transform hover:scale-105 shadow-lg shadow-accent/20"
                        >
                            {promptsT.ctaText}
                            <ArrowRight className="w-5 h-5" />
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Contact Section */}
            <Contact />
        </div>
    );
};

export default AIPrompts;
