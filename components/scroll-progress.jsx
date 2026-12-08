import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
export function ScrollProgress() {
    const barRef = useRef(null);
    useEffect(() => {
        let raf = 0;
        const update = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const progress = max > 0 ? window.scrollY / max : 0;
            if (barRef.current)
                barRef.current.style.transform = `scaleX(${progress})`;
        };
        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);
    return (_jsx("div", { "aria-hidden": "true", className: "fixed inset-x-0 top-0 z-[60] h-0.5", children: _jsx("div", { ref: barRef, className: "h-full origin-left scale-x-0 bg-primary" }) }));
}
