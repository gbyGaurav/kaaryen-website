import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/components/seo/PageMeta";
import { CTASection } from "@/components/sections/CTASection";
import { HeroEditorialComposition } from "@/components/sections/HeroEditorialComposition";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { COMPANY_INFO, HOW_WE_WORK, WHY_KAARYEN } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/services";

const FEATURED_PROJECT = PROJECTS[0];
const OTHER_PROJECTS = PROJECTS.slice(1);

export function HomePage() {
  usePageMeta({
    title: "Kaaryen | AI Automation & Digital Solutions by Gaurav Deore",
    description:
      "Kaaryen is an AI automation and digital solutions startup in Nashik, Maharashtra, India, founded by Gaurav Bharat Deore. Websites, custom software, RAG apps, and workflow automation.",
    path: "/",
  });

  return (
    <>
      {/* A. Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-6">
            <p className="text-sm font-medium text-brand">
              {COMPANY_INFO.name} &middot; {COMPANY_INFO.location}
            </p>

            <h1 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl lg:text-[3rem] lg:leading-[1.12]">
              {COMPANY_INFO.heroHeadline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {COMPANY_INFO.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button to="/contact" size="lg">
                Discuss a project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/projects" variant="secondary" size="lg">
                Explore our work
              </Button>
            </div>
          </div>

          <HeroEditorialComposition />
        </div>
      </section>

      {/* B. Introduction */}
      <section className="border-t border-line bg-canvas-secondary py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <h2 className="font-display text-2xl font-semibold leading-snug text-ink-primary sm:text-3xl">
            {COMPANY_INFO.introLead}
          </h2>
          <div className="space-y-4">
            <p className="text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              {COMPANY_INFO.introBody}
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
            >
              More about Kaaryen
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* C. Services Overview */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Services"
              title="Practical software, automation and AI built around your workflow"
              description="Seven areas where we help businesses organize operations, serve customers better and reduce manual work."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
            >
              View all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} variant="overview" />
            ))}
          </div>
        </div>
      </section>

      {/* D. Selected Work */}
      <section className="border-t border-line bg-canvas-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Selected work"
              title="Client projects, prototypes and frameworks"
              description="Each project below is labeled honestly by stage so you can see what is built for a client and what is an engineering prototype or research framework."
            />
            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
            >
              Explore work details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ProjectCard project={FEATURED_PROJECT} layout="featured" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {OTHER_PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} layout="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* E. How We Work */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          <SectionHeader
            eyebrow="How we work"
            title="A straightforward process from first conversation to launch"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_WORK.map((item) => (
              <div key={item.step} className="space-y-2.5 border-t border-line pt-5">
                <span className="text-xs font-semibold tabular-nums text-brand">
                  Step {item.step}
                </span>
                <h3 className="font-display text-lg font-semibold text-ink-primary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Why Kaaryen */}
      <section className="border-t border-line bg-canvas-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          <SectionHeader
            eyebrow="Why Kaaryen"
            title="Focused engineering without unnecessary complexity"
          />

          <div className="grid gap-6 md:grid-cols-2">
            {WHY_KAARYEN.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-line bg-canvas-white p-6"
              >
                <h3 className="font-display text-lg font-semibold text-ink-primary">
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

      {/* G. Contact CTA */}
      <CTASection />
    </>
  );
}
