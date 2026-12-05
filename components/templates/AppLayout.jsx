import '../styles.css';
import { NavRail } from '../organisms/NavRail';
import { TrialBanner } from '../organisms/TrialBanner';

/**
 * The respond.io app frame: icon rail on the left, trial banner on top, page content in the middle,
 * and the support chat button in the bottom-right corner. Fills the window, like the app;
 * only the content area scrolls.
 *
 * @param {object} props
 * @param {string} [props.active] Active rail item.
 * @param {number} [props.onboardingDone=0] Onboarding tasks done (the rail's small progress bar).
 * @param {() => void} [props.onChecklist] "Onboarding checklist" in the banner.
 * @param {(label: string) => void} [props.onNavigate] Rail clicks.
 * @param {React.ReactNode} props.children
 */
export const AppLayout = ({ active, onboardingDone = 0, onChecklist, onNavigate, children }) => (
  <div className="rio-app">
    <NavRail active={active} onboardingDone={onboardingDone} onNavigate={onNavigate} />
    <div className="rio-app__main">
      <TrialBanner daysLeft={5} endDate="Dec 09, 2026" onChecklist={onChecklist} />
      <div className="rio-app__content">{children}</div>
    </div>
    <button type="button" className="rio-support-chat" aria-label="Chat with support">
      <span /><span />
    </button>
  </div>
);
