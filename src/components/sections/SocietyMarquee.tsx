import { useRef, useState } from 'react';
import { societies } from '../../data/societies';
import { useVisible } from '../../hooks/useVisible';

export default function SocietyMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const visible = useVisible(sectionRef);
  const [paused, setPaused] = useState(false);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="societies-title"
      className="border-t border-line pb-18 pt-5 sm:pb-14"
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2
          id="societies-title"
          className="text-xs font-semibold uppercase tracking-[0.2em] text-muted"
        >
          We reconcile across 200+ societies
        </h2>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'Play logo animation' : 'Pause logo animation'}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg motion-reduce:hidden"
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M4 2.5v11l9-5.5z' : 'M4 3h3v10H4zm5 0h3v10H9z'} />
          </svg>
        </button>
      </div>

      <div className="fade-x overflow-hidden motion-reduce:overflow-x-auto">
        <div
          className="flex w-max animate-marquee hover:[animation-play-state:paused]"
          style={paused || !visible ? { animationPlayState: 'paused' } : undefined}
        >
          {/* Rendered twice so the -50% loop is seamless. */}
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy} className="flex">
              {societies.map((s) => (
                <li key={s.name} className="flex h-16 w-32 items-center justify-center sm:w-40">
                  <img
                    src={s.src}
                    alt={copy ? '' : s.name}
                    decoding="async"
                    className="max-h-14 max-w-28 object-contain opacity-80 grayscale transition-opacity hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
