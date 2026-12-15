import { mark } from '../../data/societies';
import { cn } from '../../utils/cn';

/** Reusable Monetunes emblem rendered in white inside brand-colored hub containers. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <img
      src={mark}
      alt=""
      decoding="async"
      className={cn('size-[62%] object-contain brightness-0 invert', className)}
    />
  );
}
