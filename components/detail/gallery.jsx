import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import Image from '@/components/ui/image';

export function Gallery({ images, altPrefix = 'Figure', title = 'Figures & documentation', fit }) {
  const [active, setActive] = useState(null);
  const contain = fit === 'contain';

  useEffect(() => {
    if (active === null) return;

    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') setActive((i) => (i + 1) % images.length);
      if (event.key === 'ArrowLeft') setActive((i) => (i - 1 + images.length) % images.length);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, images.length]);

  if (!images?.length) return null;

  const rows = [images.filter((_, i) => i % 2 === 0), images.filter((_, i) => i % 2 === 1)];
  const label = (index) => `${altPrefix} — figure ${String(index + 1).padStart(2, '0')}`;

  return (
    <section className="mt-16 border-t border-border pt-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">// visual archive</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          {String(images.length).padStart(2, '0')} images · click to enlarge
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {rows.map((row, rowIndex) =>
          row.length > 0 ? (
            <div key={rowIndex} className="marquee marquee-mask -mx-5 overflow-hidden md:-mx-8">
              <ul
                className={`marquee-track flex w-max gap-3 py-1 ${rowIndex % 2 === 1 ? 'marquee-reverse' : ''}`}
                style={{ '--duration': rowIndex % 2 === 1 ? '74s' : '68s' }}
              >
                {[...row, ...row].map((src, i) => {
                  const sourceIndex = images.indexOf(src);
                  const duplicate = i >= row.length;
                  return (
                    <li
                      key={`${rowIndex}-${src}-${i}`}
                      aria-hidden={duplicate}
                      className={`group relative shrink-0 overflow-hidden rounded-xl border border-border ${
                        contain
                          ? 'h-40 bg-white md:h-48'
                          : 'h-44 w-64 bg-muted md:h-52 md:w-80'
                      }`}
                    >
                      <Image
                        src={src}
                        alt={label(sourceIndex)}
                        fill={!contain}
                        sizes="(min-width: 768px) 24rem, 18rem"
                        className={
                          contain
                            ? 'block h-40 w-auto max-w-none object-contain md:h-48'
                            : 'object-cover transition-transform duration-700 group-hover:scale-105'
                        }
                      />
                      {!contain && (
                        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />
                      )}
                      <span className="pointer-events-none absolute bottom-2 left-2 rounded-full border border-white/20 bg-black/35 px-2 py-0.5 font-mono text-[10px] text-white/80 backdrop-blur">
                        {String(sourceIndex + 1).padStart(2, '0')}
                      </span>
                      <span className="pointer-events-none absolute right-2 top-2 flex size-8 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                        <Maximize2 className="size-3.5" aria-hidden="true" />
                      </span>
                      <button
                        type="button"
                        onClick={() => setActive(sourceIndex)}
                        tabIndex={duplicate ? -1 : 0}
                        aria-label={`Open ${label(sourceIndex)} full size`}
                        className="absolute inset-0 cursor-zoom-in"
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null,
        )}
      </div>

      {active !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${altPrefix} image viewer`}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-8"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close image viewer"
              className="absolute right-4 top-4 z-20 flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur transition-colors hover:bg-white hover:text-black md:right-6 md:top-6"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div
              className="relative flex max-h-full w-full max-w-6xl flex-col items-center gap-3"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                key={images[active]}
                src={images[active]}
                alt={label(active)}
                priority
                sizes="92vw"
                className="lightbox-image max-h-[76vh] w-auto max-w-full rounded-xl object-contain shadow-2xl shadow-black/60"
              />

              <div className="flex w-full items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setActive((i) => (i - 1 + images.length) % images.length)}
                  aria-label="Previous image"
                  className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-black"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>

                <p className="min-w-0 flex-1 truncate text-center font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
                  {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                  <span className="hidden sm:inline"> · {label(active)}</span>
                </p>

                <button
                  type="button"
                  onClick={() => setActive((i) => (i + 1) % images.length)}
                  aria-label="Next image"
                  className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-black"
                >
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
