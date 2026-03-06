import { motion, type Variants } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import {
    Briefcase,
    Cpu,
    Zap,
    Clock,
} from 'lucide-react';

import { SectionReveal } from './ui/section-reveal';

const profilePhoto = "/Profile2.jpg";

const About: React.FC = () => {
    const { t } = useLanguage();

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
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

    const cardHover = {
        y: -5,
        transition: { duration: 0.2 },
    };

    return (
        <section id="about" className="py-24 bg-transparent transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4">
                <SectionReveal>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={containerVariants}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
                    >
                        {/* Intro Text */}
                        <motion.div variants={itemVariants} className="order-2 lg:order-1">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-accent">
                                {t.about.title}
                            </h2>
                            <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                                <p>{t.about.intro}</p>
                            </div>
                        </motion.div>

                        {/* Real Photo */}
                        <motion.div
                            variants={itemVariants}
                            className="order-1 lg:order-2 flex justify-center"
                        >
                            <div className="relative w-full max-w-md aspect-4/3 rounded-3xl overflow-hidden border-2 border-accent/20 group shadow-2xl">
                                <img
                                    src={profilePhoto}
                                    alt="Semyon Lyamichev"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                {/* Decorative elements */}
                                <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl p-none" />
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl p-none" />
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Bento Grid (3 columns for cleaner look) */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                        {/* Experience Card */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={cardHover}
                            className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-700/50 flex flex-col justify-between h-full"
                        >
                            <div className="mb-6">
                                <Briefcase className="w-8 h-8 text-accent mb-4" />
                                <h3 className="text-xl font-bold mb-2">{t.about.experience}</h3>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Frontend → Full-stack
                            </p>
                        </motion.div>

                        {/* AI & Approach Card */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={cardHover}
                            className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-700/50 flex flex-col justify-between h-full"
                        >
                            <div className="mb-6">
                                <Cpu className="w-8 h-8 text-accent mb-4" />
                                <h3 className="text-xl font-bold mb-2">{t.about.aiAssisted}</h3>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {t.about.approach}
                            </p>
                        </motion.div>

                        {/* Vibe/Style Card */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={cardHover}
                            className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-700/50 flex flex-col justify-between h-full"
                        >
                            <div className="mb-6">
                                <Zap className="w-8 h-8 text-accent mb-4" />
                                <h3 className="text-xl font-bold mb-2">{t.about.freshPerspective}</h3>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-accent" />
                                <span className="text-sm font-medium">{t.about.age}</span>
                                <span className="text-xs text-gray-400">• {t.about.professionalApproach}</span>
                            </div>
                        </motion.div>
                    </motion.div>
                </SectionReveal>
            </div>
        </section>
    );
};

export default About;
