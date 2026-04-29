import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import MinimalHero from '../../components/ui/hero-minimalism';
import Contact from '../../components/Contact';
import { ArrowRight, BookOpen, Code, Rocket } from 'lucide-react';

const CoursePayment: React.FC = () => {
    const { t } = useLanguage();
    const courseT = t.coursePayment;

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Construct the Whop OAuth URL
    // We redirect the user to Whop to login/register, and Whop redirects back to our API callback
    const clientId = import.meta.env.VITE_WHOP_CLIENT_ID || '';
    const appUrl = import.meta.env.VITE_APP_URL || (window.location.origin);
    const redirectUri = `${appUrl}/api/auth/whop/callback`;
    const whopOauthUrl = `https://whop.com/oauth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}`;

    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
            {/* Hero Section */}
            <MinimalHero
                titleStart={courseT.heroTitleStart}
                titleHighlight={courseT.heroTitleHighlight}
                subtitle={courseT.heroSubtitle}
            />

            {/* Course Information & Payment */}
            <section className="py-16 px-4">
                <div className="max-w-5xl mx-auto space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* About Course */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="p-8 bg-card rounded-3xl border border-border shadow-sm flex flex-col justify-center"
                        >
                            <h3 className="text-3xl font-bold mb-6">
                                {courseT.aboutTitle}
                            </h3>
                            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                                {courseT.aboutDescription}
                            </p>
                            
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-foreground">
                                    <div className="p-3 bg-accent/10 text-accent rounded-xl">
                                        <BookOpen className="w-6 h-6" />
                                    </div>
                                    <span className="font-medium text-lg">Пошаговое обучение</span>
                                </div>
                                <div className="flex items-center gap-4 text-foreground">
                                    <div className="p-3 bg-accent/10 text-accent rounded-xl">
                                        <Code className="w-6 h-6" />
                                    </div>
                                    <span className="font-medium text-lg">Практика на реальном проекте</span>
                                </div>
                                <div className="flex items-center gap-4 text-foreground">
                                    <div className="p-3 bg-accent/10 text-accent rounded-xl">
                                        <Rocket className="w-6 h-6" />
                                    </div>
                                    <span className="font-medium text-lg">Деплой и запуск</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Payment CTA */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex flex-col items-center justify-center p-12 bg-secondary/30 rounded-3xl border border-border shadow-sm text-center"
                        >
                            <h4 className="text-4xl font-extrabold text-foreground mb-8">
                                {courseT.priceLabel}
                            </h4>
                            
                            <p className="text-muted-foreground mb-8 max-w-sm">
                                Оплата происходит безопасно через Robokassa. После оплаты вы получите автоматический доступ на платформе Whop.
                            </p>

                            <a
                                href={whopOauthUrl}
                                className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent/90 text-white rounded-full font-bold text-lg transition-transform hover:scale-105 shadow-lg shadow-accent/20 w-full max-w-xs justify-center"
                            >
                                {courseT.buyButton}
                                <ArrowRight className="w-5 h-5" />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Contact />
        </div>
    );
};

export default CoursePayment;
