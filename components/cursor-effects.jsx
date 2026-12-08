import { useEffect } from 'react';

export function CursorEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const onMove = (e) => {
      root.style.setProperty('--cx', `${e.clientX}px`);
      root.style.setProperty('--cy', `${e.clientY}px`);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return <div aria-hidden="true" className="pointer-glow pointer-events-none fixed inset-0 z-0" />;
}
