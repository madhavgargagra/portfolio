import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop Component
 *
 * Automatically resets scroll position to top when navigating between routes.
 */
export default function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    const { hash } = location;
    const anchor = hash && document.getElementById(hash.slice(1));
    if (anchor) {
      anchor.scrollIntoView({ behavior: 'instant' });
      return;
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [location]);

  return null;
}
