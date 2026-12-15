import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { DEFAULT_VISUAL_CAPTION } from '../../data/societies';
import { cn } from '../../utils/cn';
import { StatusPill } from './StatusPill';

interface VisualFrameProps {
  status?: string;
  footer?: ReactNode;
  caption?: string;
  className?: string;
  children: ReactNode;
}

/** Common entrance animation, screen-reader caption, and status/footer slot for hero visuals. */
export function VisualFrame({
  status,
  footer,
  caption = DEFAULT_VISUAL_CAPTION,
  className,
  children,
}: VisualFrameProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={cn('mx-auto w-full max-w-[31rem] lg:max-w-[min(31rem,60dvh)]', className)}
    >
      <figcaption className="sr-only">{caption}</figcaption>
      <div aria-hidden="true">
        {children}
        {footer ?? (status !== undefined && <StatusPill status={status} />)}
      </div>
    </motion.figure>
  );
}
