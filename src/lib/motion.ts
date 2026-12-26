import { gsap } from './gsap';

/** Media conditions shared by every gsap.matchMedia() call. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
export const FINE_POINTER = `${MOTION_OK} and (hover: hover) and (pointer: fine)`;
export const DESKTOP_MOTION = `${MOTION_OK} and (min-width: 1024px)`;

export const prefersReducedMotion = () => !window.matchMedia(MOTION_OK).matches;

/** Smoothly scrolls to a section and moves keyboard focus there. */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  gsap.to(window, {
    duration: prefersReducedMotion() ? 0 : 1.1,
    ease: 'power3.inOut',
    scrollTo: { y: target, offsetY: id === 'home' ? 0 : 40, autoKill: true },
    onComplete: () => target.focus({ preventScroll: true }),
  });
}
