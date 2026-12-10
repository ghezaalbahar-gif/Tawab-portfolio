import Image from '@/components/ui/image';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { marquee, marquee2, profile, requestHref } from '@/lib/profile';
import { Reveal } from '@/components/reveal';
import { Magnetic } from '@/components/motion';

const heroTags = ['Renewable Energy Integration', 'Grid Stability', 'Energy Storage'];

function Marquee({ items, reverse, duration }) {
  return (
    <div className="marquee marquee-mask overflow-hidden">
      <ul
        className={`marquee-track flex w-max gap-3 py-1.5 ${reverse ? 'marquee-reverse' : ''}`}
        style={{ '--duration': duration }}
      >
        {[...items, ...items].map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= items.length}
            className="whitespace-nowrap rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-muted-foreground"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,#000_30%,transparent_75%)]" />
        <div className="orb-drift absolute -left-40 top-8 size-[34rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="orb-drift orb-drift-slow absolute -right-32 top-44 size-[30rem] rounded-full bg-success/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="flex flex-col gap-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </span>
              IEEE &amp; Wiley Publications · 2026
            </span>
          </Reveal>

          <Reveal delay={80}>
            <p className="font-mono text-sm text-muted-foreground">
              Kabul University · Electrical &amp; Electronics Engineering Graduate
            </p>
          </Reveal>

          <Reveal delay={140}>
            <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
              <span className="block">Ahmad</span>
              <span className="block">
                Tawab <span className="text-gradient">Faqiri</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-lg font-semibold text-foreground md:text-xl">Electrical &amp; Power Systems Engineer</p>
          </Reveal>

          <Reveal delay={220}>
            <p className="flex flex-wrap gap-x-2.5 gap-y-1 text-sm font-medium text-muted-foreground md:text-base">
              {heroTags.map((tag, i) => (
                <span key={tag} className="flex items-center gap-2.5">
                  {i > 0 && (
                    <span className="text-border" aria-hidden="true">
                      |
                    </span>
                  )}
                  {tag}
                </span>
              ))}
            </p>
          </Reveal>

          <Reveal delay={260}>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{profile.bio[0]}</p>
          </Reveal>

          <Reveal delay={320} className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href={profile.cvFile ?? requestHref('CV request — Ahmad Tawab Faqiri')}
                {...(profile.cvFile ? { download: true } : {})}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_8px_30px_-6px] shadow-primary/50 transition-transform hover:-translate-y-0.5"
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            </Magnetic>
            <Magnetic strength={6}>
              <Link
                to="/#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted"
              >
                Contact
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-md">
          <div className="float-soft absolute -left-6 top-8 z-20 rounded-xl border border-border bg-card/90 px-4 py-3 shadow-xl backdrop-blur md:-left-10">
            <p className="font-mono text-[10px] text-muted-foreground">$ impact — professional</p>
            <p className="mt-1 font-mono text-xs text-success">2,200+ sites · 34 provinces · 10.4MW</p>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-muted shadow-2xl shadow-primary/10">
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              priority
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-cover object-[center_18%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-semibold text-white">{profile.name}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-white/70">
                <MapPin className="size-3.5" aria-hidden="true" />
                {profile.location}
              </p>
            </div>
          </div>

          <div className="float-soft float-soft-delayed absolute -right-4 bottom-24 z-20 rounded-xl border border-border bg-card/90 px-4 py-3 shadow-xl backdrop-blur md:-right-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Now</p>
            <p className="text-sm font-semibold">Lead Power Engineer @ AWCC</p>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 flex max-w-6xl flex-col gap-2 px-5 md:px-8">
        <Marquee items={marquee} duration="45s" />
        <Marquee items={marquee2} reverse duration="55s" />
      </div>
    </section>
  );
}
