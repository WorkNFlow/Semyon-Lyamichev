import React, { useEffect } from 'react';
import Contact from '../../components/Contact';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import MinimalHero from '../../components/ui/hero-minimalism';

const WebsiteCreation: React.FC = () => {
    const { t } = useLanguage();
    const servicesT = t.services;

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white dark:bg-[#141414]">
            {/* Hero Section */}
            <MinimalHero
                titleStart={servicesT.heroTitleStart}
                titleHighlight={servicesT.heroTitleHighlight}
                subtitle={servicesT.heroSubtitle}
            />

            {/* Services Description */}
            <section className="py-16 px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* What I do */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="p-8 bg-gray-50 dark:bg-zinc-900/50 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm"
                        >
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                {servicesT.whatIDoTitle}
                            </h3>
                            <ul className="space-y-4 text-gray-600 dark:text-gray-300 font-medium">
                                {servicesT.whatIDoItems.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="text-green-500 mt-1">✓</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Limitations */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="p-8 bg-gray-50 dark:bg-zinc-900/50 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm"
                        >
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                {servicesT.limitationsTitle}
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
                                {servicesT.limitationsSubtitle}
                            </p>
                            <ul className="space-y-4 text-gray-600 dark:text-gray-300 font-medium opacity-80">
                                {servicesT.limitationsItems.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="text-red-400 mt-1">×</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <Contact />
        </div>
    );
};

export default WebsiteCreation;
