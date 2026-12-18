import { usePageMeta } from "@/components/seo/PageMeta";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { HOW_WE_WORK } from "@/data/company";
import { SERVICES } from "@/data/services";

export function ServicesPage() {
  usePageMeta({
    title: "Services | Kaaryen AI Automation, Websites & Custom Software",
    description:
      "Explore Kaaryen AI Automation services by Gaurav Deore: AI chatbots, RAG applications, workflow automation, business websites, custom AI tools, and MCP integrations.",
    path: "/services",
  });

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-20">
        <SectionHeader
          as="h1"
          eyebrow="Services"
          title="Software and automation scoped around your actual work"
          description="We build each project based on what your business needs, rather than selling a fixed template or forcing unnecessary complexity."
        />
      </section>

      <section className="mx-auto max-w-6xl space-y-6 px-4 pb-16 sm:px-6 sm:pb-24">
        {SERVICES.map((service) => (
          <ServiceCard key={service.id} service={service} variant="detailed" />
        ))}
      </section>

      <section className="border-t border-line bg-canvas-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          <SectionHeader
            eyebrow="How we work"
            title="Four clear steps from inquiry to delivery"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_WORK.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-line bg-canvas-white p-5"
              >
                <span className="text-xs font-semibold tabular-nums text-brand">
                  Step {item.step}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not sure which option fits your workflow?"
        description="Tell us what is slowing your team down and we will suggest a practical starting point."
        secondaryLabel="See our work"
        secondaryTo="/projects"
      />
    </>
  );
}
