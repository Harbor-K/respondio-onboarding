import '../styles.css';
import { useId } from 'react';
import { Icon } from './Icon';

/**
 * Checkbox with a label and optional description. The description is linked with
 * aria-describedby, so screen readers read the label as the name and the description after it.
 *
 * @param {object} props
 * @param {string} props.label Short statement the user confirms.
 * @param {string} [props.description] One line on why it matters.
 * @param {boolean} props.checked
 * @param {(checked: boolean) => void} props.onChange
 * @param {boolean} [props.disabled=false]
 * @param {'focus' | 'hover'} [props.forceState] Shows a state without interaction. For Storybook only.
 */
export const Checkbox = ({ label, description, checked, onChange, disabled = false, forceState }) => {
  const id = useId();
  return (
    <label
      className={['rio-checkbox', checked && 'rio-checkbox--checked', disabled && 'rio-checkbox--disabled'].filter(Boolean).join(' ')}
      htmlFor={id}
      data-force-state={forceState}
    >
      <input
        id={id}
        type="checkbox"
        className="rio-checkbox__input"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        aria-labelledby={`${id}-label`}
        aria-describedby={description ? `${id}-desc` : undefined}
      />
      <span className="rio-checkbox__box" aria-hidden="true">
        {checked && <Icon name="check" size={14} />}
      </span>
      <span className="rio-checkbox__text">
        <span id={`${id}-label`} className="rio-checkbox__label">{label}</span>
        {description && <span id={`${id}-desc`} className="rio-checkbox__desc">{description}</span>}
      </span>
    </label>
  );
};
