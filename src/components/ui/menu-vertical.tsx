"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type MenuItem = {
    label: string;
    id: string;
};

interface MenuVerticalProps {
    menuItems: MenuItem[];
    onItemClick: (id: string) => void;
    activeId?: string;
    color?: string;
    skew?: number;
    className?: string;
}

export const MenuVertical = ({
    menuItems = [],
    onItemClick,
    activeId,
    color = "#009090", // Project accent color
    skew = 0,
    className,
}: MenuVerticalProps) => {
    return (
        <div className={cn("flex flex-col gap-6", className)}>
            {menuItems.map((item, index) => {
                const isActive = activeId === item.id;

                return (
                    <motion.div
                        key={`${item.id}-${index}`}
                        className="group/nav flex items-center gap-4 cursor-pointer"
                        initial="initial"
                        whileHover="hover"
                        onClick={() => onItemClick(item.id)}
                    >
                        <motion.div
                            variants={{
                                initial: { x: "-100%", color: "inherit", opacity: 0 },
                                hover: { x: 0, color, opacity: 1 },
                            }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="z-0"
                        >
                            <ArrowRight strokeWidth={3} className="size-8" />
                        </motion.div>

                        <motion.button
                            variants={{
                                initial: { x: -40, color: "inherit" },
                                hover: { x: 0, color, skewX: skew },
                            }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className={cn(
                                "font-bold text-4xl no-underline text-left transition-colors",
                                isActive ? "text-accent" : "text-gray-900 dark:text-zinc-50"
                            )}
                        >
                            {item.label}
                        </motion.button>
                    </motion.div>
                );
            })}
        </div>
    );
};
