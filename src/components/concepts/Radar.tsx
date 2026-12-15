import { useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useIsPresent,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { featuredSocieties, radarBlipConfigs } from '../../data/societies';
import { useVisible } from '../../hooks/useVisible';
import { cn } from '../../utils/cn';
import { lit, polarToPercent, statusFor } from '../../utils/utility';
import { BrandMark } from '../common/BrandMark';
import { VisualFrame } from '../common/VisualFrame';

const blips = radarBlipConfigs.map((b) => ({ ...b, ...polarToPercent(b.angle, b.radius) }));

/** Option B: a sweep that "finds" societies one by one. */
export default function Radar({ query }: { query: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const visible = useVisible(rootRef);
  const isPresent = useIsPresent();
  const reduced = useReducedMotion();
  const isRunning = visible && isPresent;
  const rotate = useMotionValue(0);
  const angle = useRef(0);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  // One clock drives both the beam and the highlight, so they never drift apart.
  useAnimationFrame((_, delta) => {
    if (reduced || !isRunning) return;
    angle.current = (angle.current + Math.min(delta, 50) * (query ? 0.16 : 0.06)) % 360;
    rotate.set(angle.current);

    let last = blips.length - 1;
    for (let i = 0; i < blips.length; i++) {
      if (angle.current >= blips[i].angle) last = i;
    }
    if (last !== activeRef.current) {
      activeRef.current = last;
      setActive(last);
    }
  });

  return (
    <VisualFrame status={statusFor(query, featuredSocieties[active].name)}>
      <div
        ref={rootRef}
        className="relative aspect-square overflow-hidden rounded-full border border-brand-soft/20 bg-[radial-gradient(circle,rgb(255_116_136/0.08),rgb(20_20_20/0.6)_70%)]"
      >
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 size-full"
          fill="none"
          stroke="rgb(250 250 250 / 0.12)"
          strokeWidth="0.25"
        >
          {[14, 26, 38].map((r) => (
            <circle key={r} cx="50" cy="50" r={r} />
          ))}
          <path
            d="M50 1v98M1 50h98M15.4 15.4l69.2 69.2M84.6 15.4 15.4 84.6"
            strokeDasharray="0.6 1.6"
          />
          {/* degree ticks */}
          <circle cx="50" cy="50" r="48" strokeWidth="1.6" strokeDasharray="0.25 2.27" />
        </svg>

        {/* Beam: the bright edge sits at 12 o'clock and the trail fades behind it. */}
        <motion.div style={{ rotate }} className="absolute inset-0 rounded-full">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_260deg,rgb(255_116_136/0.22)_360deg)]" />
          <div className="absolute left-1/2 top-0 h-1/2 w-0.5 -translate-x-1/2 bg-linear-to-t from-brand/50 to-brand-soft/80" />
        </motion.div>

        {featuredSocieties.map((s, i) => (
          <div
            key={s.name}
            className="absolute size-[17%] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${blips[i].x}%`, top: `${blips[i].y}%` }}
          >
            {active === i && !reduced && isRunning && (
              <motion.span
                className="absolute inset-0 rounded-full border border-brand-soft"
                initial={{ scale: 1, opacity: 0.9 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
            )}
            <motion.div
              animate={{ scale: active === i ? 1.14 : 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className={cn(
                'relative grid size-full place-items-center rounded-full border bg-surface',
                lit(active === i),
              )}
            >
              <img
                src={s.src}
                alt=""
                decoding="async"
                className="max-h-[52%] w-[64%] object-contain"
              />
            </motion.div>
          </div>
        ))}

        <div className="absolute left-1/2 top-1/2 grid size-[18%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand shadow-[0_0_50px_-6px] shadow-brand">
          <BrandMark className="size-[62%]" />
        </div>
      </div>
    </VisualFrame>
  );
}
