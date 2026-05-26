import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  linkTo?: string;
  linkLabel?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  linkTo,
  linkLabel = "Дивитись всі",
  className,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row gap-4 sm:items-end mb-8 sm:mb-12",
        align === "center"
          ? "sm:items-center sm:justify-center sm:text-center sm:flex-col"
          : "sm:justify-between",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={cn(align === "center" && "max-w-2xl mx-auto")}
      >
        {eyebrow && (
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full border border-brand-500/30 bg-brand-500/5 text-brand-500 text-xs font-mono uppercase tracking-wider">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse" />
            {eyebrow}
          </div>
        )}
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.05]">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-xl">
            {description}
          </p>
        )}
      </motion.div>
      {linkTo && (
        <Link
          to={linkTo}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-500 hover:text-brand-400 group whitespace-nowrap"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
