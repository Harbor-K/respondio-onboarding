import path from 'node:path';
import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  "stories": [
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/react-vite",
  // Show no favicon on the Storybook site. no-favicon.svg is an empty,
  // transparent image.
  staticDirs: ['./static'],
  favicon: () => path.resolve(import.meta.dirname, 'static/no-favicon.svg'),
});
