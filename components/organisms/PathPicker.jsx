import '../styles.css';
import { useId } from 'react';
import { PathOption } from '../molecules/PathOption';
import { Button } from '../atoms/Button';

/**
 * Asks how the user uses WhatsApp today and picks the setup path from the answer,
 * instead of asking them to choose between two Meta product names.
 *
 * @param {object} props
 * @param {{ value: string, title: string, description: string, facts?: string[], recommended?: boolean }[]} props.options
 * @param {string} [props.value] Selected option.
 * @param {(value: string) => void} props.onChange
 * @param {() => void} [props.onContinue]
 */
export const PathPicker = ({ question = 'How do you use WhatsApp with customers today?', options, value, onChange, onContinue }) => {
  const id = useId();
  return (
    <section className="rio-path-picker">
      <h2 id={`${id}-q`} className="rio-path-picker__question">{question}</h2>
      <div className="rio-path-picker__options" role="radiogroup" aria-labelledby={`${id}-q`}>
        {options.map((o) => (
          <PathOption key={o.value} name={id} {...o} checked={value === o.value} onChange={() => onChange(o.value)} />
        ))}
      </div>
      {onContinue && (
        <div className="rio-path-picker__foot">
          <Button disabled={!value} onClick={onContinue}>Continue</Button>
        </div>
      )}
    </section>
  );
};
