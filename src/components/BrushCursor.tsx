"use client";

import { useEffect, useRef } from "react";

// Keep the point at (4, 4) as the rest of the brush stroke changes.
const arrows = [
  "M4 4Q13 10 27 18L16 20L10 29Q8 16 4 4Z",
  "M4 4Q17 11 26 19L15 20L9 28Q6 13 4 4Z",
  "M4 4Q14 12 28 17L16 19L10 28Q9 18 4 4Z",
  "M4 4Q16 9 27 19L16 21L9 29Q7 15 4 4Z",
];

export default function BrushCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = ref.current!;
    const hide = () => { cursor.hidden = true; };
    function follow(event: PointerEvent) {
      if (event.pointerType !== "mouse") return hide();
      cursor.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
      if (cursor.hidden) cursor.hidden = false;
    }

    window.addEventListener("pointermove", follow);
    window.addEventListener("pointerdown", follow);
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div ref={ref} hidden className="brush-cursor" aria-hidden="true">
      <svg className="cursor-arrow" viewBox="0 0 32 32">
        <g className="ink-frames">
          {arrows.map(d => <path key={d} d={d} />)}
        </g>
        <path d="M9 11l3 9 2-3 5-1Z" fill="var(--red)" stroke="none" />
      </svg>
      <svg className="cursor-point" viewBox="0 0 32 32">
        <g className="boil">
          <path d="M12 28C10 23 3 19 4 16Q5 13 11 17L10 6C10 2 15 2 15 6L16 13Q18 10 21 14Q24 12 26 16C30 17 26 25 24 28Z"/>
          <path d="M12 27l12 1" stroke="var(--red)" />
        </g>
      </svg>
      <svg className="cursor-grab" viewBox="0 0 32 32">
        <g className="boil">
          <path d="M10 27C7 23 1 16 4 14Q6 12 9 16L7 8Q7 4 11 6L14 13 13 5Q15 1 18 5L19 13 20 7Q23 3 25 8L24 15Q27 9 29 13L27 22 23 28Z"/>
          <path d="M13 19q4-3 8 0" fill="none" stroke="var(--red)" />
        </g>
      </svg>
      <svg className="cursor-grip" viewBox="0 0 32 32">
        <g className="boil">
          <path d="M10 25Q4 20 5 15L8 13Q6 7 12 9Q15 5 18 9Q22 6 24 11Q29 9 27 18L23 26Z"/>
          <path d="M8 13Q19 12 15 17L11 18M18 9v4M24 11l-1 4" fill="none"/>
          <path d="M12 23l9 1" stroke="var(--red)" />
        </g>
      </svg>
    </div>
  );
}
