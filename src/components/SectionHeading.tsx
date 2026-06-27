"use client";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-2",
        align === "center" && "text-center"
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        {align === "left" && (
          <span className="w-1 h-8 rounded-full bg-gradient-to-b from-gold to-gold-light shrink-0" />
        )}
        <h2 className="text-2xl sm:text-3xl font-bold text-navy dark:text-white tracking-tight">
          {title}
        </h2>
      </div>
      {align === "center" && (
        <div className="flex justify-center">
          <span className="w-12 h-1 rounded-full bg-gradient-to-r from-gold to-gold-light" />
        </div>
      )}
      {subtitle && (
        <p
          className={cn(
            "text-muted-foreground text-sm sm:text-base max-w-2xl",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
export default SectionHeading;
