import { hero } from '@/lib/data';

const step = 17;

// Each word occupies its final width from the first paint. Only the clip
// changes, so typing needs neither a timer nor a React render.
export default function Typewriter() {
  let offset = 0;
  const words = hero.subtext.split(' ');
  return (
    <p className="max-w-[50ch] text-[15px] leading-relaxed text-ink/85 md:text-lg">
      {words.map((word, index) => {
        const delay = offset * step;
        offset += word.length + 1;
        return (
          <span
            key={index}
            className="typed-word"
            style={{
              animationDuration: word.length * step + 'ms',
              animationDelay: delay + 'ms',
              animationTimingFunction: 'steps(' + word.length + ')',
            }}
          >
            {word}
            {index === words.length - 1 ? (
              <span
                className="caret-blink ml-1 inline-block h-[1em] w-[0.5em] translate-y-[0.14em] bg-accent"
                aria-hidden="true"
              />
            ) : (
              ' '
            )}
          </span>
        );
      })}
    </p>
  );
}
