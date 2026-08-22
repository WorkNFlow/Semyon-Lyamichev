import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export const AwExperience: React.FC = () => {
    const { t } = useLanguage();
    const experience = t.awwwards.experience;

    return (
        <section
            id="experience"
            aria-labelledby="experience-heading"
            className="py-28 md:py-36 max-w-[1440px] mx-auto px-6 md:px-12 relative"
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 items-end mb-16 md:mb-20">
                <div className="aw-section-num reveal">04 / {experience.eyebrow}</div>
                <h2
                    id="experience-heading"
                    className="md:col-span-2 text-3xl md:text-6xl font-bold tracking-tight leading-tight text-foreground text-balance reveal"
                    data-delay="1"
                >
                    {experience.title}
                </h2>
            </div>

            <div className="border-l border-border pl-6 md:pl-10 space-y-12 relative ml-2 md:ml-4">
                {experience.items.map((item, i) => (
                    <div
                        key={item.year + i}
                        className="relative group reveal"
                        data-delay={String(i)}
                    >
                        {/* Timeline point */}
                        <div
                            className="absolute -left-[31px] md:-left-[47px] top-1.5 w-3 h-3 rounded-full bg-background border-2 border-accent transition-all duration-300 group-hover:bg-accent group-hover:scale-125 group-hover:shadow-[0_0_15px_var(--accent)]"
                            aria-hidden="true"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline">
                            <div className="md:col-span-2 font-mono text-sm md:text-base font-bold text-accent">
                                {item.year}
                            </div>
                            <div className="md:col-span-10 space-y-2">
                                <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors duration-200">
                                    {item.title}
                                </h3>
                                <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AwExperience;
