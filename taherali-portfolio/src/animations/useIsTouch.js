import { useEffect, useState } from 'react';

/**
 * Reactive media-query hook detecting touch / coarse-pointer viewports.
 * Disables custom cursor, particle trail, mouse parallax, tilt, and magnetic pull on touch.
 */
export const useIsTouch = () => {
  const [isTouch, setIsTouch] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(hover: none)').matches
    );
  });

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)');
    const noHover = window.matchMedia('(hover: none)');

    const update = () => {
      setIsTouch(coarse.matches || noHover.matches);
    };

    update();
    coarse.addEventListener('change', update);
    noHover.addEventListener('change', update);

    return () => {
      coarse.removeEventListener('change', update);
      noHover.removeEventListener('change', update);
    };
  }, []);

  return isTouch;
};

