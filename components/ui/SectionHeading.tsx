import ScrambleText from './ScrambleText';

export default function SectionHeading({ label, heading }: { label: string; heading: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span className="cursor-text">{label}</span></p>
      <h2
        aria-label={heading}
        className="mt-4 font-syne font-extrabold leading-[1.08] tracking-tight"
      >
        <ScrambleText text={heading} />
      </h2>
    </div>
  );
}
