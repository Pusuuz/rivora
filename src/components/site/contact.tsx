import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { submitContact } from "@/lib/contact";
import { siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Section, SectionHeading } from "./section";
import { Reveal } from "./reveal";

const icons = [Mail, Send, MapPin];
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { locale, selectedOffer, setSelectedOffer } = useSite();
  const copy = siteCopy[locale].contact;
  const privacyDoc = siteCopy[locale].footer.legal.privacy;

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const rawMessage = String(formData.get("message") ?? "").trim();
    const website = String(formData.get("website") ?? "").trim();
    const turnstileToken = String(formData.get("cf-turnstile-response") ?? "").trim();

    if (name.length < 2) {
      setFormError(copy.validation.nameShort);
      return;
    }
    if (company.length < 2) {
      setFormError(copy.validation.companyShort);
      return;
    }
    if (!emailRegex.test(email)) {
      setFormError(copy.validation.emailInvalid);
      return;
    }
    if (rawMessage.length < 10) {
      setFormError(copy.validation.messageShort);
      return;
    }
    if (!consent) {
      setFormError(copy.validation.consentRequired);
      return;
    }

    const message = selectedOffer ? `[Selected: ${selectedOffer}]\n\n${rawMessage}` : rawMessage;

    setSubmitting(true);

    try {
      const result = await submitContact({
        data: {
          name,
          company,
          email,
          phone,
          message,
          consent: true,
          website,
          ...(turnstileToken ? { turnstileToken } : {}),
        },
      });

      if (!result.success) {
        const errMsg = result.error ?? copy.toastErrorFallback;
        setFormError(errMsg);
        toast.error(copy.toastErrorTitle, { description: errMsg });
        return;
      }

      form.reset();
      setConsent(false);
      setSubmitted(true);
      toast.success(copy.toastSuccessTitle, {
        description: copy.toastSuccessBody,
      });
    } catch (error) {
      console.error("Contact form error:", error);
      setFormError(copy.toastErrorFallback);
      toast.error(copy.toastErrorTitle, {
        description: copy.toastErrorFallback,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const errorId = formError ? "contact-form-error" : undefined;

  return (
    <Section id="contact">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <Reveal>
          <div className="space-y-3">
            {copy.channels.map((channel, i) => {
              const Icon = icons[i] ?? Mail;
              const inner = (
                <div className="glass glass-hover flex items-center gap-4 rounded-2xl p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-secondary/55">
                    <Icon className="size-4 text-primary" />
                  </span>

                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                      {channel.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground [overflow-wrap:anywhere]">
                      {channel.value}
                    </p>
                  </div>
                </div>
              );

              if (channel.href) {
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="block"
                  >
                    {inner}
                  </a>
                );
              }

              return <div key={channel.label}>{inner}</div>;
            })}

            <div className="glass rounded-2xl border-primary/20 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                <ShieldCheck className="size-4" />
                <span>{copy.guaranteeTitle}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {copy.guaranteeBody}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          {submitted ? (
            <div className="glass flex flex-col items-center rounded-3xl p-8 text-center sm:p-12">
              <span className="grid size-14 place-items-center rounded-2xl border border-accent/35 bg-accent/15">
                <CheckCircle2 className="size-7 text-accent" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">{copy.successTitle}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                {copy.successBody}
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-6 rounded-xl"
                onClick={() => setSubmitted(false)}
              >
                {copy.sendAnother}
              </Button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              aria-describedby={errorId}
              className="glass relative rounded-3xl p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              {selectedOffer ? (
                <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-primary/35 bg-primary/12 px-3.5 py-2.5 text-xs">
                  <div className="flex min-w-0 items-center gap-2">
                    <Sparkles className="size-3.5 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{copy.selectedPrefix}</span>
                    <span className="truncate font-semibold text-foreground">{selectedOffer}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedOffer(null)}
                    aria-label={copy.clearSelection}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-1.5 py-0.5 text-muted-foreground transition-colors hover:bg-[var(--surface-hover-tint)] hover:text-foreground"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              ) : null}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">{copy.fields.nameLabel}</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    aria-invalid={Boolean(formError)}
                    aria-describedby={errorId}
                    placeholder={copy.fields.namePlaceholder}
                    className="h-11 rounded-xl bg-card/70"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">{copy.fields.companyLabel}</Label>
                  <Input
                    id="company"
                    name="company"
                    required
                    minLength={2}
                    aria-invalid={Boolean(formError)}
                    aria-describedby={errorId}
                    placeholder={copy.fields.companyPlaceholder}
                    className="h-11 rounded-xl bg-card/70"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">{copy.fields.emailLabel}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    aria-invalid={Boolean(formError)}
                    aria-describedby={errorId}
                    placeholder={copy.fields.emailPlaceholder}
                    className="h-11 rounded-xl bg-card/70"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">{copy.fields.phoneLabel}</Label>
                  <Input
                    id="phone"
                    name="phone"
                    aria-describedby={errorId}
                    placeholder={copy.fields.phonePlaceholder}
                    className="h-11 rounded-xl bg-card/70"
                  />
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <Label htmlFor="message">{copy.fields.messageLabel}</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  rows={5}
                  aria-invalid={Boolean(formError)}
                  aria-describedby={errorId}
                  placeholder={copy.fields.messagePlaceholder}
                  className="rounded-xl bg-card/70"
                />
              </div>

              {/* Explicit data processing consent */}
              <div className="mt-4 flex items-start gap-2.5">
                <input
                  id="contact-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  aria-describedby={errorId}
                  className="mt-1 size-4 shrink-0 cursor-pointer rounded border-border accent-primary"
                />
                <label
                  htmlFor="contact-consent"
                  className="cursor-pointer text-xs leading-relaxed text-muted-foreground"
                >
                  {copy.consentLabel}{" "}
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen(true)}
                    className="cursor-pointer font-medium text-primary underline underline-offset-2 hover:opacity-85"
                  >
                    {copy.consentPolicyLabel}
                  </button>
                  .
                </label>
              </div>

              {formError ? (
                <div
                  id="contact-form-error"
                  role="alert"
                  className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive"
                >
                  {formError}
                </div>
              ) : null}

              <Button
                type="submit"
                size="lg"
                className="group mt-6 h-12 w-full rounded-xl"
                disabled={submitting}
              >
                {submitting ? copy.submitBusy : copy.submitIdle}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <p className="mt-3 text-center font-mono text-[11px] text-muted-foreground/75">
                {copy.footnote}
              </p>
            </form>
          )}
        </Reveal>
      </div>

      <Dialog open={privacyOpen} onOpenChange={setPrivacyOpen}>
        <DialogContent className="glass rounded-3xl border-border bg-card/95 text-foreground sm:max-w-lg">
          <DialogHeader>
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
              {privacyDoc.updated}
            </p>
            <DialogTitle className="mt-1 text-xl">{privacyDoc.title}</DialogTitle>
            <DialogDescription className="sr-only">{privacyDoc.title}</DialogDescription>
          </DialogHeader>
          <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">
            {privacyDoc.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </Section>
  );
}
