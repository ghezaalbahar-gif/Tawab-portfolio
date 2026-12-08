import Image from '@/components/ui/image';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { contact, marquee, marquee2, profile, requestHref } from '@/lib/profile';
import { Reveal } from '@/components/reveal';
import { Magnetic, Tilt } from '@/components/motion';

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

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
  const linkedin = contact.links.find((l) => l.label === 'LinkedIn');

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
              IEEE Access · First Author · 2026
            </span>
          </Reveal>

          <Reveal delay={80}>
            <p className="font-mono text-sm text-muted-foreground">
              <span className="text-primary">~/</span>ahmad-tawab-faqiri
              <span className="mx-2 text-border">—</span>
              <span className="text-foreground/80">electrical and electronics engineer</span>
            </p>
          </Reveal>

          <Reveal delay={140}>
            <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
              Ahmad Tawab <span className="text-gradient">Faqiri</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="flex flex-wrap gap-x-3 gap-y-1 text-lg font-medium text-foreground/90 md:text-xl">
              {profile.headline.map((h, i) => (
                <span key={h} className="flex items-center gap-3">
                  {i > 0 && (
                    <span className="text-primary" aria-hidden="true">
                      |
                    </span>
                  )}
                  {h}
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
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
            >
              <LinkedInIcon className="size-5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${contact.emails[0]}`}
              aria-label="Email"
              className="flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="size-5" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-md">
          <div className="float-soft absolute -left-6 top-8 z-20 rounded-xl border border-border bg-card/90 px-4 py-3 shadow-xl backdrop-blur md:-left-10">
            <p className="font-mono text-[10px] text-muted-foreground">$ whoami --role</p>
            <p className="mt-1 font-mono text-xs text-success">
              electrical.electronics.engineer
              <span className="caret">_</span>
            </p>
          </div>

          <Tilt
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-muted shadow-2xl shadow-primary/10"
          >
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              priority
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-cover object-[center_18%]"
              style={{
                transform:
                  'translate3d(calc(var(--shift-x, 0px) * 0.6), calc(var(--shift-y, 0px) * 0.6), 0) scale(1.05)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-semibold text-white">{profile.name}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-white/70">
                <MapPin className="size-3.5" aria-hidden="true" />
                {profile.location} · {profile.role}
              </p>
            </div>
            <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85 backdrop-blur">
              Kabul · Afghanistan
            </div>
          </Tilt>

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
