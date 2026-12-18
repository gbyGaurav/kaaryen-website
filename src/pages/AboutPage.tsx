import { ExternalLink } from "lucide-react";
import { usePageMeta } from "@/components/seo/PageMeta";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ABOUT_COPY, COMPANY_INFO } from "@/data/company";

export function AboutPage() {
  usePageMeta({
    title: "About Kaaryen & Founder Gaurav Bharat Deore | Nashik, India",
    description:
      "Learn about Kaaryen, an AI automation and digital solutions startup in Nashik, Maharashtra, India, and its founder Gaurav Bharat Deore.",
    path: "/about",
  });

  const { founder } = COMPANY_INFO;

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <SectionHeader
            as="h1"
            eyebrow={`About Kaaryen · ${COMPANY_INFO.location}`}
            title={ABOUT_COPY.introParagraphOne}
            description={ABOUT_COPY.introParagraphTwo}
          />

          <div className="rounded-xl border border-line bg-canvas-white p-6 sm:p-7">
            <h2 className="font-display text-base font-semibold text-ink-primary">
              What Kaaryen builds
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {COMPANY_INFO.positioning}
            </p>
            <p className="mt-4 border-t border-line pt-4 text-xs text-ink-muted">
              Based in {COMPANY_INFO.location} &middot; {COMPANY_INFO.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Why Kaaryen Exists & Approach to Technology */}
      <section className="border-t border-line bg-canvas-secondary py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2">
          <div className="rounded-xl border border-line bg-canvas-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-ink-primary">
              Why Kaaryen exists
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              {ABOUT_COPY.whyItExists}
            </p>
          </div>

          <div className="rounded-xl border border-line bg-canvas-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-ink-primary">
              Our approach to technology
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              {ABOUT_COPY.techApproach}
            </p>
          </div>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="border-t border-line py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          <SectionHeader
            eyebrow="Engineering philosophy"
            title="How we build software that stays dependable"
          />

          <div className="grid gap-8 sm:grid-cols-2">
            {ABOUT_COPY.philosophyPoints.map((item) => (
              <div key={item.title} className="space-y-2 border-t border-line pt-5">
                <h3 className="font-display text-lg font-semibold text-ink-primary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="border-t border-line bg-canvas-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 rounded-xl border border-line bg-canvas-white p-6 sm:p-8 md:grid-cols-[220px_1fr] lg:grid-cols-[230px_1fr_260px] md:items-center">
            <div className="mx-auto w-48 overflow-hidden rounded-lg border border-line bg-canvas-white sm:w-52 md:mx-0 md:w-full">
              <img
                src="/images/gaurav-deore.jpg"
                alt="Gaurav Bharat Deore, Founder of Kaaryen"
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-brand">Founder</p>
              <h2 className="font-display text-2xl font-semibold text-ink-primary">
                {founder.name}
              </h2>
              <p className="text-sm font-medium text-ink-secondary">
                {founder.role} &middot; {founder.education}
              </p>
              <p className="pt-1 text-base leading-relaxed text-ink-secondary">
                Based in {COMPANY_INFO.location}, Gaurav leads Kaaryen with hands-on software
                engineering across Python, FastAPI, React, TypeScript, document retrieval (RAG),
                workflow automation and Model Context Protocol (MCP) integrations.
              </p>
            </div>

            <div className="space-y-3 rounded-lg bg-canvas-secondary p-5 md:col-span-2 lg:col-span-1">
              <p className="font-display text-sm font-semibold text-ink-primary">
                Public profiles
              </p>
              <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-between rounded-lg border border-line bg-canvas-white px-4 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-line-strong hover:text-brand"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>
                <a
                  href={founder.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-between rounded-lg border border-line bg-canvas-white px-4 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-line-strong hover:text-brand"
                >
                  <span>GitHub (@gbyGaurav)</span>
                  <ExternalLink className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection secondaryLabel="Explore our work" secondaryTo="/projects" />
    </>
  );
}
