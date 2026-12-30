import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { titleOf } from '../data/pages';

/** Keeps the browser tab title right when the visitor moves between pages. */
export default function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = titleOf(pathname);
  }, [pathname]);

  return null;
}
