import { useEffect, useRef, useState } from 'react';

export type WordHeroPageProps = {
  prefix?: string;
  items?: string[];
  tagline?: string;
};

export function WordHeroPage({
  prefix = 'Web AI для тебя, если ты',
  items = [
    'студент',
    'дизайнер',
    'строитель',
    'амбициозный человек',
    'хочешь развивать своё дело',
    'хочешь использовать ИИ в работе',
    'готов учиться новому',
    'думаешь о заработке на фрилансе',
    'готов получить востребованный навык',
  ],
  tagline = 'Подойдет абсолютно каждому, даже если ты ни разу не видел код своими глазами',
}: WordHeroPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState<'words' | 'tagline'>('words');
  const [taglineProgress, setTaglineProgress] = useState(0); // 0→1

  // Each item gets 60vh of scroll space; tagline reveal takes 120vh
  const VH_PER_ITEM = 60;
  const TAGLINE_VH = 120;
  const totalVh = items.length * VH_PER_ITEM + TAGLINE_VH;

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;

      const scrolledIn = -el.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const wordZonePx = items.length * (VH_PER_ITEM / 100) * vh;

      if (scrolledIn <= 0) {
        setActiveIndex(0);
        setPhase('words');
        setTaglineProgress(0);
        return;
      }

      if (scrolledIn < wordZonePx) {
        const idx = Math.min(
          Math.floor(scrolledIn / (wordZonePx / items.length)),
          items.length - 1
        );
        setActiveIndex(idx);
        setPhase('words');
        setTaglineProgress(0);
      } else {
        setActiveIndex(items.length - 1);
        const p = Math.min((scrolledIn - wordZonePx) / (TAGLINE_VH / 100 * vh), 1);
        setTaglineProgress(p);
        if (p > 0.15) setPhase('tagline');
        else setPhase('words');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on mount
    return () => window.removeEventListener('scroll', onScroll);
  }, [items.length]);

  // Cross-fade opacities
  const wordsOpacity = phase === 'words' ? 1 : Math.max(0, 1 - taglineProgress * 4);
  const tagOpacity = Math.min(1, Math.max(0, (taglineProgress - 0.25) * 4));

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: `${totalVh}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* ── Grid background ── */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, color-mix(in srgb, var(--foreground) 6%, transparent) 1px, transparent 1px),
              linear-gradient(to bottom, color-mix(in srgb, var(--foreground) 6%, transparent) 1px, transparent 1px)
            `,
            backgroundSize: '45px 45px',
            maskImage: 'linear-gradient(-25deg, transparent 10%, white 60%)',
          }}
        />

        {/* ── WORDS layer ── */}
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 px-4"
          style={{
            opacity: wordsOpacity,
            transition: 'opacity 0.35s ease',
            pointerEvents: phase === 'words' ? 'auto' : 'none',
          }}
        >
          {/* Prefix */}
          <div
            className="font-bold text-foreground/85 text-center text-lg sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl"
            style={{ lineHeight: 1.2 }}
          >
            {prefix}
          </div>

          {/*
            Word slot — SAME responsive sizes, ONE line tall.
            Width is determined by the longest word via a hidden "sizer" element.
          */}
          <div
            className="relative text-accent font-bold text-center text-lg sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl"
            style={{ lineHeight: 1.2 }}
          >
            {/*
              Invisible sizer: renders the longest word so the container has a real width.
              We pick the longest string as the reference.
            */}
            <div
              aria-hidden="true"
              style={{ visibility: 'hidden', whiteSpace: 'nowrap' }}
            >
              {items.reduce((a, b) => (a.length > b.length ? a : b))}
            </div>

            {/* Sliding words — each absolutely positioned over the sizer */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ lineHeight: 1.2 }}
            >
              {items.map((word, i) => (
                <div
                  key={i}
                  className="absolute inset-x-0 whitespace-nowrap text-center"
                  style={{
                    transform: `translateY(${(i - activeIndex) * 110}%)`,
                    transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                    lineHeight: 1.2,
                    top: 0,
                  }}
                >
                  {word}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── TAGLINE layer ── */}
        <div
          className="absolute inset-0 z-20 flex items-center justify-center px-6 bg-background"
          style={{
            opacity: tagOpacity,
            transition: 'opacity 0.35s ease',
            pointerEvents: tagOpacity > 0.5 ? 'auto' : 'none',
          }}
        >
          <p
            className="font-bold text-foreground text-center text-lg sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl"
            style={{
              lineHeight: 1.25,
              maxWidth: '90%',
            }}
          >
            {tagline}
          </p>
        </div>

      </div>
    </div>
  );
}
