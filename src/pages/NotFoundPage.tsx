import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "@/components/seo/PageMeta";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function NotFoundPage() {
  usePageMeta({
    title: "Page not found — Kaaryen",
    description: "The requested page could not be found on the Kaaryen website.",
  });

  return (
    <section className="mx-auto flex max-w-6xl items-center justify-center px-4 py-24 sm:px-6">
      <Card className="w-full max-w-lg text-center">
        <p className="text-sm font-medium text-brand">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
          This page could not be found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          The address you entered does not match a page on this site. You can return to the
          homepage or reach out directly.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return home
          </Button>
          <Button to="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </Card>
    </section>
  );
}
