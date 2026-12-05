import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Button } from '../../components';
import './intro.css';

// Prototype-only coach mark, not part of respond.io. On first load it dims the page,
// leaves the Before / After switch lit, and explains it in one short tooltip.
// Any click closes it, so the prototype can be used right away:
// - a click on the switch closes it AND switches version,
// - a click anywhere else only closes it (the page behind does not react),
// - "Got it" and Esc close it too.

const GAP = 12; // space between the switch and the tooltip
const EDGE = 16; // closest the tooltip gets to the window edge
const PAD = 6; // light around the switch
const WIDTH = 320;

/**
 * @param {object} props
 * @param {React.RefObject<HTMLElement>} props.target The Before / After switch.
 * @param {() => void} props.onClose
 */
export function Intro({ target, onClose }) {
  const [rect, setRect] = useState(null);
  const gotIt = useRef(null);
  const titleId = useId();
  const bodyId = useId();

  // Follow the switch while open (fonts loading, resizing, scrolling on small screens).
  useLayoutEffect(() => {
    let frame;
    let last = '';
    const measure = () => {
      const el = target.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const key = [r.left, r.top, r.width, r.height, window.innerWidth].join();
        if (key !== last) {
          last = key;
          setRect({ left: r.left, top: r.top, width: r.width, height: r.height, vw: window.innerWidth });
        }
      }
      frame = requestAnimationFrame(measure);
    };
    measure();
    return () => cancelAnimationFrame(frame);
  }, [target]);

  // Any click closes it. Capture phase, so a click on the switch also does its normal job.
  useEffect(() => {
    const close = () => onClose();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('click', close, true);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', close, true);
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  // Keyboard users land on "Got it", so Enter or Esc closes it.
  const focused = useRef(false);
  useEffect(() => {
    if (rect && !focused.current) {
      focused.current = true;
      gotIt.current?.focus({ preventScroll: true });
    }
  }, [rect]);

  if (!rect) return null;

  const hole = {
    left: rect.left - PAD,
    top: rect.top - PAD,
    width: rect.width + PAD * 2,
    height: rect.height + PAD * 2,
  };
  const width = Math.min(WIDTH, rect.vw - EDGE * 2);
  const center = rect.left + rect.width / 2;
  const left = Math.min(Math.max(center - width / 2, EDGE), rect.vw - EDGE - width);
  const arrow = Math.min(Math.max(center - left, 20), width - 20);
  const right = hole.left + hole.width;
  const bottom = hole.top + hole.height;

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
        className="rio-intro__tip"
        role="dialog"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        style={{ left, top: bottom + GAP, width, '--rio-intro-arrow': `${arrow}px` }}
      >
        <p className="rio-intro__eyebrow">Prototype tip</p>
        <h2 id={titleId} className="rio-intro__title">Compare Before and After</h2>
        <div id={bodyId} className="rio-intro__body">
          <p>Use this toggle to switch between today&apos;s onboarding (<strong>Before</strong>) and the improved one (<strong>After</strong>).</p>
          <p>Both start on this page. The big changes begin when you click Connect Channel.</p>
        </div>
        <div className="rio-intro__footer">
          <span className="rio-intro__hint">Or click anywhere to start</span>
          <Button size="sm" ref={gotIt} onClick={onClose}>Got it</Button>
        </div>
      </div>
    </div>
  );
}
