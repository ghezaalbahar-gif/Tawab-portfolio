import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Projects, Research } from '@/components/sections/case-grid';
import { Experience, Skills } from '@/components/sections/experience';
import { Awards, Volunteering } from '@/components/sections/showcase';
import { Contact, Goals } from '@/components/sections/goals-contact';
export default function HomePage() {
    return (_jsxs("main", { className: "relative z-10", children: [_jsx(Hero, {}), _jsx(About, {}), _jsx(Research, {}), _jsx(Projects, {}), _jsx(Experience, {}), _jsx(Skills, {}), _jsx(Awards, {}), _jsx(Volunteering, {}), _jsx(Goals, {}), _jsx(Contact, {})] }));
}
