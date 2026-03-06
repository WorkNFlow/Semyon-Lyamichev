import { cn } from "@/lib/utils";

interface FlipLinkProps {
    children: string;
    href: string;
    className?: string;
}

export const FlipLink = ({ children, href, className }: FlipLinkProps) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                "group relative block overflow-hidden whitespace-nowrap text-4xl font-black uppercase sm:text-7xl md:text-8xl lg:text-9xl",
                className
            )}
            style={{
                lineHeight: 1,
            }}
        >
            <div className="flex">
                {children.split("").map((letter, i) => (
                    <span
                        key={i}
                        className="inline-block transition-transform duration-300 ease-in-out group-hover:-translate-y-[110%]"
                        style={{
                            transitionDelay: `${i * 25}ms`,
                        }}
                    >
                        {letter === " " ? "\u00A0" : letter}
                    </span>
                ))}
            </div>
            <div className="absolute inset-0 flex">
                {children.split("").map((letter, i) => (
                    <span
                        key={i}
                        className="inline-block translate-y-[110%] transition-transform duration-300 ease-in-out group-hover:translate-y-0"
                        style={{
                            transitionDelay: `${i * 25}ms`,
                        }}
                    >
                        {letter === " " ? "\u00A0" : letter}
                    </span>
                ))}
            </div>
        </a>
    );
};
