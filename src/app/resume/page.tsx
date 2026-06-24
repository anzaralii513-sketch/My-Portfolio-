import type { Metadata } from "next";
import Link from "next/link";
import { Download, MapPin, Mail, Calendar, ExternalLink, Award, GraduationCap } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { experience }      from "@/data/experience";
import { education }       from "@/data/education";
import { skillGroups }     from "@/data/skills";
import { certifications }  from "@/data/certifications";
import { EMAIL, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resume",
  description: `Professional résumé of ${siteConfig.author.name} — AI Engineer & Full Stack Developer.`,
};

export default function ResumePage() {
  return (
    <main>
      {/* ── Page hero ── */}
      <div className="section-padding pb-0 bg-gradient-to-b from-primary/8 via-violet/[0.04] to-background">
        <div className="container-narrow">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

            <div>
              <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-primary">
                Résumé
              </p>
              <h1 className="font-heading text-4xl font-black tracking-tight sm:text-5xl">
                {siteConfig.author.name}
              </h1>
              <p className="mt-2 text-lg font-medium text-muted-foreground">
                AI Engineer &amp; Full Stack Developer
              </p>

              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  Available Remote
                </span>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-1.5 transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                  {EMAIL}
                </a>
              </div>
            </div>

            {/* Download button */}
            <a
              href="/resume.pdf"
              download
              aria-label="Download résumé as PDF"
              className={cn(
                buttonVariants({ size: "lg" }),
                "shrink-0 gap-2 self-start",
                "shadow-[0_0_16px_var(--glow-primary)] hover:shadow-[0_0_28px_var(--glow-primary)] transition-shadow duration-200",
              )}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>

          </div>

          {/* Summary */}
          <p className="mt-8 max-w-2xl leading-relaxed text-muted-foreground border-t border-border pt-8">
            AI Engineer and Full Stack Developer with hands-on experience building production web applications
            and AI-powered tools. Comfortable across the full stack — from Next.js frontends and Node.js APIs
            to LLM integrations with OpenAI and Claude. Currently building scalable SaaS products.
          </p>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="section-padding">
        <div className="container-narrow">
          <div className="grid gap-16 lg:grid-cols-3 lg:gap-20">

            {/* ── Left sidebar: Skills + Certifications ── */}
            <aside className="space-y-12 lg:col-span-1 lg:order-last">

              {/* Skills */}
              <section aria-labelledby="skills-heading">
                <ResumeSection id="skills-heading" icon={null} title="Skills" />
                <div className="space-y-5">
                  {skillGroups.map((group) => (
                    <div key={group.category}>
                      <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">
                        {group.category}
                      </h3>
                      <ul className="flex flex-wrap gap-1.5">
                        {group.skills.map((skill) => (
                          <li key={skill.name}>
                            <span className="inline-block cursor-default rounded-full border border-border bg-secondary
                              px-2.5 py-0.5 text-xs font-medium text-secondary-foreground
                              transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 hover:text-primary">
                              {skill.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Certifications */}
              {certifications.length > 0 && (
                <section aria-labelledby="certs-heading">
                  <ResumeSection id="certs-heading" icon={<Award className="h-4 w-4" />} title="Certifications" />
                  <ul className="space-y-3">
                    {certifications.map((cert) => (
                      <li key={cert.id} className="flex items-start gap-2">
                        <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-primary to-violet
                          shadow-[0_0_6px_var(--glow-primary)]" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-medium leading-snug">
                            {cert.credentialUrl ? (
                              <a
                                href={cert.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 transition-colors hover:text-primary"
                              >
                                {cert.name}
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            ) : cert.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {cert.issuer} · {cert.year}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

            </aside>

            {/* ── Main: Experience + Education ── */}
            <div className="space-y-16 lg:col-span-2">

              {/* Experience timeline */}
              <section aria-labelledby="exp-heading">
                <ResumeSection id="exp-heading" icon={<Calendar className="h-4 w-4" />} title="Experience" />
                <div className="relative">
                  {/* Glow connector — structural + blur layers (matches Experience.tsx) */}
                  <div
                    className="absolute left-[0.6875rem] top-3"
                    style={{ height: "calc(100% - 1.5rem)" }}
                    aria-hidden="true"
                  >
                    <div className="absolute inset-0 w-px bg-gradient-to-b from-primary/70 via-violet/40 to-transparent" />
                    <div
                      className="absolute inset-0 -translate-x-px w-[3px] bg-gradient-to-b from-primary/30 via-violet/20 to-transparent"
                      style={{ filter: "blur(2px)" }}
                    />
                  </div>

                  <ul className="space-y-10">
                    {experience.map((item) => (
                      <li key={item.id} className="relative flex gap-6">
                        {/* Dot — gradient core + glow ring */}
                        <div className="relative z-10 mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full
                          border-2 border-primary/40 bg-background
                          shadow-[0_0_0_2px_var(--glow-primary),0_0_8px_var(--glow-primary)]">
                          <div className="h-2 w-2 rounded-full bg-gradient-to-br from-primary to-violet" />
                        </div>
                        {/* Content */}
                        <div className="flex-1 pb-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h3 className="font-heading text-base font-bold">{item.title}</h3>
                            <span className="rounded-full border border-primary/20
                              bg-gradient-to-r from-primary/10 to-violet/10
                              px-2 py-0.5 text-xs font-bold text-primary">
                              {item.year}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Education */}
              <section aria-labelledby="edu-heading">
                <ResumeSection id="edu-heading" icon={<GraduationCap className="h-4 w-4" />} title="Education" />
                {education.length === 0 ? (
                  <p className="text-sm text-muted-foreground italic">
                    Education details coming soon.
                  </p>
                ) : (
                  <ul className="space-y-4">
                    {education.map((edu) => (
                      <li key={edu.id} className="rounded-xl border border-border/80 bg-card p-5
                        transition-all duration-300
                        hover:border-primary/30
                        hover:shadow-[0_4px_20px_var(--glow-primary)]">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h3 className="font-heading font-bold">{edu.institution}</h3>
                            <p className="text-sm text-muted-foreground">
                              {edu.degree} in {edu.field}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full border border-primary/20
                            bg-gradient-to-r from-primary/10 to-violet/10
                            px-3 py-0.5 text-xs font-bold text-primary">
                            {edu.startYear}–{edu.endYear ?? "Present"}
                          </span>
                        </div>
                        {edu.description && (
                          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                            {edu.description}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </section>

            </div>
          </div>
        </div>
      </div>

      {/* ── Footer CTA ── */}
      <div className="section-padding bg-muted/40 dark:bg-muted/10 pt-0">
        <div className="container-narrow border-t border-border pt-12 text-center">
          <p className="text-muted-foreground">
            Want to work together?{" "}
            <Link href="/#contact" className="font-medium text-primary underline underline-offset-4 hover:text-primary/80">
              Let&apos;s talk
            </Link>
            {" "}or{" "}
            <a
              href="/resume.pdf"
              download
              className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              download my full CV
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}

/* ─── Section heading helper ─── */
function ResumeSection({
  id,
  icon,
  title,
}: {
  id: string;
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="mb-6">
      <div className="mb-3 flex items-center gap-2">
        {icon && (
          <span className="flex h-7 w-7 items-center justify-center rounded-lg
            bg-gradient-to-br from-primary/15 to-violet/15 text-primary shrink-0">
            {icon}
          </span>
        )}
        <h2 id={id} className="font-heading text-lg font-bold tracking-tight">
          {title}
        </h2>
      </div>
      {/* Gradient separator line */}
      <div
        className="h-px"
        style={{ background: "linear-gradient(to right, oklch(0.558 0.258 272 / 0.45), oklch(0.623 0.195 291 / 0.3), transparent)" }}
        aria-hidden="true"
      />
    </div>
  );
}
