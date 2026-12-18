import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const PRACTICE_LINES = [
  {
    index: "01",
    area: "Websites & Web Applications",
    note: "Clear, fast web software built for customers and internal teams.",
    to: "/services#business-websites",
  },
  {
    index: "02",
    area: "Workflow & Process Automation",
    note: "Fewer manual steps across forms, records and daily follow-ups.",
    to: "/services#workflow-automation",
  },
  {
    index: "03",
    area: "Practical AI & RAG Systems",
    note: "Assistants grounded in your own documents and clear rules.",
    to: "/services#rag-applications",
  },
  {
    index: "04",
    area: "APIs & MCP Integrations",
    note: "Reliable connections between databases, tools and AI clients.",
    to: "/services#api-mcp-integrations",
  },
] as const;

/** Editorial typographic index used in the Hero—structured like a studio spec sheet without fake dashboards. */
export function HeroEditorialComposition() {
  return (
    <aside
      aria-label="Kaaryen areas of work"
      className="rounded-xl border border-line bg-canvas-white p-6 shadow-subtle sm:p-7"
    >
      <div className="flex items-baseline justify-between border-b border-line pb-4">
        <p className="font-display text-sm font-semibold text-ink-primary">
          What we build at Kaaryen
        </p>
        <span className="text-xs text-ink-muted">Nashik, India</span>
      </div>

      <ul className="divide-y divide-line">
        {PRACTICE_LINES.map((item) => (
          <li key={item.index}>
            <Link
              to={item.to}
              className="group flex items-start justify-between gap-4 py-4 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <span className="pt-0.5 text-xs font-medium tabular-nums text-ink-muted">
                  {item.index}
                </span>
                <div className="space-y-1">
                  <p className="font-display text-sm font-semibold text-ink-primary transition-colors group-hover:text-brand">
                    {item.area}
                  </p>
                  <p className="text-sm leading-snug text-ink-secondary">{item.note}</p>
                </div>
              </div>
              <ArrowUpRight
                className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover:text-brand"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
