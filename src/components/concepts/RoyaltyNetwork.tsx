import { useRef } from 'react';
import { motion, useIsPresent, useReducedMotion } from 'framer-motion';
import { NETWORK_CAPTION, orbit } from '../../data/societies';
import { useCycle } from '../../hooks/useCycle';
import { useVisible } from '../../hooks/useVisible';
import { cn } from '../../utils/cn';
import { polarToPercent, statusFor } from '../../utils/utility';
import { BrandMark } from '../common/BrandMark';
import { VisualFrame } from '../common/VisualFrame';

// Node positions on a hexagon, in a 100x100 coordinate space shared by the SVG and the HTML.
const points = orbit.map((_, i) => polarToPercent(i * 60, 39));

// Gentle swirl from each society into the hub.
const path = ({ x, y }: { x: number; y: number }) =>
  `M${x} ${y} Q${(x + 50) / 2 - (y - 50) * 0.22} ${(y + 50) / 2 + (x - 50) * 0.22} 50 50`;

/** `query` is the artist the visitor typed; when set, the network speeds up. */
export default function RoyaltyNetwork({ query }: { query: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const visible = useVisible(rootRef);
  const isPresent = useIsPresent();
  const reduced = useReducedMotion();
  const isRunning = visible && isPresent;
  const shouldAnimate = !reduced && isRunning;
  const fast = query !== '';
  const active = useCycle(orbit.length, fast ? 700 : 2000, isRunning);

  return (
    <VisualFrame status={statusFor(query, orbit[active].name)} caption={NETWORK_CAPTION}>
      <div ref={rootRef} className={cn('relative aspect-square', !isRunning && 'paused')}>
        <div className="absolute inset-[18%] rounded-full bg-brand/12 blur-3xl" />

        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" fill="none">
          <circle cx="50" cy="50" r="39" stroke="var(--color-line)" strokeWidth="0.25" />
          <motion.circle
            cx="50"
            cy="50"
            r="26"
            stroke="rgb(250 250 250 / 0.18)"
            strokeWidth="0.25"
            strokeDasharray="0.6 2"
            animate={shouldAnimate ? { rotate: [0, 360] } : undefined}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          />
          <circle cx="50" cy="50" r="48" stroke="var(--color-line)" strokeWidth="0.15" />

          {orbit.map((s, i) => {
            const p = points[i];
            return (
              <g key={s.name}>
                <path d={path(p)} stroke="rgb(250 250 250 / 0.16)" strokeWidth="0.3" />
                {shouldAnimate && (
                  <motion.path
                    d={path(p)}
                    stroke="var(--color-brand-soft)"
                    strokeWidth="0.7"
                    strokeLinecap="round"
                    initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0 }}
                    animate={{ pathOffset: [0, 0.86], opacity: [0, 1, 0] }}
                    transition={{
                      duration: fast ? 0.9 : 2.2,
                      delay: i * 0.35,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Hub */}
        <div className="absolute left-1/2 top-1/2 size-[20%] -translate-x-1/2 -translate-y-1/2">
          {shouldAnimate && (
            <motion.span
              className="absolute inset-0 rounded-[28%] border border-brand/50"
              animate={{ scale: [1, 1.45], opacity: [0.4, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
            />
          )}
          <div className="hub-beat relative grid size-full place-items-center overflow-hidden rounded-[28%] bg-brand ring-1 ring-inset ring-white/15 shadow-[0_12px_32px_-8px] shadow-brand/45">
            <BrandMark className="size-[58%] opacity-95" />
          </div>
        </div>

        {/* Society nodes */}
        {orbit.map((s, i) => (
          <div
            key={s.name}
            className="absolute size-[18%] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${points[i].x}%`, top: `${points[i].y}%` }}
          >
            <motion.div
              animate={shouldAnimate ? { y: [0, -5, 0] } : undefined}
              transition={{ duration: 5, delay: i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
              className={cn(
                'grid size-full place-items-center rounded-full border bg-surface/90 backdrop-blur transition-[border-color,box-shadow] duration-500',
                active === i
                  ? 'border-brand shadow-[0_0_28px_-4px] shadow-brand/80'
                  : 'border-line',
              )}
            >
              {s.src ? (
                <img
                  src={s.src}
                  alt=""
                  decoding="async"
                  className="max-h-[52%] w-[62%] object-contain"
                />
              ) : (
                <span className="text-[clamp(0.9rem,4vw,1.4rem)] font-extrabold text-brand-soft">
                  200+
                </span>
              )}
            </motion.div>
          </div>
        ))}
      </div>
    </VisualFrame>
  );
}
