import { Activity, BatteryCharging, GraduationCap, Layers, Sun, Zap } from 'lucide-react';
import Image from '@/components/ui/image';
import { impact, profile, researchInterests } from '@/lib/profile';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { SpotlightCard } from '@/components/spotlight-card';
import { CountUp } from '@/components/count-up';

const interestIcons = [Activity, Sun, BatteryCharging];

const glance = [
  {
    value: 'Top 5',
    label: 'Academic Achievement',
    sub: 'Electrical & Electronics Engineering · Kabul University · Faculty of Engineering',
  },
  {
    value: 'IEEE Member',
    label: 'Active Research & Professional Engagement',
  },
];

const focus = ['Power systems', 'Renewables', 'Energy storage', 'Grid stability'];

const chapters = [
  {
    index: '02',
    icon: Layers,
    eyebrow: 'Field experience',
    text: profile.bio[1],
    accent: 'text-success',
    iconBg: 'border-success/25 bg-success/10 text-success',
  },
  {
    index: '03',
    icon: Zap,
    eyebrow: 'Research focus',
    text: profile.bio[2],
    accent: 'text-primary',
    iconBg: 'border-primary/25 bg-primary/10 text-primary',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="// about me"
          title="Biography"
          description="An engineering profile built across high-voltage infrastructure, distributed renewables, and experimental energy-storage research."
        />

        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.45fr]">
          <Reveal className="h-full">
            <div className="sticky top-24 overflow-hidden rounded-3xl border border-border bg-card">
              <div
                className="relative aspect-[4/5] overflow-hidden border-b border-border bg-muted"
              >
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 22rem, 90vw"
                  className="object-cover object-[center_16%]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <p className="text-sm font-medium text-white">{profile.name}</p>
                </div>
              </div>
              <div className="relative border-b border-border bg-gradient-to-br from-primary/15 via-card to-card p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                    <GraduationCap className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">At a glance</p>
                    <p className="text-sm font-semibold">{profile.role}</p>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-border">
                {glance.map((item, i) => (
                  <div key={item.value} className="group relative overflow-hidden p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-xl font-semibold tracking-tight text-foreground">{item.value}</p>
                      <span className="font-mono text-[10px] tracking-widest text-muted-foreground/70">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium leading-snug text-foreground">{item.label}</p>
                    {item.sub && (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.sub}</p>
                    )}
                    <span className="mt-3 block h-px w-8 bg-primary/40 transition-all duration-500 group-hover:w-full" />
                  </div>
                ))}
              </div>

              <div className="border-t border-border p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Focus</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-muted/50 px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-5">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-8">
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-20 size-52 rounded-full bg-primary/10 blur-3xl"
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">Profile / 01</p>
                    <span className="font-mono text-4xl font-semibold text-primary/15">01</span>
                  </div>
                  <p className="mt-4 text-pretty text-xl leading-relaxed text-foreground md:text-2xl">
                    {profile.bio[0]}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                    {['Kabul University', 'High-voltage infrastructure', 'First-author research'].map((tag) => (
                      <span key={tag} className="rounded-md border border-border px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2">
              {chapters.map((chapter, i) => {
                const Icon = chapter.icon;
                return (
                  <Reveal key={chapter.index} delay={(i + 1) * 90}>
                    <SpotlightCard className="h-full p-6">
                      <div className="flex items-start justify-between gap-4">
                        <span className={`flex size-10 items-center justify-center rounded-xl border ${chapter.iconBg}`}>
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-3xl font-semibold text-foreground/10">{chapter.index}</span>
                      </div>
                      <p className={`mt-5 font-mono text-[10px] uppercase tracking-[0.2em] ${chapter.accent}`}>
                        {chapter.eyebrow}
                      </p>
                      <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{chapter.text}</p>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-20">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">// research interests</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Where the work converges</h3>
              </div>
              <p className="max-w-sm text-sm text-muted-foreground">
                Three research threads that connect grid reliability, renewable integration, and storage control.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-3">
            {researchInterests.map((interest, i) => {
              const Icon = interestIcons[i];
              return (
                <Reveal key={interest.title} delay={i * 90}>
                  <SpotlightCard className="group relative flex h-full flex-col gap-4 overflow-hidden p-6">
                    <span className="absolute right-5 top-5 font-mono text-4xl font-semibold text-foreground/[0.06]">
                      0{i + 1}
                    </span>
                    <span className="flex size-11 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h4 className="pr-10 text-lg font-semibold leading-snug">{interest.title}</h4>
                    <p className="leading-relaxed text-muted-foreground">{interest.text}</p>
                    <span className="mt-auto h-px w-10 bg-primary/40 transition-all duration-500 group-hover:w-full" />
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-20">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">// engineering impact</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Engineering Impact in Numbers</h3>
              </div>
              <p className="font-mono text-xs text-muted-foreground">{String(impact.length).padStart(2, '0')} measured outcomes</p>
            </div>
          </Reveal>

          <div className="grid gap-3 md:grid-cols-4">
            {impact.map((item, i) => {
              const featured = i < 2;
              return (
                <Reveal
                  key={item.label}
                  delay={(i % 4) * 50}
                  className={featured ? 'md:col-span-2' : 'md:col-span-1'}
                >
                  <div
                    className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border p-5 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-primary/35 ${
                      i === 0
                        ? 'bg-gradient-to-br from-primary/12 via-card to-card'
                        : i === 1
                          ? 'bg-gradient-to-br from-success/12 via-card to-card'
                          : 'bg-card'
                    }`}
                  >
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p
                      className={`mt-2 font-semibold tracking-tight ${
                        featured ? 'text-4xl text-success md:text-5xl' : 'text-2xl text-success md:text-3xl'
                      }`}
                    >
                      <CountUp value={item.value} />
                    </p>
                    <p className={`mt-2 font-medium ${featured ? 'text-base' : 'text-sm'}`}>{item.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.sub}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
