import '../styles.css';
import { useState } from 'react';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import { ChannelIcon } from '../atoms/ChannelIcon';

/**
 * A mock of Meta's sign-up pop-up. The real one is Meta's and isn't redesigned; this one only
 * copies its shape (sign in, then a code sent to the phone) so the flow can be clicked through.
 *
 * How it ends is set by the `outcome` prop (from ?outcome=fail or ?outcome=success in the
 * prototype URL). Without it, the last step lets a reviewer choose.
 *
 * @param {object} props
 * @param {boolean} props.open
 * @param {'success' | 'fail'} [props.outcome]
 * @param {(outcome: 'success' | 'fail') => void} props.onFinish
 * @param {() => void} props.onClose Closing the window abandons the sign-up.
 */
export const MetaWindow = ({ open, outcome, onFinish, onClose }) => {
  const [step, setStep] = useState('login');
  const [code, setCode] = useState('');
  if (!open) return null;
  return (
    <div className="rio-dialog-backdrop">
      <div className="rio-meta" role="dialog" aria-modal="true" aria-labelledby="rio-meta-title">
        <header className="rio-meta__bar">
          <ChannelIcon channel="meta" size="sm" />
          <span className="rio-meta__brand">Meta</span>
          <button type="button" className="rio-meta__close" onClick={onClose} aria-label="Close"><Icon name="close" size={18} /></button>
        </header>
        {step === 'login' ? (
          <div className="rio-meta__body">
            <h2 id="rio-meta-title" className="rio-meta__title">Connect WhatsApp to respond.io</h2>
            <p>respond.io will be able to send and receive WhatsApp messages for your business.</p>
            <dl className="rio-meta__facts">
              <div><dt>Business</dt><dd>My Online Shop</dd></div>
              <div><dt>Phone number</dt><dd>+65 •••• 4821</dd></div>
            </dl>
            <button type="button" className="rio-meta__primary" onClick={() => setStep('code')} autoFocus>Continue</button>
          </div>
        ) : (
          <form
            className="rio-meta__body"
            onSubmit={(e) => { e.preventDefault(); if (outcome) onFinish(outcome); else setStep('choose'); }}
          >
            <h2 id="rio-meta-title" className="rio-meta__title">Verify your phone number</h2>
            <p>We sent a 6-digit code by SMS to +65 •••• 4821.</p>
            <label className="rio-meta__field">
              <span>Verification code</span>
              <input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value)} autoFocus />
            </label>
            {step === 'choose' ? (
              <div className="rio-meta__review">
                <p><Icon name="info" size={14} /> Prototype: choose how Meta’s step ends.</p>
                <div className="rio-meta__review-actions">
                  <Button variant="secondary" onClick={() => onFinish('fail')}>It fails</Button>
                  <Button onClick={() => onFinish('success')}>It finishes</Button>
                </div>
              </div>
            ) : (
              <button type="submit" className="rio-meta__primary">Finish</button>
            )}
          </form>
        )}
      </div>
    </div>
  );
};
