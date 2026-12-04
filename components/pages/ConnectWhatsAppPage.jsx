import '../styles.css';
import { useState } from 'react';
import { SettingsLayout } from '../templates/SettingsLayout';
import { StepProgress } from '../molecules/StepProgress';
import { SetupAlert } from '../molecules/SetupAlert';
import { ChannelCard } from '../molecules/ChannelCard';
import { PathPicker } from '../organisms/PathPicker';
import { RequirementChecklist } from '../organisms/RequirementChecklist';
import { MetaWindow } from '../organisms/MetaWindow';
import { Button } from '../atoms/Button';
import { FLOW_STEPS, OTHER_CHANNELS, REQUIREMENTS, RESULTS, WHATSAPP_PATHS } from '../data';

const STEP_INDEX = { choose: 0, check: 1, connecting: 2, failed: 2, connected: 2 };

/**
 * After: connect WhatsApp in three steps. One question picks the path,
 * a check before Meta's pop-up, and a result that says what happened.
 *
 * @param {object} props
 * @param {'choose' | 'check' | 'connecting' | 'failed' | 'connected'} [props.initialStep='choose']
 * @param {'coexistence' | 'api'} [props.initialPath]
 * @param {(where: 'checklist' | 'inbox', connected: boolean) => void} [props.onExit]
 */
export const ConnectWhatsAppPage = ({ initialStep = 'choose', initialPath, onExit }) => {
  const [step, setStep] = useState(initialStep);
  const [path, setPath] = useState(initialPath ?? (initialStep === 'choose' ? undefined : 'coexistence'));
  const [showOthers, setShowOthers] = useState(false);
  const chosen = WHATSAPP_PATHS.find((p) => p.value === path);

  const finishMeta = (outcome) => setStep(outcome === 'success' ? 'connected' : 'failed');
  const failure = path ? RESULTS[path].failed : null;

  return (
    <SettingsLayout
      title="Connect WhatsApp"
      description="Answer one question, check three things, then sign in with Meta."
      onBack={() => onExit?.('checklist', step === 'connected')}
      onChecklist={() => onExit?.('checklist', step === 'connected')}
    >
      <div className="rio-flow">
        <StepProgress steps={FLOW_STEPS} current={STEP_INDEX[step]} failed={step === 'failed'} complete={step === 'connected'} />

        {step === 'choose' && (
          <>
            <PathPicker options={WHATSAPP_PATHS} value={path} onChange={setPath} onContinue={() => setStep('check')} />
            <section className="rio-flow__others" aria-labelledby="rio-others">
              <div className="rio-flow__others-head">
                <h2 id="rio-others" className="rio-section-label">Not WhatsApp?</h2>
                <Button variant="tertiary" icon={showOthers ? 'chevron-up' : 'chevron-down'} aria-expanded={showOthers} onClick={() => setShowOthers(!showOthers)}>
                  {showOthers ? 'Hide other channels' : `Show ${OTHER_CHANNELS.length} other channels`}
                </Button>
              </div>
              {showOthers && (
                <div className="rio-channel-grid">
                  {OTHER_CHANNELS.map((c) => <ChannelCard key={c.name} {...c} />)}
                </div>
              )}
            </section>
          </>
        )}

        {(step === 'check' || step === 'connecting') && chosen && (
          <>
            <p className="rio-flow__path">
              Setting up <strong>{chosen.pathName}</strong>
              <Button variant="tertiary" size="sm" onClick={() => setStep('choose')} disabled={step === 'connecting'}>Change</Button>
            </p>
            <RequirementChecklist
              key={path}
              items={REQUIREMENTS[path]}
              defaultChecked={step === 'connecting' ? REQUIREMENTS[path].map((r) => r.id) : []}
              loading={step === 'connecting'}
              onStart={() => setStep('connecting')}
              onBack={() => setStep('choose')}
            />
            <MetaWindow open={step === 'connecting'} onFinish={finishMeta} onClose={() => setStep('check')} />
          </>
        )}

        {step === 'failed' && failure && (
          <SetupAlert
            tone="error"
            {...failure}
            onAction={() => setStep('check')}
            onSecondary={() => { setPath(path === 'api' ? 'coexistence' : 'api'); setStep('check'); }}
          />
        )}

        {step === 'connected' && (
          <SetupAlert tone="success" {...RESULTS.success} onAction={() => onExit?.('inbox', true)} onSecondary={() => onExit?.('checklist', true)} />
        )}
      </div>
    </SettingsLayout>
  );
};
