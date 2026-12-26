import { lazy, Suspense, useEffect } from 'react';
import { Route, Router, Switch } from 'wouter';
import { memoryLocation } from 'wouter/memory-location';
import { SparkleCursor } from '@/components/cursor/SparkleCursor';
import { ScrollTrigger } from '@/lib/gsap';
import { HomePage } from '@/pages/HomePage';

const CaseSheetBuilderPage = lazy(() => import('@/pages/CaseSheetBuilderPage'));
const HeyduPage = lazy(() => import('@/pages/HeyduPage'));
const StyloSpacePage = lazy(() => import('@/pages/StyloSpacePage'));

// The single-file preview has no server behind it, so it keeps the route in memory.
const previewLocation = import.meta.env.MODE === 'single' ? memoryLocation().hook : undefined;

export function App() {
  // Web fonts change text heights, so measure the scroll positions again once they load.
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <Router hook={previewLocation}>
      <SparkleCursor />
      <Suspense fallback={<div className="min-h-screen bg-night" />}>
        <Switch>
          <Route path="/work/case-sheet-builder" component={CaseSheetBuilderPage} />
          <Route path="/work/heydu" component={HeyduPage} />
          <Route path="/work/stylo-space" component={StyloSpacePage} />
          <Route component={HomePage} />
        </Switch>
      </Suspense>
    </Router>
  );
}
