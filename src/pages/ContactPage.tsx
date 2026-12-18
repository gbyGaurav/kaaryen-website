import { ContactForm } from "@/components/contact/ContactForm";
import { DirectContactCard } from "@/components/contact/DirectContactCard";
import { usePageMeta } from "@/components/seo/PageMeta";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ContactPage() {
  usePageMeta({
    title: "Contact Kaaryen | Discuss AI Automation or Web Projects",
    description:
      "Contact Kaaryen and founder Gaurav Bharat Deore in Nashik, Maharashtra, India to discuss AI automation, business websites, or custom software projects.",
    path: "/contact",
  });

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-4 pb-20 pt-12 sm:px-6 sm:pt-20">
      <SectionHeader
        as="h1"
        eyebrow="Contact"
        title="Have a project or workflow in mind?"
        description="Tell us a little about what you're working on. Whether you have a detailed plan or just an initial idea, we'd be happy to hear about it."
      />

      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <DirectContactCard />
        <ContactForm />
      </div>
    </section>
  );
}
