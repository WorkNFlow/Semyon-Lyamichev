import React, { useCallback, useEffect, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

const LOOP_DURATION_SECONDS = 40;
const DEFAULT_ITEMS = [
    'React',
    'TypeScript',
    'Golang',
    'PostgreSQL',
    'Next.js',
    'Tailwind',
    'Python',
    'Node.js',
    'Vite',
    'Rest API',
    'MySQL',
    'Routing',
    'AI Tools',
];

export const AwMarquee: React.FC = () => {
    const { t } = useLanguage();
    const trackRef = useRef<HTMLDivElement>(null);
    const offsetRef = useRef(0);
    const loopWidthRef = useRef(0);
    const factorRef = useRef(1);
    const targetFactorRef = useRef(1);
    const rafIdRef = useRef<number | null>(null);
    const lastTimeRef = useRef<number | null>(null);
    const reducedMotionRef = useRef(false);

    const items = t.awwwards.marqueeItems || DEFAULT_ITEMS;

    const measureLoopWidth = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;

        const children = track.children;
        const halfIndex = Math.floor(children.length / 2);
        const halfStart = children[halfIndex] as HTMLElement | undefined;

        if (halfStart) {
            loopWidthRef.current = halfStart.offsetLeft;
            if (loopWidthRef.current > 0 && offsetRef.current >= loopWidthRef.current) {
                offsetRef.current %= loopWidthRef.current;
            }
        }
    }, []);

    const startLoop = useCallback(() => {
        if (rafIdRef.current !== null || reducedMotionRef.current) return;

        const step = (now: number) => {
            const last = lastTimeRef.current ?? now;
            const dt = Math.min((now - last) / 1000, 0.05);
            lastTimeRef.current = now;

            const target = targetFactorRef.current;
            let factor = factorRef.current;

            if (factor !== target) {
                // Smooth exponential damping for deceleration and acceleration
                const damping = target === 0 ? 5.5 : 4;
                factor += (target - factor) * (1 - Math.exp(-damping * dt));
                if (Math.abs(target - factor) < 0.001) {
                    factor = target;
                }
                factorRef.current = factor;
            }

            const loopWidth = loopWidthRef.current;
            const track = trackRef.current;

            if (track && loopWidth > 0 && factor > 0) {
                const speed = loopWidth / LOOP_DURATION_SECONDS;
                offsetRef.current = (offsetRef.current + speed * factor * dt) % loopWidth;
                track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
            }

            // Stop RAF when fully paused to keep exact position with zero drift
            if (factor === 0 && target === 0) {
                rafIdRef.current = null;
                lastTimeRef.current = null;
                return;
            }

            rafIdRef.current = requestAnimationFrame(step);
        };

        lastTimeRef.current = null;
        rafIdRef.current = requestAnimationFrame(step);
    }, []);

    const stopLoop = useCallback(() => {
        if (rafIdRef.current !== null) {
            cancelAnimationFrame(rafIdRef.current);
            rafIdRef.current = null;
        }
        lastTimeRef.current = null;
    }, []);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        reducedMotionRef.current = mediaQuery.matches;

        measureLoopWidth();

        const track = trackRef.current;
        const resizeObserver =
            track && typeof ResizeObserver !== 'undefined'
                ? new ResizeObserver(() => measureLoopWidth())
                : null;

        if (track && resizeObserver) {
            resizeObserver.observe(track);
        }

        if (!reducedMotionRef.current) {
            startLoop();
        } else if (track) {
            track.style.transform = 'none';
        }

        const handleMotionChange = (e: MediaQueryListEvent) => {
            reducedMotionRef.current = e.matches;
            if (e.matches) {
                stopLoop();
                if (trackRef.current) {
                    trackRef.current.style.transform = 'none';
                }
            } else {
                measureLoopWidth();
                startLoop();
            }
        };

        mediaQuery.addEventListener('change', handleMotionChange);

        return () => {
            stopLoop();
            resizeObserver?.disconnect();
            mediaQuery.removeEventListener('change', handleMotionChange);
        };
    }, [measureLoopWidth, startLoop, stopLoop, items]);

    const handlePointerEnter = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType === 'touch') return;
        targetFactorRef.current = 0;
    }, []);

    const handlePointerLeave = useCallback(
        (e: React.PointerEvent<HTMLDivElement>) => {
            if (e.pointerType === 'touch') return;
            targetFactorRef.current = 1;
            startLoop();
        },
        [startLoop],
    );

    const renderRow = (keyPrefix: string) => (
        <React.Fragment key={keyPrefix}>
            {items.map((item, index) => (
                <React.Fragment key={`${keyPrefix}-${item}-${index}`}>
                    <span className={`whitespace-nowrap ${index % 2 === 0 ? 'stroke font-light' : 'font-light'}`}>
                        {item}
                    </span>
                    <span className="dot" aria-hidden="true" />
                </React.Fragment>
            ))}
        </React.Fragment>
    );

    return (
        <div
            className="aw-marquee select-none"
            aria-label="Technology Stack Banner"
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
        >
            <div className="marquee marquee--smooth">
                <div ref={trackRef} className="marquee-track">
                    {renderRow('row1')}
                    {renderRow('row2')}
                    {renderRow('row3')}
                    {renderRow('row4')}
                </div>
            </div>
        </div>
    );
};

export default AwMarquee;
