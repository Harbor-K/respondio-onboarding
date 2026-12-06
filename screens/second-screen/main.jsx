import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { RequirementChecklist, SettingsLayout, SetupAlert, track } from '../../components';

// Task 3: Connect Instagram, built only from docs/components.md and the parts in components/.
// A new user picked Instagram on the Channels page and clicked Connect.
// Flow: check (2 things) → Instagram's window is open → failed or connected.
//
// There is no Instagram window in this prototype, so a reviewer sets how the sign-in ends:
// - ?outcome=success or ?outcome=fail: the waiting step ends that way after a few seconds.
// - No ?outcome: the waiting step shows a "Prototype" box to pick the ending.
// - ?step=check|waiting|failed|connected opens one step directly (for review and screenshots).
// - Back, "Onboarding checklist", "Open Inbox" and "I’ll do it later" lead to pages that aren't
//   part of this screen, so they go back to the list of screens.
// - Events are logged to the browser console as "[event] <time> <name>".
const params = new URLSearchParams(window.location.search);
const OUTCOME = ['success', 'fail'].includes(params.get('outcome')) ? params.get('outcome') : undefined;
const STEPS = ['check', 'waiting', 'failed', 'connected'];
const START = STEPS.includes(params.get('step')) ? params.get('step') : 'check';
const WAIT_MS = 3000;

// Plain words in the label; Instagram's own names go in the grey fix line under it.
// Requirements and the messages path are from respond.io's help centre (Instagram channel).
const ITEMS = [
  {
    id: 'business',
    label: 'My Instagram is a business account',
    fix: 'In the Instagram app’s settings, switch to a professional account and pick Business.',
  },
  {
    id: 'messages',
    label: 'Message access is turned on in Instagram',
    fix: 'In the Instagram app: Settings › Messages and story replies › Message controls. Turn on “Allow access to messages”.',
  },
];

const WHAT_HAPPENS = [
  'A new Instagram window opens. Sign in to your business account.',
  'Select Allow, and you’re done.',
];

const ACCOUNT = '@myonlineshop';

function ConnectInstagram() {
  const [step, setStep] = useState(START);
  const [checked, setChecked] = useState(START === 'check' ? [] : ITEMS.map((it) => it.id));
  const [attempt, setAttempt] = useState(START === 'check' ? 0 : 1);

  const leave = (to) => {
    console.log(`[prototype] ${to} isn’t part of this screen; back to the list of screens`);
    window.location.assign('../');
  };
  const startSignIn = () => {
    track('instagram_signin_started', { attempt: attempt + 1 });
    setAttempt(attempt + 1);
    setStep('waiting');
  };
  const finish = (result) => {
    if (result === 'success') {
      track('channel_connected', { channel_type: 'instagram', status: 'active' });
      setStep('connected');
    } else {
      track('channel_connect_failed', { channel_type: 'instagram', error_code: 'allow_not_selected' });
      setStep('failed');
    }
  };

  // With ?outcome, the sign-in "finishes" on its own, like the real page updating.
  useEffect(() => {
    if (step !== 'waiting' || !OUTCOME) return undefined;
    const timer = setTimeout(() => finish(OUTCOME), WAIT_MS);
    return () => clearTimeout(timer);
    // finish only sets state; re-running on its identity would restart the wait.
  }, [step, attempt]);

  return (
    <SettingsLayout
      title="Connect Instagram"
      description="Check 2 things, then sign in to Instagram."
      onBack={() => leave('Channels')}
      onChecklist={() => leave('Onboarding checklist')}
    >
      <div className="rio-flow">
        {step === 'check' && (
          <RequirementChecklist
            title="Check 2 things before you connect"
            intro=""
            items={ITEMS}
            defaultChecked={checked}
            whatHappens={WHAT_HAPPENS}
            startLabel="Continue to Instagram"
            onChange={(ids) => {
              setChecked(ids);
              track('instagram_requirements_checked', {
                all_met: ids.length === ITEMS.length,
                missing: ITEMS.filter((it) => !ids.includes(it.id)).map((it) => it.id),
              });
            }}
            onStart={startSignIn}
            onBack={() => leave('Channels')}
          />
        )}

        {step === 'waiting' && (
          <>
            <SetupAlert
              tone="info"
              title="Instagram’s window is open"
              reason="Sign in there and select Allow. This page updates when you’re done."
              secondaryLabel="Cancel"
              onSecondary={() => {
                track('instagram_signin_abandoned', { attempt });
                setStep('check');
              }}
            />
            {!OUTCOME && (
              <SetupAlert
                tone="warning"
                title="Prototype: how does Instagram’s sign-in end?"
                reason={'There’s no Instagram window in this prototype. Pick an ending, or add ?outcome=success or ?outcome=fail to the address.'}
                actionLabel="It works"
                onAction={() => finish('success')}
                secondaryLabel="It fails"
                onSecondary={() => finish('fail')}
              />
            )}
          </>
        )}

        {step === 'failed' && (
          <SetupAlert
            tone="error"
            title="Instagram isn’t connected yet"
            reason="Allow wasn’t selected in Instagram’s window, so respond.io can’t get your messages."
            steps={['Select Try again.', 'Sign in to your business account and select Allow.']}
            actionLabel="Try again"
            onAction={startSignIn}
          />
        )}

        {step === 'connected' && (
          <SetupAlert
            tone="success"
            title="Instagram is connected"
            reason={`Messages sent to ${ACCOUNT} now come to your respond.io Inbox.`}
            steps={[`Send ${ACCOUNT} a message from another Instagram account.`, 'Open your Inbox and check that it arrived.']}
            actionLabel="Open Inbox"
            onAction={() => leave('Inbox')}
            secondaryLabel="I’ll do it later"
            onSecondary={() => leave('Onboarding checklist')}
          />
        )}
      </div>
    </SettingsLayout>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ConnectInstagram />
  </StrictMode>,
);
