import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
  layout?: "featured" | "standard" | "compact";
}

export function ProjectCard({ project, layout = "standard" }: ProjectCardProps) {
  const badgeTone = project.category === "Client Work" ? "blue" : "neutral";

  if (layout === "featured") {
    return (
      <article className="grid gap-8 rounded-xl border border-line bg-canvas-white p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge tone={badgeTone}>{project.statusLabel}</Badge>
            <span className="text-xs text-ink-muted">{project.category}</span>
          </div>

          <h3 className="font-display text-2xl font-semibold text-ink-primary">
            {project.title}
          </h3>

          <p className="text-base leading-relaxed text-ink-secondary">{project.summary}</p>
          <p className="text-sm leading-relaxed text-ink-secondary">{project.whatItDoes}</p>

          {project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-line bg-canvas px-2.5 py-1 text-xs text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="space-y-3 border-t border-line pt-4">
            <p className="text-xs leading-relaxed text-ink-muted">{project.scopeNotes}</p>
            <ProjectLinks project={project} />
          </div>
        </div>

        {/* Understated editorial project frame — intentionally avoids fabricating fake UI screenshots */}
        <div className="rounded-lg border border-line bg-canvas-secondary p-6">
          <p className="text-xs font-medium text-ink-muted">Project scope summary</p>
          <p className="mt-2 font-display text-lg font-semibold text-ink-primary">
            Regional-language business website
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Designed so agricultural service details and contact options read clearly in Marathi and
            English on mobile devices without clutter.
          </p>
          <p className="mt-4 text-xs text-ink-muted">
            Client screenshots and private details are omitted for confidentiality.
          </p>
        </div>
      </article>
    );
  }

  if (layout === "compact") {
    return (
      <article className="flex h-full flex-col justify-between rounded-xl border border-line bg-canvas-white p-6">
        <div className="space-y-3">
          <Badge tone={badgeTone}>{project.statusLabel}</Badge>
          <h3 className="font-display text-lg font-semibold text-ink-primary">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-secondary">{project.summary}</p>
        </div>

        <div className="mt-5 space-y-3 border-t border-line pt-4">
          {project.technologies.length > 0 && (
            <p className="text-xs text-ink-muted">{project.technologies.join(" · ")}</p>
          )}
          <ProjectLinks project={project} />
        </div>
      </article>
    );
  }

  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-line bg-canvas-white p-6 sm:p-7">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge tone={badgeTone}>{project.statusLabel}</Badge>
          <span className="text-xs text-ink-muted">{project.category}</span>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-xl font-semibold text-ink-primary">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            {project.summary}
          </p>
        </div>

        <div className="rounded-lg bg-canvas-secondary p-4">
          <p className="text-xs font-medium text-ink-primary">What it does</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
            {project.whatItDoes}
          </p>
        </div>

        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-line bg-canvas px-2.5 py-0.5 text-xs text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 space-y-3 border-t border-line pt-4">
        <p className="text-xs leading-relaxed text-ink-muted">{project.scopeNotes}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function ProjectLinks({ project }: { project: ProjectItem }) {
  if (!project.verifiedLink) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        href={project.verifiedLink.href}
        target="_blank"
        rel="noopener noreferrer"
        variant="secondary"
        size="sm"
      >
        {project.verifiedLink.label}
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </Button>
    </div>
  );
}
