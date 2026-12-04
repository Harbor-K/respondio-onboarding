import '../styles.css';
import { NavItem } from '../molecules/NavItem';

const GROUPS = [
  { label: 'General settings', items: [{ icon: 'info', label: 'General info' }] },
  { label: 'User role settings', items: [{ icon: 'contacts', label: 'User settings' }, { icon: 'contacts', label: 'Team settings' }] },
  { label: 'Apps', items: [{ icon: 'message', label: 'Channels' }, { icon: 'workflow', label: 'Integrations' }, { icon: 'dashboard', label: 'Growth widgets' }] },
  { label: 'Inbox settings', items: [{ icon: 'book', label: 'Contact fields' }, { icon: 'refresh', label: 'Lifecycle' }, { icon: 'message', label: 'Conversations' }, { icon: 'phone', label: 'Calls', badge: 'New' }] },
];

/**
 * The Workspace settings menu. Hidden on small screens, where the page header has a back link instead.
 *
 * @param {object} props
 * @param {string} [props.active='Channels']
 */
export const SettingsSidebar = ({ active = 'Channels' }) => (
  <aside className="rio-settings-nav" aria-label="Workspace settings">
    <h2 className="rio-settings-nav__title">Workspace settings</h2>
    {GROUPS.map((g) => (
      <div key={g.label} className="rio-settings-nav__group">
        <h3 className="rio-settings-nav__group-label">{g.label}</h3>
        {g.items.map((it) => (
          <NavItem key={it.label} {...it} active={it.label === active} onClick={(e) => e.preventDefault()} />
        ))}
      </div>
    ))}
  </aside>
);
