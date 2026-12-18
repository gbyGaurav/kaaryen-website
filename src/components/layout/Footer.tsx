import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { KaaryenLogo } from "@/components/brand/KaaryenLogo";
import { COMPANY_INFO } from "@/data/company";
import { NAV_ITEMS } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-canvas-secondary">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          <div className="space-y-3">
            <Link to="/" aria-label="Kaaryen Home" className="inline-block">
              <KaaryenLogo size={30} />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-ink-secondary">
              {COMPANY_INFO.tagline}
            </p>
            <p className="text-sm text-ink-muted">{COMPANY_INFO.location}</p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-ink-primary">Pages</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-ink-secondary transition-colors hover:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-ink-primary">Contact</h2>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.founder.email}`}
                  className="transition-colors hover:text-brand"
                >
                  {COMPANY_INFO.founder.email}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.founder.phoneHref}
                  className="transition-colors hover:text-brand"
                >
                  {COMPANY_INFO.founder.phone}
                </a>
              </li>
              <li className="flex flex-wrap gap-4 pt-1">
                <a
                  href={COMPANY_INFO.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-brand"
                >
                  LinkedIn
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY_INFO.founder.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-brand"
                >
                  GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {COMPANY_INFO.name}. All rights reserved.</p>
          <p>Founded by {COMPANY_INFO.founder.name} &bull; {COMPANY_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
