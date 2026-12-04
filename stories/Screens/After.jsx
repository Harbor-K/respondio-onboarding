import { useState } from 'react';
import '../../components/components.css';
import { Button } from '../../components/Button';
import { ChannelCard } from '../../components/ChannelCard';
import { RequirementChecklist } from '../../components/RequirementChecklist';
import { SetupAlert } from '../../components/SetupAlert';
import { OTHER_CHANNELS, RECOMMENDED_CHANNEL, WHATSAPP_REQUIREMENTS } from '../../components/sample-data';

const STEPS = {
  choose: { n: 1, label: 'Choose a channel' },
  check: { n: 2, label: 'Check before you start' },
  failed: { n: 3, label: 'Connect' },
  connected: { n: 3, label: 'Connect' },
};

/**
 * The proposed flow for Issue 1: one recommended start, a check before the Meta step,
 * and a result that says what happened and what to do next.
 *
 * @param {object} props
 * @param {'choose' | 'check' | 'failed' | 'connected'} [props.initialStep='choose'] Step to open on.
 * @param {'connected' | 'failed'} [props.metaOutcome='connected'] What the simulated Meta step returns after "Start setup".
 * @param {(name: string) => void} [props.onChooseOther] Called when a non-recommended channel is picked.
 * @param {(action: 'test-message' | 'inbox') => void} [props.onFinish] Called from the connected state.
 */
export const After = ({ initialStep = 'choose', metaOutcome = 'connected', onChooseOther, onFinish }) => {
  const [step, setStep] = useState(initialStep);
  const meta = STEPS[step];

  return (
    <div className="rio-root rio-screen">
      <div className="rio-screen__inner">
        <header>
          <p className="rio-screen__eyebrow">After · Step {meta.n} of 3 · {meta.label}</p>
          {step === 'choose' && (
            <>
              <h2 className="rio-screen__title">Connect your first channel</h2>
              <p className="rio-screen__lead">Start with one channel. You can add the others later from Settings.</p>
            </>
          )}
          {step === 'check' && (
            <>
              <h2 className="rio-screen__title">Connect WhatsApp</h2>
              <p className="rio-screen__lead">Next you’ll sign in to Meta in a pop-up. Check these first so it doesn’t fail halfway.</p>
            </>
          )}
          {(step === 'failed' || step === 'connected') && (
            <h2 className="rio-screen__title">Connect WhatsApp</h2>
          )}
        </header>

        {step === 'choose' && (
          <>
            <ChannelCard {...RECOMMENDED_CHANNEL} recommended actionLabel="Connect WhatsApp" onConnect={() => setStep('check')} />
            <section aria-label="Other channels" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--rio-space-3)' }}>
              <h3 className="rio-section-title">Or choose another channel</h3>
              <div className="rio-other">
                {OTHER_CHANNELS.map((name) => (
                  <Button key={name} size="sm" variant="secondary" onClick={() => onChooseOther?.(name)}>{name}</Button>
                ))}
              </div>
            </section>
          </>
        )}

        {step === 'check' && (
          <>
            <RequirementChecklist items={WHATSAPP_REQUIREMENTS} onStart={() => setStep(metaOutcome)} />
            <div>
              <Button variant="ghost" onClick={() => setStep('choose')}>Back to channels</Button>
            </div>
          </>
        )}

        {step === 'failed' && (
          <SetupAlert
            tone="error"
            title="WhatsApp couldn’t be connected"
            reason="This number is still registered on the WhatsApp Business app."
            steps={['Remove this number from the WhatsApp Business app on your phone.', 'Come back here and try again.']}
            actionLabel="Try again"
            onAction={() => setStep('check')}
            secondaryLabel="Use a different number"
            onSecondary={() => setStep('check')}
          />
        )}

        {step === 'connected' && (
          <SetupAlert
            tone="success"
            title="WhatsApp is connected"
            reason="New messages to this number will arrive in your Inbox."
            actionLabel="Send a test message"
            onAction={() => onFinish?.('test-message')}
            secondaryLabel="Open Inbox"
            onSecondary={() => onFinish?.('inbox')}
          />
        )}
      </div>
    </div>
  );
};
