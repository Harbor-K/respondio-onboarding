import '../styles.css';
import { useId } from 'react';
import { Icon } from '../atoms/Icon';

/**
 * One task on the onboarding checklist, as on respond.io's "Let's get started" page:
 * a grey tick (green and filled when done), the title, and a chevron. The header toggles
 * the task open; the body holds the description and the action.
 *
 * @param {object} props
 * @param {string} props.title
 * @param {boolean} [props.done=false]
 * @param {boolean} [props.open=false]
 * @param {() => void} [props.onToggle]
 * @param {React.ReactNode} [props.children] Content shown when open.
 */
export const ChecklistTask = ({ title, done = false, open = false, onToggle, children }) => {
  const id = useId();
  return (
    <section className={`rio-task${open ? ' rio-task--open' : ''}${done ? ' rio-task--done' : ''}`}>
      <h3 className="rio-task__heading">
        <button type="button" className="rio-task__header" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          <span className="rio-task__status">
            <Icon name={done ? 'tick-circle-bold' : 'tick-circle'} size={22} label={done ? 'Done' : 'Not done'} />
          </span>
          <span className="rio-task__title">{title}</span>
          <Icon name={open ? 'arrow-up' : 'arrow-down'} size={20} className="rio-task__chevron" />
        </button>
      </h3>
      <div id={id} className="rio-task__body" hidden={!open}>{children}</div>
    </section>
  );
};
