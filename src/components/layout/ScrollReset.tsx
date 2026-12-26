import { useLayoutEffect } from 'react';
import { ScrollTrigger } from '@/lib/gsap';

/**
 * Returns the window to the top before a page sets up its animations.
 * It must stay the first child of the page: React runs layout effects in order, and
 * ScrollTrigger breaks if one-time triggers are created already scrolled past.
 */
export function ScrollReset() {
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.clearScrollMemory('manual');
    ScrollTrigger.update();
  }, []);

  return null;
}
