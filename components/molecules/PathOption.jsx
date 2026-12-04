import '../styles.css';
import { Badge } from '../atoms/Badge';
import { Icon } from '../atoms/Icon';

/**
 * One answer to "How do you use WhatsApp today?". A radio styled as a card.
 * Used inside PathPicker, which owns the radio group.
 *
 * @param {object} props
 * @param {string} props.name Radio group name.
 * @param {string} props.value
 * @param {string} props.title The user's situation, in their words.
 * @param {string} props.description What happens if they pick it.
 * @param {string[]} [props.facts] Short facts (time, what they keep).
 * @param {boolean} [props.recommended=false] Shows a "Recommended" badge.
 * @param {boolean} props.checked
 * @param {() => void} props.onChange
 * @param {'hover' | 'focus'} [props.forceState] For Storybook only.
 */
export const PathOption = ({ name, value, title, description, facts = [], recommended = false, checked, onChange, forceState }) => (
  <label className={`rio-path-option${checked ? ' rio-path-option--checked' : ''}`} data-force-state={forceState}>
    <input type="radio" className="rio-path-option__input" name={name} value={value} checked={checked} onChange={onChange} />
    <span className="rio-path-option__radio" aria-hidden="true" />
    <span className="rio-path-option__body">
      <span className="rio-path-option__head">
        <span className="rio-path-option__title">{title}</span>
        {recommended && <Badge tone="info">Recommended</Badge>}
      </span>
      <span className="rio-path-option__desc">{description}</span>
      {facts.length > 0 && (
        <span className="rio-path-option__facts">
          {facts.map((f) => (
            <span key={f} className="rio-path-option__fact"><Icon name="check" size={14} />{f}</span>
          ))}
        </span>
      )}
    </span>
  </label>
);
