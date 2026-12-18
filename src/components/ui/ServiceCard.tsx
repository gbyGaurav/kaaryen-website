import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import type { ServiceItem } from "@/data/services";

interface ServiceCardProps {
  service: ServiceItem;
  variant?: "overview" | "detailed";
}

export function ServiceCard({ service, variant = "overview" }: ServiceCardProps) {
  if (variant === "overview") {
    return (
      <article className="flex h-full flex-col justify-between border-t border-line pt-6">
        <div className="space-y-2.5">
          <div className="flex items-baseline gap-3">
            <span className="text-xs font-medium tabular-nums text-brand">
              {service.number}
            </span>
            <h3 className="font-display text-lg font-semibold text-ink-primary">
              {service.title}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary">
            {service.homeDescription}
          </p>
          <p className="text-sm leading-relaxed text-ink-muted">
            <span className="font-medium text-ink-secondary">Example:</span>{" "}
            {service.useCaseExample}
          </p>
        </div>

        <div className="pt-4">
          <Link
            to={`/services#${service.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
          >
            Read details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article
      id={service.id}
      className="scroll-mt-24 rounded-xl border border-line bg-canvas-white p-6 sm:p-8"
    >
      <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-medium tabular-nums text-brand">
            Service {service.number}
          </span>
          <h2 className="font-display text-xl font-semibold text-ink-primary sm:text-2xl">
            {service.title}
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">{service.whatItIs}</p>
        </div>

        <Button
          to={`/contact?service=${encodeURIComponent(service.title)}`}
          variant="secondary"
          size="sm"
          className="shrink-0 self-start"
        >
          Discuss this service
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>

      <dl className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="space-y-1.5">
          <dt className="font-display text-sm font-semibold text-ink-primary">
            Problem it solves
          </dt>
          <dd className="text-sm leading-relaxed text-ink-secondary">
            {service.problemItSolves}
          </dd>
        </div>

        <div className="space-y-1.5">
          <dt className="font-display text-sm font-semibold text-ink-primary">
            How a business might use it
          </dt>
          <dd className="text-sm leading-relaxed text-ink-secondary">
            {service.howBusinessesUseIt}
          </dd>
        </div>

        <div className="space-y-1.5 rounded-lg bg-canvas-secondary p-4">
          <dt className="font-display text-sm font-semibold text-ink-primary">
            What Kaaryen delivers
          </dt>
          <dd className="text-sm leading-relaxed text-ink-secondary">
            {service.whatKaaryenDelivers}
          </dd>
        </div>
      </dl>
    </article>
  );
}
