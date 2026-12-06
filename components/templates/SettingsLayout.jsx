import '../styles.css';
import { AppLayout } from './AppLayout';
import { SettingsSidebar } from '../organisms/SettingsSidebar';
import { Icon } from '../atoms/Icon';

/**
 * A Workspace settings page, as in respond.io: settings menu, then a page header
 * (back arrow, page icon, title, description under it) and the content.
 * On a phone the menu is hidden and the back arrow moves to the top bar, which reads "← Settings".
 *
 * @param {object} props
 * @param {string} props.title
 * @param {string} [props.description]
 * @param {string} [props.icon='clipboard'] Icon before the title (Channels pages use the clipboard).
 * @param {() => void} [props.onBack]
 * @param {() => void} [props.onChecklist] "Onboarding checklist" in the banner.
 * @param {(label: string) => void} [props.onNavigate] Rail clicks.
 * @param {React.ReactNode} props.children
 */
export const SettingsLayout = ({ title, description, icon = 'clipboard', onBack, onChecklist, onNavigate, children }) => (
  <AppLayout active="Settings" topBarTitle="Settings" onTopBarBack={onBack} topBarAction="search" onChecklist={onChecklist} onNavigate={onNavigate}>
    <div className="rio-settings">
      <SettingsSidebar active="Channels" />
      <main className="rio-settings__page">
        <header className="rio-page-header">
          <div className="rio-page-header__row">
            {onBack && (
              <button type="button" className="rio-icon-button rio-page-header__back" onClick={onBack} aria-label="Back">
                <Icon name="arrow-left" size={22} />
              </button>
            )}
            {icon && <Icon name={icon} size={22} />}
            <h1 className="rio-page-header__title">{title}</h1>
          </div>
          {description && <p className="rio-page-header__desc">{description}</p>}
        </header>
        <div className="rio-settings__body">{children}</div>
      </main>
    </div>
  </AppLayout>
);
