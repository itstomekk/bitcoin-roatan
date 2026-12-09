import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { PageTransition } from './PageTransition';
import ComingSoon from '@/pages/ComingSoon';
import NotFound from '@/pages/NotFound';

// Route table. Only "/" is a real page; every other URL shows NotFound (and the server answers 404).
// To add a page, see "Adding a page" in AGENTS.md (route + seoPages.json + llms.txt + _redirects).
export function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<ComingSoon />} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}
