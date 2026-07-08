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
                staggerChildren: 0.15,
                delayChildren: 0.3, // Slightly more delay to let SectionReveal start
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] },
        },
    };

    return (
        <section
            id="hero"
            className="min-h-[100dvh] flex items-center justify-center p-6 md:p-12 relative overflow-hidden z-0"
        >
            <BGPattern 
                variant="grid" 
                mask="fade-edges" 
                size={80} 
                fill="var(--color-border)"
                className="opacity-40" 
            />

            <SectionReveal triggerOnInit>
                <motion.div
                    className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16 relative z-10 py-16 md:py-24"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Text Content */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 w-full md:w-1/2">
                        <motion.span
                            variants={itemVariants}
                            className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-accent uppercase mb-2"
                        >
                            {t.hero.greeting}
                        </motion.span>

                        <motion.h1
                            variants={itemVariants}
                            className="text-5xl md:text-7xl font-extrabold tracking-tight bg-linear-to-r from-accent via-teal-400 to-accent bg-clip-text text-transparent"
                            style={{ lineHeight: 1.1 }}
                        >
                            {t.hero.name}
                        </motion.h1>

                        <motion.h2
                            variants={itemVariants}
                            className="text-2xl md:text-3xl text-foreground font-semibold tracking-tight"
                        >
                            {t.hero.title}
                        </motion.h2>

                        <motion.p
                            variants={itemVariants}
                            className="text-lg text-muted-foreground max-w-lg leading-relaxed"
                        >
                            {t.hero.subtitle}
                        </motion.p>

                        <motion.div variants={itemVariants} className="pt-4">
                            <a
                                href="https://t.me/WorkNFlow" // Updated telegram link
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-between gap-6 bg-primary text-primary-foreground pl-6 pr-2.5 py-2 rounded-full font-medium shadow-md hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group"
                            >
                                <span>{t.contact.telegram}</span>
                                <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center transition-transform duration-300 shrink-0">
                                    <Send size={14} strokeWidth={1.5} className="text-primary-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                                </div>
                            </a>
                        </motion.div>
                    </div>

                    {/* Right Side Visual (Interactive 3D Glass Card) */}
                    <motion.div
                        variants={itemVariants}
                        className="w-full md:w-1/2 flex justify-center md:justify-end relative"
                    >
                        {/* Decorative backing glows */}
                        <div className="absolute -inset-4 bg-accent/10 rounded-full blur-3xl opacity-40 animate-pulse pointer-events-none" />
                        
                        <motion.div
                            className="w-full max-w-[340px] aspect-[4/5] bg-muted/20 backdrop-blur-xl p-2 rounded-[2.5rem] border border-border/40 shadow-2xl relative overflow-hidden group/card cursor-pointer"
                            whileHover={{
                                rotateY: 12,
                                rotateX: -6,
                                scale: 1.03,
                                transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] }
                            }}
                            style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
                            animate={{
                                y: [0, -12, 0],
                                transition: {
                                    duration: 6,
                                    repeat: Infinity,
                                    repeatType: "reverse",
                                    ease: "easeInOut"
                                }
                            }}
                        >
                            {/* Inner Core */}
                            <div className="w-full h-full bg-card/50 dark:bg-card/30 rounded-[calc(2.5rem-0.5rem)] border border-white/10 dark:border-white/5 p-6 flex flex-col justify-between relative overflow-hidden">
                                {/* Radial shine gradient inside */}
                                <div className="absolute -inset-10 bg-radial from-accent/20 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 pointer-events-none" />
                                
                                {/* Top metadata */}
                                <div className="flex justify-between items-center text-[10px] tracking-[0.2em] text-muted-foreground font-semibold uppercase">
                                    <span>Portfolio / 2026</span>
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                </div>
                                
                                {/* Mid Visuals: Abstract Code/AI representations */}
                                <div className="my-auto py-8 space-y-4">
                                    <div className="h-[1px] w-full bg-border/20" />
                                    <div className="text-[11px] text-muted-foreground/80 font-mono text-left space-y-1.5 pl-2 leading-relaxed">
                                        <div>
                                            <span className="text-accent/80 font-semibold">const</span>{' '}
                                            <span className="text-foreground/90">dev</span>{' '}
                                            <span className="text-muted-foreground/60">=</span>{' '}
                                            <span className="text-muted-foreground/60">{'{'}</span>
                                        </div>
                                        <div className="pl-4">
                                            <span className="text-foreground/80">focus</span>
                                            <span className="text-muted-foreground/60">:</span>{' '}
                                            <span className="text-accent">"Full-stack"</span>,
                                        </div>
                                        <div className="pl-4">
                                            <span className="text-foreground/80">stack</span>
                                            <span className="text-muted-foreground/60">:</span>{' '}
                                            <span className="text-muted-foreground/60">[</span>
                                            <span className="text-accent">"React"</span>
                                            <span className="text-muted-foreground/60">,</span>{' '}
                                            <span className="text-accent">"AI"</span>
                                            <span className="text-muted-foreground/60">]</span>,
                                        </div>
                                        <div className="pl-4">
                                            <span className="text-foreground/80">passion</span>
                                            <span className="text-muted-foreground/60">:</span>{' '}
                                            <span className="text-accent">"Premium UI"</span>
                                        </div>
                                        <div>
                                            <span className="text-muted-foreground/60">{'}'};</span>
                                        </div>
                                    </div>
                                    <div className="h-[1px] w-full bg-border/20" />
                                </div>
                                
                                {/* Bottom content */}
                                <div className="space-y-1">
                                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                                        Semyon Lyamichev
                                    </h3>
                                    <p className="text-xs text-muted-foreground font-medium">
                                        AI-Optimized Development
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </SectionReveal>
        </section>
    );
};

export default Hero;
