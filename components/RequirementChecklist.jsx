import { useState } from 'react';
import './components.css';
import { Button } from './Button';

/**
 * What the user needs before the Meta step, checked before setup starts.
 * The start button unlocks only when every item is ticked.
 *
 * @param {object} props
 * @param {string} [props.title='Before you connect WhatsApp'] Heading.
 * @param {string} [props.intro] Short line under the heading.
 * @param {{ id: string, label: string, help?: string }[]} props.items Requirements to confirm.
 * @param {string[]} [props.defaultChecked=[]] Ids that start ticked.
 * @param {string} [props.startLabel='Start setup'] Label of the start button.
 * @param {() => void} [props.onStart] Called when the user starts setup with every item ticked.
 */
export const RequirementChecklist = ({
  title = 'Before you connect WhatsApp',
  intro = 'Check these three things first. Each one can stop the Meta step.',
  items,
  defaultChecked = [],
  startLabel = 'Start setup',
  onStart,
}) => {
  const [checked, setChecked] = useState(() => new Set(defaultChecked));
  const toggle = (id) =>
    setChecked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  const ready = items.every((it) => checked.has(it.id));

  return (
    <section className="rio-root rio-checklist" aria-labelledby="rio-checklist-title">
      <div className="rio-checklist__head">
        <h3 id="rio-checklist-title" className="rio-checklist__title">{title}</h3>
        {intro && <p className="rio-checklist__intro">{intro}</p>}
      </div>
      <ul className="rio-checklist__list">
        {items.map((it) => (
          <li key={it.id}>
            <label className={`rio-checklist__item${checked.has(it.id) ? ' rio-checklist__item--done' : ''}`}>
              <input type="checkbox" checked={checked.has(it.id)} onChange={() => toggle(it.id)} />
              <span className="rio-checklist__label">
                {it.label}
                {it.help && <span className="rio-checklist__help">{it.help}</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="rio-checklist__foot">
        <span className="rio-checklist__count" aria-live="polite">{checked.size} of {items.length} checked</span>
        <Button disabled={!ready} onClick={onStart}>{startLabel}</Button>
      </div>
    </section>
  );
};
