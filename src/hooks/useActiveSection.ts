import { useState } from 'react';
import { ScrollTrigger, useGSAP } from '@/lib/gsap';

/** Returns the id of the section currently crossing the middle of the screen. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useGSAP(() => {
    // Case study pages share the navbar but not these sections
    const present = ids.filter((id) => document.getElementById(id));
    present.forEach((id) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top center',
        end: 'bottom center',
        onToggle: ({ isActive }) =>
          setActive((current) => (isActive ? id : current === id ? null : current)),
      });
    });
  });

  return active;
}
