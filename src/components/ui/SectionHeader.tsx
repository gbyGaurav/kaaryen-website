import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  as = "h2",
  className,
}: SectionHeaderProps) {
  const HeadingTag = as;
  const headingSize =
    as === "h1"
      ? "text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
      : "text-2xl sm:text-3xl lg:leading-[1.2]";

  return (
    <div className={cn("max-w-2xl space-y-3", className)}>
      {eyebrow && (
        <p className="text-sm font-medium text-brand">{eyebrow}</p>
      )}
      <HeadingTag
        className={cn(
          "font-display font-semibold tracking-tight text-ink-primary",
          headingSize
        )}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="text-base leading-relaxed text-ink-secondary sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
