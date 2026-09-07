import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { COURSE_TRANSLATIONS } from "./course-i18n";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const MarqueePhrases = ({ phrases }: { phrases: string[] }) => (
  <div className="flex items-center space-x-12 px-6 select-none shrink-0">
    {phrases.map((phrase, idx) => (
      <React.Fragment key={idx}>
        <span>{phrase}</span>
        <span className="text-accent opacity-70">✦</span>
      </React.Fragment>
    ))}
  </div>
);

export const CourseCinematicPricing: React.FC = () => {
  const { language } = useLanguage();
  const t = COURSE_TRANSLATIONS[language];
  const priceT = t.pricing;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // FOMO Countdown: calculates remaining time to next occurrence of the current weekday (00:00)
  const [fomoTime, setFomoTime] = useState({
    days: 6,
    hours: 12,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      // Target is 7 days from start of today at 00:00:00
      const target = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 7,
        0,
        0,
        0,
        0
      );
      const diff = Math.max(0, target.getTime() - now.getTime());

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setFomoTime({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      // Background Parallax for giant text
      if (giantTextRef.current) {
        gsap.fromTo(
          giantTextRef.current,
          { y: "14vh", scale: 0.85, opacity: 0 },
          {
            y: "0vh",
            scale: 1,
            opacity: 1,
            ease: "power1.out",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top 85%",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        );
      }

      // Content Reveal
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top 55%",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        );
      }

      // Scroll Snapping / Sticking to lock in place
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: "top 25%",
        end: "bottom bottom",
        snap: {
          snapTo: 1,
          duration: { min: 0.25, max: 0.6 },
          ease: "power2.inOut",
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const marqueePhrases =
    language === "ru"
      ? [
          "Работа с новейшими технологиями",
          "Полная независимость от разработчиков",
          "Быстрый запуск и тест гипотез",
          "Экономия на создании команды",
          "Системный подход к AI-разработке",
          "Реальный продукт в портфолио",
          "Мышление на шаг впереди рынка",
        ]
      : [
          "Working with Cutting-Edge Tech",
          "Independence from Developers",
          "Rapid Launch & Validation",
          "Saving on Team Budgets",
          "Systemic AI-Powered Approach",
          "Real Product in Portfolio",
          "Thinking One Step Ahead",
        ];

  const whopOauthUrl = `/api/auth/whop-login`;
  const ctaUrl =
    language === "ru"
      ? "https://t.me/semyon_webdev_bot?start=web-ai-course"
      : whopOauthUrl;

  return (
    <div
      id="pricing"
      ref={wrapperRef}
      className="relative min-h-screen w-full flex flex-col justify-center py-16 sm:py-24 overflow-hidden bg-background text-foreground"
    >
      {/* Subtle radial aurora glow */}
      <div
        className="absolute left-1/2 top-1/2 h-[70vh] w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] pointer-events-none z-0 opacity-20 dark:opacity-30"
        style={{
          background:
            "radial-gradient(circle, var(--accent, #009090), transparent 65%)",
        }}
      />

      {/* Giant background typography */}
      <div
        ref={giantTextRef}
        className="absolute -bottom-[4vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none font-black tracking-tighter"
        style={{
          fontSize: "25vw",
          lineHeight: 0.75,
          color: "transparent",
          WebkitTextStroke:
            "1px color-mix(in srgb, var(--foreground) 6%, transparent)",
          backgroundImage:
            "linear-gradient(180deg, color-mix(in srgb, var(--foreground) 10%, transparent) 0%, transparent 65%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        WEBAI
      </div>

      {/* Diagonal Sleek Animated Marquee (Top) */}
      <div className="absolute top-6 sm:top-12 left-0 w-full overflow-hidden border-y border-border/50 bg-background/70 backdrop-blur-md py-3.5 z-10 -rotate-2 scale-105 select-none">
        <div className="animate-footer-scroll-marquee text-xs font-mono font-semibold tracking-[0.25em] text-muted-foreground uppercase">
          <MarqueePhrases phrases={marqueePhrases} />
          <MarqueePhrases phrases={marqueePhrases} />
        </div>
      </div>

      {/* Main Center: High-End Integrated Pricing Card Composition */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 sm:px-6 mt-16 sm:mt-20 w-full max-w-6xl mx-auto"
      >
        {/* Double-Bezel Card Outer Shell */}
        <div className="w-full p-2 sm:p-3 rounded-[28px] sm:rounded-[32px] bg-black/5 dark:bg-white/5 border border-border/60 backdrop-blur-xl shadow-2xl transition-all duration-700">
          {/* Inner Enclosure */}
          <div className="p-5 sm:p-8 md:p-12 rounded-[20px] sm:rounded-[24px] bg-card border border-border flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-14 justify-between items-stretch">
            {/* Left Column: Editorial Headline, Lede, and Benefits List */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground mb-3 sm:mb-4">
                  <span className="w-6 h-[1px] bg-accent" />
                  <span className="text-accent font-bold">05</span>
                  <span>{priceT.label}</span>
                </div>

                <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.05]">
                  {priceT.title}
                </h2>

                <p className="text-xs sm:text-base text-muted-foreground mt-2.5 sm:mt-3 leading-relaxed max-w-lg">
                  {priceT.lede}
                </p>
              </div>

              {/* Benefits List with Accent Arrows */}
              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-border space-y-2.5 sm:space-y-3.5">
                {priceT.includes.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-baseline gap-2.5 sm:gap-3 text-xs sm:text-sm text-foreground/85"
                  >
                    <span className="text-accent font-mono font-bold text-sm sm:text-base shrink-0">
                      →
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Elevated Price Card */}
            <div
              className="lg:w-[400px] p-5 sm:p-8 rounded-[18px] sm:rounded-[20px] bg-background/80 dark:bg-card/90 border border-border flex flex-col justify-between relative overflow-hidden"
              style={{
                boxShadow:
                  "0 24px 60px -25px color-mix(in srgb, var(--accent, #009090) 35%, transparent), 0 1px 0 rgba(255,255,255,0.1) inset",
              }}
            >
                {/* Gradient top border line */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, var(--accent, #009090) 50%, transparent)",
                  }}
                />

                <div>
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase bg-accent/12 text-accent border border-accent/25 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    {priceT.tag}
                  </div>

                  <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                    {priceT.name}
                  </div>

                  <div className="text-xs text-muted-foreground mt-1.5">
                    {priceT.sub}
                  </div>

                  {/* Pricing Display with Proportional Ruble and Tight Spacing */}
                  <div className="mt-5 mb-2">
                    <div className="flex items-baseline">
                      <span className="text-5xl sm:text-6xl font-black tracking-tighter text-foreground leading-none">
                        {priceT.amount}
                      </span>
                      <span className="text-3xl sm:text-4xl font-extrabold text-accent ml-2 self-baseline leading-none">
                        {priceT.currency}
                      </span>
                    </div>

                    {/* FOMO Countdown Timer (snug, no fake strikethrough, no extra gap) */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-[11px] sm:text-xs font-semibold mt-3 tracking-tight">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping shrink-0" />
                      <span>
                        {language === "ru"
                          ? `Цена увеличится через: ${fomoTime.days}д ${fomoTime.hours}ч ${fomoTime.minutes}м ${fomoTime.seconds}с`
                          : `Price increases in: ${fomoTime.days}d ${fomoTime.hours}h ${fomoTime.minutes}m ${fomoTime.seconds}s`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action CTA & Guarantee */}
                <div className="space-y-3 pt-5">
                  <a
                    href={ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-accent hover:opacity-95 text-white font-bold rounded-full text-base transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <span>{priceT.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <p className="text-center font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground">
                    {priceT.guarantee}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Small bottom clearance */}
        <div className="h-6" />
      </div>
  );
};

export default CourseCinematicPricing;
