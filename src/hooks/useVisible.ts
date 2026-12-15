import { useEffect, useState, type RefObject } from 'react';

/** Tracks whether an element is intersecting the viewport so off-screen animations can pause. */
export function useVisible(ref: RefObject<Element | null>) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.05,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  return visible;
}
