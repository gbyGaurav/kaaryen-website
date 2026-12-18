import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "blue" | "neutral" | "ink";

const TONE_CLASSES: Record<BadgeTone, string> = {
  blue: "bg-brand-soft text-brand border-brand/20",
  neutral: "bg-canvas-secondary text-ink-secondary border-line",
  ink: "bg-ink-primary text-white border-ink-primary",
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-medium",
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
