import { ArrowUpRight, Download, Globe2, GraduationCap, Mail, MapPin, Target } from 'lucide-react';
import { contact, goals, profile, requestHref } from '@/lib/profile';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { SpotlightCard } from '@/components/spotlight-card';
import { Magnetic } from '@/components/motion';

const goalFocus = [
  'Power system dynamics',
  'Renewable integration',
  'Smart grids',
  'Advanced storage',
  'Grid-interactive DG',
];

const goalChapters = [
  {
    index: '02',
    icon: GraduationCap,
    label: 'During the degree',
    text: goals[1],
    tone: 'border-primary/25 bg-primary/10 text-primary',
  },
  {
    index: '03',
    icon: Globe2,
    label: 'After the degree',
    text: goals[2],
    tone: 'border-success/25 bg-success/10 text-success',
  },
];

export function Goals() {
  return (
    <section id="goals" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="// goals"
          title="Goals"
          description="A research-driven plan for the next stage: advanced power-system expertise, resilient infrastructure, and knowledge transfer."
        />

        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card">
            <div className="relative border-b border-border bg-gradient-to-br from-success/12 via-card to-card p-7 md:p-10">
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-24 size-64 rounded-full bg-success/10 blur-3xl"
              />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <span className="flex size-12 items-center justify-center rounded-2xl border border-success/25 bg-success/10 text-success">
                    <Target className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-success">// objective</p>
                  <h3 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                    MSc in Electrical Engineering
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    Advanced analytical, modelling and research capability for resilient power systems.
                  </p>
                </div>
                <div className="lg:max-w-xs">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Intended focus</p>
                  <ul className="mt-3 flex flex-wrap gap-2 lg:justify-end">
                    {goalFocus.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="border-b border-border p-7 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-success">// statement</p>
              <blockquote className="mt-4 max-w-3xl border-l-2 border-success/40 pl-5 text-pretty text-lg leading-relaxed text-foreground md:text-xl">
                {goals[0]}
              </blockquote>
              <p className="mt-5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden="true" />
                {profile.location}
              </p>
            </div>

            <ol className="divide-y divide-border">
              {goalChapters.map((chapter) => {
                const Icon = chapter.icon;
                return (
                  <li key={chapter.index}>
                    <div className="grid gap-5 p-7 md:grid-cols-[13rem_1fr] md:items-start md:gap-8 md:p-10">
                      <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2.5">
                        <span className={`flex size-9 items-center justify-center rounded-xl border ${chapter.tone}`}>
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                          {chapter.label}
                        </p>
                      </div>
                      <p className="text-pretty leading-relaxed text-muted-foreground">{chapter.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <SpotlightCard tilt={false} className="overflow-hidden p-8 md:p-14">
            <div aria-hidden="true" className="absolute -right-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr]">
              <div className="flex flex-col gap-6">
                <p className="font-mono text-sm text-primary">// contact and CV</p>
                <h2 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
                  Let&apos;s build <span className="text-gradient">resilient power</span> together.
                </h2>
                <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                  Open to research collaboration, power-system engineering roles, and conversations about renewable integration,
                  storage, and grid reliability.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Magnetic>
                    <a
                      href={profile.cvFile ?? requestHref('CV request — Ahmad Tawab Faqiri')}
                      {...(profile.cvFile ? { download: true } : {})}
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5"
                    >
                      <Download className="size-4" aria-hidden="true" />
                      Download CV
                    </a>
                  </Magnetic>
                  <a
                    href={`mailto:${contact.emails[0]}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-muted"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    Email me
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-8">
                <div>
                  <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Email</h3>
                  <ul className="flex flex-col gap-2">
                    {contact.emails.map((email) => (
                      <li key={email}>
                        <a href={`mailto:${email}`} className="break-all text-lg hover:text-primary">
                          {email}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">Profiles</h3>
                  <ul className="flex flex-col divide-y divide-border border-y border-border">
                    {contact.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-4 py-3"
                        >
                          <span className="font-medium">{link.label}</span>
                          <span className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-primary">
                            {link.value ?? ''}
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
