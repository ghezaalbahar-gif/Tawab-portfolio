import Image from '@/components/ui/image';
import { Gauge, PenTool, Sun, Terminal, Wrench, Zap } from 'lucide-react';
import { experience, skills, software } from '@/lib/profile';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { SpotlightCard } from '@/components/spotlight-card';

const skillVisuals = [
  {
    icon: Sun,
    iconClass: 'border-primary/25 bg-primary/10 text-primary',
    dot: 'bg-primary',
    line: 'from-primary/60',
    chip: 'hover:border-primary/40 hover:bg-primary/[0.06]',
    blurb: 'Sizing and design from rooftop PV to multi-megawatt telecom deployments.',
  },
  {
    icon: Zap,
    iconClass: 'border-success/25 bg-success/10 text-success',
    dot: 'bg-success',
    line: 'from-success/60',
    chip: 'hover:border-success/40 hover:bg-success/[0.06]',
    blurb: '48 V DC microgrids through 220 kV substations and MV/LV distribution networks.',
  },
  {
    icon: PenTool,
    iconClass: 'border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400',
    dot: 'bg-amber-500',
    line: 'from-amber-500/60',
    chip: 'hover:border-amber-500/40 hover:bg-amber-500/[0.06]',
    blurb: 'Concept design, calculations and documentation for real installations.',
  },
  {
    icon: Wrench,
    iconClass: 'border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-400',
    dot: 'bg-violet-500',
    line: 'from-violet-500/60',
    chip: 'hover:border-violet-500/40 hover:bg-violet-500/[0.06]',
    blurb: 'Field commissioning, acceptance testing and root-cause troubleshooting.',
  },
  {
    icon: Gauge,
    iconClass: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
    dot: 'bg-cyan-500',
    line: 'from-cyan-500/60',
    chip: 'hover:border-cyan-500/40 hover:bg-cyan-500/[0.06]',
    blurb: 'Telemetry, power-quality and performance analysis for live sites.',
  },
];

function SkillChip({ children, dot, accent = '' }) {
  return (
    <span
      className={`group/chip relative inline-flex items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full border border-border bg-background/60 px-2.5 py-1 text-xs text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-card hover:text-foreground hover:shadow-[0_8px_18px_-12px_rgba(15,23,42,0.55)] ${accent}`}
    >
      <span
        aria-hidden="true"
        className={`relative z-10 size-1.5 shrink-0 rounded-full ${dot} transition-transform duration-300 group-hover/chip:scale-125`}
      />
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-foreground/10 to-transparent transition-transform duration-700 ease-out group-hover/chip:translate-x-[350%]"
      />
    </span>
  );
}

function SkillLoop({ items, dot, accent = '', reverse = false }) {
  // Repeat short lists so one half of the track is always wider than the card.
  const copies = Math.max(1, Math.ceil(10 / items.length));
  const half = Array.from({ length: copies }, () => items).flat();
  const sequence = [...half, ...half];
  const duration = `${Math.max(45, Math.round(half.length * 5))}s`;

  return (
    <div
      className="marquee marquee-mask marquee-loop -mx-6 overflow-hidden"
      style={{ '--duration': duration }}
    >
      <ul className={`marquee-track flex w-max py-1 ${reverse ? 'marquee-reverse' : ''}`}>
        {sequence.map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= items.length}
            data-marquee-copy={i >= half.length ? 'true' : undefined}
            className="shrink-0 pr-1.5"
          >
            <SkillChip dot={dot} accent={accent}>
              {item}
            </SkillChip>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="// experience"
          title="Work Experience"
          description="A chronological overview of my professional journey across telecom power, renewable deployment, substation design, and field commissioning."
        />
        <ol className="relative flex flex-col gap-6 border-l border-border pl-6 md:pl-10">
          {experience.map((job, i) => (
            <Reveal key={job.company} as="li" delay={i * 80} className="group relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-8 size-3 rounded-full border-2 border-primary bg-background transition-transform duration-300 group-hover:scale-125 md:-left-[47px]"
              />
              <SpotlightCard tilt={false} className="flex flex-col gap-5 p-6 md:flex-row md:items-start md:gap-8 md:p-8">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-border bg-[#ffffff]">
                  <Image
                    src={job.logo}
                    alt={`${job.company} logo`}
                    fill
                    sizes="80px"
                    className="object-contain p-1 scale-110"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3">
                  <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
                    <h3 className="text-xl font-semibold">{job.role}</h3>
                    <p className="font-mono text-xs text-muted-foreground">{job.period}</p>
                  </div>
                  <p className="text-sm text-primary">
                    {job.company}
                    {job.location ? ` | ${job.location}` : ''}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 leading-relaxed text-muted-foreground">
                        <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  const totalSkills = skills.reduce((total, group) => total + group.items.length, 0);
  const totalTools = software.advanced.length + software.intermediate.length;

  return (
    <section id="skills" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 size-[38rem] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-3xl" />
      </div>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="// skills"
          title="Technical Skills & Tools"
          description="A capability stack built from field engineering, design, commissioning, monitoring and research — not just software names."
        />

        <Reveal className="mb-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {totalSkills} capabilities
          </span>
          <span className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {totalTools} engineering tools
          </span>
          <span className="rounded-full border border-success/25 bg-success/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-success">
            field + simulation
          </span>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const visual = skillVisuals[i];
            const Icon = visual.icon;
            return (
              <Reveal key={group.title} delay={(i % 3) * 70} className="min-w-0">
                <SpotlightCard className="group relative flex h-full flex-col overflow-hidden p-6">
                  <span className="absolute right-5 top-5 font-mono text-4xl font-semibold text-foreground/[0.06]">
                    0{i + 1}
                  </span>
                  <span className={`flex size-11 items-center justify-center rounded-2xl border ${visual.iconClass}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 pr-10 text-lg font-semibold leading-snug">{group.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{visual.blurb}</p>
                  <div className="mt-4 flex flex-col gap-1">
                    {[0, 1].map((row) => {
                      const rowItems = group.items.filter((_, j) => j % 2 === row);
                      if (rowItems.length === 0) return null;
                      return (
                        <SkillLoop
                          key={row}
                          items={rowItems}
                          dot={visual.dot}
                          accent={visual.chip}
                          reverse={row === 1}
                        />
                      );
                    })}
                  </div>
                  <div aria-hidden="true" className="mt-auto pt-6">
                    <span
                      className={`block h-px w-10 bg-gradient-to-r ${visual.line} to-transparent transition-all duration-500 group-hover:w-full`}
                    />
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}

          <Reveal delay={140} className="min-w-0">
            <SpotlightCard className="group relative flex h-full flex-col overflow-hidden bg-gradient-to-br from-primary/12 via-card to-card p-6">
              <span className="absolute right-5 top-5 font-mono text-4xl font-semibold text-foreground/[0.06]">
                06
              </span>
              <span className="flex size-11 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                <Terminal className="size-5" aria-hidden="true" />
              </span>
              <div className="mt-5 flex items-start justify-between gap-3">
                <h3 className="pr-10 text-lg font-semibold leading-snug">Engineering Software &amp; Tools</h3>
                <span className="shrink-0 rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  {totalTools}
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Daily design, simulation, documentation and analysis work.
              </p>

              <div className="mt-4 flex flex-col gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-primary">Advanced</p>
                  <div className="mt-2">
                    <SkillLoop
                      items={software.advanced}
                      dot="bg-primary"
                      accent="hover:border-primary/40 hover:bg-primary/[0.06]"
                    />
                  </div>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Intermediate</p>
                  <div className="mt-2">
                    <SkillLoop
                      items={software.intermediate}
                      dot="bg-muted-foreground/50"
                      accent="hover:border-foreground/20 hover:bg-muted/60"
                      reverse
                    />
                  </div>
                </div>
              </div>

              <div aria-hidden="true" className="mt-auto pt-6">
                <span className="block h-px w-10 bg-gradient-to-r from-primary/60 to-transparent transition-all duration-500 group-hover:w-full" />
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
