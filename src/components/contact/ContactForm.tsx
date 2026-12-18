import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, MessageSquare, Send } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { COMPANY_INFO } from "@/data/company";
import { SERVICES } from "@/data/services";
import { APP_CONFIG } from "@/lib/config";
import { cn } from "@/lib/cn";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

interface FormValues {
  name: string;
  email: string;
  businessName: string;
  service: string;
  message: string;
  website: string;
}

type FormErrors = Partial<Record<"name" | "email" | "businessName" | "message", string>>;

type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "static-ready"; summaryText: string }
  | { status: "error"; message: string; allowDirectFallback: boolean };

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "Other / Custom requirement",
];

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const cleanName = values.name.trim();
  const cleanEmail = values.email.trim();
  const cleanBusiness = values.businessName.trim();
  const cleanMessage = values.message.trim();

  if (cleanName.length < 2 || cleanName.length > 120) {
    errors.name = "Please enter your name (2 to 120 characters).";
  }
  if (!cleanEmail || cleanEmail.length > 160 || !EMAIL_RE.test(cleanEmail)) {
    errors.email = "Please enter a valid email address.";
  }
  if (cleanBusiness.length > 160) {
    errors.businessName = "Business name must be 160 characters or fewer.";
  }
  if (cleanMessage.length < 5 || cleanMessage.length > 2000) {
    errors.message = "Please describe your project or workflow (5 to 2000 characters).";
  } else if (/<script/i.test(cleanMessage)) {
    errors.message = "Please remove script tags from your description.";
  }

  return errors;
}

export function ContactForm() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service") ?? "";

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    businessName: "",
    service: SERVICE_OPTIONS.includes(preselectedService) ? preselectedService : "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const inquirySummary = useMemo(() => {
    return [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Business / Organization: ${values.businessName.trim() || "Not specified"}`,
      `Service of Interest: ${values.service || "General Inquiry"}`,
      "",
      "Project Description:",
      values.message.trim(),
    ].join("\n");
  }, [values]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Kaaryen Project Inquiry — ${values.businessName.trim() || values.name.trim() || "New Inquiry"}`
    );
    const body = encodeURIComponent(inquirySummary);
    return `mailto:${COMPANY_INFO.founder.email}?subject=${subject}&body=${body}`;
  }, [inquirySummary, values.businessName, values.name]);

  const whatsappHref = useMemo(() => {
    const text = encodeURIComponent(
      `Hello Gaurav, I would like to discuss a project with Kaaryen.\n\n${inquirySummary}`
    );
    return `${COMPANY_INFO.founder.whatsappHref}?text=${text}`;
  }, [inquirySummary]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Honeypot check matching backend ContactRequest.website
    if (values.website.trim()) {
      setSubmitState({
        status: "error",
        message: "Invalid form submission.",
        allowDirectFallback: false,
      });
      return;
    }

    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitState({
        status: "error",
        message: "Please fix the highlighted fields above.",
        allowDirectFallback: false,
      });
      return;
    }

    if (!APP_CONFIG.apiBaseUrl) {
      setSubmitState({ status: "static-ready", summaryText: inquirySummary });
      return;
    }

    setSubmitState({ status: "loading" });

    try {
      const response = await fetch(`${APP_CONFIG.apiBaseUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          business_name: values.businessName.trim() || undefined,
          email: values.email.trim(),
          required_service: values.service || undefined,
          message: values.message.trim(),
          website: values.website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        detail?: string;
      } | null;

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message:
            data?.detail ||
            "We could not submit your note online right now. Please send it directly by email or WhatsApp.",
          allowDirectFallback: true,
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          data?.message ||
          "Thank you. Your project inquiry has been received and we will respond soon.",
      });
      setValues({
        name: "",
        email: "",
        businessName: "",
        service: "",
        message: "",
        website: "",
      });
      setErrors({});
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Could not reach the inquiry server. Please send your note directly via email or WhatsApp.",
        allowDirectFallback: true,
      });
    }
  }

  async function copySummary() {
    if (submitState.status !== "static-ready") return;
    try {
      await navigator.clipboard.writeText(submitState.summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      // Fallback handled by pre-filled mailto/WhatsApp links.
    }
  }

  const inputBase =
    "w-full rounded-lg border bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted transition-colors focus:border-brand focus:bg-canvas-white focus:outline-none";

  return (
    <Card>
      <div className="mb-6 space-y-1">
        <h2 className="font-display text-xl font-semibold text-ink-primary">Project inquiry</h2>
        <p className="text-sm text-ink-secondary">
          Tell us what you want to build or simplify.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot anti-spam field matching backend ContactRequest.website */}
        <input
          type="text"
          name="website"
          value={values.website}
          onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="pointer-events-none fixed -left-[9999px] h-px w-px opacity-0"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ink-primary">
              Name <span className="text-brand">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              minLength={2}
              maxLength={120}
              value={values.name}
              onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-err" : undefined}
              className={cn(inputBase, errors.name ? "border-red-600" : "border-line")}
            />
            {errors.name && (
              <p id="contact-name-err" className="mt-1.5 text-xs text-red-700">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ink-primary">
              Email <span className="text-brand">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              maxLength={160}
              value={values.email}
              onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
              placeholder="you@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-err" : undefined}
              className={cn(inputBase, errors.email ? "border-red-600" : "border-line")}
            />
            {errors.email && (
              <p id="contact-email-err" className="mt-1.5 text-xs text-red-700">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-business" className="mb-1.5 block text-sm font-medium text-ink-primary">
              Business / organization <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <input
              id="contact-business"
              type="text"
              maxLength={160}
              value={values.businessName}
              onChange={(e) => setValues((prev) => ({ ...prev, businessName: e.target.value }))}
              placeholder="Company or organization"
              aria-invalid={Boolean(errors.businessName)}
              aria-describedby={errors.businessName ? "contact-business-err" : undefined}
              className={cn(inputBase, errors.businessName ? "border-red-600" : "border-line")}
            />
            {errors.businessName && (
              <p id="contact-business-err" className="mt-1.5 text-xs text-red-700">
                {errors.businessName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-service" className="mb-1.5 block text-sm font-medium text-ink-primary">
              Service of interest
            </label>
            <select
              id="contact-service"
              value={values.service}
              onChange={(e) => setValues((prev) => ({ ...prev, service: e.target.value }))}
              className={cn(inputBase, "border-line")}
            >
              <option value="">Select a service (optional)</option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-ink-primary">
            Project description <span className="text-brand">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            minLength={5}
            maxLength={2000}
            value={values.message}
            onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
            placeholder="Share a brief note about what you are working on..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-err" : undefined}
            className={cn(inputBase, errors.message ? "border-red-600" : "border-line")}
          />
          {errors.message && (
            <p id="contact-message-err" className="mt-1.5 text-xs text-red-700">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Button type="submit" size="lg" disabled={submitState.status === "loading"}>
            {submitState.status === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending inquiry...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                {APP_CONFIG.apiBaseUrl ? "Send inquiry" : "Prepare inquiry"}
              </>
            )}
          </Button>

          <p className="text-xs text-ink-muted">
            {APP_CONFIG.apiBaseUrl
              ? "Submits directly to the Kaaryen inquiry backend."
              : "Prepares a formatted email or WhatsApp message to send directly."}
          </p>
        </div>

        {submitState.status === "success" && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-2.5 rounded-lg border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <span>{submitState.message}</span>
          </div>
        )}

        {submitState.status === "error" && (
          <div
            role="alert"
            aria-live="assertive"
            className="space-y-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
              <span>{submitState.message}</span>
            </div>
            {submitState.allowDirectFallback && (
              <div className="flex flex-wrap gap-2">
                <Button href={mailtoHref} variant="secondary" size="sm">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Send by email
                </Button>
                <Button
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                >
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  Send on WhatsApp
                </Button>
              </div>
            )}
          </div>
        )}

        {submitState.status === "static-ready" && (
          <div
            role="status"
            aria-live="polite"
            className="space-y-3 rounded-lg border border-brand/25 bg-brand-soft p-4 text-sm text-ink-primary"
          >
            <p className="font-semibold text-ink-primary">
              Your inquiry is ready — please send it using one of the options below.
            </p>
            <p className="text-xs leading-relaxed text-ink-secondary">
              This static site does not submit forms to a server automatically. Click below to open
              your prepared email or WhatsApp message, or copy the summary and send it directly.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Button href={mailtoHref} variant="primary" size="sm">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Open prepared email
              </Button>
              <Button
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                Send via WhatsApp
              </Button>
              <Button type="button" onClick={copySummary} variant="ghost" size="sm">
                {copiedSummary ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    Copied summary
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy summary
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </form>
    </Card>
  );
}
