import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import Image from '@/components/ui/image';

export function Lightbox({ open, src, alt = '', caption, onClose }) {
  useEffect(() => {
    if (!open) return;

    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open || !src) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt || 'Image viewer'}
      onClick={onClose}
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-4 bg-black/90 p-4 backdrop-blur-sm md:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute right-4 top-4 z-20 flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur transition-colors hover:bg-white hover:text-black md:right-6 md:top-6"
      >
        <X className="size-4" aria-hidden="true" />
      </button>

      <div
        className="flex max-h-full w-full max-w-6xl flex-col items-center gap-3"
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          src={src}
          alt={alt}
          priority
          sizes="92vw"
          className="lightbox-image max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl shadow-black/60"
        />
        {caption && (
          <p className="max-w-3xl text-center font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
            {caption}
          </p>
        )}
      </div>
    </div>,
    document.body,
  );
}
