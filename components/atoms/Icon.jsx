import '../styles.css';
import { RIO_GLYPHS } from './rio-glyphs';

// Short names used across the components, mapped to respond.io's own glyph names.
const ALIASES = {
  'check-circle': 'tick-circle',
  'check-circle-bold': 'tick-circle-bold',
  'chevron-down': 'arrow-down',
  'chevron-left': 'arrow-left',
  'chevron-right': 'arrow-right',
  info: 'info-circle',
  alert: 'danger',
  plus: 'add',
  phone: 'call',
  help: 'help-circle',
  bell: 'notification-bing',
  inbox: 'direct-inbox',
  dashboard: 'element-2',
  contacts: 'custom-user-square',
  broadcast: 'custom-broadcast',
  reports: 'chart-2',
  onboarding: 'book-saved',
  'onboarding-bold': 'book-saved-bold',
  channels: 'clipboard',
  'channels-bold': 'clipboard-bold',
};

// Line icons for the few shapes respond.io's font doesn't have (24px grid, 1.75px stroke).
const LINE_PATHS = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  'check-all': 'M2 12.5l4.5 4.5L16 7.5M11.5 16.5l0.5 0.5L21.5 7.5', // two ticks, as on respond.io's workspace button
  close: 'M6 6l12 12M18 6L6 18',
  external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5',
  menu: 'M4 7h16M4 12h16M4 17h16',
  play: 'M8 5.5v13l10.5-6.5L8 5.5z',
};

/**
 * One icon. Uses respond.io's own glyphs (filled, 1000-unit grid), so the rail, settings menu and
 * checklist look like the app. Decorative by default; pass `label` when the icon is the only content of a control.
 *
 * @param {object} props
 * @param {string} props.name respond.io glyph name (e.g. "element-2"), or a short alias (e.g. "chevron-down").
 * @param {number} [props.size=16] Size in px.
 * @param {string} [props.label] Accessible name. Without it the icon is hidden from screen readers.
 */
export const Icon = ({ name, size = 16, label, className }) => {
  // respond.io draws "up" as its down arrow turned over; its own arrow-up glyph is a different shape.
  const flip = name === 'chevron-up' || name === 'arrow-up';
  const glyph = RIO_GLYPHS[flip ? 'arrow-down' : ALIASES[name] ?? name];
  const a11y = { role: label ? 'img' : undefined, 'aria-label': label, 'aria-hidden': label ? undefined : true };
  const cls = ['rio-icon', className].filter(Boolean).join(' ');
  if (glyph) {
    return (
      <svg className={cls} width={size} height={size} viewBox="0 0 1000 1000" fill="currentColor" {...a11y}>
        <path d={glyph} transform={flip ? 'rotate(180 500 500)' : undefined} />
      </svg>
    );
  }
  return (
    <svg
      className={cls}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={name === 'play' ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11y}
    >
      <path d={LINE_PATHS[name] ?? LINE_PATHS.close} />
    </svg>
  );
};

export const ICON_NAMES = [...Object.keys(RIO_GLYPHS), ...Object.keys(LINE_PATHS)];
