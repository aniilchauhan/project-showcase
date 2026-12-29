import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Starts each page at the top, or at the section named in the link (such as /#about). */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}
