import '../styles.css';
import { useId, useState } from 'react';
import { SettingsLayout } from '../templates/SettingsLayout';
import { ChannelCard } from '../molecules/ChannelCard';
import { SetupAlert } from '../molecules/SetupAlert';
import { RequirementChecklist } from '../organisms/RequirementChecklist';
import { MetaWindow } from '../organisms/MetaWindow';
import { Button } from '../atoms/Button';
import { Badge } from '../atoms/Badge';
import { Icon } from '../atoms/Icon';
import { track } from '../analytics';
import { GOOD_TO_KNOW, META_FACTS, PATHS, RECOMMEND_BASIS, REQUIREMENTS, RESULTS, SITUATIONS, WHAT_HAPPENS } from '../data';

/** One of the two ways to connect, with the same three lines as the other so they compare. */
const PathOption = ({ id, recommended, basis, onPick }) => {
  const p = PATHS[id];
  return (
    <article className={`rio-path${recommended ? ' rio-path--recommended' : ''}`} aria-label={p.name}>
      <div className="rio-path__badge">{recommended && <Badge tone="info" icon="check">Recommended</Badge>}</div>
      {basis && <p className="rio-path__basis">{recommended ? basis : '\u00a0'}</p>}
      <h3 className="rio-path__name">{p.name}</h3>
      <p>{p.oneLine}</p>
      <dl className="rio-path__rows">
        {p.compare.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd className={r.good ? 'rio-path__good' : undefined}>{r.value}</dd>
          </div>
        ))}
      </dl>
      <p className="rio-path__tech">{p.tech}</p>
      <Button variant={recommended ? 'primary' : 'secondary'} fullWidth onClick={onPick}>Connect this way</Button>
    </article>
  );
};

/**
 * After: connect WhatsApp, opened from the WhatsApp card on the Channels page. Both ways to
 * connect sit side by side with the same three lines; one plain-words question marks one
 * "Recommended" and says why (Meta's product name is small grey text). A short check runs before
 * Meta's pop-up and says what happens next, and the result shows what was connected.
 * Iteration 1 (after the usability test): side-by-side ways, 2 checks, "What happens next",
 * the connected summary.
 *
 * @param {object} props
 * @param {'question' | 'check' | 'meta' | 'failed' | 'connected'} [props.initialStep='question']
 * @param {'app' | 'none'} [props.initialAnswer]
 * @param {'success' | 'fail'} [props.outcome] How Meta's step ends (?outcome= in the prototype).
 * @param {(where: 'channels' | 'checklist' | 'inbox', connected: boolean) => void} [props.onExit]
 */
export const ConnectWhatsAppPage = ({ initialStep = 'question', initialAnswer, outcome, onExit }) => {
  const group = useId();
  const [step, setStep] = useState(initialStep);
  const [answer, setAnswer] = useState(initialAnswer ?? (initialStep === 'question' ? undefined : 'app'));
  const recommended = SITUATIONS.find((s) => s.value === answer)?.path;
  const [path, setPath] = useState(recommended);
  const [attempt, setAttempt] = useState(0);
  const current = path ?? recommended;

  const choose = (value) => {
    setAnswer(value);
    const next = SITUATIONS.find((s) => s.value === value).path;
    setPath(next);
    track('whatsapp_option_selected', { answer: value, whatsapp_path: next, selected_via: 'question' });
  };
  const startMeta = () => {
    track('meta_signup_started', { path: current, attempt: attempt + 1 });
    setAttempt(attempt + 1);
    setStep('meta');
  };
  const finishMeta = (result) => {
    if (result === 'success') {
      track('channel_connected', { channel_type: 'whatsapp', path: current, status: 'active' });
      setStep('connected');
    } else {
      track('channel_connect_failed', { channel_type: 'whatsapp', path: current, error_code: 'otp_expired' });
      setStep('failed');
    }
  };

  return (
    <SettingsLayout
      title="Connect WhatsApp"
      description="There are 2 ways to connect. Compare them and pick one."
      onBack={() => onExit?.('channels', step === 'connected')}
      onChecklist={() => onExit?.('checklist', step === 'connected')}
    >
      <div className="rio-flow">
        {step === 'question' && (
          <>
            <section className="rio-question" aria-labelledby={`${group}-q`}>
              <h2 id={`${group}-q`} className="rio-question__title">Do you reply to customers from the WhatsApp Business app now?</h2>
              <div className="rio-answers rio-answers--two" role="radiogroup" aria-labelledby={`${group}-q`}>
                {SITUATIONS.map((s) => (
                  <ChannelCard key={s.value} selectable compact group={group} {...s} checked={answer === s.value} onSelect={() => choose(s.value)} />
                ))}
              </div>
              <p className="rio-question__hint">Answer, and we’ll mark the right one “Recommended”.</p>
            </section>

            <section className="rio-compare" aria-live="polite" aria-label="The 2 ways to connect">
              {['coexistence', 'api'].map((id) => (
                <PathOption
                  key={id}
                  id={id}
                  recommended={recommended === id}
                  basis={RECOMMEND_BASIS[answer]}
                  onPick={() => {
                    setPath(id);
                    track('whatsapp_option_selected', { whatsapp_path: id, selected_via: recommended === id ? 'recommended' : answer ? 'other_option' : 'no_answer' });
                    setStep('check');
                  }}
                />
              ))}
            </section>
          </>
        )}

        {(step === 'check' || step === 'meta') && current && (
          <>
            <p className="rio-flow__path">
              <span>Connecting: <strong>{PATHS[current].name}</strong> ({PATHS[current].short})</span>
              <Button variant="tertiary" size="sm" onClick={() => setStep('question')} disabled={step === 'meta'}>Change</Button>
            </p>
            <RequirementChecklist
              key={current}
              title="Check 2 things before you connect"
              intro=""
              notes={GOOD_TO_KNOW[current]}
              whatHappens={WHAT_HAPPENS}
              items={REQUIREMENTS[current]}
              defaultChecked={step === 'meta' ? REQUIREMENTS[current].map((r) => r.id) : []}
              loading={step === 'meta'}
              onChange={(ids) => track('whatsapp_requirements_checked', {
                path: current,
                all_met: ids.length === REQUIREMENTS[current].length,
                missing: REQUIREMENTS[current].filter((r) => !ids.includes(r.id)).map((r) => r.id),
              })}
              onStart={startMeta}
              onBack={() => setStep('question')}
            />
            <MetaWindow
              key={attempt}
              open={step === 'meta'}
              outcome={outcome}
              onFinish={finishMeta}
              onClose={() => { track('meta_signup_abandoned', { path: current }); setStep('check'); }}
            />
          </>
        )}

        {step === 'failed' && (
          <SetupAlert tone="error" {...RESULTS.failed} onAction={startMeta} />
        )}

        {step === 'connected' && (
          <SetupAlert
            tone="success"
            {...RESULTS.success}
            onAction={() => onExit?.('inbox', true)}
            onSecondary={() => onExit?.('checklist', true)}
          >
            <dl className="rio-alert__facts">
              <div><dt>Number</dt><dd>{META_FACTS.phone}</dd></div>
              <div><dt>Way</dt><dd>{PATHS[current]?.name}</dd></div>
              <div><dt>Status</dt><dd className="rio-path__good">Ready for messages</dd></div>
            </dl>
            <ul className="rio-alert__done" aria-label="Done">
              <li><Icon name="check" size={16} /> Signed in to Meta</li>
              <li><Icon name="check" size={16} /> Number checked by SMS code</li>
              <li><Icon name="check" size={16} /> Connected to respond.io</li>
            </ul>
          </SetupAlert>
        )}
      </div>
    </SettingsLayout>
  );
};
