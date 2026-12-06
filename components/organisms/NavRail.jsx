import '../styles.css';
import { Icon } from '../atoms/Icon';

// Rail items in respond.io's order, with the app's own glyphs (outline, and bold when active).
const ITEMS = [
  { icon: 'element-2', label: 'Dashboard' },
  { icon: 'direct-inbox', label: 'Inbox' },
  { icon: 'custom-user-square', label: 'Contacts' },
  { icon: 'ai-agent', label: 'AI Agents' },
  { icon: 'custom-broadcast', label: 'Broadcasts' },
  { icon: 'workflow', label: 'Workflows' },
  { icon: 'chart-2', label: 'Reports' },
  { icon: 'settings', boldIcon: 'settings-bold', label: 'Settings' },
];

const BOTTOM = [
  { icon: 'search', label: 'Search', bright: true },
  { icon: 'message-question', label: 'Help' },
  { icon: 'notification-bing', label: 'Notifications' },
];

/**
 * respond.io's left icon rail, as in the app on 5 Dec 2026: workspace button, the purple
 * Onboarding item with its small progress bar, the main sections, then search, help,
 * notifications, profile and the respond.io mark at the bottom. Hidden on phones, where TabBar takes its place.
 *
 * @param {object} props
 * @param {string} [props.active='Settings'] Label of the active item ("Onboarding", "Inbox", "Settings"…).
 * @param {number} [props.onboardingDone=0] Onboarding tasks done, out of 4 (fills the small bar).
 * @param {string} [props.workspaceInitial='M']
 * @param {(label: string) => void} [props.onNavigate]
 */
export const NavRail = ({ active = 'Settings', onboardingDone = 0, workspaceInitial = 'M', onNavigate }) => {
  const go = (label) => (e) => { e.preventDefault(); onNavigate?.(label); };
  const onboardingActive = active === 'Onboarding';
  return (
    <nav className="rio-rail" aria-label="Main">
      <button type="button" className="rio-rail__workspace" aria-label="Workspace">{workspaceInitial}</button>
      <a
        href="#"
        className={`rio-rail__item rio-rail__item--onboarding${onboardingActive ? ' rio-rail__item--active' : ''}`}
        aria-current={onboardingActive ? 'page' : undefined}
        title="Onboarding"
        onClick={go('Onboarding')}
      >
        <Icon name={onboardingActive ? 'book-saved-bold' : 'book-saved'} size={20} label="Onboarding" />
        <span className="rio-rail__progress" aria-hidden="true">
          <span style={{ width: `${(onboardingDone / 4) * 100}%` }} />
        </span>
      </a>
      <ul className="rio-rail__list">
        {ITEMS.map((it) => {
          const on = active === it.label;
          return (
            <li key={it.label}>
              <a
                href="#"
                className={`rio-rail__item${on ? ' rio-rail__item--active' : ''}`}
                aria-current={on ? 'page' : undefined}
                title={it.label}
                onClick={go(it.label)}
              >
                <Icon name={on && it.boldIcon ? it.boldIcon : it.icon} size={20} label={it.label} />
              </a>
            </li>
          );
        })}
      </ul>
      <ul className="rio-rail__list rio-rail__bottom">
        {BOTTOM.map((it) => (
          <li key={it.label}>
            <a href="#" className={`rio-rail__item${it.bright ? ' rio-rail__item--bright' : ''}`} title={it.label} onClick={go(it.label)}>
              <Icon name={it.icon} size={20} label={it.label} />
            </a>
          </li>
        ))}
        <li>
          <a href="#" className="rio-rail__item rio-rail__profile" title="Profile · Online" onClick={go('Profile')}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.4" role="img" aria-label="Profile">
              <circle cx="11" cy="6.6" r="4.4" /><circle cx="11" cy="15.4" r="4.4" /><circle cx="6.6" cy="11" r="4.4" /><circle cx="15.4" cy="11" r="4.4" />
            </svg>
            <span className="rio-rail__online" aria-hidden="true" />
          </a>
        </li>
        <li className="rio-rail__logo" aria-label="respond.io">
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="#4d7cfe" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M1.8 8.2l3.6 4.6L12.6 2.6" /><path d="M9.6 12.8L19.8 2.6" /><path d="M6.6 8.8l3 4" />
          </svg>
        </li>
      </ul>
    </nav>
  );
};
