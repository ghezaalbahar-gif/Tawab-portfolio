import Image from '@/components/ui/image';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { requestHref } from '@/lib/profile';
import { Reveal } from '@/components/reveal';
import { DetailBlock } from '@/components/detail/blocks';
import { Gallery } from '@/components/detail/gallery';

export function DetailPage({ item, next }) {
  const { detail } = item;
  const imageContain = (item.detailImageFit || item.imageFit) === 'contain';
  const backHref = `/#${item.kind}`;
  const backLabel = item.kind === 'research' ? 'Back to research' : 'Back to case studies';

  return (
    <main className="relative z-10 pb-24 pt-24 md:pt-28">
      <article className="mx-auto max-w-4xl px-5 md:px-8">
        <Reveal>
          <Link
            to={backHref}
            className="group mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            {backLabel}
          </Link>
        </Reveal>

        <header className="flex flex-col gap-5">
          <Reveal delay={60} className="flex flex-wrap gap-2">
            {detail.eyebrow.map((eyebrow, i) => (
              <span
                key={eyebrow}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  i === 0 ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'
                }`}
              >
                {eyebrow}
              </span>
            ))}
          </Reveal>

          <Reveal delay={120}>
            <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              {detail.title}
            </h1>
          </Reveal>

          {detail.subtitle && (
            <Reveal delay={160}>
              <p className="text-lg text-muted-foreground">{detail.subtitle}</p>
            </Reveal>
          )}

          {detail.meta && (
            <Reveal delay={180}>
              <dl className="grid gap-x-8 gap-y-3 border-y border-border py-5 sm:grid-cols-2">
                {detail.meta.map((meta) => (
                  <div key={meta.label} className="flex flex-col gap-0.5">
                    <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{meta.label}</dt>
                    <dd>
                      {meta.href ? (
                        <a
                          href={meta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-primary hover:underline"
                        >
                          {meta.value}
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        meta.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </header>

        <Reveal delay={220} className="mt-10">
          <div
            className={`relative aspect-[16/9] overflow-hidden rounded-3xl border border-border shadow-xl shadow-primary/5 ${
              imageContain ? 'bg-white' : 'bg-muted'
            }`}
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 56rem, 100vw"
              className={imageContain ? 'object-contain p-2 md:p-4' : 'object-cover'}
            />
          </div>
        </Reveal>

        {detail.summary && (
          <Reveal className="mt-12">
            {detail.summaryLabel && (
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">{detail.summaryLabel}</p>
            )}
            <p className="text-pretty text-xl leading-relaxed md:text-2xl">{detail.summary}</p>
          </Reveal>
        )}

        <div className="mt-14 flex flex-col gap-14">
          {detail.blocks.map((block, i) => (
            <Reveal key={i}>
              <DetailBlock block={block} />
            </Reveal>
          ))}
        </div>

        {(detail.links?.length || detail.downloads?.length) && (
          <Reveal className="mt-14 flex flex-wrap gap-3 border-t border-border pt-8">
            {detail.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5"
              >
                {link.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ))}
            {detail.downloads?.map((download) => (
              <a
                key={download.label}
                href={download.file ?? requestHref(`${download.label} — ${detail.title}`)}
                {...(download.file ? { download: true } : {})}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:bg-muted"
              >
                <Download className="size-4" aria-hidden="true" />
                {download.label}
              </a>
            ))}
          </Reveal>
        )}

        <Reveal className="mt-20">
          <Gallery images={item.gallery} altPrefix={item.title} fit={item.imageFit} />
        </Reveal>

        <Reveal className="mt-20">
          <Link
            to={`/${next.kind}/${next.slug}`}
            className="group flex items-center justify-between gap-6 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
          >
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Next</span>
              <span className="text-pretty text-lg font-semibold">{next.title}</span>
            </div>
            <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>
      </article>
    </main>
  );
}
