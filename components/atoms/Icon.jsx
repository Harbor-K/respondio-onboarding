import '../styles.css';
// Line icons drawn on a 24px grid with a 1.75px stroke, close to the icon style in respond.io.
const PATHS = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  'check-circle': 'M12 21a9 9 0 100-18 9 9 0 000 18zM8 12.5l2.7 2.7L16 10',
  'chevron-down': 'M6 9l6 6 6-6',
  'chevron-up': 'M6 15l6-6 6 6',
  'chevron-left': 'M15 6l-6 6 6 6',
  'chevron-right': 'M9 6l6 6-6 6',
  info: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5M12 8h.01',
  alert: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7.5v5.5M12 16.5h.01',
  close: 'M6 6l12 12M18 6L6 18',
  plus: 'M12 5v14M5 12h14',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4',
  phone: 'M7 3h10a1 1 0 011 1v16a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2',
  external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5',
  book: 'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5zM4 19a2 2 0 012-2h13',
  inbox: 'M4 13l2.5-8h11L20 13v6H4v-6zM4 13h5l1 2h4l1-2h5',
  contacts: 'M12 12a4 4 0 100-8 4 4 0 000 8zM5 20a7 7 0 0114 0',
  dashboard: 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z',
  broadcast: 'M4 10v4h3l6 4V6L7 10H4zM17 9a4 4 0 010 6',
  workflow: 'M12 4v5M6 15v-2h12v2M6 15a2 2 0 100 4 2 2 0 000-4zM18 15a2 2 0 100 4 2 2 0 000-4zM10 4h4v4h-4z',
  reports: 'M5 20V10M10 20V4M15 20v-7M20 20v-4',
  settings: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19 12a7 7 0 00-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 00-2-1.2L14 3h-4l-.5 2.6a7 7 0 00-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 000 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 002 1.2L10 21h4l.5-2.6a7 7 0 002-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z',
  help: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17h.01',
  bell: 'M6 16V11a6 6 0 1112 0v5l2 2H4l2-2zM10 20h4',
  menu: 'M4 7h16M4 12h16M4 17h16',
  message: 'M5 5h14a1 1 0 011 1v10a1 1 0 01-1 1H9l-4 3V6a1 1 0 011-1z',
  refresh: 'M20 11a8 8 0 10-2.3 5.7M20 4v7h-7',
};

/**
 * One line icon. Decorative by default; pass `label` when the icon is the only content of a control.
 *
 * @param {object} props
 * @param {keyof PATHS} props.name Icon name.
 * @param {number} [props.size=16] Size in px.
 * @param {string} [props.label] Accessible name. Without it the icon is hidden from screen readers.
 */
export const Icon = ({ name, size = 16, label, className }) => (
  <svg
    className={['rio-icon', className].filter(Boolean).join(' ')}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
  >
    <path d={PATHS[name]} />
  </svg>
);

export const ICON_NAMES = Object.keys(PATHS);
