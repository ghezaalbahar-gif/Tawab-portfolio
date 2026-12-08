import { jsx as _jsx } from "react/jsx-runtime";
import { useRef } from 'react';
import { cn } from '@/lib/utils';
export function SpotlightCard({ children, className, tilt = true }) {
    const ref = useRef(null);
    const onMove = (e) => {
        const el = ref.current;
        if (!el || e.pointerType !== 'mouse')
            return;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        if (tilt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const rx = ((y / rect.height) - 0.5) * -4;
            const ry = ((x / rect.width) - 0.5) * 4;
            el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        }
    };
    const onLeave = () => {
        if (ref.current)
            ref.current.style.transform = '';
    };
    return (_jsx("div", { ref: ref, onPointerMove: onMove, onPointerLeave: onLeave, className: cn('spotlight rounded-2xl border border-border bg-card transition-[transform,border-color] duration-300 ease-out will-change-transform hover:border-primary/30', className), children: children }));
}
