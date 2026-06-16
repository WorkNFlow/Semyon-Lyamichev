"use client";

import { cn } from "@/lib/utils";

interface DisplayCardProps {
  className?: string;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  moduleNumber?: number;
  titleClassName?: string;
  style?: React.CSSProperties;
}

export function DisplayCard({
  className,
  icon,
  title,
  description,
  moduleNumber,
  titleClassName,
  style,
}: DisplayCardProps) {
  return (
    <div
      style={style}
      className={cn(
        "relative flex h-36 w-[22rem] -skew-y-[8deg] select-none flex-col justify-between rounded-xl border-2 px-4 py-3 transition-all duration-700 after:absolute after:-right-1 after:top-[-5%] after:h-[110%] after:w-[20rem] after:bg-gradient-to-l after:from-background after:to-transparent after:content-[''] [&>*]:flex [&>*]:gap-2",
        className
      )}
    >
      <div className="flex justify-between items-start w-full z-10">
        <div className="flex flex-col gap-1">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
            Модуль {moduleNumber}
          </p>
          <p className={cn("text-lg font-medium text-foreground", titleClassName)}>
            {title}
          </p>
        </div>
        <span className="relative inline-block rounded-full bg-accent/10 p-2 text-accent border border-accent/20">
          {icon}
        </span>
      </div>
      <p className="whitespace-nowrap text-sm text-muted-foreground z-10">{description}</p>
    </div>
  );
}

interface DisplayCardsProps {
  cards: DisplayCardProps[];
  activeIndex: number;
}

export default function DisplayCards({ cards, activeIndex }: DisplayCardsProps) {
  const cardTransforms = [
    { base: "translate-x-0 translate-y-0", active: "-translate-y-10" },
    { base: "translate-x-6 translate-y-6", active: "translate-x-6 -translate-y-4" },
    { base: "translate-x-12 translate-y-12", active: "translate-x-12 translate-y-2" },
    { base: "translate-x-18 translate-y-18", active: "translate-x-18 translate-y-8" },
  ];

  return (
    <div className="grid [grid-template-areas:'stack'] place-items-center opacity-100 animate-in fade-in-0 duration-700 w-full md:w-auto overflow-visible py-16">
      {cards.map((cardProps, index) => {
        const isActive = index === activeIndex;
        const transform = isActive ? cardTransforms[index].active : cardTransforms[index].base;
        
        return (
          <DisplayCard 
            key={index} 
            {...cardProps} 
            moduleNumber={index + 1}
            style={{ zIndex: index }}
            className={cn(
              "[grid-area:stack] before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 before:transition-opacity before:duration-700 before:left-0 before:top-0 transition-all duration-700 shadow-xl",
              transform,
              isActive 
                ? "grayscale-0 before:opacity-0 border-accent/50 bg-card scale-105 shadow-accent/20" 
                : "grayscale-[100%] before:opacity-100 border-border bg-card/80",
              cardProps.className
            )}
          />
        );
      })}
    </div>
  );
}
