import type { ReactNode, Ref } from 'react';

interface SectionProps {
  id: string;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
  className?: string;
}

/** Page section: 48px vertical padding, 64px gutters and a 100px gap above. */
export function Section({ id, children, ref, className = 'gap-8' }: SectionProps) {
  return (
    <section
      ref={ref}
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className={`page-container mt-10 flex flex-col py-12 outline-none lg:mt-25 ${className}`}
    >
      {children}
    </section>
  );
}
