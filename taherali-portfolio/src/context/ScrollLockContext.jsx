import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useLenis } from 'lenis/react';
import { ScrollLockContext } from './scrollLock';

export const ScrollLockProvider = ({ children }) => {
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  const locksRef = useRef(new Set());

  useEffect(() => {
    lenisRef.current = lenis;
    if (!lenis) return;
    if (locksRef.current.size > 0) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis]);

  const lock = useCallback((key = 'default') => {
    locksRef.current.add(key);
    lenisRef.current?.stop();
    document.body.style.overflow = 'hidden';
  }, []);

  const unlock = useCallback((key = 'default') => {
    locksRef.current.delete(key);
    if (locksRef.current.size === 0) {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const value = useMemo(() => ({ lock, unlock }), [lock, unlock]);

  return (
    <ScrollLockContext.Provider value={value}>
      {children}
    </ScrollLockContext.Provider>
  );
};

