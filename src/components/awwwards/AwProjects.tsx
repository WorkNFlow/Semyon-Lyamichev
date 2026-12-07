import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export const AwProjects: React.FC = () => {
    const { t } = useLanguage();
    const projects = t.awwwards.projects;

    const [preview, setPreview] = useState<{ on: boolean; idx: number; x: number; y: number }>({
        on: false,
        idx: 0,
        x: 0,
        y: 0,
    });

    const handleMouseMove = (e: React.MouseEvent) => {
        setPreview((prev) => ({ ...prev, x: e.clientX, y: e.clientY }));
    };

    const projectImages = [
        '/projects/cofoundr.jpeg',
        '/projects/dj-songs-waitlist.jpeg',
        '/projects/picturesque.jpeg',
        '/projects/simon-limon.jpeg',
        '/projects/metaversus.jpeg',
    ];
    const activeProject = projects.items[preview.idx] || projects.items[0];

    return (
        <section
            id="projects"
            aria-labelledby="projects-heading"
            className="py-28 md:py-36 max-w-[1440px] mx-auto px-6 md:px-12 relative"
            onMouseMove={handleMouseMove}
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 items-end mb-16 md:mb-20">
                <div className="aw-section-num reveal">03 / {projects.eyebrow}</div>
                <h2
                    id="projects-heading"
                    className="md:col-span-2 text-3xl md:text-6xl font-bold tracking-tight leading-tight text-foreground text-balance reveal"
                    data-delay="1"
                >
                    {projects.title}
                </h2>
            </div>

            <div className="flex flex-col border-t border-border" role="list">
                {projects.items.map((p, i) => (
                    <a
                        key={p.name}
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="listitem"
                        className="aw-project reveal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        data-delay={String(i)}
                        onMouseEnter={() => setPreview((v) => ({ ...v, on: true, idx: i }))}
                        onMouseLeave={() => setPreview((v) => ({ ...v, on: false }))}
                        aria-label={`${p.name} - ${p.tag} (${p.year})`}
                    >
                        <span className="font-mono text-xs tracking-widest text-muted-foreground">
                            0{i + 1}
                        </span>

                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 min-w-0">
                            <span className="aw-project-name text-2xl md:text-5xl font-semibold tracking-tight text-foreground transition-colors duration-300 shrink-0">
                                {p.name}
                            </span>
                            <span className="text-xs md:text-sm text-muted-foreground line-clamp-1 max-w-lg hidden xl:inline-block">
                                — {p.desc}
                            </span>
                        </div>

                        <span className="hidden sm:inline-block font-mono text-xs uppercase px-3 py-1 rounded-full border border-border text-muted-foreground">
                            {p.tag}
                        </span>

                        <span className="hidden md:inline-block font-mono text-sm text-muted-foreground">
                            {p.year}
                        </span>

                        <span className="aw-project-arrow shrink-0" aria-hidden="true">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path
                                    d="M3 11L11 3M11 3H5M11 3V9"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </span>
                    </a>
                ))}
            </div>

            {/* Mouse follower preview card for visual interest */}
            <div
                className={`aw-preview-card ${preview.on ? 'on' : ''}`}
                aria-hidden="true"
                style={{
                    top: `${preview.y}px`,
                    left: `${preview.x}px`,
                }}
            >
                {/* Background site screenshot */}
                {projectImages[preview.idx % projectImages.length] && (
                    <img
                        src={projectImages[preview.idx % projectImages.length]}
                        alt={activeProject?.name || 'Project Preview'}
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 scale-105"
                    />
                )}

                {/* Gradient overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20" />

                {/* Content over background */}
                <div className="relative z-10 w-full h-full p-4 flex flex-col justify-between">
                    <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-white/90">
                        <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15">
                            {activeProject?.tag}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15">
                            {activeProject?.year}
                        </span>
                    </div>
                    <div className="space-y-1">
                        <div className="font-bold text-sm text-white drop-shadow-md">{activeProject?.name}</div>
                        <div className="text-[11px] text-white/80 line-clamp-1">{activeProject?.desc}</div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                        {activeProject?.stack.map((s) => (
                            <span key={s} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent/20 text-accent backdrop-blur-md border border-accent/40 font-medium">
                                {s}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AwProjects;
