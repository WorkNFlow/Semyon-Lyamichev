import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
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
        hidden: { y: 20, opacity: 0, filter: 'blur(5px)' },
        visible: {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            transition: {
                duration: 0.6,
                ease: [0.21, 0.47, 0.32, 0.98],
            },
        },
    };

    const categories = [
        {
            id: 'frontend',
            title: t.skills.frontend.title,
            skills: t.skills.frontend.skills,
            icon: <Globe className="w-6 h-6" strokeWidth={1.2} />,
        },
        {
            id: 'backend',
            title: t.skills.backend.title,
            skills: t.skills.backend.skills,
            icon: <Server className="w-6 h-6" strokeWidth={1.2} />,
        },
        {
            id: 'tools',
            title: t.skills.tools.title,
            skills: t.skills.tools.skills,
            icon: <Terminal className="w-6 h-6" strokeWidth={1.2} />,
        },
    ];

    return (
        <section id="skills" className="py-32 bg-transparent transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6">
                <SectionReveal>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={itemVariants}
                        className="mb-20 text-center"
                    >
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight bg-linear-to-r from-accent to-teal-400 bg-clip-text text-transparent">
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
                                <div className="bg-muted/20 backdrop-blur-md p-1.5 rounded-[2rem] border border-border/40 shadow-sm flex flex-col justify-between h-full group/card transition-all duration-300 hover:border-accent/30 cursor-pointer">
                                    <div className="bg-card/50 dark:bg-card/30 rounded-[calc(2rem-0.375rem)] border border-white/5 p-8 flex flex-col justify-between h-full relative overflow-hidden">
                                        <div className="absolute -inset-10 bg-radial from-accent/5 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                        
                                        <div>
                                            <div className="flex items-center gap-4 mb-8">
                                                <div className="p-3 rounded-2xl bg-accent/10 text-accent group-hover/card:scale-110 transition-transform duration-300 shrink-0">
                                                    {category.icon}
                                                </div>
                                                <h3 className="text-2xl font-bold tracking-tight text-foreground">{category.title}</h3>
                                            </div>
                                            
                                            <div className="flex flex-wrap gap-2">
                                                {category.skills.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="px-4 py-2 rounded-xl bg-background/50 border border-border text-sm font-medium hover:text-accent hover:border-accent/30 hover:bg-background transition-all duration-200"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </SectionReveal>
            </div>
        </section>
    );
};

export default Skills;
