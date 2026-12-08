import { useState } from 'react';
import Image from '@/components/ui/image';
import { Download, Maximize2 } from 'lucide-react';
import { awards, requestHref, volunteering } from '@/lib/profile';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { SpotlightCard } from '@/components/spotlight-card';
import { CountUp } from '@/components/count-up';
import { Lightbox } from '@/components/ui/lightbox';

function Card({ card, equalText }) {
  const [zoom, setZoom] = useState(false);

  return (
    <>
      <SpotlightCard className="group flex h-full flex-col overflow-hidden p-3">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-muted">
          {card.image ? (
            <Image
              src={card.image}
              alt={card.imageAlt ?? ''}
              fill
              sizes="(min-width: 1024px) 24rem, (min-width: 768px) 50vw, 100vw"
              className={`transition-transform duration-700 group-hover:scale-[1.04] ${
                card.imageContain ? 'object-contain bg-white' : 'object-cover'
              }`}
            />
          ) : card.feature ? (
            <div className="bg-grid flex size-full flex-col items-center justify-center gap-2">
              <p className="text-6xl font-semibold tracking-tight text-primary">{card.feature.value}</p>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{card.feature.label}</p>
            </div>
          ) : null}

          {card.image && (
            <button
              type="button"
              onClick={() => setZoom(true)}
              aria-label={`View ${card.title} image full size`}
              className="absolute inset-0 z-[5] cursor-zoom-in"
            >
              <span className="pointer-events-none absolute right-2 top-2 flex size-8 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                <Maximize2 className="size-3.5" aria-hidden="true" />
              </span>
            </button>
          )}

          {card.download && (
            <a
              href={card.download.file ?? requestHref(`${card.download.label} — ${card.title}`)}
              {...(card.download.file ? { download: true } : {})}
              className={`absolute bottom-2 right-2 z-10 ${
                card.download.desktopOnly ? 'hidden lg:inline-flex' : 'inline-flex'
              } items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground`}
            >
              <Download className="size-3.5" aria-hidden="true" />
              {card.download.label}
            </a>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 px-2 pb-6 pt-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">{card.meta}</p>
            <span className="shrink-0 rounded-md border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-success">
              {card.badge}
            </span>
          </div>

          <h3 className={`text-pretty text-lg font-semibold leading-snug ${equalText ? 'md:min-h-[3.25rem]' : ''}`}>
            {card.title}
          </h3>
          {card.org && <p className="text-sm font-medium text-primary">{card.org}</p>}
          <p className={`text-sm leading-relaxed text-muted-foreground ${equalText ? 'md:min-h-[10rem]' : ''}`}>
            {card.text}
          </p>

          <div className="mt-auto flex flex-col gap-3">
            {card.stats && (
              <dl className="grid grid-cols-2 gap-3 border-t border-border pt-4">
                {card.stats.map((stat) => (
                  <div key={stat.label} className="flex min-w-0 flex-col-reverse gap-1">
                    <dt className="min-h-[2.125rem] text-xs leading-snug text-muted-foreground">{stat.label}</dt>
                    <dd className="text-xl font-semibold text-success">
                      <CountUp value={stat.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">
              {card.tags.join(' · ')}
            </p>
          </div>
        </div>
      </SpotlightCard>

      <Lightbox
        open={zoom}
        src={card.image}
        alt={card.imageAlt ?? card.title}
        caption={card.title}
        onClose={() => setZoom(false)}
      />
    </>
  );
}

export function Awards() {
  return (
    <section id="awards" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="// recognition"
          title="Awards, Certifications and Membership"
          description="Professional recognition, IEEE membership, language certification and technical training — documented and verifiable."
          className="mb-14"
          descriptionClassName="max-w-2xl border-l-2 border-primary/30 pl-5 text-base md:text-lg"
        />
        <div className="grid gap-6 md:grid-cols-2">
          {awards.map((card, i) => (
            <Reveal key={card.title} delay={(i % 2) * 90} className="h-full">
              <Card card={card} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Volunteering() {
  return (
    <section id="volunteering" className="relative py-24 pb-32 md:py-32 md:pb-40">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="// giving back"
          title="Teaching and Volunteering"
          description="Technical training, renewable-energy planning and industry-academic capacity building across Afghanistan."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {volunteering.map((card, i) => (
            <Reveal key={card.title} delay={i * 90} className="h-full">
              <Card card={card} equalText />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
