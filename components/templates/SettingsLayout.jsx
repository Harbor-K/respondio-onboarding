import '../styles.css';
import { AppLayout } from './AppLayout';
import { SettingsSidebar } from '../organisms/SettingsSidebar';
import { Icon } from '../atoms/Icon';

/**
 * A Workspace settings page: settings menu, page header (title, description, back link) and content.
 *
 * @param {object} props
 * @param {string} props.title
 * @param {string} [props.description]
 * @param {() => void} [props.onBack]
 * @param {React.ReactNode} props.children
 */
export const SettingsLayout = ({ title, description, onBack, onChecklist, children }) => (
  <AppLayout active="Settings" onChecklist={onChecklist}>
    <div className="rio-settings">
      <SettingsSidebar active="Channels" />
      <main className="rio-settings__page">
        <header className="rio-page-header">
          {onBack && (
            <button type="button" className="rio-icon-button" onClick={onBack} aria-label="Back">
              <Icon name="chevron-left" size={20} />
            </button>
          )}
          <div>
            <h1 className="rio-page-header__title">{title}</h1>
            {description && <p className="rio-page-header__desc">{description}</p>}
          </div>
        </header>
        <div className="rio-settings__body">{children}</div>
      </main>
    </div>
  </AppLayout>
);
