import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Steps through `count` items on an interval; pauses when disabled or when reduced motion is enabled. */
export function useCycle(count: number, intervalMs: number, enabled = true) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced || !enabled || count <= 1) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % count), intervalMs);
    return () => window.clearInterval(id);
  }, [reduced, enabled, count, intervalMs]);

  return active;
}
