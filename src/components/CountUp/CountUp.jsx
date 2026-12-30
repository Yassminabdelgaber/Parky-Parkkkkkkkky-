import { useEffect, useRef, useState } from "react";
import useReveal from "../../hooks/useReveal.js";

export default function CountUp({ to, suffix = "", duration = 900 }) {
  const [ref, visible] = useReveal({ threshold: 0.25 });
  const [value, setValue] = useState(0);
  const currentRef = useRef(0);

  useEffect(() => {
    if (!visible) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      currentRef.current = to;
      setValue(to);
      return undefined;
    }

    let raf = 0;
    const from = currentRef.current;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = Math.round(from + (to - from) * eased);
      currentRef.current = next;
      setValue(next);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, to, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
