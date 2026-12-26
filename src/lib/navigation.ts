import { useLayoutEffect } from 'react';
import { useLocation } from 'wouter';
import { scrollToSection } from './motion';

// Where the home page should open: a section asked for from another page,
// or the place the visitor left it.
let pendingSection: string | null = null;
let homeScrollY = 0;

/** Scrolls to a home page section, going back to the home page first if needed. */
export function useSectionLink() {
  const [path, navigate] = useLocation();

  return (id: string) => {
    if (path === '/') {
      scrollToSection(id);
      return;
    }
    pendingSection = id;
    navigate('/');
  };
}

export function useHomeScrollPosition() {
  useLayoutEffect(() => {
    const target = pendingSection && document.getElementById(pendingSection);
    pendingSection = null;
    window.scrollTo(0, target ? target.getBoundingClientRect().top + window.scrollY - 40 : homeScrollY);

    const remember = () => {
      homeScrollY = window.scrollY;
    };
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, []);
}
