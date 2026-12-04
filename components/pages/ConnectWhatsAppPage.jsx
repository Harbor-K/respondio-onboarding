import '../styles.css';
import { useId, useState } from 'react';
import { SettingsLayout } from '../templates/SettingsLayout';
import { ChannelCard } from '../molecules/ChannelCard';
import { SetupAlert } from '../molecules/SetupAlert';
import { RequirementChecklist } from '../organisms/RequirementChecklist';
import { MetaWindow } from '../organisms/MetaWindow';
import { Button } from '../atoms/Button';
import { Badge } from '../atoms/Badge';
import { track } from '../analytics';
import { OTHER_CHANNELS, PATHS, REQUIREMENTS, RESULTS, SITUATIONS } from '../data';

/**
 * After: connect WhatsApp. One question recommends a path (with the reason), a check runs
 * before Meta's pop-up, and the result says what happened and what to do next.
 *
 * @param {object} props
 * @param {'question' | 'check' | 'meta' | 'failed' | 'connected'} [props.initialStep='question']
 * @param {'app' | 'none'} [props.initialAnswer]
 * @param {'success' | 'fail'} [props.outcome] How Meta's step ends (?outcome= in the prototype).
 * @param {(where: 'checklist' | 'inbox', connected: boolean) => void} [props.onExit]
 */
export const ConnectWhatsAppPage = ({ initialStep = 'question', initialAnswer, outcome, onExit }) => {
  const group = useId();
  const [step, setStep] = useState(initialStep);
  const [answer, setAnswer] = useState(initialAnswer ?? (initialStep === 'question' ? undefined : 'app'));
  const recommended = SITUATIONS.find((s) => s.value === answer)?.path;
  const [path, setPath] = useState(recommended);
  const [attempt, setAttempt] = useState(0);
  const current = path ?? recommended;
  const other = current === 'api' ? 'coexistence' : 'api';

  const choose = (value) => {
    setAnswer(value);
    const next = SITUATIONS.find((s) => s.value === value).path;
    setPath(next);
    track('channel_option_selected', { channel: 'whatsapp', answer: value, whatsapp_path: next, selected_via: 'question' });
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
      description="Tell us how you talk to customers, and we’ll show the right way to connect."
      onBack={() => onExit?.('checklist', step === 'connected')}
      onChecklist={() => onExit?.('checklist', step === 'connected')}
    >
      <div className="rio-flow">
        {step === 'question' && (
          <>
            <section className="rio-question" aria-labelledby={`${group}-q`}>
              <h2 id={`${group}-q`} className="rio-question__title">How do you talk to customers right now?</h2>
              <div className="rio-question__options" role="radiogroup" aria-labelledby={`${group}-q`}>
                {SITUATIONS.map((s) => (
                  <ChannelCard key={s.value} selectable group={group} {...s} checked={answer === s.value} onSelect={() => choose(s.value)} />
                ))}
              </div>
            </section>

            {current && (
              <section className="rio-recommend" aria-live="polite">
                <div className="rio-recommend__main">
                  <Badge tone="info">Recommended for you</Badge>
                  <h2 className="rio-recommend__name">{PATHS[current].name} <span>· {PATHS[current].tech}</span></h2>
                  <p className="rio-recommend__keeps">{PATHS[current].keeps}</p>
                  <p className="rio-recommend__reason">{PATHS[current].reason}</p>
                  <Button onClick={() => setStep('check')}>Continue</Button>
                </div>
                <div className="rio-recommend__other">
                  <p><strong>{PATHS[other].name}</strong> · {PATHS[other].tech}</p>
                  <p>{PATHS[other].keeps}</p>
                  <Button variant="secondary" size="sm" onClick={() => { setPath(other); track('channel_option_selected', { channel: 'whatsapp', whatsapp_path: other, selected_via: 'other_option' }); setStep('check'); }}>
                    Use this instead
                  </Button>
                </div>
              </section>
            )}

            <section className="rio-flow__others" aria-labelledby={`${group}-others`}>
              <h2 id={`${group}-others`} className="rio-section-label">Other channels</h2>
              <div className="rio-channel-grid">
                {OTHER_CHANNELS.map((c) => <ChannelCard key={c.name} {...c} />)}
              </div>
            </section>
          </>
        )}

        {(step === 'check' || step === 'meta') && current && (
          <>
            <p className="rio-flow__path">
              <span>Connecting: <strong>{PATHS[current].name}</strong> · {PATHS[current].tech}</span>
              <Button variant="tertiary" size="sm" onClick={() => setStep('question')} disabled={step === 'meta'}>Change</Button>
            </p>
            <RequirementChecklist
              key={current}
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
          />
        )}
      </div>
    </SettingsLayout>
  );
};
