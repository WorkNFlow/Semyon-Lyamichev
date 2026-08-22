import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export const AwTestimonials: React.FC = () => {
    const { t } = useLanguage();
    const testimonials = t.awwwards.testimonials;

    return (
        <section
            id="testimonials"
            aria-labelledby="testimonials-heading"
            className="py-28 md:py-36 max-w-[1440px] mx-auto px-6 md:px-12 relative"
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 items-end mb-16 md:mb-20">
                <div className="aw-section-num reveal">06 / {testimonials.eyebrow}</div>
                <h2
                    id="testimonials-heading"
                    className="md:col-span-2 text-3xl md:text-6xl font-bold tracking-tight leading-tight text-foreground text-balance reveal"
                    data-delay="1"
                >
                    {testimonials.title}
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.items.map((item, i) => (
                    <div
                        key={item.author + i}
                        className="p-8 md:p-10 rounded-2xl border border-border bg-card/40 backdrop-blur-xl transition-all duration-300 hover:border-accent/40 hover:-translate-y-1 flex flex-col justify-between reveal"
                        data-delay={String(i)}
                    >
                        <div>
                            <div className="text-5xl font-serif text-accent/60 leading-none mb-4" aria-hidden="true">
                                “
                            </div>
                            <blockquote className="text-base md:text-lg text-foreground leading-relaxed italic mb-8">
                                {item.text}
                            </blockquote>
                        </div>

                        <div className="pt-6 border-t border-border">
                            <div className="text-sm font-semibold text-foreground">{item.author}</div>
                            <div className="font-mono text-xs text-muted-foreground mt-1 tracking-wider">
                                {item.role}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AwTestimonials;
