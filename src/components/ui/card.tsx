import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const cardVariants = cva("w-full relative", {
    variants: {
        variant: {
            default: [
                "border rounded-lg",
                "border-border",
                "bg-card",
            ],
            dots: [
                "relative mx-auto w-full",
                "rounded-lg border border-dashed",
                "border-border",
                "px-4 sm:px-6 md:px-8",
            ],
            gradient: ["relative mx-auto w-full", "px-4 sm:px-6 md:px-8"],
            plus: [
                "border border-dashed",
                "border-border",
                "relative",
            ],
            neubrutalism: [
                "border-[0.5px]",
                "border-border",
                "relative",
                "shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]",
                "dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.2)]",
            ],
            inner: [
                "border-[0.5px] rounded-sm p-2",
                "border-border",
            ],
            lifted: [
                "border rounded-xl",
                "border-border",
                "relative",
                "shadow-sm",
                "bg-muted/50",
            ],
            corners: [
                "border-2 rounded-md",
                "border-border",
                "relative",
            ],
        },
    },
    defaultVariants: {
        variant: "default",
    },
})

export interface CardProps
    extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
    title?: string
    description?: string
}

const CardContent = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6", className)} {...props}>
        {props.children}
    </div>
))
CardContent.displayName = "CardContent"

const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant, title, description, children, ...props }, ref) => {
        const DotsPattern = () => {
            const sharedClasses =
                "rounded-full outline-8 outline-background sm:my-6 md:my-8 size-1 my-4 bg-green-400"

            return (
                <>
                    <div className="absolute left-0 top-4 z-0 h-px w-full bg-border sm:top-6 md:top-8" />
                    <div className="absolute bottom-4 left-0 z-0 h-px w-full bg-border sm:bottom-6 md:bottom-8" />

                    <div className="relative w-full border-x border-border">
                        <div className="absolute z-0 grid h-full w-full items-center">
                            <section className="absolute z-0 grid h-full w-full grid-cols-2 place-content-between">
                                <div className={`${sharedClasses} -translate-x-[2.5px]`} />
                                <div
                                    className={`${sharedClasses} translate-x-[2.5px] place-self-end`}
                                />
                                <div className={`${sharedClasses} -translate-x-[2.5px]`} />
                                <div
                                    className={`${sharedClasses} translate-x-[2.5px] place-self-end`}
                                />
                            </section>
                        </div>

                        <div className="relative z-20 mx-auto py-8">
                            <CardContent>
                                {title && (
                                    <h3 className="text-lg font-bold mb-1 text-foreground">
                                        {title}
                                    </h3>
                                )}
                                {description && (
                                    <p className="text-muted-foreground">
                                        {description}
                                    </p>
                                )}
                                {children}
                            </CardContent>
                        </div>
                    </div>
                </>
            )
        }

        const content = (
            <CardContent>
                {title && (
                    <h3 className="text-lg font-bold mb-1 text-foreground">
                        {title}
                    </h3>
                )}
                {description && (
                    <p className="text-muted-foreground">{description}</p>
                )}
                {children}
            </CardContent>
        )

        const GradientLines = () => (
            <>
                <div className="absolute left-0 top-4 z-0 h-px w-full bg-linear-to-l from-border/20 via-border/50 to-border sm:top-6 md:top-8" />
                <div className="absolute bottom-4 left-0 z-0 h-px w-full bg-linear-to-r from-border/20 via-border/50 to-border sm:bottom-6 md:bottom-8" />
                <div className="relative w-full border-x border-border/50">
                    <div className="absolute inset-y-0 left-0 w-px bg-linear-to-t from-border/20 via-border/50 to-border" />
                    <div className="absolute inset-y-0 right-0 w-px bg-linear-to-t from-border/20 via-border/50 to-border" />
                    <div className="relative z-20 mx-auto py-8">{content}</div>
                </div>
            </>
        )

        const PlusIcons = () => (
            <>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    width={24}
                    height={24}
                    strokeWidth="1"
                    stroke="currentColor"
                    className="text-foreground size-6 absolute -top-3 -left-3"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v12m6-6H6"
                    />
                </svg>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    width={24}
                    height={24}
                    strokeWidth="1"
                    stroke="currentColor"
                    className="text-foreground size-6 absolute -top-3 -right-3"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v12m6-6H6"
                    />
                </svg>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    width={24}
                    height={24}
                    strokeWidth="1"
                    stroke="currentColor"
                    className="text-foreground size-6 absolute -bottom-3 -left-3"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v12m6-6H6"
                    />
                </svg>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    width={24}
                    height={24}
                    strokeWidth="1"
                    stroke="currentColor"
                    className="text-foreground size-6 absolute -bottom-3 -right-3"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v12m6-6H6"
                    />
                </svg>
            </>
        )

        const CornerBorders = () => (
            <>
                <div className="border-border size-6 absolute -top-0.5 -left-0.5 border-l-2 border-t-2 rounded-tl-md" />
                <div className="border-border size-6 absolute -top-0.5 -right-0.5 border-r-2 border-t-2 rounded-tr-md" />
                <div className="border-border size-6 absolute -bottom-0.5 -left-0.5 border-l-2 border-b-2 rounded-bl-md" />
                <div className="border-border size-6 absolute -bottom-0.5 -right-0.5 border-r-2 border-b-2 rounded-br-md" />
            </>
        )

        const InnerContent = () => {
            if (variant === "dots") return <DotsPattern />
            if (variant === "gradient") return <GradientLines />
            if (variant === "plus") return <PlusIcons />
            if (variant === "corners") return <CornerBorders />
            return null
        }

        if (variant === "dots") {
            return (
                <div
                    ref={ref}
                    className={cn(cardVariants({ variant, className }))}
                    {...props}
                >
                    <div className="absolute left-0 top-4 z-0 h-px w-full bg-border sm:top-6 md:top-8" />
                    <div className="absolute bottom-4 left-0 z-0 h-px w-full bg-border sm:bottom-6 md:bottom-8" />
                    <div className="relative w-full border-x border-border">
                        <div className="absolute z-0 grid h-full w-full items-center">
                            <section className="absolute z-0 grid h-full w-full grid-cols-2 place-content-between">
                                <div className="rounded-full outline-8 outline-background sm:my-6 md:my-8 size-1 my-4 bg-green-400 -translate-x-[2.5px]" />
                                <div className="rounded-full outline-8 outline-background sm:my-6 md:my-8 size-1 my-4 bg-green-400 translate-x-[2.5px] place-self-end" />
                                <div className="rounded-full outline-8 outline-background sm:my-6 md:my-8 size-1 my-4 bg-green-400 -translate-x-[2.5px]" />
                                <div className="rounded-full outline-8 outline-background sm:my-6 md:my-8 size-1 my-4 bg-green-400 translate-x-[2.5px] place-self-end" />
                            </section>
                        </div>
                        <div className="relative z-20 mx-auto py-8">{content}</div>
                    </div>
                </div>
            )
        }

        if (variant === "inner") {
            return (
                <div
                    ref={ref}
                    className={cn(cardVariants({ variant, className }))}
                    {...props}
                >
                    <div className="border rounded-sm bg-linear-to-br from-card to-muted/60 border-border shadow-sm dark:shadow-inner">
                        {content}
                    </div>
                </div>
            )
        }

        if (variant === "gradient") {
            return (
                <div
                    ref={ref}
                    className={cn(cardVariants({ variant, className }))}
                    {...props}
                >
                    <GradientLines />
                </div>
            )
        }

        return (
            <div
                ref={ref}
                className={cn(cardVariants({ variant, className }))}
                {...props}
            >
                <InnerContent />
                {content}
            </div>
        )
    },
)
Card.displayName = "Card"

export { Card, CardContent, cardVariants }
