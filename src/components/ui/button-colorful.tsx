import React from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

interface ButtonColorfulProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    label?: string;
}

export function ButtonColorful({
    className,
    label = "Explore Components",
    ...props
}: ButtonColorfulProps) {
    return (
        <button
            className={cn(
                "relative h-12 px-8 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105",
                "overflow-hidden isolate",
                "group cursor-pointer",
                className
            )}
            style={{
                background: "linear-gradient(to right, #005f5f, #009090, #00bfbf)",
                boxShadow: "0 0 0 0 transparent",
            }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "0 0 20px 4px rgba(0, 144, 144, 0.45)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "0 0 0 0 transparent";
            }}
            {...props}
        >
            {/* Brighter overlay on hover */}
            <div
                className={cn(
                    "absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300"
                )}
            />

            {/* Content */}
            <div className="relative flex items-center justify-center gap-2">
                <span className="text-white">{label}</span>
                <ArrowUpRight className="w-4 h-4 text-white/90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
        </button>
    );
}

export default ButtonColorful;
