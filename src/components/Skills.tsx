import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Card } from './ui/card';
import { Server, Globe, Terminal } from 'lucide-react';
import { SectionReveal } from './ui/section-reveal';

const Skills: React.FC = () => {
    const { t } = useLanguage();

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { y: 15, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: [0.21, 0.47, 0.32, 0.98],
            },
        },
    };

    const categories = [
        {
            id: 'frontend',
            title: t.skills.frontend.title,
            skills: t.skills.frontend.skills,
            icon: <Globe className="w-6 h-6" />,
        },
        {
            id: 'backend',
            title: t.skills.backend.title,
            skills: t.skills.backend.skills,
            icon: <Server className="w-6 h-6" />,
        },
        {
            id: 'tools',
            title: t.skills.tools.title,
            skills: t.skills.tools.skills,
            icon: <Terminal className="w-6 h-6" />,
        },
    ];

    return (
        <section id="skills" className="py-24 bg-transparent transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4">
                <SectionReveal>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={itemVariants}
                        className="mb-16 text-center"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-accent">
                            {t.skills.title}
                        </h2>
                        <div className="w-20 h-1.5 bg-accent mx-auto rounded-full opacity-20" />
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {categories.map((category) => (
                            <motion.div key={category.id} variants={itemVariants}>
                                <Card
                                    variant="corners"
                                    className="h-full bg-gray-50/50 dark:bg-gray-800/30 border-gray-100 dark:border-gray-700/50 hover:border-accent/40 dark:hover:border-accent/40 transition-all duration-300 group shadow-sm hover:shadow-md"
                                >
                                    <div className="p-8">
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="p-3 rounded-2xl bg-accent/10 text-accent group-hover:scale-110 transition-transform duration-300">
                                                {category.icon}
                                            </div>
                                            <h3 className="text-2xl font-bold">{category.title}</h3>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {category.skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-800 text-sm font-medium hover:text-accent hover:border-accent/30 transition-colors duration-200"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </motion.div>
                </SectionReveal>
            </div>
        </section>
    );
};

export default Skills;
