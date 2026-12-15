import { AnimatePresence, motion } from 'framer-motion';
import { links, nav, useCases } from '../../data/navigation';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { cn } from '../../utils/cn';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  signInHref: string;
  baseLinkClassName: string;
  compactLinkClassName: string;
}

const mobileNavLinks = nav.filter((item) => item.type !== 'dropdown');

export function MobileMenu({
  open,
  onClose,
  signInHref,
  baseLinkClassName,
  compactLinkClassName,
}: MobileMenuProps) {
  useBodyScrollLock(open);

  const primaryMobileLinks = [
    ...mobileNavLinks,
    { label: 'Sign in', href: signInHref },
    { label: 'Book a demo', href: links.demo },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-menu"
          aria-label="Mobile"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mx-3 max-h-[calc(100dvh-90px)] overflow-y-auto rounded-2xl border border-line bg-surface p-3 shadow-2xl shadow-black/70 sm:ml-auto sm:mr-8 sm:w-80 xl:hidden"
        >
          {primaryMobileLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={onClose}
              className={cn(baseLinkClassName, 'w-full text-base')}
            >
              {item.label}
            </a>
          ))}
          <p className="mt-2 border-t border-line px-3 pt-4 text-xs font-semibold uppercase tracking-widest text-muted">
            Use cases
          </p>
          {useCases.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={onClose}
              className={cn(compactLinkClassName, 'w-full')}
            >
              {item.label}
            </a>
          ))}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
