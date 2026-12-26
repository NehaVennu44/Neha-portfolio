import type { ReactNode } from 'react';
import { useCardHover } from '@/hooks/useCardHover';

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Shadow depth from the design: "card" for grids, "raised" for feature cards. */
  elevation?: 'card' | 'raised';
  tilt?: boolean;
}

/** Frosted white card used across the page. */
export function Card({ children, className = '', elevation = 'card', tilt = true }: CardProps) {
  const ref = useCardHover<HTMLElement>();
  const shadow = elevation === 'raised' ? 'shadow-raised' : 'shadow-card';

  return (
    <article
      ref={tilt ? ref : undefined}
      data-reveal
      className={`rounded-card border border-white bg-white/90 text-ink ${shadow} ${className}`}
    >
      {children}
    </article>
  );
}
