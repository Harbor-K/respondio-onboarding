import '../styles.css';
import { NavItem } from '../molecules/NavItem';

// respond.io's Workspace settings menu, with its own icons (5 Dec 2026).
const GROUPS = [
  { label: 'General settings', items: [{ icon: 'buliding', label: 'General info' }] },
  { label: 'User role settings', items: [{ icon: 'user-circle-add', label: 'User settings' }, { icon: 'profile-2user', label: 'Team settings' }] },
  { label: 'Apps', items: [{ icon: 'clipboard', activeIcon: 'clipboard-bold', label: 'Channels' }, { icon: 'link', label: 'Integrations' }, { icon: 'messages', label: 'Growth widgets' }] },
  {
    label: 'Inbox settings',
    items: [
      { icon: 'user-tag', label: 'Contact fields' },
      { icon: 'refresh-circle', label: 'Lifecycle' },
      { icon: 'message', label: 'Conversations' },
      { icon: 'book', label: 'Snippets' },
      { icon: 'tag', label: 'Tags' },
      { icon: 'ai-assist', label: 'AI Assist' },
      { icon: 'magicpen', label: 'AI Prompts' },
      { icon: 'call', label: 'Calls', badge: 'New' },
    ],
  },
  { label: 'Data settings', items: [{ icon: 'book-1', label: 'Files' }, { icon: 'import-1', label: 'Contacts import' }, { icon: 'export-1', label: 'Data export' }] },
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
        {g.items.map(({ activeIcon, ...it }) => {
          const on = it.label === active;
          return <NavItem key={it.label} {...it} icon={on && activeIcon ? activeIcon : it.icon} active={on} onClick={(e) => e.preventDefault()} />;
        })}
      </div>
    ))}
  </aside>
);
