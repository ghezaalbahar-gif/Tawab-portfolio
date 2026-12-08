import { useRef } from 'react';
import { cn } from '@/lib/utils';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

function reducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Pointer-driven 3D tilt for a single surface. Disabled for touch input and
 * users who prefer reduced motion, and it never blocks the underlying content.
 */
export function Tilt({ children, className, max = 5, shift = 12 }) {
  const ref = useRef(null);

  const onMove = (event) => {
    const el = ref.current;
    if (!el || event.pointerType !== 'mouse' || reducedMotion()) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    el.style.transition = 'none';
    el.style.transform = `perspective(1200px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
    el.style.setProperty('--shift-x', `${(px * shift).toFixed(1)}px`);
    el.style.setProperty('--shift-y', `${(py * shift).toFixed(1)}px`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = `transform 500ms ${EASE}`;
    el.style.transform = '';
    el.style.setProperty('--shift-x', '0px');
    el.style.setProperty('--shift-y', '0px');
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn('will-change-transform', className)}
    >
      {children}
    </div>
  );
}

/** A button/anchor wrapper that gently leans toward the pointer. */
export function Magnetic({ children, className, strength = 8 }) {
  const ref = useRef(null);

  const onMove = (event) => {
    const el = ref.current;
    if (!el || event.pointerType !== 'mouse' || reducedMotion()) return;

    const rect = el.getBoundingClientRect();
    const dx = ((event.clientX - rect.left) / rect.width - 0.5) * strength;
    const dy = ((event.clientY - rect.top) / rect.height - 0.5) * strength;

    el.style.transition = 'none';
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = `transform 350ms ${EASE}`;
    el.style.transform = '';
  };

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn('inline-flex will-change-transform', className)}
    >
      {children}
    </span>
  );
}
