import '../styles.css';
import { AppLayout } from '../templates/AppLayout';
import { Button } from '../atoms/Button';
import { ChannelIcon } from '../atoms/ChannelIcon';
import { Icon } from '../atoms/Icon';

/**
 * Before: respond.io's "Connect WhatsApp Business Platform (API)" page today, opened from the
 * catalog's WhatsApp card. Recreated from the app on 5 Dec 2026: a channel panel on the left,
 * a help bar, a walkthrough video, then "Get started". The WhatsApp Business app path is only
 * the small "Click here" link at the bottom (Issue 1).
 *
 * @param {object} props
 * @param {() => void} [props.onBack] Back to the catalog.
 * @param {() => void} [props.onStart] "Get started" and "Skip and connect via Facebook" (opens Meta's pop-up).
 * @param {() => void} [props.onChecklist]
 */
export const BeforeWhatsAppPage = ({ onBack, onStart, onChecklist }) => (
  <AppLayout active="Settings" topBarTitle="Settings" onTopBarBack={onBack} topBarAction="search" onChecklist={onChecklist}>
    <div className="rio-settings">
      <aside className="rio-channel-panel" aria-label="WhatsApp Business Platform (API)">
        <ChannelIcon channel="whatsapp" size="lg" />
        <h1 className="rio-channel-panel__title">WhatsApp Business Platform (API)</h1>
        <p className="rio-channel-panel__desc">Connect WhatsApp Business API via Facebook to enable seamless customer engagement and support.</p>
        <h2 className="rio-channel-panel__sub">Additional Resources</h2>
        <ul className="rio-channel-panel__links">
          <li><a href="#" onClick={(e) => e.preventDefault()}>Everything you need to know about WhatsApp Business Platform (API)</a></li>
          <li><a href="#" onClick={(e) => e.preventDefault()}>Whatsapp Pricing</a></li>
        </ul>
      </aside>
      <main className="rio-settings__page rio-wa-before">
        <p className="rio-help-bar">
          <Icon name="info-circle-bold" size={20} />
          <span>Need help connecting WhatsApp? <a href="#" onClick={(e) => e.preventDefault()}>Talk to our support team</a></span>
        </p>
        <Button variant="tertiary" size="sm" icon="arrow-left" onClick={onBack} className="rio-wa-before__back">Back</Button>
        <div className="rio-wa-before__video" aria-label="Walkthrough video" role="img">
          <span className="rio-wa-before__frame">
          <span className="rio-wa-before__shot" aria-hidden="true">
            <span className="rio-wa-before__shot-side"><i /><b /><b /><b /></span>
            <span className="rio-wa-before__shot-main"><em /><b /><b /><b /></span>
          </span>
          <span className="rio-wa-before__play"><Icon name="play" size={34} /></span>
          </span>
        </div>
        <section className="rio-wa-before__start">
          <h2>Connect WhatsApp Business Platform (API)</h2>
          <p>Create a WhatsApp Business Platform (API) account for a new number, or use a number already connected to another partner.</p>
          <div className="rio-wa-before__actions">
            <Button size="sm" onClick={onStart}>Get started</Button>
            <Button variant="tertiary" onClick={onStart}>Skip and connect via Facebook</Button>
          </div>
          <p className="rio-wa-before__app">Need to connect WhatsApp Business App? Click <button type="button" onClick={onStart}>here</button></p>
        </section>
        <p className="rio-wa-before__foot">Visit our <a href="#" onClick={(e) => e.preventDefault()}>Help Center</a> if you need step-by-step guidance to connect this Channel.</p>
      </main>
    </div>
  </AppLayout>
);
