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
  // Use Storybook's own favicon. Without this, Storybook picks up the app's
  // public/favicon.svg (the Vite logo). The file has its own name so the
  // public/ folder can't overwrite it in the build output.
  staticDirs: ['./static'],
  favicon: () => path.resolve(import.meta.dirname, 'static/storybook-favicon.svg'),
});
