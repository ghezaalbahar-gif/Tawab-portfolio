import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
/** Animates the first number in a string (e.g. "86.4%", "1,428", "10–12 kW") while keeping the rest verbatim. */
export function CountUp({ value, duration = 1400 }) {
    const match = value.match(/^([^\d−-]*)([\d,]+(?:\.\d+)?)(.*)$/);
    const ref = useRef(null);
    const [display, setDisplay] = useState(value);
    useEffect(() => {
        if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            return;
        const [, prefix, numStr, suffix] = match;
        const target = Number.parseFloat(numStr.replace(/,/g, ''));
        const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
        const useCommas = numStr.includes(',');
        const format = (n) => {
            const fixed = n.toFixed(decimals);
            return useCommas ? Number(fixed).toLocaleString('en-US', { minimumFractionDigits: decimals }) : fixed;
        };
        const el = ref.current;
        if (!el)
            return;
        let raf = 0;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting)
                return;
            observer.disconnect();
            const start = performance.now();
            const step = (now) => {
                const t = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - t, 3);
                setDisplay(`${prefix}${format(target * eased)}${suffix}`);
                if (t < 1)
                    raf = requestAnimationFrame(step);
                else
                    setDisplay(value);
            };
            setDisplay(`${prefix}${format(0)}${suffix}`);
            raf = requestAnimationFrame(step);
        }, { threshold: 0.4 });
        observer.observe(el);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(raf);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value, duration]);
    return (_jsxs("span", { ref: ref, className: "tabular-nums", children: [_jsx("span", { "aria-hidden": "true", children: display }), _jsx("span", { className: "sr-only", children: value })] }));
}
