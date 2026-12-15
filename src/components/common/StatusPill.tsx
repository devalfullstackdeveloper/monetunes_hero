import { AnimatePresence, motion, useIsPresent } from 'framer-motion';
import { useDocumentVisible } from '../../hooks/useDocumentVisible';
import { cn } from '../../utils/cn';

/** Animated status indicator pill shown beneath hero visuals. */
export function StatusPill({ status }: { status: string }) {
  const inTab = useDocumentVisible();
  const isPresent = useIsPresent();

  return (
    <div className="mx-auto mt-4 flex h-11 w-fit max-w-full items-center gap-2.5 rounded-full border border-line bg-surface/80 px-4 text-sm text-muted">
      <span className="relative flex size-2 shrink-0">
        <span
          className={cn(
            'absolute inline-flex size-full rounded-full bg-brand-soft opacity-75',
            inTab && isPresent && 'motion-safe:animate-ping',
          )}
        />
        <span className="relative inline-flex size-2 rounded-full bg-brand-soft" />
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={status}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="truncate"
        >
          {status}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
