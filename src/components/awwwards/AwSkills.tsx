import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export const AwSkills: React.FC = () => {
    const { t } = useLanguage();
    const skills = t.awwwards.skills;

    return (
        <section
            id="skills"
            aria-labelledby="skills-heading"
            className="py-28 md:py-36 max-w-[1440px] mx-auto px-6 md:px-12 relative"
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 items-end mb-16 md:mb-20">
                <div className="aw-section-num reveal">02 / {skills.eyebrow}</div>
                <h2
                    id="skills-heading"
                    className="md:col-span-2 text-3xl md:text-6xl font-bold tracking-tight leading-tight text-foreground text-balance reveal"
                    data-delay="1"
                >
                    {skills.title}
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {skills.groups.map((group, i) => (
                    <div
                        key={group.name}
                        className="p-8 md:p-10 rounded-2xl border border-border bg-card/40 backdrop-blur-xl transition-all duration-300 hover:border-accent/30 hover:bg-card/70 reveal flex flex-col justify-between"
                        data-delay={String(i + 1)}
                    >
                        <div>
                            <div className="flex justify-between items-center font-mono text-xs tracking-widest text-accent uppercase mb-8">
                                <span>{group.name}</span>
                                <span className="text-muted-foreground">
                                    {String(group.items.length).padStart(2, '0')}
                                </span>
                            </div>

                            <ul className="flex flex-col gap-3">
                                {group.items.map((item) => (
                                    <li
                                        key={item}
                                        className="text-lg md:text-xl font-normal text-foreground py-3 border-b border-border/60 last:border-0 flex justify-between items-center group cursor-default transition-all duration-200 hover:text-accent hover:pl-2"
                                    >
                                        <span>{item}</span>
                                        <span
                                            className="text-accent opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                                            aria-hidden="true"
                                        >
                                            →
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AwSkills;
