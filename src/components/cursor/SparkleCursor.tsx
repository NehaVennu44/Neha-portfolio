import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { FINE_POINTER } from '@/lib/motion';
import { createSparkle } from './sparkle';
import { isLightSurface } from './surfaceTone';

const INSPECT_EVERY_MS = 80;
const CLICKABLE = 'a, button:not([data-hover-only]), label';

/**
 * Site-wide sparkle cursor for mouse users. Its colour follows the surface below it.
 * Over anything clickable it gives way to the regular hand cursor.
 * Touch devices and visitors who prefer reduced motion keep their normal cursor.
 */
export function SparkleCursor() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(FINE_POINTER, () => {
      const root = document.documentElement;
      const sparkle = createSparkle(canvas.current!);
      const { state, pointer } = sparkle;

      let present = false;
      let lastInspect = 0;
      let light = false;
      let overLink = false;

      const updateScale = () => {
        gsap.to(state, {
          scale: present && !overLink ? 1 : 0,
          duration: 0.2,
          overwrite: 'auto',
        });
      };

      /** Looks at what is under the pointer. Also runs while still, because pages scroll. */
      const inspect = () => {
        const target = document.elementFromPoint(pointer.x, pointer.y);

        const nextLight = isLightSurface(target, pointer.x, pointer.y);
        if (nextLight !== light) {
          light = nextLight;
          gsap.to(state, { light: light ? 1 : 0, duration: 0.2, overwrite: 'auto' });
        }

        const nextOverLink = Boolean(target?.closest(CLICKABLE));
        if (nextOverLink !== overLink) {
          overLink = nextOverLink;
          updateScale();
        }
      };

      const setPresent = (next: boolean) => {
        if (next === present) return;
        present = next;
        root.classList.toggle('sparkle-cursor', present);
        updateScale();
      };

      const onMove = ({ pointerType, clientX, clientY }: PointerEvent) => {
        if (pointerType !== 'mouse') return setPresent(false);
        if (present) sparkle.moveTo(clientX, clientY);
        else sparkle.jumpTo(clientX, clientY);
        setPresent(true);
      };
      const onDown = ({ pointerType, clientX, clientY }: PointerEvent) => {
        if (pointerType === 'mouse') sparkle.sprinkle(clientX, clientY, 18, 110);
      };
      const onLeave = () => setPresent(false);

      const tick = (_time: number, delta: number) => {
        const now = performance.now();
        if (present && now - lastInspect > INSPECT_EVERY_MS) {
          lastInspect = now;
          inspect();
        }
        sparkle.draw(now, delta);
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerdown', onDown, { passive: true });
      window.addEventListener('resize', sparkle.resize);
      root.addEventListener('pointerleave', onLeave);
      gsap.ticker.add(tick);

      return () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerdown', onDown);
        window.removeEventListener('resize', sparkle.resize);
        root.removeEventListener('pointerleave', onLeave);
        gsap.ticker.remove(tick);
        gsap.killTweensOf(state);
        root.classList.remove('sparkle-cursor');
      };
    });
  });

  return (
    <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-[100] size-full" />
  );
}
