import Image from '@/components/ui/image';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '@/components/spotlight-card';
import { CountUp } from '@/components/count-up';
import { cn } from '@/lib/utils';

export function CaseCard({ item, priority, wide }) {
  const href = `/${item.kind}/${item.slug}`;
  const label = item.number ?? (item.kind === 'research' ? 'RESEARCH' : 'CASE STUDY');
  const tags = item.tags.slice(0, 4);
  const contain = (item.cardImageFit || item.imageFit) === 'contain';

  return (
    <SpotlightCard className="group h-full overflow-hidden">
      <Link
        to={href}
        className={cn('flex h-full flex-col', wide && 'xl:grid xl:grid-cols-[1.02fr_1fr]')}
      >
        <div
          className={cn(
            'relative overflow-hidden border-b border-border',
            contain ? 'bg-white' : 'bg-muted',
            wide
              ? 'aspect-[16/10] xl:aspect-auto xl:min-h-[22rem] xl:border-b-0 xl:border-r'
              : 'aspect-[16/10]',
          )}
        >
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            priority={priority}
            sizes={wide ? '(min-width: 1024px) 30rem, 100vw' : '(min-width: 1024px) 36rem, (min-width: 768px) 50vw, 100vw'}
            className={cn(
              'transition-transform duration-700 ease-out',
              contain
                ? 'object-contain p-2 md:p-4'
                : 'object-cover group-hover:scale-[1.04]',
            )}
          />
          {!contain && <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />}
          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <span className="max-w-[70%] truncate rounded-full border border-white/20 bg-black/35 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-white/90 backdrop-blur">
              {item.status}
            </span>
            <span className="shrink-0 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-white/80 backdrop-blur">
              {label}
            </span>
          </div>
        </div>

        <div className={cn('flex flex-1 flex-col gap-3 p-5', wide && 'xl:p-6')}>
          <p className="line-clamp-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {item.venue}
          </p>

          <h3
            className={cn(
              'text-pretty font-semibold leading-snug',
              wide
                ? 'line-clamp-2 min-h-[3.35rem] text-lg xl:min-h-0 xl:line-clamp-3 xl:text-xl 2xl:text-2xl'
                : 'line-clamp-2 min-h-[3.35rem] text-lg',
            )}
          >
            {item.title}
          </h3>

          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>

          <div aria-hidden="true" className="border-t border-border/80" />

          {item.metrics.length > 0 && (
            <dl className="flex flex-wrap gap-2 py-1">
              {item.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-baseline gap-1.5 rounded-lg border border-border bg-muted/40 px-2.5 py-1.5"
                >
                  <dd className="text-sm font-semibold text-success">
                    <CountUp value={metric.value} />
                  </dd>
                  <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">{metric.label}</dt>
                </div>
              ))}
            </dl>
          )}

          {tags.length > 0 && (
            <ul className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
              {item.tags.length > tags.length && (
                <li className="rounded-md border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  +{item.tags.length - tags.length}
                </li>
              )}
            </ul>
          )}

          <span className="mt-auto flex items-center justify-between gap-3 pt-2 text-sm font-medium text-primary">
            {item.cta}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </Link>
    </SpotlightCard>
  );
}
