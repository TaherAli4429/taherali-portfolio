import { createContext } from 'react';

export const LenisContext = createContext({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
  getVelocity: () => 0,
  getProgress: () => 0,
  subscribe: () => () => {},
});

