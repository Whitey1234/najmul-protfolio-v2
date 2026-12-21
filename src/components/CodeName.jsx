import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = '{}<>/=#*+_-[]01$;:';
const random = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

// Shows `text` as a code tag. Every few seconds (and on hover) each letter
// cycles through code symbols before settling, left to right.
export default function CodeName({ text, interval = 7000 }) {
  const [shown, setShown] = useState(text);
  const timer = useRef(null);
  const running = useRef(false);

  const scramble = useCallback(() => {
    if (running.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    running.current = true;
    let frame = 0;
    const settleAt = [...text].map((_, i) => 6 + i * 3); // frame where each letter locks in
    const step = () => {
      frame += 1;
      const next = [...text].map((ch, i) => (frame >= settleAt[i] ? ch : random())).join('');
      setShown(next);
      if (frame < settleAt[settleAt.length - 1]) {
        timer.current = setTimeout(step, 45);
      } else {
        running.current = false;
      }
    };
    step();
  }, [text]);

  useEffect(() => {
    const first = setTimeout(scramble, 400);
    const loop = setInterval(scramble, interval);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
      clearTimeout(timer.current);
      running.current = false;
    };
  }, [scramble, interval]);

  return (
    <span className="code-tag" aria-hidden="true" onMouseEnter={scramble}>
      <span className="code-tag__punct">&lt;</span>
      <span className="code-tag__name">
        {[...shown].map((ch, i) => (
          <span key={i} className={ch === text[i] ? '' : 'code-tag__glyph'}>
            {ch}
          </span>
        ))}
      </span>
      <span className="code-tag__punct"> /&gt;</span>
      <span className="code-tag__caret" />
    </span>
  );
}
