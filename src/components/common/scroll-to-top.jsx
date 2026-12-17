import { useRef } from 'react';
import { useLocation } from 'react-router';
import DomUtil from '../../utils/dom-util';

export default function ScrollToTop({children}) {
  const prevPathname = useRef(null);
  const currPathname = useLocation().pathname;

  if (currPathname !== prevPathname.current) {
    DomUtil.scrollToTheTop();
  }

  prevPathname.current = currPathname;

  return children;
}
