import { createContext } from 'react';

// Lets a prototype screen put a control (the Before / After switch) inside the trial banner
// without every page passing it down. Empty in Storybook, so the banner looks like the app's.
export const BannerSlot = createContext(null);
