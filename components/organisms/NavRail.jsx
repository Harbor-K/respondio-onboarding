import '../styles.css';
import { Icon } from '../atoms/Icon';

const ITEMS = [
  { icon: 'book', label: 'Onboarding' },
  { icon: 'dashboard', label: 'Dashboard' },
  { icon: 'inbox', label: 'Inbox' },
  { icon: 'contacts', label: 'Contacts' },
  { icon: 'broadcast', label: 'Broadcasts' },
  { icon: 'workflow', label: 'Workflows' },
  { icon: 'reports', label: 'Reports' },
  { icon: 'settings', label: 'Settings' },
];

/**
 * respond.io's left icon rail. Becomes a top bar on small screens.
 *
 * @param {object} props
 * @param {string} [props.active='Settings'] Label of the active item.
 * @param {string} [props.workspaceInitial='M']
 */
export const NavRail = ({ active = 'Settings', workspaceInitial = 'M', onNavigate }) => (
  <nav className="rio-rail" aria-label="Main">
    <span className="rio-rail__workspace" aria-label="Workspace">{workspaceInitial}</span>
    <ul className="rio-rail__list">
      {ITEMS.map((it) => (
        <li key={it.label}>
          <a
            href="#"
            className={`rio-rail__item${active === it.label ? ' rio-rail__item--active' : ''}`}
            aria-current={active === it.label ? 'page' : undefined}
            title={it.label}
            onClick={(e) => { e.preventDefault(); onNavigate?.(it.label); }}
          >
            <Icon name={it.icon} size={20} label={it.label} />
          </a>
        </li>
      ))}
    </ul>
    <div className="rio-rail__bottom">
      <Icon name="help" size={20} label="Help" />
      <Icon name="bell" size={20} label="Notifications" />
    </div>
  </nav>
);
