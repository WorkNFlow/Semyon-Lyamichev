import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export const AwAbout: React.FC = () => {
    const { t } = useLanguage();
    const about = t.awwwards.about;

    return (
        <section
            id="about"
            aria-labelledby="about-heading"
            className="py-28 md:py-36 max-w-[1440px] mx-auto px-6 md:px-12 relative"
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 items-end mb-16 md:mb-20">
                <div className="aw-section-num reveal">01 / {about.eyebrow}</div>
                <h2
                    id="about-heading"
                    className="md:col-span-2 text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-foreground reveal"
                    data-delay="1"
                >
                    {about.title}
                </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                {/* Paragraphs */}
                <div className="lg:col-span-6 space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed reveal">
                    <p>{about.p1}</p>
                    <p>{about.p2}</p>
                    <p>{about.p3}</p>
                </div>

                {/* Stats Grid */}
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    {about.stats.map((stat, i) => (
                        <div
                            key={stat.n + i}
                            className="p-7 md:p-8 rounded-2xl border border-border bg-card/40 backdrop-blur-xl transition-all duration-300 hover:border-accent/40 hover:-translate-y-1 shadow-sm reveal"
                            data-delay={String(i + 1)}
                        >
                            <div className="text-4xl md:text-5xl font-extrabold tracking-tight text-accent mb-3 font-mono">
                                {stat.n}
                            </div>
                            <div className="text-xs md:text-sm text-muted-foreground font-medium leading-snug">
                                {stat.l}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AwAbout;
