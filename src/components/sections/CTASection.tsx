import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CTASection({
  title = "Have something in mind? Let's talk about it.",
  description = "Share what you want to build or improve. We will review your note and get back to you with a clear, practical response.",
  primaryLabel = "Discuss your project",
  primaryTo = "/contact",
  secondaryLabel,
  secondaryTo,
}: CTASectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="flex flex-col gap-6 rounded-xl border border-line bg-canvas-white p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-primary sm:text-3xl">
            {title}
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">{description}</p>
        </div>

        <div className="flex flex-wrap gap-3 lg:shrink-0">
          <Button to={primaryTo} size="lg">
            {primaryLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          {secondaryLabel && secondaryTo && (
            <Button to={secondaryTo} variant="secondary" size="lg">
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
