import { useEffect, useState, type RefObject } from 'react';
import { useDocumentVisible } from './useDocumentVisible';

/** Tracks whether an element is intersecting the viewport while the browser tab is active. */
export function useVisible(ref: RefObject<Element | null>) {
  const [inViewport, setInViewport] = useState(true);
  const inTab = useDocumentVisible();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInViewport(entry.isIntersecting), {
      threshold: 0.05,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  return inViewport && inTab;
}
