import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
export function Reveal({ children, delay = 0, className, as: Tag = 'div' }) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                el.dataset.visible = 'true';
                observer.disconnect();
            }
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return (_jsx(Tag, { ref: ref, className: cn('reveal', className), style: { '--delay': `${delay}ms` }, children: children }));
}
