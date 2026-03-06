import React, { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionRevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    width?: "fit-content" | "100%";
    once?: boolean;
    margin?: string;
    triggerOnInit?: boolean;
}

export const SectionReveal: React.FC<SectionRevealProps> = ({
    children,
    className,
    delay = 0,
    width = "100%",
    once = true,
    margin = "-100px",
    triggerOnInit = false,
}) => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div style={{ position: "relative", width, overflow: "visible" }} className={className}>
            <motion.div
                variants={{
                    hidden: {
                        opacity: 0,
                        y: shouldReduceMotion ? 0 : 40,
                        scale: shouldReduceMotion ? 1 : 0.98,
                        filter: shouldReduceMotion ? "none" : "blur(8px)",
                    },
                    visible: {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        filter: "blur(0px)",
                    },
                }}
                initial="hidden"
                animate={triggerOnInit ? "visible" : undefined}
                whileInView={!triggerOnInit ? "visible" : undefined}
                transition={{
                    duration: 0.8,
                    delay: delay,
                    ease: [0.21, 0.47, 0.32, 0.98], // Custom premium easing
                    opacity: { duration: 1 },
                    filter: { duration: 1 },
                }}
                viewport={{ once, margin }}
            >
                {children}
            </motion.div>
        </div>
    );
};
