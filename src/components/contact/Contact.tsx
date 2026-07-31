"use client";

import { useRef } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { z } from "zod";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { toast } from "sonner";
import { Send, Loader2, Mail, MessageCircle } from "lucide-react";
import { Input }    from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label }    from "@/components/ui/label";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { EMAIL, WHATSAPP_URL, GITHUB_URL, LINKEDIN_URL } from "@/data/site";
import { cn } from "@/lib/utils";

/* ─── Inline brand icons (lucide v1 dropped Github/Linkedin) ─── */
function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ─── Schema ─── */
const schema = z.object({
  name:    z.string().min(2,  "Name must be at least 2 characters"),
  email:   z.string().email("Please enter a valid email address"),
  subject: z.string().min(4,  "Subject must be at least 4 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});
type FormValues = z.infer<typeof schema>;

/* ─── Custom Zod → react-hook-form resolver (no @hookform/resolvers needed) ─── */
async function zodResolver(data: FormValues) {
  const result = schema.safeParse(data);
  if (result.success) return { values: result.data, errors: {} };

  const errors: Record<string, { type: string; message: string }> = {};
  for (const issue of result.error.issues) {
    const path = issue.path[0];
    if (typeof path === "string" && !errors[path]) {
      errors[path] = { type: "validation", message: issue.message };
    }
  }
  return { values: {}, errors: errors as unknown as FieldErrors<FormValues> };
}

/* ─── Side-contact links ─── */
const LINKS = [
  { href: `mailto:${EMAIL}`,   icon: Mail,          label: "Email",    text: EMAIL             },
  { href: WHATSAPP_URL,        icon: MessageCircle, label: "WhatsApp", text: "Send a message"  },
];

const SOCIALS = [
  { href: GITHUB_URL,   icon: GitHubIcon,   label: "GitHub"   },
  { href: LINKEDIN_URL, icon: LinkedInIcon, label: "LinkedIn" },
];

const EASE: [number, number, number, number] = [0.21, 0.45, 0.15, 1.0];
const VP = { once: true, margin: "-60px" as const };

export function Contact() {
  const reduced = useReducedMotion();
  const honeypotRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver:          zodResolver,
    mode:              "onBlur",
    shouldFocusError:  true,
  });

  const onSubmit = async (data: FormValues) => {
    const body = {
      ...data,
      honeypot: honeypotRef.current?.value ?? "",
    };

    let res: Response;
    try {
      res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } catch {
      toast.error("Network error — please check your connection and try again.");
      return;
    }

    if (res.ok) {
      toast.success("Message sent! I'll get back to you soon.");
      reset();
    } else {
      toast.error("Something went wrong. Please try again or email me directly.");
    }
  };

  /* ── Variants ── */
  const fadeUp: Variants = reduced
    ? { hidden: {}, visible: {} }
    : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

  const stagger: Variants = reduced
    ? { hidden: {}, visible: {} }
    : { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

  return (
    <section id="contact" className="relative section-padding bg-background overflow-hidden">
      {/* Decorative ambient glows — pointer-events-none, aria-hidden */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] opacity-40"
        style={{ background: "radial-gradient(ellipse at 10% 20%, var(--glow-primary), transparent 60%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] opacity-30"
        style={{ background: "radial-gradient(ellipse at 90% 80%, var(--glow-secondary), transparent 60%)" }}
        aria-hidden="true"
      />

      <div className="container-narrow relative">

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VP}>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Work Together"
            description="Have a project in mind or just want to say hi? Drop me a message."
          />
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-20">

          {/* ── Left: contact info ── */}
          <motion.div
            className="lg:col-span-2 space-y-8"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={VP}
          >
            <motion.p variants={fadeUp} className="leading-relaxed text-muted-foreground">
              I&apos;m currently looking for my first professional role, and I&apos;m open to freelance or part-time work. If you need a full-stack web application built with ASP.NET Core, Angular, or Next.js — let&apos;s talk.
            </motion.p>

            {/* Direct links */}
            <motion.ul variants={fadeUp} className="space-y-4">
              {LINKS.map(({ href, icon: Icon, label, text }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="group flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl
                      bg-gradient-to-br from-primary/10 to-violet/10 text-primary
                      transition-all duration-300
                      group-hover:from-primary/20 group-hover:to-violet/20
                      group-hover:shadow-[0_0_16px_var(--glow-primary)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary/60">{label}</p>
                      <p className="text-sm text-foreground">{text}</p>
                    </div>
                  </a>
                </li>
              ))}
            </motion.ul>

            {/* Social icons */}
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              {SOCIALS
                .filter(({ href }) => Boolean(href))
                .map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl
                    border border-border bg-card/50 text-muted-foreground
                    transition-all duration-200
                    hover:border-primary/40 hover:bg-primary/5 hover:text-primary
                    hover:shadow-[0_0_12px_var(--glow-primary)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: form inside glass card ── */}
          <motion.div
            className="lg:col-span-3"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VP}
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-label="Contact form"
              className="space-y-5"
            >
              {/* Honeypot — invisible to humans, filled by bots */}
              <div
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
              >
                <label htmlFor="website">Website</label>
                <input
                  ref={honeypotRef}
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Name + Email row */}
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="name"
                  label="Name"
                  error={errors.name?.message}
                >
                  <Input
                    id="name"
                    type="text"
                    autoComplete="name"
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    placeholder="Anzar Ali"
                    className="h-10 bg-background/60 dark:bg-background/40"
                    {...register("name")}
                  />
                </Field>

                <Field
                  id="email"
                  label="Email"
                  error={errors.email?.message}
                >
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="you@example.com"
                    className="h-10 bg-background/60 dark:bg-background/40"
                    {...register("email")}
                  />
                </Field>
              </div>

              {/* Subject */}
              <Field
                id="subject"
                label="Subject"
                error={errors.subject?.message}
              >
                <Input
                  id="subject"
                  type="text"
                  aria-required="true"
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  placeholder="What's this about?"
                  className="h-10 bg-background/60 dark:bg-background/40"
                  {...register("subject")}
                />
              </Field>

              {/* Message */}
              <Field
                id="message"
                label="Message"
                error={errors.message?.message}
              >
                <Textarea
                  id="message"
                  rows={6}
                  aria-required="true"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  placeholder="Tell me about your project, idea, or just say hello…"
                  {...register("message")}
                />
              </Field>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full gap-2 sm:w-auto",
                  "shadow-[0_0_16px_var(--glow-primary)] transition-shadow duration-200",
                  "hover:shadow-[0_0_28px_var(--glow-primary)]",
                  isSubmitting && "cursor-not-allowed opacity-70",
                )}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}


/* ─── Accessible field wrapper ─── */
function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
        <span className="ml-0.5 text-destructive" aria-hidden="true">*</span>
      </Label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs font-medium text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}
