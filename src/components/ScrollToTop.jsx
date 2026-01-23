import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  // Use useLayoutEffect for immediate scroll before paint
  // This prevents the "flash" of content at wrong scroll position
  useLayoutEffect(() => {
    // Instant scroll on mobile to prevent "landing halfway" issue
    // The smooth behavior causes race conditions on mobile browsers
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;