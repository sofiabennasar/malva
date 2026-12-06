'use client';

import { useEffect, useState } from 'react';

// True on screens narrower than 768px. Uses a media query rather than the
// window width, which reads too wide on phones while a wide layout is shown.
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return isMobile;
}
