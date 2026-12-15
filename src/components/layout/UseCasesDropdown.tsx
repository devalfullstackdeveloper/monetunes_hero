import { useCallback, useId, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useClickOutside } from '../../hooks/useClickOutside';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import type { UseCaseItem } from '../../types';
import { cn } from '../../utils/cn';

interface UseCasesDropdownProps {
  label: string;
  items: UseCaseItem[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  linkClassName: string;
}

export function UseCasesDropdown({
  label,
  items,
  open,
  onOpenChange,
  linkClassName,
}: UseCasesDropdownProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const close = useCallback(() => onOpenChange(false), [onOpenChange]);

  useEscapeKey(close, open);
  useClickOutside(containerRef, close, open);

  return (
    <div
      ref={containerRef}
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          close();
        }
      }}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => onOpenChange(!open)}
        className={cn(linkClassName, 'gap-1 hover:bg-white/5', open && 'bg-white/5 text-fg')}
      >
        {label}
        <svg
          viewBox="0 0 16 16"
          className={cn('size-3.5 transition-transform', open && 'rotate-180')}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={menuId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 top-full mt-1 w-60 rounded-xl border border-line bg-surface p-1.5 shadow-2xl shadow-black/60"
          >
            {items.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={close}
                  className={cn(linkClassName, 'w-full hover:bg-white/5')}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
