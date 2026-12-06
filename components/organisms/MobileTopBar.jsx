import '../styles.css';
import { Icon } from '../atoms/Icon';

/**
 * respond.io's top bar on a phone: the page name on the left, and the workspace button or
 * search on the right. Inside Workspace settings it reads "← Settings". AppLayout shows it
 * on screens 640px wide or less, where the trial banner is hidden.
 *
 * @param {object} props
 * @param {string} props.title Page name, such as "Onboarding" or "Settings".
 * @param {() => void} [props.onBack] Adds a back arrow before the title.
 * @param {'workspace' | 'search'} [props.action='workspace'] What sits on the right.
 * @param {string} [props.workspace='My New Workspace'] Name on the workspace button.
 */
export const MobileTopBar = ({ title, onBack, action = 'workspace', workspace = 'My New Workspace' }) => (
  <header className="rio-topbar">
    {onBack ? (
      <button type="button" className="rio-topbar__back" onClick={onBack}>
        <Icon name="arrow-left" size={20} />
        <span className="rio-topbar__title">{title}</span>
      </button>
    ) : (
      <span className="rio-topbar__title">{title}</span>
    )}
    {action === 'search' ? (
      <button type="button" className="rio-icon-button rio-topbar__search" aria-label="Search">
        <Icon name="search" size={24} />
      </button>
    ) : (
      <button type="button" className="rio-topbar__workspace" aria-label={`Workspace: ${workspace}`}>
        <Icon name="check-all" size={18} />
        <span>{workspace}</span>
      </button>
    )}
  </header>
);
