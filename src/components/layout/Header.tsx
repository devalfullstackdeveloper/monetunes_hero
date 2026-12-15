import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { links, nav, useCases } from '../../data/navigation';
import { logo } from '../../data/societies';
import { useClickOutside } from '../../hooks/useClickOutside';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { cn } from '../../utils/cn';
import { MobileMenu } from './MobileMenu';
import { UseCasesDropdown } from './UseCasesDropdown';

const navLinkBase =
  'inline-flex min-h-11 items-center rounded-lg px-3 font-medium text-muted transition-colors hover:text-fg';
const navLink = cn(navLinkBase, 'text-sm');
const actionLink =
  'ml-2 inline-flex min-h-11 items-center rounded-full border border-brand/40 bg-brand/10 px-4 text-sm font-medium text-brand-soft transition-colors hover:bg-brand/20';

export default function Header({ signInHref = links.signIn }: { signInHref?: string }) {
  const headerRef = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState(false);
  const [cases, setCases] = useState(false);

  const closeMenu = useCallback(() => setMenu(false), []);

  useEscapeKey(closeMenu, menu);
  useClickOutside(headerRef, closeMenu, menu);

  // Close responsive menus when crossing the xl (1280px) breakpoint so body scroll lock cannot stay stuck.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 80rem)');
    const syncBreakpoint = (matches: boolean) => {
      if (matches) setMenu(false);
      else setCases(false);
    };
    syncBreakpoint(mql.matches);
    const onChange = (e: MediaQueryListEvent) => syncBreakpoint(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return (
    <motion.header
      ref={headerRef}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="absolute inset-x-0 top-0 z-50"
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-22">
        <a href={links.home} className="flex min-h-11 shrink-0 items-center">
          <img
            src={logo}
            alt="Monetunes"
            width={150}
            height={28}
            decoding="async"
            className="h-6 w-auto sm:h-7"
          />
        </a>

        <nav aria-label="Main" className="hidden items-center xl:flex">
          {nav.map((n) =>
            n.type === 'dropdown' ? (
              <UseCasesDropdown
                key={n.label}
                label={n.label}
                items={useCases}
                open={cases}
                onOpenChange={setCases}
                linkClassName={navLink}
              />
            ) : (
              <a key={n.label} href={n.href} className={n.type === 'action' ? actionLink : navLink}>
                {n.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a href={signInHref} className={cn(navLink, 'max-md:hidden')}>
            Sign in
          </a>
          <a
            href={links.demo}
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-hover max-[380px]:hidden"
          >
            Book a demo
          </a>
          <button
            type="button"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenu((v) => !v)}
            className="grid size-11 place-items-center rounded-lg border border-line xl:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d={menu ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </div>

      <MobileMenu
        open={menu}
        onClose={closeMenu}
        signInHref={signInHref}
        baseLinkClassName={navLinkBase}
        compactLinkClassName={navLink}
      />
    </motion.header>
  );
}
