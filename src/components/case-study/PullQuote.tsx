import type { ReactNode } from 'react';

/** The one question or thought a section turns on. */
export function PullQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote
      data-rise
      className="type-serif max-w-[1040px] py-6 text-[clamp(24px,3.2vw,40px)] leading-[1.25] font-medium text-snow lg:py-10"
    >
      {children}
    </blockquote>
  );
}
