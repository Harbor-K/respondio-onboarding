import path from 'node:path';
import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/react-vite",
  // Show no favicon on the Storybook site. Without this, Storybook picks up the
  // app's public/favicon.svg (the Vite logo). no-favicon.svg is an empty,
  // transparent image with its own name so public/ can't overwrite it.
  staticDirs: ['./static'],
  favicon: () => path.resolve(import.meta.dirname, 'static/no-favicon.svg'),
});
