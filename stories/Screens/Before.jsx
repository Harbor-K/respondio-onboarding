import '../../components/components.css';
import { Button } from '../../components/Button';
import { ChannelCard } from '../../components/ChannelCard';
import { CATALOG_BEFORE } from '../../components/sample-data';

/**
 * The current flow from Issue 1, rebuilt with the test components.
 * catalog: every channel has the same weight, two WhatsApp options look alike.
 * metaResult: after the Meta pop-up closes, the only way forward is "Continue", with no reason when setup failed.
 *
 * @param {object} props
 * @param {'catalog' | 'metaResult'} [props.step='catalog'] Which part of the current flow to show.
 * @param {(name: string) => void} [props.onConnect] Called when a channel's connect button is clicked.
 * @param {() => void} [props.onContinue] Called by "Continue to feature setup".
 */
export const Before = ({ step = 'catalog', onConnect, onContinue }) => (
  <div className="rio-root rio-screen">
    <div className="rio-screen__inner">
      {step === 'catalog' ? (
        <>
          <header>
            <p className="rio-screen__eyebrow">Before · Channel catalog</p>
            <h2 className="rio-screen__title">Connect a channel</h2>
            <p className="rio-screen__lead">Every channel is shown with the same weight. Nothing says where to start.</p>
          </header>
          <div className="rio-grid">
            {CATALOG_BEFORE.map((c) => (
              <ChannelCard key={c.name} {...c} onConnect={() => onConnect?.(c.name)} />
            ))}
          </div>
        </>
      ) : (
        <>
          <header>
            <p className="rio-screen__eyebrow">Before · After the Meta pop-up</p>
            <h2 className="rio-screen__title">WhatsApp setup</h2>
            <p className="rio-screen__lead">The pop-up closed. The screen looks the same whether setup worked or failed.</p>
          </header>
          <div className="rio-meta-result">
            <p>No status, no reason, no next step.</p>
            <Button onClick={onContinue}>Continue to feature setup</Button>
          </div>
        </>
      )}
    </div>
  </div>
);
