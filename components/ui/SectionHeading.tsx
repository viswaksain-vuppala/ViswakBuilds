import ScrambleText from './ScrambleText';

/**
 * Standard section intro: lime mono eyebrow label + big Syne heading
 * with the terminal scramble effect.
 */
export default function SectionHeading({
  label,
  heading,
  align = 'left',
}: {
  label: string;
  heading: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      <p className="text-xs font-medium uppercase tracking-label text-accent">
        {label}
      </p>
      <h2 className="mt-4 font-syne text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
        <ScrambleText text={heading} />
      </h2>
    </div>
  );
}
