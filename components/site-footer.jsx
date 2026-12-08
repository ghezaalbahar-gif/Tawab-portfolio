import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { profile } from '@/lib/profile';
export function SiteFooter() {
    return (_jsx("footer", { className: "relative z-10 border-t border-border", children: _jsxs("div", { className: "mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:px-8", children: [_jsxs("p", { children: ['© ', new Date().getFullYear(), " ", profile.name] }), _jsx("p", { className: "font-mono text-xs", children: profile.headline.join(' | ') }), _jsx(Link, { to: "/#top", className: "hover:text-foreground", children: "Back to top \u2191" })] }) }));
}
