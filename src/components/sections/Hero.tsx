import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { links } from '../../data/navigation';
import { useVisualVariant } from '../../hooks/useVisualVariant';
import type { VisualVersion } from '../../types';
import { VersionSwitcher } from '../layout/VersionSwitcher';
import Radar from '../concepts/Radar';
import RoyaltyNetwork from '../concepts/RoyaltyNetwork';
import WorldMap from '../concepts/WorldMap';
import SearchForm from './SearchForm';
import SocietyMarquee from './SocietyMarquee';

const stagger: Variants = { show: { transition: { staggerChildren: 0.09 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function renderVisual(visual: VisualVersion, query: string) {
  switch (visual) {
    case 'map':
      return <WorldMap query={query} />;
    case 'radar':
      return <Radar query={query} />;
    case 'network':
      return <RoyaltyNetwork query={query} />;
  }
}

interface HeroProps {
  query: string;
  onSearch: (query: string) => void;
}

export default function Hero({ query, onSearch }: HeroProps) {
  const { visual, hasSwitched, changeVersion } = useVisualVariant();

  return (
    <div className="relative isolate overflow-hidden">
      {/* Background: grid + two soft brand glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -left-40 -top-40 size-[34rem] rounded-full bg-brand/15 blur-[120px]" />
        <div className="absolute -right-32 top-1/3 size-[30rem] rounded-full bg-brand/10 blur-[120px]" />
      </div>

      <div className="mx-auto flex min-h-dvh max-w-7xl flex-col px-5 sm:px-8">
        <div className="grid flex-1 content-center items-center gap-14 pb-10 pt-28 sm:pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-6 lg:pt-24">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left"
          >
            <motion.h1
              variants={rise}
              className="text-[clamp(2.6rem,11.5vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.035em] lg:text-[clamp(3.5rem,5.6vw,5.25rem)]"
            >
              Find royalties <br />
              you’re{' '}
              <span className="relative whitespace-nowrap text-brand">
                owed
                <svg
                  viewBox="0 0 200 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-[0.16em] w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M3 10C50 3 130 2 197 7"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.7,
                      ease: 'easeInOut',
                    }}
                  />
                </svg>
              </span>
              <span className="text-fg">.</span>
            </motion.h1>

            <motion.p
              variants={rise}
              className="mt-8 max-w-[46ch] text-pretty text-base leading-relaxed text-muted sm:text-xl sm:leading-relaxed"
            >
              Monetunes scans{' '}
              <motion.span
                className="bg-linear-to-r from-brand/45 to-brand/15 bg-left-bottom bg-no-repeat box-decoration-clone px-1 font-semibold text-fg"
                initial={{ backgroundSize: '0% 38%' }}
                animate={{ backgroundSize: '100% 38%' }}
                transition={{ duration: 0.9, delay: 1.1, ease: 'easeInOut' }}
              >
                200+ collection societies
              </motion.span>{' '}
              to find black box royalties that belong to you.
            </motion.p>

            <motion.p
              variants={rise}
              className="mt-5 inline-flex items-center gap-2.5 text-base sm:text-lg"
            >
              <span
                className="grid size-2 place-items-center rounded-full bg-brand"
                aria-hidden="true"
              />
              Keep 100% ownership.
            </motion.p>

            <motion.div
              variants={rise}
              className="mt-9 flex w-full justify-center lg:justify-start"
            >
              <SearchForm query={query} onSearch={onSearch} />
            </motion.div>

            <motion.p
              variants={rise}
              className="mt-3 flex flex-wrap items-center justify-center gap-x-2 text-sm text-muted"
            >
              Label, publisher or manager?
              <a
                href={links.demo}
                className="inline-flex min-h-11 items-center font-semibold text-fg underline decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-brand-soft"
              >
                Book a demo
              </a>
            </motion.p>
          </motion.div>

          <div className="flex min-h-[min(calc(100vw_+_1.25rem),34.75rem)] min-w-0 items-center justify-center lg:min-h-[min(34.75rem,calc(60dvh_+_3.75rem))]">
            <AnimatePresence mode="wait">
              <motion.div
                key={visual}
                initial={hasSwitched ? { opacity: 0, scale: 0.98 } : false}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                {renderVisual(visual, query)}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <SocietyMarquee />
      </div>

      <VersionSwitcher value={visual} onChange={changeVersion} />
    </div>
  );
}
