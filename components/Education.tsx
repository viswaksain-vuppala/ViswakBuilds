import { education, educationSection } from '@/lib/data';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

export default function Education() {
  return (
    <section id="education" className="section page-width">
      <SectionHeading {...educationSection} />
      <Reveal>
        <ol className="timeline relative ml-1.5 max-w-4xl space-y-10">
          {education.map((entry) => (
            <li key={entry.title} className="relative grid gap-2 pl-7 sm:grid-cols-[10rem_1fr]">
              <span
                aria-hidden="true"
                className={`absolute -left-1.5 top-1.5 size-3 rounded-full ${entry.current ? 'bg-accent ring-4 ring-accent/15' : 'border border-muted bg-bg'}`}
              />
              <span className={`text-sm leading-6 ${entry.current ? 'text-accent' : 'text-muted'}`}>
                <span className="cursor-text">{entry.period}</span>
              </span>
              <div>
                <h3 className="font-syne text-xl font-bold leading-6"><span className="cursor-text">{entry.title}</span></h3>
                <p className="mt-2 text-sm text-ink/85"><span className="cursor-text">{entry.detail}</span></p>
                {entry.coursework && <p className="mt-2 text-sm text-muted"><span className="cursor-text">{entry.coursework}</span></p>}
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
