import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'framer-motion';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import mapData from '../../data/mapData.json';
import { useClickOutside } from '../../hooks/useClickOutside';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { useVisible } from '../../hooks/useVisible';
import type { MapPin, MapPulse } from '../../types';
import { cn } from '../../utils/cn';
import { formatSearchLabel, toPercent } from '../../utils/utility';
import { BrandMark } from '../common/BrandMark';
import { VisualFrame } from '../common/VisualFrame';

/*
 * World-map concept for the hero visual (ported from monetunes-hero).
 * Performance notes:
 *   - Land is ONE <path> of ~1.5k dots, pre-computed in mapData.json.
 *   - Only CONCURRENT pulses are mounted at once (each is 2 paths); they recycle onto random territories.
 *   - Pulses are CSS keyframe animations (compositor-friendly) and pause when the map is off-screen.
 *   - Hover uses nearest-pin hit testing on the SVG, not one listener per pin.
 */

const { width: W, height: H, hub, dotsPath, pins } = mapData;
const CONCURRENT = 8;
const SOCIETY_COUNT = pins.reduce((n, p) => n + p.societies.length, 0);

const arcPath = (p: MapPin) => `M${p.x} ${p.y} Q${p.x} ${hub.y} ${hub.x} ${hub.y}`;
const pinRadius = (p: MapPin) => 3.4 + p.societies.length * 0.9;
const entranceDelays = pins.map((p) => 0.7 + (p.x / W) * 1.1);

function createPulse(id: number, delay = 0, fast = false): MapPulse {
  const pin = Math.floor(Math.random() * pins.length);
  const list = pins[pin].societies;
  return {
    id,
    pin,
    duration: fast ? 0.9 + Math.random() * 0.5 : 1.9 + Math.random() * 1.1,
    delay,
    society: list[Math.floor(Math.random() * list.length)],
  };
}

function findNearestPin(svg: SVGSVGElement, clientX: number, clientY: number): number | null {
  const r = svg.getBoundingClientRect();
  const x = ((clientX - r.left) / r.width) * W;
  const y = ((clientY - r.top) / r.height) * H;
  let best = -1;
  let bestDist = (r.width < 500 ? 40 : 22) ** 2;
  pins.forEach((p, i) => {
    const d = (p.x - x) ** 2 + (p.y - y) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  });
  return best === -1 ? null : best;
}

export default function WorldMap({ query }: { query: string }) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const nextIdRef = useRef(CONCURRENT);
  const lastTouchTimeRef = useRef(0);
  const lastPointerTypeRef = useRef<string>('mouse');
  const visible = useVisible(rootRef);
  const isPresent = useIsPresent();
  const isRunning = visible && isPresent;
  const fast = query !== '';
  const searchLabel = formatSearchLabel(query);
  const [hovered, setHovered] = useState<number | null>(null);
  const [pulses, setPulses] = useState<MapPulse[]>(() =>
    Array.from({ length: CONCURRENT }, (_, i) => createPulse(i, 1.6 + i * 0.35, false)),
  );
  const [tickerIndex, setTickerIndex] = useState(0);

  const clearHovered = useCallback(() => setHovered(null), []);
  useEscapeKey(clearHovered, hovered !== null);
  useClickOutside(rootRef, clearHovered, hovered !== null);

  // Ticker steps through the pulses in flight, slower than they change so it stays readable
  useEffect(() => {
    if (reduce || !isRunning) return;
    const t = window.setInterval(
      () => setTickerIndex((i) => (i + 1) % CONCURRENT),
      fast ? 750 : 1700,
    );
    return () => window.clearInterval(t);
  }, [reduce, isRunning, fast]);

  const recycle = useCallback(
    (id: number) => {
      setPulses((list) =>
        list.map((p) =>
          p.id === id ? createPulse(nextIdRef.current++, Math.random() * 0.6, fast) : p,
        ),
      );
    },
    [fast],
  );

  const ticker = pulses[tickerIndex];

  const isRecentTouch = () => Date.now() - lastTouchTimeRef.current < 600;

  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (e.pointerType !== 'mouse' || isRecentTouch() || !svgRef.current) return;
    setHovered(findNearestPin(svgRef.current, e.clientX, e.clientY));
  };

  const onPointerLeave = (e: PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === 'mouse' && !isRecentTouch()) {
      clearHovered();
    }
  };

  const onPointerDown = (e: PointerEvent<SVGSVGElement>) => {
    lastPointerTypeRef.current = e.pointerType;
    if (e.pointerType !== 'mouse') {
      lastTouchTimeRef.current = Date.now();
    }
  };

  const onSvgClick = (e: MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const hit = findNearestPin(svgRef.current, e.clientX, e.clientY);
    if (lastPointerTypeRef.current === 'mouse') {
      setHovered(hit);
      return;
    }
    // Touch tap: tapping the active pin closes it; tapping another selects it.
    setHovered((prev) => (hit !== null && prev === hit ? null : hit));
  };

  const hoveredPin = hovered === null ? null : pins[hovered];

  const footer = (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.6 }}
      className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-[0.8rem]"
    >
      <div className="flex min-w-0 items-center gap-2.5 text-white/60" aria-live="off">
        <span className="relative flex size-2">
          <span
            className={cn(
              'absolute inline-flex size-full rounded-full bg-brand opacity-70 motion-reduce:hidden',
              isRunning && 'animate-ping',
            )}
          />
          <span className="relative inline-flex size-2 rounded-full bg-brand" />
        </span>
        <span>{fast ? `Scanning “${searchLabel}”` : 'Reconciling'}</span>
        <span className="relative h-5 min-w-[11rem] overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={ticker.id}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-0 whitespace-nowrap font-medium text-white"
            >
              {ticker.society} <span className="text-white/40">· {pins[ticker.pin].territory}</span>
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
      <p className="text-white/40">
        Showing {SOCIETY_COUNT} of <span className="text-white/70">200+</span> societies ·{' '}
        <span className="hidden md:inline">hover</span>
        <span className="md:hidden">tap</span> a pin
      </p>
    </motion.div>
  );

  return (
    <VisualFrame
      className="max-w-[36rem] lg:max-w-[36rem]"
      caption={`World map of ${pins.length} territories and ${SOCIETY_COUNT} collection societies connected to Monetunes.`}
      footer={footer}
    >
      <div ref={rootRef} className={cn(!isRunning && 'paused')}>
        <div className="@container relative aspect-[1000/536] w-full select-none">
          {/* soft glow behind the hub */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.5 }}
            className="pointer-events-none absolute left-1/2 top-0 h-[40%] w-[46%] -translate-x-1/2 rounded-full bg-brand/20 blur-[56px]"
          />

          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className="absolute inset-0 size-full touch-manipulation overflow-visible"
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            onPointerDown={onPointerDown}
            onClick={onSvgClick}
          >
            <defs>
              <linearGradient id="dots-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
                <stop offset="1" stopColor="#fff" stopOpacity="0.16" />
              </linearGradient>
            </defs>

            {/* land: one path, revealed with a left-to-right wipe */}
            <motion.path
              d={dotsPath}
              stroke="url(#dots-fade)"
              strokeWidth={3.4}
              strokeLinecap="round"
              fill="none"
              initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
              animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            />

            {/* highlighted arc for the hovered territory */}
            {hoveredPin && (
              <path
                d={arcPath(hoveredPin)}
                stroke="var(--color-brand)"
                strokeOpacity={0.6}
                strokeWidth={1.5}
                fill="none"
              />
            )}

            {/* pulses in flight */}
            {!reduce &&
              pulses.map((p) => {
                const pin = pins[p.pin];
                const style = {
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                };
                return (
                  <g key={p.id}>
                    <path
                      d={arcPath(pin)}
                      stroke="#fff"
                      strokeWidth={1.2}
                      fill="none"
                      className="arc-fade"
                      style={style}
                    />
                    <path
                      d={arcPath(pin)}
                      pathLength={1}
                      stroke="var(--color-brand)"
                      strokeWidth={3.2}
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray="0.2 1.25"
                      strokeDashoffset={0.2}
                      className="arc-travel"
                      style={style}
                      onAnimationEnd={() => recycle(p.id)}
                    />
                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r={pinRadius(pin)}
                      fill="none"
                      stroke="var(--color-brand)"
                      strokeWidth={1.5}
                      className="pin-ping"
                      style={{ animationDelay: style.animationDelay }}
                    />
                  </g>
                );
              })}

            {/* static arcs when the user prefers reduced motion */}
            {reduce &&
              pins
                .filter((_, i) => i % 5 === 0)
                .map((p) => (
                  <path
                    key={p.territory}
                    d={arcPath(p)}
                    stroke="var(--color-brand)"
                    strokeOpacity={0.35}
                    fill="none"
                  />
                ))}

            {/* territory pins */}
            {pins.map((p, i) => (
              <circle
                key={p.territory}
                cx={p.x}
                cy={p.y}
                r={pinRadius(p)}
                fill={hovered === i ? '#fff' : 'var(--color-brand)'}
                stroke="#0a0a0a"
                strokeWidth={1.5}
                className="pin-in"
                style={{ animationDelay: `${entranceDelays[i]}s` }}
              />
            ))}
          </svg>

          {/* hub */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.4 }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: toPercent(hub.x, W),
              top: toPercent(hub.y, H),
              width: '11.5%',
              aspectRatio: '1',
            }}
          >
            <span
              className="hub-ring absolute inset-0 rounded-[18%] border-2 border-brand"
              aria-hidden="true"
            />
            <div className="relative grid size-full place-items-center rounded-[18%] bg-brand shadow-[0_16px_48px_-12px_rgba(220,30,58,0.85)]">
              <BrandMark className="size-[62%]" />
            </div>
          </motion.div>

          {/* Desktop/tablet floating tooltip with safe edge clamping */}
          {hoveredPin && (
            <div
              className="pointer-events-none absolute z-10 hidden sm:block"
              style={{
                left: toPercent(hoveredPin.x, W),
                top: toPercent(hoveredPin.y, H),
                transform: `translate(${
                  hoveredPin.x < W * 0.28 ? '-8%' : hoveredPin.x > W * 0.72 ? '-92%' : '-50%'
                }, ${hoveredPin.y < H * 0.45 ? '16px' : 'calc(-100% - 16px)'})`,
              }}
            >
              <motion.div
                key={hoveredPin.territory}
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.16 }}
                className="w-max max-w-[220px] rounded-lg border border-white/10 bg-[#161616]/95 px-3 py-2.5 shadow-2xl shadow-black/70 backdrop-blur"
              >
                <p className="text-[0.8rem] font-semibold text-white">{hoveredPin.territory}</p>
                <ul className="mt-1.5 flex flex-wrap gap-1">
                  {hoveredPin.societies.map((s) => (
                    <li
                      key={s}
                      className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[0.7rem] text-white/80"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          )}
        </div>

        {/* Mobile inline pin detail slot (reserved height prevents map layout shift on tap) */}
        <div className="mt-2 flex min-h-[4.25rem] items-center justify-center sm:hidden">
          <AnimatePresence mode="wait">
            {hoveredPin ? (
              <motion.div
                key={hoveredPin.territory}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.16 }}
                className="w-max max-w-[220px] rounded-lg border border-white/10 bg-[#161616]/95 px-3 py-2 shadow-lg"
              >
                <p className="text-[0.8rem] font-semibold text-white">{hoveredPin.territory}</p>
                <ul className="mt-1.5 flex flex-wrap gap-1">
                  {hoveredPin.societies.map((s) => (
                    <li
                      key={s}
                      className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[0.7rem] text-white/80"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : (
              <p className="py-2 text-center text-[0.72rem] text-white/40">
                Tap a red dot to inspect local collection societies
              </p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </VisualFrame>
  );
}
