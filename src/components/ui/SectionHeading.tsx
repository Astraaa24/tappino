import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  number,
  title,
  subtitle,
  align = "left",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        "space-y-4",
        align === "center" && "text-center",
        className
      )}
    >
      <p
        className={cn(
          "font-sans text-xs tracking-[0.35em] uppercase",
          light ? "text-beige/70" : "text-burgundy"
        )}
      >
        {number}
      </p>
      <h2
        className={cn(
          "font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl",
          light ? "text-cream" : "text-espresso"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "max-w-xl font-sans text-base leading-relaxed sm:text-lg",
            align === "center" && "mx-auto",
            light ? "text-beige/80" : "text-espresso/70"
          )}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}
