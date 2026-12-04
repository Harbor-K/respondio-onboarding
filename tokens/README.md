# Tokens

Colour, type, spacing, radius and size values shared by every component and screen.

- `tokens.css` defines them as CSS variables prefixed `--rio-` (for example `--rio-color-primary`, `--rio-space-4`).
- Values match respond.io's dark theme. They were read from the live app's CSS variables (`--dls-*`) and computed styles on 4 Dec 2026; each colour notes the respond.io variable it comes from.
- Components use only these variables, never fixed values.
- See them rendered in Storybook under **Foundations** (Color, Typography, Spacing).
