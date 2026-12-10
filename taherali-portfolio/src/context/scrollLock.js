import { createContext, useContext } from 'react';

export const ScrollLockContext = createContext({
  lock: () => {},
  unlock: () => {},
});

export const useScrollLock = () => useContext(ScrollLockContext);

