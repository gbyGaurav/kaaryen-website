import { useState } from "react";
import { usePageMeta } from "@/components/seo/PageMeta";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/cn";

export function ProjectsPage() {
  usePageMeta({
    title: "Projects | Kaaryen & Gaurav Deore — Client Work & AI Prototypes",
    description:
      "Selected work by Kaaryen and Gaurav Bharat Deore, including Deore Tractor & Agricultural Services, OrderLens, SYNTERA, and Compliance Readiness MCP.",
    path: "/projects",
  });

  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const visibleProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const featuredProject = visibleProjects.find((p) => p.id === "deore-tractor");
  const remainingProjects = visibleProjects.filter((p) => p.id !== "deore-tractor");

  return (
    <>
      <section className="mx-auto max-w-6xl space-y-8 px-4 pb-10 pt-12 sm:px-6 sm:pt-20">
        <SectionHeader
          as="h1"
          eyebrow="Selected work"
          title="Client websites, engineering prototypes and frameworks"
          description="Every item below clearly states whether it is a real client website, an engineering prototype or an academic framework."
        />

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors",
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-canvas-white text-ink-secondary hover:border-line-strong hover:text-ink-primary"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-6 px-4 pb-16 sm:px-6 sm:pb-24">
        {featuredProject && (
          <ProjectCard project={featuredProject} layout="featured" />
        )}

        {remainingProjects.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {remainingProjects.map((project) => (
              <ProjectCard key={project.id} project={project} layout="standard" />
            ))}
          </div>
        )}

        <p className="rounded-lg border border-line bg-canvas-secondary px-4 py-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
          Note: Prototypes and research frameworks are clearly separated from client work, and
          private client information is never published.
        </p>
      </section>

      <CTASection secondaryLabel="Explore services" secondaryTo="/services" />
    </>
  );
}
