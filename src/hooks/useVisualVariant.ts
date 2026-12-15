import { useCallback, useEffect, useState } from 'react';
import { variantMap } from '../data/navigation';
import type { VisualVersion } from '../types';

function getInitialVisual(): VisualVersion {
  const requested = new URLSearchParams(location.search).get('v') ?? import.meta.env.VITE_VARIANT;
  if (requested && variantMap[requested]) return variantMap[requested];
  return 'network';
}

/** Manages the active hero visual variant and synchronizes URL query state when hosted over HTTP(S). */
export function useVisualVariant() {
  const [visual, setVisual] = useState<VisualVersion>(getInitialVisual);
  const [hasSwitched, setHasSwitched] = useState(false);

  useEffect(() => {
    const onPop = () => {
      setHasSwitched(true);
      setVisual(getInitialVisual());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const changeVersion = useCallback(
    (v: VisualVersion) => {
      if (v === visual) return;
      setHasSwitched(true);
      setVisual(v);
      if (location.protocol !== 'file:') {
        const url = new URL(location.href);
        if (v === 'network') url.searchParams.delete('v');
        else url.searchParams.set('v', v === 'radar' ? 'b' : 'map');
        window.history.pushState(null, '', url);
      }
    },
    [visual],
  );

  return { visual, hasSwitched, changeVersion };
}
