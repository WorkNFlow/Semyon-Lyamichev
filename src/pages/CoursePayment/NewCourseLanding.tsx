import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { Typewriter } from "../../components/ui/typewriter";
import { FAQAccordion } from "../../components/ui/FAQAccordion";
import { FlipLink } from "../../components/ui/flip-links";
import { CourseCinematicPricing } from "./CourseCinematicPricing";
import { COURSE_TRANSLATIONS } from "./course-i18n";
import "./course-new.css";

const MARQUEE_ITEMS = [
  "React",
  "TypeScript",
  "Tailwind",
  "Cursor AI",
  "Vite",
  "GitHub",
  "Vercel",
  "Next.js",
  "MCP",
  "Web AI",
];

export const NewCourseLanding: React.FC = () => {
  const { language } = useLanguage();
  const t = COURSE_TRANSLATIONS[language];

  // Open modules in Program section
  const [openModules, setOpenModules] = useState<number[]>([0]);

  // Active persona in "For Whom" section
  const [activePersonaIdx, setActivePersonaIdx] = useState(0);

  // Auto-rotate personas every 3.2s
  useEffect(() => {
    const timer = setInterval(() => {
      setActivePersonaIdx((prev) => (prev + 1) % t.whom.personas.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [t.whom.personas.length]);

  // Scroll to top on mount & set scroll snap proximity for clean pricing locking
  useEffect(() => {
    window.scrollTo(0, 0);

    const html = document.documentElement;
    const prev = html.style.scrollSnapType;
    html.style.scrollSnapType = "y proximity";
    return () => {
      html.style.scrollSnapType = prev;
    };
  }, []);

  const toggleModule = (idx: number) => {
    setOpenModules((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleProblemMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const telegramCourseUrl = "https://t.me/semyon_webdev_bot?start=web-ai-course";

  const contactLinks = [
    { label: "Telegram", href: "https://t.me/WorkNFlow" },
    {
      label: "Instagram",
      href:
        language === "ru"
          ? "https://www.instagram.com/semyon.dev/"
          : "https://www.instagram.com/semyon_webdev?igsh=dDYxb3NoZGN4bnYw&utm_source=qr",
    },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/semyon-lyamichev" },
    { label: "Email", href: "mailto:semyonlyam.business@gmail.com" },
  ];

  // Exact Marquee rendering logic from the portfolio page
  const renderMarqueeRow = (keyPrefix: string) => (
    <React.Fragment key={keyPrefix}>
      {MARQUEE_ITEMS.map((item, index) => (
        <React.Fragment key={`${keyPrefix}-${item}-${index}`}>
          <span
            className={`whitespace-nowrap ${
              index % 2 === 0 ? "stroke font-light" : "font-light"
            }`}
          >
            {item}
          </span>
          <span className="dot" aria-hidden="true" />
        </React.Fragment>
      ))}
    </React.Fragment>
  );

  return (
    <div className="course-page-new notranslate" translate="no">
      {/* Ambient background glow orb */}
      <div className="course-orb" aria-hidden="true" />

      <div className="course-shell">
        {/* ══════════════════════════════════════════════════════
            HERO SECTION
            ══════════════════════════════════════════════════════ */}
        <section className="course-hero course-wrap">
          {/* Metadata pill tags */}
          <div className="course-hero-meta">
            <span>
              <span className="course-dot" /> {t.meta.tag}
            </span>
            <span>{t.meta.duration}</span>
          </div>

          {/* Giant Typographic Heading with Locked Single-Line Typewriter */}
          <h1 className="course-hero-h1">
            <span>{t.hero.line1}</span>
            <br />
            <em>{t.hero.line2}</em>
            <br />
            <span className="course-typewriter-line text-accent">
              <Typewriter
                key={language}
                text={t.hero.typewriterList}
                speed={70}
                deleteSpeed={35}
                waitTime={2200}
                loop={true}
                showCursor={true}
                cursorChar={<span className="course-caret" />}
                className="inline whitespace-nowrap"
              />
            </span>
          </h1>

          {/* Hero Bottom Bar */}
          <div className="course-hero-foot">
            <p className="course-hero-lede">{t.hero.lede}</p>

            <div className="course-hero-cta">
              <a
                className="course-btn course-btn-primary"
                href={telegramCourseUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{t.hero.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a className="course-btn course-btn-ghost" href="#program">
                <span>{t.hero.cta2}</span>
              </a>
            </div>
          </div>

          <div className="course-scroll-hint" aria-hidden="true">
            <span>{t.hero.scroll}</span>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            01 · PROBLEM SECTION
            ══════════════════════════════════════════════════════ */}
        <section id="problem" className="course-section">
          <div className="course-wrap">
            <div className="course-sec-head">
              <div>
                <div className="course-label">
                  <span className="course-label-num">01</span>
                  <span>{t.problem.label}</span>
                </div>
                <h2 className="course-h2">{t.problem.title}</h2>
              </div>
              <p className="course-lede">{t.problem.lede}</p>
            </div>

            <div className="course-problem-grid">
              {t.problem.cards.map((card, idx) => (
                <div
                  key={idx}
                  className="course-problem-cell"
                  onMouseMove={handleProblemMouseMove}
                >
                  <div className="course-problem-num">{card.num}</div>
                  <h3 className="course-h3">{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            02 · ONE SKILL & PARADIGM SHIFT (Dynamic & Informative)
            ══════════════════════════════════════════════════════ */}
        <section className="course-section">
          <div className="course-wrap">
            <div className="course-label">
              <span className="course-label-num">02</span>
              <span>{t.oneSkill.label}</span>
            </div>

            <p className="course-pull">
              <span className="course-stroke">{t.oneSkill.p1}</span>
              {t.oneSkill.p2}
              <br />
              <strong>{t.oneSkill.p3}</strong>
            </p>

            <div className="course-pull-foot">
              <span>{t.oneSkill.foot}</span>
            </div>

            {/* Double-Bezel Paradigm Shift Interactive Board */}
            <div className="course-shift-outer">
              <div className="course-shift-inner">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-accent/10 text-accent mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      {language === "ru" ? "Эволюция процесса" : "Workflow Evolution"}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      {t.oneSkill.shiftTitle}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground max-w-md">
                    {t.oneSkill.shiftSubtitle}
                  </p>
                </div>

                <div className="course-shift-grid">
                  {/* Traditional Way */}
                  <div className="course-shift-col old-way">
                    <div className="course-shift-header text-muted-foreground">
                      <XCircle className="w-4 h-4 text-destructive/80" />
                      <span>{t.oneSkill.oldWayLabel}</span>
                    </div>

                    <div className="space-y-1">
                      {t.oneSkill.shifts.map((s, idx) => (
                        <div key={idx} className="course-shift-item">
                          <span className="text-destructive/70 shrink-0 font-bold">•</span>
                          <span>{s.before}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* New AI Way */}
                  <div className="course-shift-col new-way">
                    <div className="course-shift-header text-accent">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      <span>{t.oneSkill.newWayLabel}</span>
                    </div>

                    <div className="space-y-1">
                      {t.oneSkill.shifts.map((s, idx) => (
                        <div key={idx} className="course-shift-item font-medium">
                          <span className="text-accent shrink-0 font-bold">✓</span>
                          <span>{s.after}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            MARQUEE SECTION (Portfolio Logic & Compact Styling)
            ══════════════════════════════════════════════════════ */}
        <div className="aw-marquee select-none" aria-label="Technology Stack Banner">
          <div className="marquee">
            <div className="marquee-track">
              {renderMarqueeRow("row1")}
              {renderMarqueeRow("row2")}
              {renderMarqueeRow("row3")}
              {renderMarqueeRow("row4")}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            03 · PROGRAM SECTION (Accordion with Clear Expand/Collapse)
            ══════════════════════════════════════════════════════ */}
        <section id="program" className="course-section">
          <div className="course-wrap">
            <div className="course-sec-head">
              <div>
                <div className="course-label">
                  <span className="course-label-num">03</span>
                  <span>{t.program.label}</span>
                </div>
                <h2 className="course-h2">{t.program.title}</h2>
              </div>
              <p className="course-lede">{t.program.lede}</p>
            </div>

            <div className="course-program-list">
              {t.program.modules.map((mod, idx) => {
                const isOpen = openModules.includes(idx);
                return (
                  <div
                    key={idx}
                    className={`course-prog-row ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleModule(idx)}
                      className="course-prog-header"
                      aria-expanded={isOpen}
                    >
                      <div className="course-prog-num">
                        <span className="hidden sm:inline">{mod.num}</span>
                        <span className="sm:hidden">{`0${idx + 1}`}</span>
                      </div>
                      <div className="course-prog-title">{mod.title}</div>
                      <div className="course-prog-indicator">
                        <span>{isOpen ? t.program.collapseHint : t.program.expandHint}</span>
                        <ChevronDown className="course-prog-icon" />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            transition: {
                              height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                              opacity: { duration: 0.25, delay: 0.05 },
                            },
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                              height: { duration: 0.25, ease: "easeInOut" },
                              opacity: { duration: 0.15 },
                            },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="course-prog-content">
                            <div className="course-prog-inner">
                              <p className="course-prog-desc">{mod.description}</p>

                              {/* Lesson checklist */}
                              <div className="course-prog-lessons">
                                {mod.lessons.map((lesson, lIdx) => {
                                  const colonIdx = lesson.indexOf(":");
                                  if (colonIdx !== -1) {
                                    const prefix = lesson.slice(0, colonIdx);
                                    const rest = lesson.slice(colonIdx);
                                    return (
                                      <div key={lIdx} className="course-prog-lesson-item">
                                        <span className="course-prog-lesson-dot" />
                                        <span>
                                          <strong className="font-semibold text-foreground">{prefix}</strong>
                                          {rest}
                                        </span>
                                      </div>
                                    );
                                  }
                                  return (
                                    <div key={lIdx} className="course-prog-lesson-item">
                                      <span className="course-prog-lesson-dot" />
                                      <span>{lesson}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            04 · FOR WHOM & PERSONAS (Minimalist Word Flip & Slide Motion)
            ══════════════════════════════════════════════════════ */}
        <section id="whom" className="course-section">
          <div className="course-wrap">
            <div className="course-sec-head">
              <div>
                <div className="course-label">
                  <span className="course-label-num">04</span>
                  <span>{t.whom.label}</span>
                </div>
                <h2 className="course-h2">{t.whom.title}</h2>
              </div>
              <p className="course-lede">{t.whom.lede}</p>
            </div>

            {/* Seamless Minimalist Animated Profession Block */}
            <div className="mb-14 pt-1 pb-6 border-b border-border/70">
              {/* Static Prompt + Inline Animated Profession */}
              <p className="text-xl sm:text-2xl md:text-3xl font-light mb-3 flex flex-wrap items-baseline gap-x-2" style={{ color: 'var(--course-muted)' }}>
                <span>
                  {language === "ru"
                    ? "Web AI для тебя, если ты"
                    : "This course is for you if you are"}
                </span>
                <span className="inline-flex align-baseline">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activePersonaIdx}
                      initial={{ y: 24, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -24, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block font-extrabold tracking-tight text-accent"
                    >
                      {t.whom.personas[activePersonaIdx]?.role}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </p>

              {/* Sub-phrase: fades in from below as word changes */}
              <div className="min-h-[2.8rem] sm:min-h-[2rem] flex items-center mt-3">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activePersonaIdx}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{
                      duration: 0.32,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-base sm:text-xl text-foreground/85 font-normal leading-relaxed flex items-center gap-2"
                  >
                    <span className="text-accent font-bold shrink-0">✓</span>
                    {t.whom.personas[activePersonaIdx]?.desc}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* 4 Outcome Cards */}
            <div className="course-whom-grid">
              {t.whom.outcomes.map((item, idx) => (
                <div key={idx} className="course-whom-cell">
                  <span className="course-whom-num">{item.num}</span>
                  <div>
                    <h3 className="course-h3">{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            05 · PRICING SECTION (Curtain Parallax + Snapping + FOMO Card)
            ══════════════════════════════════════════════════════ */}
        <CourseCinematicPricing />

        {/* ══════════════════════════════════════════════════════
            06 · FAQ SECTION (Preserved Smooth Component + New Aesthetics)
            ══════════════════════════════════════════════════════ */}
        <section id="faq" className="course-section" key={language}>
          <div className="course-wrap">
            <div className="course-sec-head">
              <div>
                <div className="course-label">
                  <span className="course-label-num">06</span>
                  <span>{t.faq.label}</span>
                </div>
                <h2 className="course-h2">{t.faq.title}</h2>
              </div>
              <p className="course-lede">{t.faq.lede}</p>
            </div>

            {/* Using the Framer Motion FAQAccordion component as requested */}
            <div className="max-w-4xl mx-auto w-full">
              <FAQAccordion
                key={language}
                title=""
                subtitle=""
                className="py-0 px-0 max-w-full"
                items={t.faq.items.map((item) => ({
                  question: item.q,
                  answer: item.a,
                }))}
              />
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            07 · CONTACT SECTION (FlipLinks + Upgraded Live Status)
            ══════════════════════════════════════════════════════ */}
        <section id="contact" className="course-contact course-wrap">
          <div>
            <h2 className="course-h2 course-contact-title">{t.contact.title}</h2>
            <p className="course-contact-lede">{t.contact.subtitle}</p>
          </div>

          {/* FlipLink Kinetic Links */}
          <div className="course-contact-links">
            {contactLinks.map((link) => (
              <FlipLink
                key={link.label}
                href={link.href}
                className="text-foreground hover:text-accent transition-colors duration-300"
              >
                {link.label}
              </FlipLink>
            ))}
          </div>

          {/* Live Status Badge */}
          <div className="course-contact-status">
            <span className="inline-flex items-center gap-2">
              <span className="course-live-dot" />
              <span>{t.contact.response}</span>
            </span>
            <span className="course-status-divider" />
            <span className="font-mono text-xs">{t.contact.timezone}</span>
          </div>
        </section>
      </div>
    </div>
  );
};

export default NewCourseLanding;
