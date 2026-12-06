import '../styles.css';
import { useState } from 'react';
import { Button } from '../atoms/Button';
import { Checkbox } from '../atoms/Checkbox';

/**
 * What the user needs before Meta's pop-up. The start button stays locked until every item
 * is ticked, and each item that isn't ticked shows how to fix it in one line. Rare cases can sit
 * folded under "Good to know", and "What happens next" can say what the next window does.
 *
 * @param {object} props
 * @param {string} [props.title='Before you connect']
 * @param {string} [props.intro] Short line under the title.
 * @param {{ id: string, label: string, fix: string }[]} props.items
 * @param {string[]} [props.defaultChecked=[]] Ids that start ticked.
 * @param {string} [props.startLabel='Continue to Meta']
 * @param {boolean} [props.loading=false] Start button shows a spinner while Meta's window opens.
 * @param {(checkedIds: string[]) => void} [props.onChange]
 * @param {() => void} [props.onStart]
 * @param {() => void} [props.onBack]
 * @param {string[]} [props.notes] Folded under "Good to know": things only needed in rare cases.
 * @param {string[]} [props.whatHappens] Numbered "What happens next" lines, shown above the buttons.
 */
export const RequirementChecklist = ({
  title = 'Before you connect',
  intro = 'Check each one. If something isn’t ready yet, fix it first, then come back.',
  items,
  defaultChecked = [],
  startLabel = 'Continue to Meta',
  loading = false,
  onChange,
  onStart,
  onBack,
  notes,
  whatHappens,
}) => {
  const [checked, setChecked] = useState(() => new Set(defaultChecked));
  const toggle = (id, on) => {
    const next = new Set(checked);
    if (on) next.add(id);
    else next.delete(id);
    setChecked(next);
    onChange?.([...next]);
  };
  const done = items.filter((it) => checked.has(it.id)).length;
  const ready = done === items.length;

  return (
    <section className="rio-checklist" aria-labelledby="rio-checklist-title">
      <header className="rio-checklist__head">
        <h2 id="rio-checklist-title" className="rio-checklist__title">{title}</h2>
        {intro && <p className="rio-checklist__intro">{intro}</p>}
      </header>
      <ul className="rio-checklist__list">
        {items.map((it) => (
          <li key={it.id}>
            <Checkbox
              label={it.label}
              description={checked.has(it.id) ? undefined : it.fix}
              checked={checked.has(it.id)}
              onChange={(on) => toggle(it.id, on)}
            />
          </li>
        ))}
      </ul>
      {notes?.length > 0 && (
        <details className="rio-checklist__notes">
          <summary>Good to know ({notes.length})</summary>
          <ul>{notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </details>
      )}
      {whatHappens?.length > 0 && (
        <div className="rio-checklist__next">
          <p className="rio-checklist__next-title">What happens next</p>
          <ol>{whatHappens.map((w) => <li key={w}>{w}</li>)}</ol>
        </div>
      )}
      <footer className="rio-checklist__foot">
        <span className="rio-checklist__count" aria-live="polite">
          {ready ? 'All set. You can start.' : `${done} of ${items.length} ready`}
        </span>
        <div className="rio-checklist__actions">
          {onBack && <Button variant="tertiary" onClick={onBack}>Back</Button>}
          <Button disabled={!ready} loading={loading} onClick={onStart}>{startLabel}</Button>
        </div>
      </footer>
    </section>
  );
};
