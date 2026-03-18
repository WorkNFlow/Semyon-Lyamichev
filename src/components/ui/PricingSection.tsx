"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import { Check, Clock } from "lucide-react";
import { cn } from "../../lib/utils";

// Types
export interface PricingTier {
  name: string;
  priceRange: string;
  description: string;
  features: string[];
  deliveryTime: string;
  isPopular?: boolean;
  mostPopular?: string;
  buttonText?: string;
}

interface PricingSectionProps {
  tiers: PricingTier[];
  title: string;
  subtitle: string;
  allPricesEstimateNote: string;
  contactForDetailedQuoteNote: string;
}

// Background Pattern Component
const BGPattern: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={cn(
      "absolute inset-0 -z-10 size-full",
      "mask-[radial-gradient(ellipse_at_center,var(--background),transparent)]",
      className
    )}
    style={{
      backgroundImage: "linear-gradient(to right, var(--color-border) 0.5px, transparent 0.5px), linear-gradient(to bottom, var(--color-border) 0.5px, transparent 0.5px)",
      backgroundSize: "24px 24px",
      opacity: 0.2
    }}
  />
);

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

// Main Pricing Section Component
export function PricingSection({
  tiers,
  title,
  subtitle,
  allPricesEstimateNote,
  contactForDetailedQuoteNote,
}: PricingSectionProps) {

  return (
    <div className="relative w-full bg-background text-foreground overflow-hidden py-20 px-4">
      <BGPattern />

      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            {title}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-8"
        >
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={cn(
                "relative rounded-2xl border bg-muted/30 p-8 shadow-lg will-change-transform",
                tier.isPopular
                  ? "border-primary shadow-primary/20 z-10 scale-105"
                  : "border-border hover:border-primary/50 transition-colors duration-300"
              )}
            >
              {tier.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                  <span className="bg-primary text-primary-foreground px-4 pt-2 pb-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-xl border-2 border-primary whitespace-nowrap">
                    {tier.mostPopular || "Most Popular"}
                  </span>
                </div>
              )}

              <div className="space-y-6">
                {/* Tier Name */}
                <div>
                  <h3 className="text-2xl font-bold">{tier.name}</h3>
                  <p className="text-muted-foreground text-sm mt-2 min-h-10">
                    {tier.description}
                  </p>
                </div>

                {/* Price Range */}
                <div className="py-4">
                  <div className="text-3xl font-bold tracking-tight">
                    {tier.priceRange}
                  </div>
                </div>

                {/* Delivery Time */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{tier.deliveryTime}</span>
                </div>

                {/* Features List */}
                <ul className="space-y-3">
                  {tier.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-start gap-3"
                    >
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className={cn(
                    "w-full py-3 px-6 rounded-lg font-semibold transition-all",
                    tier.isPopular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30 dark:shadow-primary/40 dark:ring-1 dark:ring-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
                  )}
                >
                  {tier.buttonText || "Get Started"}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center mt-16 text-muted-foreground text-sm"
        >
          <p>{allPricesEstimateNote}</p>
          <p className="mt-2">{contactForDetailedQuoteNote}</p>
        </motion.div>
      </div>
    </div>
  );
}
