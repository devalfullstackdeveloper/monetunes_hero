import { motion } from 'framer-motion';
import { versionOptions } from '../../data/navigation';
import type { VisualVersion } from '../../types';
import { cn } from '../../utils/cn';

export function VersionSwitcher({
  value,
  onChange,
}: {
  value: VisualVersion;
  onChange: (v: VisualVersion) => void;
}) {
  return (
    <motion.nav
      aria-label="Design version"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.8, duration: 0.5 }}
      className="fixed bottom-5 left-5 z-40 flex rounded-full border border-white/10 bg-[#141414]/90 p-1 text-xs font-medium shadow-xl shadow-black/50 backdrop-blur"
    >
      {versionOptions.map((o) => (
        <a
          key={o.id}
          href={o.href}
          onClick={(e) => {
            e.preventDefault();
            onChange(o.id);
          }}
          aria-current={value === o.id ? 'page' : undefined}
          className={cn(
            'relative rounded-full px-3 py-1.5 transition-colors sm:px-3.5',
            value === o.id ? 'text-white' : 'text-white/55 hover:text-white',
          )}
        >
          {value === o.id && (
            <motion.span
              layoutId="version-pill"
              className="absolute inset-0 rounded-full bg-white/10"
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
          <span className="relative hidden sm:inline">{o.label}</span>
          <span className="relative sm:hidden">{o.short}</span>
        </a>
      ))}
    </motion.nav>
  );
}
