import { useState } from 'react';
import './issue1.css';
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
    <section className="i1-root i1-checklist" aria-labelledby="i1-checklist-title">
      <div className="i1-checklist__head">
        <h3 id="i1-checklist-title" className="i1-checklist__title">{title}</h3>
        {intro && <p className="i1-checklist__intro">{intro}</p>}
      </div>
      <ul className="i1-checklist__list">
        {items.map((it) => (
          <li key={it.id}>
            <label className={`i1-checklist__item${checked.has(it.id) ? ' i1-checklist__item--done' : ''}`}>
              <input type="checkbox" checked={checked.has(it.id)} onChange={() => toggle(it.id)} />
              <span className="i1-checklist__label">
                {it.label}
                {it.help && <span className="i1-checklist__help">{it.help}</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="i1-checklist__foot">
        <span className="i1-checklist__count" aria-live="polite">{checked.size} of {items.length} checked</span>
        <Button disabled={!ready} onClick={onStart}>{startLabel}</Button>
      </div>
    </section>
  );
};
