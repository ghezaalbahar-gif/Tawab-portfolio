import { Reveal } from '@/components/reveal';

export function SectionHeading({ eyebrow, title, description, className = '', descriptionClassName = '' }) {
  return (
    <Reveal className={`mb-12 flex max-w-3xl flex-col gap-4 ${className}`}>
      <p className="font-mono text-sm text-primary">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
      {description && (
        <p className={`text-pretty text-lg leading-relaxed text-muted-foreground ${descriptionClassName}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
