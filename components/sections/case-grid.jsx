import { research } from '@/lib/research';
import { projects } from '@/lib/projects';
import { CaseCard } from '@/components/case-card';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';

export function Research() {
  return (
    <section id="research" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="// research"
          title="Research & Publications"
          description="Peer-reviewed work, applied power-system studies, and experimental engineering — with the figures, technical documentation and full papers behind each project."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {research.map((item, i) => {
            const featured = i === 0;
            return (
              <Reveal
                key={item.slug}
                delay={(i % 2) * 80}
                className={featured ? 'xl:col-span-2' : ''}
              >
                <CaseCard item={item} priority={featured} wide={featured} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow="// selected projects"
          title="Case Studies"
          description="Real challenges, proven solutions and measurable results — from nationwide solar and wind deployment to 220 kV substations and MV/LV distribution networks."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((item, i) => {
            const featured = i === projects.length - 1;
            return (
              <Reveal
                key={item.slug}
                delay={(i % 2) * 80}
                className={featured ? 'xl:col-span-2' : ''}
              >
                <CaseCard item={item} wide={featured} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
