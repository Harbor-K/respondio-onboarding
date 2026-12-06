import '../styles.css';
import { MobileTopBar } from '../organisms/MobileTopBar';
import { NavRail } from '../organisms/NavRail';
import { TabBar } from '../organisms/TabBar';
import { TrialBanner } from '../organisms/TrialBanner';

/**
 * The respond.io app frame: icon rail on the left, trial banner on top, page content in the middle,
 * and the support chat button in the bottom-right corner. Fills the window, like the app;
 * only the content area scrolls.
 *
 * On screens 640px wide or less it switches to respond.io's phone layout: a top bar with the
 * page name, the content, and a tab bar at the bottom (no rail, trial banner or chat button).
 *
 * @param {object} props
 * @param {string} [props.active] Active rail and tab bar item. Also the phone top bar's title.
 * @param {string} [props.topBarTitle] Phone top bar title, if it isn't `active` (settings pages use "Settings").
 * @param {() => void} [props.onTopBarBack] Adds a back arrow to the phone top bar.
 * @param {'workspace' | 'search'} [props.topBarAction='workspace'] Right side of the phone top bar.
 * @param {number} [props.onboardingDone=0] Onboarding tasks done (the rail's small progress bar).
 * @param {() => void} [props.onChecklist] "Onboarding checklist" in the banner, and the Onboarding item in the rail and tab bar.
 * @param {(label: string) => void} [props.onNavigate] Rail and tab bar clicks.
 * @param {React.ReactNode} props.children
 */
export const AppLayout = ({ active, topBarTitle, onTopBarBack, topBarAction = 'workspace', onboardingDone = 0, onChecklist, onNavigate, children }) => {
  const go = (label) => (label === 'Onboarding' && onChecklist ? onChecklist() : onNavigate?.(label));
  return (
    <div className="rio-app">
      <NavRail active={active} onboardingDone={onboardingDone} onNavigate={go} />
      <div className="rio-app__main">
        <TrialBanner daysLeft={5} endDate="Dec 09, 2026" onChecklist={onChecklist} />
        <MobileTopBar title={topBarTitle ?? active} onBack={onTopBarBack} action={topBarAction} />
        <div className="rio-app__content">{children}</div>
      </div>
      <TabBar active={active} onNavigate={go} />
      <button type="button" className="rio-support-chat" aria-label="Chat with support">
        <span /><span />
      </button>
    </div>
  );
};
