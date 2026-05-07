import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import {
    ArrowRight,
    CheckCircle2,
    Target,
    AlertCircle,
    Layout,
    Zap,
    Users,
    MessageSquare,
    HelpCircle
} from 'lucide-react';
import Contact from '../../components/Contact';
import { FAQAccordion } from '../../components/ui/FAQAccordion';

const CourseLanding: React.FC = () => {
    const { t } = useLanguage();
    const courseT = t.landing; // Using the new landing translation structure

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const whopOauthUrl = `/api/auth/whop-login`;



    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300 overflow-x-hidden">
            {/* --- HERO SECTION --- */}
            <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 pb-16 px-4">
                {/* Background Animation (Simulated Aurora/Glow) */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3],
                            x: [0, 50, 0],
                            y: [0, -30, 0]
                        }}
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-accent/20 rounded-full blur-[64px]"
                        style={{ willChange: "transform, opacity, filter", transform: "translateZ(0)" }}
                    />
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.2, 0.4, 0.2],
                            x: [0, -40, 0],
                            y: [0, 40, 0]
                        }}
                        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute top-[30%] -right-[10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[64px]"
                        style={{ willChange: "transform, opacity, filter", transform: "translateZ(0)" }}
                    />
                </div>

                <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6 md:space-y-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium text-sm mb-4"
                    >
                        <Zap className="w-4 h-4 fill-accent" />
                        <span>{courseT.heroBadge || "Новый поток открыт"}</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-[2rem] sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] break-words"
                    >
                        {courseT.heroTitle.split(' ').map((word, i) => (
                            <React.Fragment key={i}>
                                {word === "ИИ" || word === "AI" ? (
                                    <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500">
                                        {word}
                                    </span>
                                ) : word}
                                {i < courseT.heroTitle.split(' ').length - 1 && ' '}
                            </React.Fragment>
                        ))}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="text-base sm:text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-2"
                    >
                        {courseT.heroSubtitle}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
                    >
                        <a
                            href={whopOauthUrl}
                            className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-accent hover:bg-accent/90 text-white rounded-full font-bold text-base sm:text-lg transition-all hover:scale-105 shadow-[0_0_20px_rgba(var(--accent-rgb),0.3)] overflow-hidden w-full sm:w-auto"
                        >
                            <span className="relative z-10">{courseT.heroCTA}</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                        </a>
                        <p className="text-sm text-muted-foreground">
                            {courseT.heroSubtext || "Оплата через Robokassa • Доступ сразу"}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* --- PROBLEM SECTION --- */}
            <section className="py-24 px-4 bg-secondary/10">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl md:text-5xl font-bold">{courseT.problemTitle}</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{courseT.problemSubtitle}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {courseT.problemList.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-8 rounded-3xl bg-card border border-border/50 hover:border-accent/30 transition-colors group"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <AlertCircle className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- AUDIENCE SECTION --- */}
            <section className="py-24 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl md:text-5xl font-bold">{courseT.audienceTitle}</h2>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6">
                        {courseT.audienceList.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex-1 min-w-[280px] max-w-[320px] p-6 rounded-3xl bg-accent/5 border border-accent/10 hover:bg-accent/10 transition-all text-center"
                            >
                                <div className="w-10 h-10 rounded-full bg-accent/20 text-accent flex items-center justify-center mb-4 mx-auto">
                                    <Target className="w-5 h-5" />
                                </div>
                                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- DIFFERENCES SECTION --- */}
            <section className="py-24 px-4 bg-accent/5 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">{courseT.diffTitle}</h2>

                    <div className="space-y-6">
                        {courseT.diffList.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex flex-col md:flex-row items-center gap-6 p-8 rounded-3xl bg-card border border-border"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-muted-foreground text-sm uppercase tracking-wider font-semibold">
                                        <div className="w-2 h-2 rounded-full bg-red-500" />
                                        Обычно
                                    </div>
                                    <p className="text-lg opacity-60">{item.usual}</p>
                                </div>
                                <div className="hidden md:flex items-center justify-center text-accent">
                                    <ArrowRight className="w-8 h-8" />
                                </div>
                                <div className="flex-1 space-y-4 p-8 rounded-3xl border border-accent/20 bg-accent/5 self-stretch">
                                    <div className="flex items-center gap-2 text-accent text-sm uppercase tracking-wider font-bold">
                                        <div className="w-2 h-2 rounded-full bg-accent" />
                                        На курсе
                                    </div>
                                    <p className="text-xl font-bold">{item.onCourse}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- PROGRAM SECTION --- */}
            <section className="py-24 px-4" id="program">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl md:text-5xl font-bold">{courseT.programTitle}</h2>
                    </div>

                    <div className="space-y-4">
                        {courseT.programList.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="p-6 md:p-8 rounded-3xl bg-secondary/20 border border-border/50 hover:bg-secondary/30 transition-colors"
                            >
                                <div className="flex items-start gap-6">
                                    <div className="text-4xl font-black text-accent/20 select-none pt-3">
                                        {String(index + 1).padStart(2, '0')}
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-xl font-bold">{item.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- FORMAT SECTION --- */}
            <section className="py-24 px-4 bg-secondary/5">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">{courseT.formatTitle}</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-3xl bg-card border border-border space-y-6">
                            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                                <Layout className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold">{courseT.formatPlatform.title}</h3>
                            <p className="text-muted-foreground">{courseT.formatPlatform.description}</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-card border border-accent/30 bg-accent/5 space-y-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-3 bg-accent text-white text-xs font-bold rounded-bl-2xl">
                                Support
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                                <MessageSquare className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold">{courseT.formatSupport.title}</h3>
                            <p className="text-muted-foreground">{courseT.formatSupport.description}</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-card border border-border space-y-6">
                            <div className="w-14 h-14 rounded-2xl bg-green-500/10 text-green-500 flex items-center justify-center">
                                <Users className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold">{courseT.formatAccess.title}</h3>
                            <p className="text-muted-foreground">{courseT.formatAccess.description}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- PRICING SECTION --- */}
            <section className="py-24 px-4">
                <div className="max-w-4xl mx-auto">
                    <div 
                        className="relative p-10 md:p-16 rounded-[40px] bg-card border border-border shadow-2xl overflow-hidden text-center isolate"
                        style={{ 
                            WebkitMaskImage: "-webkit-radial-gradient(white, black)",
                            transform: "translateZ(0)"
                        }}
                    >
                        {/* Glow effect */}
                        <div className="absolute -top-24 -left-24 w-64 h-64 bg-accent/20 rounded-full blur-[64px]" style={{ transform: "translateZ(0)" }} />
                        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-[64px]" style={{ transform: "translateZ(0)" }} />

                        <div className="relative z-10 space-y-8">
                            <h2 className="text-3xl md:text-5xl font-black">{courseT.priceTitle}</h2>

                            <div className="flex items-center justify-center gap-4">
                                <span className="text-5xl md:text-7xl font-black text-foreground">{courseT.priceAmount}</span>
                                <span className="text-xl text-muted-foreground line-through opacity-50">{courseT.priceOld}</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto py-8">
                                {courseT.priceFeatures.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                                        <span className="font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4">
                                <a
                                    href={whopOauthUrl}
                                    className="inline-flex items-center gap-3 px-12 py-5 bg-accent hover:bg-accent/90 text-white rounded-full font-black text-xl transition-all hover:scale-105 shadow-[0_10px_30px_rgba(var(--accent-rgb),0.3)] w-full sm:w-auto"
                                >
                                    {courseT.priceCTA}
                                    <ArrowRight className="w-6 h-6" />
                                </a>
                                <p className="text-sm text-muted-foreground">
                                    {courseT.priceSubtext}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- HOW TO SECTION --- */}
            <section className="py-24 px-4 bg-secondary/10">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">{courseT.howTitle}</h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {courseT.howList.map((item, index) => (
                            <div key={index} className="relative group">
                                {index < courseT.howList.length - 1 && (
                                    <div className="hidden md:block absolute top-10 left-1/2 w-[calc(100%+2rem)] h-px bg-border -z-0" />
                                )}
                                <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                                    <div className="w-20 h-20 rounded-full bg-card border-4 border-background flex items-center justify-center text-2xl font-bold group-hover:bg-accent group-hover:text-white transition-colors duration-300 shadow-xl">
                                        {index + 1}
                                    </div>
                                    <h3 className="text-lg font-bold">{item}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- FAQ SECTION --- */}
            <section className="py-24 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="hidden items-center gap-4 mb-12">
                        <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                            <HelpCircle className="w-6 h-6" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold">FAQ</h2>
                    </div>

                    <FAQAccordion
                        title={courseT.faqTitle}
                        subtitle={courseT.faqSubtitle}
                        items={courseT.faqList.map(item => ({
                            question: item.q,
                            answer: item.a
                        }))}
                    />
                </div>
            </section>

            <Contact />
        </div>
    );
};

export default CourseLanding;
