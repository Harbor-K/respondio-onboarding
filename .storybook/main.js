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
  // Sidebar order: docs first (like the LiveChat design system), then
  // Storybook's own starter pages at the bottom.
  storySorts: [
    {
      order: [
        'Documentation',
        ['Welcome', 'Issue 1 fix'],
        'Foundations',
        ['Color', 'Typography', 'Spacing'],
        'Atoms',
        ['Button', 'Checkbox', 'Badge', 'ChannelIcon', 'Icon', 'ProgressBar'],
        'Molecules',
        ['PathOption', 'StepProgress', 'SetupAlert', 'ChannelCard', 'ChecklistTask', 'NavItem'],
        'Organisms',
        ['PathPicker', 'RequirementChecklist', 'App frame'],
        'Templates',
        'Pages',
        ['Before', 'After'],
        'Configure your project',
        'Example',
      ],
    },
  ],
  // Open on Documentation / Welcome when no page is chosen in the URL.
  managerHead: (head) => `${head}
    <script>
      if (!new URLSearchParams(location.search).has('path')) {
        history.replaceState(null, '', location.pathname + '?path=/docs/documentation-welcome--docs');
      }
    </script>`,
  // Custom favicon (pink "H") for the Storybook site. Storybook only accepts
  // .svg or .ico favicons, so favicon-h.svg wraps the original favicon-h.png.
  staticDirs: ['./static'],
  favicon: () => path.resolve(import.meta.dirname, 'static/favicon-h.svg'),
});
