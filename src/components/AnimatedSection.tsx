"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function AnimatedSection({
  children,
  className,
  delay = 0,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  title,
  subtitle,
  centered = true,
  goldAccent = true,
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
  goldAccent?: boolean;
}) {
  return (
    <div className={cn("mb-16", centered && "text-center")}>
      <h2
        className={cn(
          "text-4xl md:text-5xl font-bold tracking-tight text-dark",
          centered && "mx-auto"
        )}
      >
        {goldAccent ? (
          <>
            {title.split(" ").map((word, i, arr) =>
              i === arr.length - 1 ? (
                <span key={i} className="gradient-text">
                  {" "}{word}
                </span>
              ) : (
                <span key={i}>{i > 0 ? " " : ""}{word}</span>
              )
            )}
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      {goldAccent && centered && (
        <div className="mx-auto mt-6 w-20 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full" />
      )}
    </div>
  );
}