import Image from '@/components/ui/image';
import { ArrowUpRight } from 'lucide-react';
import { SpotlightCard } from '@/components/spotlight-card';
import { CountUp } from '@/components/count-up';
import { contact } from '@/lib/profile';

const researchGate = contact.links.find((link) => link.label === 'ResearchGate');

function H({ children }) {
  return (
    <h2 className="mb-5 flex items-start gap-3 text-balance text-2xl font-semibold tracking-tight md:text-3xl">
      <span aria-hidden="true" className="mt-1 h-6 w-1 shrink-0 rounded-full bg-primary" />
      <span>{children}</span>
    </h2>
  );
}

function Paras({ text }) {
  if (!text) return null;
  return (
    <>
      {text.split('\n\n').map((paragraph, i) => (
        <p key={i} className="mb-4 text-pretty leading-relaxed text-muted-foreground">
          {paragraph}
        </p>
      ))}
    </>
  );
}

function Bullets({ items }) {
  return (
    <ul className="mb-4 flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function StatGrid({ items }) {
  return (
    <div className={`grid gap-3 ${items.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
      {items.map((stat, i) => (
        <SpotlightCard
          key={stat.label}
          className={`flex flex-col gap-2 p-5 ${items.length === 5 && i === items.length - 1 ? 'sm:col-span-2' : ''}`}
        >
          <p className="text-2xl font-semibold tracking-tight text-success md:text-3xl">
            <CountUp value={stat.value} />
          </p>
          <p className="text-sm leading-relaxed">{stat.label}</p>
          {stat.sub && <p className="text-xs leading-relaxed text-muted-foreground">{stat.sub}</p>}
        </SpotlightCard>
      ))}
    </div>
  );
}

export function DetailBlock({ block }) {
  switch (block.type) {
    case 'paragraphs':
      return (
        <div>
          {block.title && <H>{block.title}</H>}
          {block.items.map((paragraph, i) => (
            <p key={i} className="mb-4 text-pretty leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      );

    case 'list':
      return (
        <div>
          {block.title && <H>{block.title}</H>}
          <Paras text={block.intro} />
          <Bullets items={block.items} />
          <Paras text={block.outro} />
        </div>
      );

    case 'definitions':
      return (
        <div>
          {block.title && <H>{block.title}</H>}
          {block.image && (
            <Image
              src={block.image}
              alt={block.imageAlt || ''}
              className="mb-5 w-full rounded-2xl border border-border bg-white"
            />
          )}
          <Paras text={block.intro} />
          <dl className="flex flex-col divide-y divide-border rounded-2xl border border-border bg-card">
            {block.items.map((definition) => (
              <div key={definition.term} className="grid gap-1 p-4 md:grid-cols-[16rem_1fr] md:gap-6">
                <dt className="font-medium">{definition.term}</dt>
                <dd className="leading-relaxed text-muted-foreground">{definition.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      );

    case 'table':
      return (
        <div>
          {block.title && <H>{block.title}</H>}
          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/60">
                <tr>
                  {block.columns.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="px-4 py-3 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {block.rows.map((row, i) => (
                  <tr key={i} className="transition-colors hover:bg-muted/40">
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className={`px-4 py-3 leading-relaxed ${j === 0 ? 'font-medium' : 'text-muted-foreground'}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && <p className="mt-3 text-sm text-muted-foreground">{block.note}</p>}
        </div>
      );

    case 'stats':
      return (
        <div>
          {block.title && <H>{block.title}</H>}
          <StatGrid items={block.items} />
          {block.note && <p className="mt-3 text-sm text-muted-foreground">{block.note}</p>}
        </div>
      );

    case 'bars':
      return (
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold">{block.title}</h3>
          {block.subtitle && <p className="mt-1 text-sm text-muted-foreground">{block.subtitle}</p>}
          <ul className="mt-6 flex flex-col gap-5">
            {block.items.map((bar) => (
              <li key={bar.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>{bar.label}</span>
                  <span className="font-mono font-medium text-success">{bar.display}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div className="bar-fill h-full rounded-full bg-success" style={{ width: `${bar.value}%` }} />
                </div>
              </li>
            ))}
          </ul>
          {block.note && <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{block.note}</p>}
        </div>
      );

    case 'chips':
      return (
        <div>
          {block.title && <H>{block.title}</H>}
          <ul className="flex flex-wrap gap-2">
            {block.items.map((chip) => (
              <li key={chip} className="rounded-full border border-border bg-muted/60 px-3 py-1.5 text-sm">
                {chip}
              </li>
            ))}
          </ul>
        </div>
      );

    case 'figure':
      return (
        <figure className="overflow-hidden rounded-2xl border border-border bg-card p-2">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-muted">
            <Image
              src={block.src}
              alt={block.alt}
              fill
              sizes="(min-width: 1024px) 48rem, 100vw"
              className="object-cover"
            />
          </div>
          {block.caption && <figcaption className="px-3 py-3 text-sm text-muted-foreground">{block.caption}</figcaption>}
        </figure>
      );

    case 'callout':
      return (
        <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card p-6">
          <div aria-hidden="true" className="absolute -right-10 -top-10 size-32 rounded-full bg-primary/10 blur-2xl" />
          <p className="relative mb-2 font-mono text-xs uppercase tracking-widest text-primary">{block.label}</p>
          <p className="relative text-pretty text-lg leading-relaxed">{block.text}</p>
        </div>
      );

    case 'publication':
      return (
        <div>
          {block.title && <H>{block.title}</H>}
          <SpotlightCard tilt={false} className="p-5 sm:p-6">
            <div className="flex gap-4 sm:gap-5">
              {block.cover && (
                <div className="w-28 shrink-0 self-stretch overflow-hidden rounded-lg border border-border bg-muted sm:w-24 sm:self-start">
                  <Image
                    src={block.cover}
                    alt={`${block.venue} journal cover`}
                    className="block h-full w-full object-cover object-top sm:h-auto sm:object-contain"
                  />
                </div>
              )}
              <div className="flex min-w-0 flex-col gap-2">
                <p className="text-lg font-bold tracking-tight sm:text-xl">{block.venue}</p>
                <span className="w-fit rounded-full bg-success/10 px-3 py-1 text-sm font-medium text-success">
                  {block.status}
                </span>
                {block.meta && <p className="text-sm leading-relaxed text-muted-foreground">{block.meta}</p>}
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-3">
              <p className="text-pretty text-lg font-bold leading-snug sm:text-xl">{block.paper}</p>
              {block.author && (
                <p className="text-sm sm:text-base">
                  <span className="font-semibold">Author:</span> {block.author}
                </p>
              )}
              {block.rows?.map((row) => (
                <p key={row.label} className="text-sm sm:text-base">
                  <span className="font-semibold">{row.label}:</span>{' '}
                  {row.href ? (
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-foreground decoration-muted-foreground/50 underline-offset-4 hover:text-primary hover:underline"
                    >
                      <span className="underline decoration-dotted underline-offset-4">{row.value}</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">{row.value}</span>
                  )}
                </p>
              ))}
              {block.footer !== false && (
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <p className="text-sm text-muted-foreground">Published research record and article details.</p>
                  {researchGate && (
                    <a
                      href={researchGate.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                      ResearchGate <span className="text-muted-foreground/70">+1</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </SpotlightCard>
        </div>
      );

    case 'subprojects':
      return (
        <div className="flex flex-col gap-6">
          {block.title && <H>{block.title}</H>}
          {block.items.map((subproject) => (
            <SpotlightCard key={subproject.label} tilt={false} className="overflow-hidden p-2">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                <Image
                  src={subproject.image}
                  alt={subproject.label}
                  fill
                  sizes="(min-width: 1024px) 48rem, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-4 p-4 md:p-5">
                <h3 className="text-lg font-semibold">{subproject.label}</h3>
                {subproject.bullets && <Bullets items={subproject.bullets} />}
                {subproject.stats && <StatGrid items={subproject.stats} />}
                {subproject.text && <p className="leading-relaxed text-muted-foreground">{subproject.text}</p>}
                <p className="rounded-xl border border-border bg-muted/40 p-3 text-sm leading-relaxed">
                  <span className="font-semibold">Engineering significance:</span>{' '}
                  <span className="text-muted-foreground">{subproject.significance}</span>
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      );

    case 'groups':
      return (
        <div>
          {block.title && <H>{block.title}</H>}
          <Paras text={block.intro} />
          <div className="grid gap-4 md:grid-cols-2">
            {block.groups.map((group, i) => (
              <SpotlightCard
                key={group.title}
                tilt={false}
                className={`p-6 ${block.groups.length % 2 === 1 && i === block.groups.length - 1 ? 'md:col-span-2' : ''}`}
              >
                <h3 className="mb-4 font-semibold">{group.title}</h3>
                <Bullets items={group.items} />
              </SpotlightCard>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
}
