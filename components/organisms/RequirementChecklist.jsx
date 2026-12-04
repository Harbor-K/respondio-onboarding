import '../styles.css';
import { useState } from 'react';
import { Button } from '../atoms/Button';
import { Checkbox } from '../atoms/Checkbox';

/**
 * What the user needs before Meta's pop-up, checked before setup starts.
 * The start button unlocks only when every item is ticked.
 *
 * @param {object} props
 * @param {string} [props.title='Before you connect']
 * @param {string} [props.intro] Short line under the title.
 * @param {{ id: string, label: string, help?: string }[]} props.items
 * @param {string[]} [props.defaultChecked=[]] Ids that start ticked.
 * @param {string} [props.startLabel='Continue to Meta']
 * @param {boolean} [props.loading=false] Start button shows a spinner (Meta's window is opening).
 * @param {() => void} [props.onStart]
 * @param {() => void} [props.onBack]
 */
export const RequirementChecklist = ({
  title = 'Before you connect',
  intro = 'Check these first. Each one can stop the Meta step.',
  items,
  defaultChecked = [],
  startLabel = 'Continue to Meta',
  loading = false,
  onStart,
  onBack,
}) => {
  const [checked, setChecked] = useState(() => new Set(defaultChecked));
  const toggle = (id, on) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  const ready = items.every((it) => checked.has(it.id));
  const done = items.filter((it) => checked.has(it.id)).length;

  return (
    <section className="rio-checklist" aria-labelledby="rio-checklist-title">
      <header className="rio-checklist__head">
        <h2 id="rio-checklist-title" className="rio-checklist__title">{title}</h2>
        {intro && <p className="rio-checklist__intro">{intro}</p>}
      </header>
      <ul className="rio-checklist__list">
        {items.map((it) => (
          <li key={it.id}>
            <Checkbox label={it.label} description={it.help} checked={checked.has(it.id)} onChange={(on) => toggle(it.id, on)} />
          </li>
        ))}
      </ul>
      <footer className="rio-checklist__foot">
        <span className="rio-checklist__count" aria-live="polite">{done} of {items.length} checked</span>
        <div className="rio-checklist__actions">
          {onBack && <Button variant="tertiary" onClick={onBack}>Back</Button>}
          <Button disabled={!ready} loading={loading} onClick={onStart}>{startLabel}</Button>
        </div>
      </footer>
    </section>
  );
};
