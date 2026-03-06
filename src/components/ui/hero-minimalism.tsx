"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { BGPattern } from "@/components/ui/bg-pattern";

interface MinimalHeroProps {
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
}

export default function MinimalHero({ titleStart, titleHighlight, subtitle }: MinimalHeroProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Use theme class from document
        const isDark = document.documentElement.classList.contains('dark');
        // Dark mode uses light particles, light mode uses dark particles
        const particleColor = isDark ? "250, 250, 250" : "10, 10, 10";

        const setSize = () => {
            const parent = canvas.parentElement;
            if (parent) {
                // To cover the full hero section
                canvas.width = parent.clientWidth;
                canvas.height = parent.clientHeight;
            } else {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }
        };
        setSize();

        type Particle = {
            x: number;
            y: number;
            speed: number;
            opacity: number;
            fadeDelay: number;
            fadeStart: number;
            fadingOut: boolean;
        };

        let particles: Particle[] = [];
        let raf = 0;

        const count = () => Math.floor((canvas.width * canvas.height) / 7000);

        const make = (): Particle => {
            const fadeDelay = Math.random() * 600 + 100;
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                speed: Math.random() / 5 + 0.1,
                opacity: isDark ? 0.7 : 0.4,
                fadeDelay,
                fadeStart: Date.now() + fadeDelay,
                fadingOut: false,
            };
        };

        const reset = (p: Particle) => {
            p.x = Math.random() * canvas.width;
            p.y = Math.random() * canvas.height;
            p.speed = Math.random() / 5 + 0.1;
            p.opacity = isDark ? 0.7 : 0.4;
            p.fadeDelay = Math.random() * 600 + 100;
            p.fadeStart = Date.now() + p.fadeDelay;
            p.fadingOut = false;
        };

        const init = () => {
            particles = [];
            for (let i = 0; i < count(); i++) particles.push(make());
        };

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => {
                p.y -= p.speed;
                if (p.y < 0) reset(p);
                if (!p.fadingOut && Date.now() > p.fadeStart) p.fadingOut = true;
                if (p.fadingOut) {
                    p.opacity -= 0.008;
                    if (p.opacity <= 0) reset(p);
                }
                ctx.fillStyle = `rgba(${particleColor}, ${p.opacity})`;
                ctx.fillRect(p.x, p.y, 1.2, Math.random() * 2 + 1);
            });
            raf = requestAnimationFrame(draw);
        };

        const onResize = () => {
            setSize();
            init();
        };

        // Use ResizeObserver to watch the parent container instead of just window resize
        const resizeObserver = new ResizeObserver(() => {
            onResize();
        });

        if (canvas.parentElement) {
            resizeObserver.observe(canvas.parentElement);
        } else {
            window.addEventListener("resize", onResize);
        }

        init();
        raf = requestAnimationFrame(draw);

        return () => {
            if (canvas.parentElement) {
                resizeObserver.disconnect();
            }
            window.removeEventListener("resize", onResize);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <section className="relative w-full overflow-hidden flex items-center justify-center min-h-screen">
            <BGPattern variant="grid" mask="fade-edges" size={80} className="opacity-100" />

            <style>{`
        /* accent lines container */
        .accent-lines {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        /* base line visuals */
        .hline, .vline {
          position: absolute;
          background: rgba(150, 150, 150, 0.2);
          will-change: transform, opacity;
        }

        /* horizontal lines */
        .hline {
          height: 1px; left: 0; right: 0;
          transform: scaleX(0);
          transform-origin: 50% 50%;
          animation: drawX 800ms cubic-bezier(.22,.61,.36,1) forwards;
        }
        .hline:nth-child(1){ top: 20%; animation-delay: 150ms; }
        .hline:nth-child(2){ top: 50%; animation-delay: 280ms; }
        .hline:nth-child(3){ top: 80%; animation-delay: 410ms; }

        /* vertical lines */
        .vline {
          width: 1px; top: 0; bottom: 0;
          transform: scaleY(0);
          transform-origin: 50% 0%;
          animation: drawY 900ms cubic-bezier(.22,.61,.36,1) forwards;
        }
        .vline:nth-child(4){ left: 20%; animation-delay: 520ms; }
        .vline:nth-child(5){ left: 50%; animation-delay: 640ms; }
        .vline:nth-child(6){ left: 80%; animation-delay: 760ms; }

        /* subtle gradient shimmer while drawing */
        .hline::after, .vline::after{
          content:"";
          position:absolute;
          inset:0;
          background: linear-gradient(90deg, transparent, rgba(150,150,150,.3), transparent);
          opacity:0;
          animation: shimmer 900ms ease-out forwards;
        }
        .hline:nth-child(1)::after{ animation-delay: 150ms; }
        .hline:nth-child(2)::after{ animation-delay: 280ms; }
        .hline:nth-child(3)::after{ animation-delay: 410ms; }
        .vline:nth-child(4)::after{ animation-delay: 520ms; }
        .vline:nth-child(5)::after{ animation-delay: 640ms; }
        .vline:nth-child(6)::after{ animation-delay: 760ms; }

        /* keyframes */
        @keyframes drawX {
          0% { transform: scaleX(0); opacity: 0; }
          60% { opacity: 1; }
          100% { transform: scaleX(1); opacity: 1; }
        }
        @keyframes drawY {
          0% { transform: scaleY(0); opacity: 0; }
          60% { opacity: 1; }
          100% { transform: scaleY(1); opacity: 1; }
        }
        @keyframes shimmer {
          0% { opacity: 0; }
          30% { opacity: .5; }
          100% { opacity: 0; }
        }
      `}</style>

            {/* Particles */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-60 z-0" />

            {/* Accent Lines */}
            <div className="accent-lines z-0">
                <div className="hline" />
                <div className="hline" />
                <div className="hline" />
                <div className="vline" />
                <div className="vline" />
                <div className="vline" />
            </div>

            {/* Hero Content positioned above the canvas */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 drop-shadow-sm"
                >
                    {titleStart}
                    <span className="text-accent bg-clip-text">
                        {titleHighlight}
                    </span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto drop-shadow-sm"
                >
                    {subtitle}
                </motion.p>
            </div>
        </section>
    );
}
