import { useEffect, useRef, type RefObject } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

interface HeroCanvasProps {
  /** The comet follows the orbit line drawn in this portrait. */
  portraitRef: RefObject<HTMLDivElement | null>;
}

/**
 * Decorative WebGL layers behind and in front of the portrait. Three.js loads in its own chunk after
 * first paint, and is skipped for visitors who prefer reduced motion.
 */
export function HeroCanvas({ portraitRef }: HeroCanvasProps) {
  const back = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let dispose: (() => void) | undefined;
    let cancelled = false;

    import('./createHeroScene')
      .then(({ createHeroScene }) => {
        if (cancelled || !back.current || !front.current || !portraitRef.current) return;
        dispose = createHeroScene(back.current, front.current, portraitRef.current);
      })
      .catch(() => {
        // No WebGL: the hero is complete without these layers.
      });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [portraitRef]);

  return (
    <>
      <div ref={back} aria-hidden className="pointer-events-none absolute inset-0 -z-10" />
      <div ref={front} aria-hidden className="pointer-events-none absolute inset-0 z-10" />
    </>
  );
}
