import { useState } from "react";
import { Check, Copy, ExternalLink, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { COMPANY_INFO } from "@/data/company";

export function DirectContactCard() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const { founder } = COMPANY_INFO;

  async function handleCopy(value: string, field: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API may be blocked in restricted contexts; links remain directly clickable.
    }
  }

  return (
    <Card className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-medium text-brand">Direct contact</p>
        <h2 className="font-display text-xl font-semibold text-ink-primary">{founder.name}</h2>
        <p className="text-sm text-ink-secondary">
          {founder.role} &bull; {COMPANY_INFO.location}
        </p>
      </div>

      <div className="space-y-3 border-t border-line pt-5">
        <div className="flex items-start justify-between gap-3 rounded-lg border border-line bg-canvas p-3.5">
          <div className="min-w-0 space-y-1">
            <span className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
              <Mail className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              Email
            </span>
            <a
              href={`mailto:${founder.email}`}
              className="block truncate text-sm font-medium text-ink-primary transition-colors hover:text-brand"
            >
              {founder.email}
            </a>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(founder.email, "email")}
            aria-label="Copy email address"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-line bg-canvas-white px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-canvas-secondary hover:text-ink-primary"
          >
            {copiedField === "email" ? (
              <>
                <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy
              </>
            )}
          </button>
        </div>

        <div className="flex items-start justify-between gap-3 rounded-lg border border-line bg-canvas p-3.5">
          <div className="min-w-0 space-y-1">
            <span className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
              <Phone className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              Phone / WhatsApp
            </span>
            <a
              href={founder.phoneHref}
              className="block text-sm font-medium text-ink-primary transition-colors hover:text-brand"
            >
              {founder.phone}
            </a>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(founder.phone, "phone")}
            aria-label="Copy phone number"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-line bg-canvas-white px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-canvas-secondary hover:text-ink-primary"
          >
            {copiedField === "phone" ? (
              <>
                <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy
              </>
            )}
          </button>
        </div>

        <div className="rounded-lg border border-line bg-canvas p-3.5">
          <span className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            Location
          </span>
          <p className="mt-1 text-sm text-ink-secondary">{COMPANY_INFO.location}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5 border-t border-line pt-4">
        <a
          href={founder.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas-white px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-brand"
        >
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href={founder.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas-white px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-brand"
        >
          LinkedIn
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          href={founder.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas-white px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-brand"
        >
          GitHub
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </Card>
  );
}
