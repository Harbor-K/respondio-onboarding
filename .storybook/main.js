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
  // Custom favicon (pink "H") for the Storybook site. Storybook only accepts
  // .svg or .ico favicons, so favicon-h.svg wraps the original favicon-h.png.
  staticDirs: ['./static'],
  favicon: () => path.resolve(import.meta.dirname, 'static/favicon-h.svg'),
});
