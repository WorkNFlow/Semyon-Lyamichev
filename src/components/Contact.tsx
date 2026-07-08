"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FlipLink } from './ui/flip-links';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionReveal } from './ui/section-reveal';

const Contact: React.FC = () => {
    const { t, language } = useLanguage();
    const contactT = t.contact;

    const contactLinks = [
        { label: contactT.telegram, href: "https://t.me/WorkNFlow" },
        {
            label: contactT.instagram,
            href: language === 'ru'
                ? "https://www.instagram.com/semyon.webdev?igsh=MTFkbm0yeWNiZzJlNw%3D%3D&utm_source=qr"
                : "https://www.instagram.com/semyon_webdev?igsh=dDYxb3NoZGN4bnYw&utm_source=qr"
        },
        { label: contactT.linkedin, href: "https://www.linkedin.com/in/semyon-lyamichev" },
        { label: contactT.email, href: `mailto:${import.meta.env.VITE_SUPPORT_EMAIL || 'semyonlyam.business@gmail.com'}` },
    ];

    return (
        <section id="contact" className="min-h-[100dvh] flex flex-col justify-center py-36 bg-transparent transition-colors duration-300 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-6 text-center w-full relative z-10">
                <SectionReveal>
                    <motion.div
                        initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
                        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
                    >
                        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-linear-to-r from-accent to-teal-400 bg-clip-text text-transparent mb-6">
                            {contactT.title}
                        </h2>
                        <p className="text-lg text-muted-foreground mb-16 max-w-xl mx-auto leading-relaxed">
                            {contactT.subtitle}
                        </p>
                    </motion.div>

                    <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 overflow-hidden py-10">
                        {contactLinks.map((link, index) => (
                            <motion.div
                                key={link.label}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -25 : 25, filter: 'blur(5px)' }}
                                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                                className="relative group"
                            >
                                <FlipLink
                                    href={link.href}
                                    className="text-foreground hover:text-primary transition-colors duration-300"
                                >
                                    {link.label}
                                </FlipLink>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="mt-20 flex flex-col items-center gap-6"
                    >
                        <div className="relative group">
                            {/* Double-Bezel Status Indicator */}
                            <div className="bg-muted/30 dark:bg-muted/10 p-1 rounded-2xl border border-border/40 shadow-sm inline-block backdrop-blur-md">
                                <div className="bg-card dark:bg-card/45 px-6 py-3 rounded-[calc(1rem-0.125rem)] border border-white/5 flex flex-col md:flex-row gap-4 md:gap-8 text-sm text-muted-foreground font-semibold items-center justify-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <div className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                        </div>
                                        {contactT.responseTime}
                                    </div>
                                    <div className="hidden md:block w-px h-4 bg-border self-center" />
                                    <div>
                                        {contactT.timezone}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </SectionReveal>
            </div>
        </section>
    );
};

export default Contact;
