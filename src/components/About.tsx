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

const getRussianYearWord = (number: number): string => {
    const lastDigit = number % 10;
    const lastTwoDigits = number % 100;
    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return 'лет';
    if (lastDigit === 1) return 'год';
    if (lastDigit >= 2 && lastDigit <= 4) return 'года';
    return 'лет';
};

const getRussianExpWord = (number: number): string => {
    const lastDigit = number % 10;
    const lastTwoDigits = number % 100;
    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return 'лет опыта';
    if (lastDigit === 1) return 'год опыта';
    if (lastDigit >= 2 && lastDigit <= 4) return 'года опыта';
    return 'лет опыта';
};

const About: React.FC = () => {
    const { t, language } = useLanguage();

    // Birthdate: March 4, 2006
    const birthDate = new Date(2006, 2, 4);
    // Experience start: September 1, 2023
    const expStartDate = new Date(2023, 8, 1);
    const currentDate = new Date();

    // Age calculation
    let age = currentDate.getFullYear() - birthDate.getFullYear();
    const ageMonthDiff = currentDate.getMonth() - birthDate.getMonth();
    if (ageMonthDiff < 0 || (ageMonthDiff === 0 && currentDate.getDate() < birthDate.getDate())) {
        age--;
    }

    // Experience calculation
    let expYears = currentDate.getFullYear() - expStartDate.getFullYear();
    const expMonthDiff = currentDate.getMonth() - expStartDate.getMonth();
    if (expMonthDiff < 0 || (expMonthDiff === 0 && currentDate.getDate() < expStartDate.getDate())) {
        expYears--;
    }

    const ageText = language === 'ru'
        ? `${age} ${getRussianYearWord(age)}`
        : `${age} years old`;

    const expText = language === 'ru'
        ? `${expYears} ${getRussianExpWord(expYears)}`
        : `${expYears} ${expYears === 1 ? 'year' : 'years'} of experience`;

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
        <section id="about" className="py-32 bg-transparent transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6">
                <SectionReveal>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={containerVariants}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mb-24"
                    >
                        {/* Intro Text */}
                        <motion.div variants={itemVariants} className="order-2 lg:order-1">
                            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight bg-linear-to-r from-accent to-teal-400 bg-clip-text text-transparent">
                                {t.about.title}
                            </h2>
                            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                                <p className="text-foreground font-medium">{t.about.intro}</p>
                            </div>
                        </motion.div>

                        {/* Real Photo (Double-Bezel) */}
                        <motion.div
                            variants={itemVariants}
                            className="order-1 lg:order-2 flex justify-center"
                        >
                            <div className="bg-muted/30 p-2 rounded-[2rem] border border-border/40 shadow-2xl relative overflow-hidden group/photo w-full max-w-md aspect-4/3">
                                <div className="w-full h-full rounded-[calc(2rem-0.5rem)] overflow-hidden border border-white/10 relative">
                                    <img
                                        src={profilePhoto}
                                        alt="Semyon Lyamichev"
                                        className="w-full h-full object-cover group-hover/photo:scale-105 transition-transform duration-700"
                                    />
                                    {/* Decorative elements */}
                                    <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
                                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
                                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Bento Grid (Asymmetrical Layout & Double Bezel Card styles) */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                        {/* Experience Card (Wide - 2 columns) */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={cardHover}
                            className="bg-muted/20 backdrop-blur-md p-1.5 rounded-[2rem] border border-border/40 shadow-sm flex flex-col justify-between h-full group/card md:col-span-2 cursor-pointer"
                        >
                            <div className="bg-card/50 dark:bg-card/30 rounded-[calc(2rem-0.375rem)] border border-white/5 p-8 flex flex-col justify-between h-full relative overflow-hidden">
                                <div className="absolute -inset-10 bg-radial from-accent/5 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                <div className="mb-8">
                                    <Briefcase className="w-8 h-8 text-accent mb-4" strokeWidth={1.2} />
                                    <h3 className="text-2xl font-bold tracking-tight mb-3 text-foreground">{expText}</h3>
                                </div>
                                <p className="text-base text-muted-foreground font-medium">
                                    Frontend → Full-stack Development
                                </p>
                            </div>
                        </motion.div>

                        {/* AI & Approach Card (Narrow - 1 column) */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={cardHover}
                            className="bg-muted/20 backdrop-blur-md p-1.5 rounded-[2rem] border border-border/40 shadow-sm flex flex-col justify-between h-full group/card md:col-span-1 cursor-pointer"
                        >
                            <div className="bg-card/50 dark:bg-card/30 rounded-[calc(2rem-0.375rem)] border border-white/5 p-8 flex flex-col justify-between h-full relative overflow-hidden">
                                <div className="absolute -inset-10 bg-radial from-accent/5 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                <div className="mb-8">
                                    <Cpu className="w-8 h-8 text-accent mb-4" strokeWidth={1.2} />
                                    <h3 className="text-xl font-bold tracking-tight mb-3 text-foreground">{t.about.aiAssisted}</h3>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {t.about.approach}
                                </p>
                            </div>
                        </motion.div>

                        {/* Vibe/Style Card (Wide Banner - 3 columns) */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={cardHover}
                            className="bg-muted/20 backdrop-blur-md p-1.5 rounded-[2rem] border border-border/40 shadow-sm flex flex-col justify-between h-full group/card md:col-span-3 cursor-pointer"
                        >
                            <div className="bg-card/50 dark:bg-card/30 rounded-[calc(2rem-0.375rem)] border border-white/5 p-8 flex flex-col md:flex-row md:items-center md:justify-between h-full relative overflow-hidden gap-6">
                                <div className="absolute -inset-10 bg-radial from-accent/5 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                <div className="flex items-start gap-4">
                                    <Zap className="w-8 h-8 text-accent shrink-0" strokeWidth={1.2} />
                                    <div>
                                        <h3 className="text-xl font-bold tracking-tight mb-1 text-foreground">{t.about.freshPerspective}</h3>
                                        <p className="text-sm text-muted-foreground">{t.about.professionalApproach}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-2xl border border-accent/20 shrink-0">
                                    <Clock className="w-4 h-4 text-accent" strokeWidth={1.2} />
                                    <span className="text-sm font-semibold text-accent">{ageText}</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </SectionReveal>
            </div>
        </section>
    );
};

export default About;
