import { useEffect, useState } from 'react';

/**
 * Returns normalized vertical scroll progress (0..1) and whether page is scrolled past threshold.
 */
export function useScrollProgress(scrolledThreshold = 24) {
  const [state, setState] = useState({ progress: 0, isScrolled: false });

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setState({
        progress,
        isScrolled: scrollTop > scrolledThreshold,
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [scrolledThreshold]);

  return state;
}
