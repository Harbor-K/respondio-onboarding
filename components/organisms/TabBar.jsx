import '../styles.css';
import { Icon } from '../atoms/Icon';

// The tabs in respond.io's order on a phone (checked at 375px wide on 6 Dec 2026),
// with the app's own glyphs (outline, and bold when active).
const TABS = [
  { label: 'Onboarding', icon: 'book-saved', boldIcon: 'book-saved-bold' },
  { label: 'Dashboard', icon: 'element-2' },
  { label: 'Inbox', icon: 'direct-inbox' },
  { label: 'Contacts', icon: 'custom-user-square' },
  { label: 'Reports', icon: 'chart-2' },
  { label: 'Notifications', icon: 'notification-bing' },
  { label: 'Settings', icon: 'settings', boldIcon: 'settings-bold' },
];

/**
 * respond.io's tab bar at the bottom of a phone screen: seven icons, in the app's order.
 * The active Onboarding tab is a filled blue square; any other active tab gets a blue icon
 * and a blue bar on its left, as in the app. AppLayout shows it in place of NavRail on
 * screens 640px wide or less.
 *
 * @param {object} props
 * @param {string} [props.active] Label of the active tab ("Onboarding", "Inbox", "Settings"…).
 * @param {(label: string) => void} [props.onNavigate] Called with the tab's label.
 */
export const TabBar = ({ active, onNavigate }) => (
  <nav className="rio-tabbar" aria-label="Main">
    {TABS.map((t) => {
      const on = active === t.label;
      return (
        <a
          key={t.label}
          href="#"
          className={`rio-tabbar__item${t.label === 'Onboarding' ? ' rio-tabbar__item--onboarding' : ''}${on ? ' rio-tabbar__item--active' : ''}`}
          aria-current={on ? 'page' : undefined}
          onClick={(e) => { e.preventDefault(); onNavigate?.(t.label); }}
        >
          <Icon name={on && t.boldIcon ? t.boldIcon : t.icon} size={24} label={t.label} />
        </a>
      );
    })}
  </nav>
);
