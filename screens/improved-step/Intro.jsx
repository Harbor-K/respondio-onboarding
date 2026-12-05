import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import './intro.css';

// Prototype-only tip, not part of respond.io. On load it dims the page, leaves the
// Before / After switch lit, and shows one plain tooltip under it.
// Any click or key press closes it, so the prototype can be used right away:
// - a click on the switch closes it AND switches version,
// - a click anywhere else only closes it (the page behind does not react).

const GAP = 10; // space between the switch and the tooltip
const EDGE = 16; // closest the tooltip gets to the window edge
const PAD = 4; // light around the switch

/**
 * @param {object} props
 * @param {React.RefObject<HTMLElement>} props.target The Before / After switch.
 * @param {() => void} props.onClose
 */
export function Intro({ target, onClose }) {
  const [pos, setPos] = useState(null);
  const tip = useRef(null);
  const id = useId();

  // Follow the switch while open (fonts loading, resizing, scrolling on small screens).
  useLayoutEffect(() => {
    let frame;
    let last = '';
    const measure = () => {
      const el = target.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const w = tip.current?.offsetWidth ?? 0;
        const key = [r.left, r.top, r.width, r.height, w, window.innerWidth].join();
        if (key !== last) {
          last = key;
          setPos({ left: r.left, top: r.top, width: r.width, height: r.height, tipWidth: w, vw: window.innerWidth });
        }
      }
      frame = requestAnimationFrame(measure);
    };
    measure();
    return () => cancelAnimationFrame(frame);
  }, [target]);

  // Any click or key press closes it. Capture phase, so a click on the switch still switches.
  useEffect(() => {
    const close = () => onClose();
    document.addEventListener('click', close, true);
    document.addEventListener('keydown', close, true);
    return () => {
      document.removeEventListener('click', close, true);
      document.removeEventListener('keydown', close, true);
    };
  }, [onClose]);

  // Screen readers read the tooltip with the switch.
  useEffect(() => {
    const el = target.current;
    el?.setAttribute('aria-describedby', id);
    return () => el?.removeAttribute('aria-describedby');
  }, [target, id]);

  if (!pos) return null;

  const hole = { left: pos.left - PAD, top: pos.top - PAD, width: pos.width + PAD * 2, height: pos.height + PAD * 2 };
  const right = hole.left + hole.width;
  const bottom = hole.top + hole.height;
  const center = pos.left + pos.width / 2;
  const left = Math.min(Math.max(center - pos.tipWidth / 2, EDGE), pos.vw - EDGE - pos.tipWidth);
  const arrow = Math.min(Math.max(center - left, 14), pos.tipWidth - 14);

  return (
    <div className="rio-scope rio-intro">
      {/* Blocks clicks on the dimmed page, with a hole over the switch so it still works. */}
      <div
        className="rio-intro__catcher"
        aria-hidden="true"
        style={{
          clipPath: `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${hole.left}px ${hole.top}px, ${right}px ${hole.top}px, ${right}px ${bottom}px, ${hole.left}px ${bottom}px, ${hole.left}px ${hole.top}px)`,
        }}
      />
      <div className="rio-intro__spotlight" aria-hidden="true" style={hole} />
      <div
        ref={tip}
        id={id}
        role="tooltip"
        className="rio-intro__tip"
        style={{ left, top: bottom + GAP, '--rio-intro-arrow': `${arrow}px`, visibility: pos.tipWidth ? 'visible' : 'hidden' }}
      >
        Use this toggle to compare the Before and After flows.
      </div>
    </div>
  );
}
