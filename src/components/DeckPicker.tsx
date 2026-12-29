"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { cuisines, dishes } from "@/data/cuisines";
import Deck from "./Deck";

const selectionKey = "selected-cuisines";

function DeckSlider({ selected, toggle }: {
  selected: string[];
  toggle: (tag: string) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [atStart, setStart] = useState(true);
  const [atEnd, setEnd] = useState(false);

  useEffect(() => {
    const node = track.current!;
    function update() {
      setStart(node.scrollLeft < 1);
      setEnd(node.scrollLeft + node.clientWidth >= node.scrollWidth - 1);
    }
    const observer = new ResizeObserver(update);
    observer.observe(node);
    node.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      node.removeEventListener("scroll", update);
    };
  }, []);

  function slide(direction: number) {
    const node = track.current!;
    const step = node.children[1].getBoundingClientRect().left - node.children[0].getBoundingClientRect().left;
    node.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section className="deck-slider" aria-label="เลือกสำรับอาหาร">
      <button className="slide-arrow" disabled={atStart} aria-label="เลื่อนไปทางซ้าย" onClick={() => slide(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden><path d="M16 4 7 12l9 8" /></svg>
      </button>
      <div className="deck-track" ref={track}
        onPointerDown={e => {
          if (e.pointerType === "mouse" && e.button === 0) {
            drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
          }
        }}
        onPointerMove={e => {
          if (!drag.current || !(e.buttons & 1)) return;
          const dx = drag.current.x - e.clientX;
          if (Math.abs(dx) < 5 && !e.currentTarget.hasPointerCapture(e.pointerId)) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.scrollLeft = drag.current.left + dx;
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
      >
        {cuisines.map(({ name, tag, cards }) => (
          <button key={tag} className="deck-option" disabled={!cards.length}
            aria-pressed={selected.includes(tag)}
            aria-label={cards.length ? `สำรับ${name} ${cards.length} เมนู` : `สำรับ${name} ยังไม่เปิดให้ใช้`}
            onClick={() => toggle(tag)}>
            <svg viewBox="0 0 24 24" aria-hidden>
              {!cards.length ? (
                <path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5zM12 15v2" />
              ) : selected.includes(tag) ? (
                <path d="m4 12 5 6L20 6" />
              ) : <path d="M4 12h16M12 4v16" />}
            </svg>
            {name}
            {!!cards.length && <span>{cards.length}</span>}
          </button>
        ))}
      </div>
      <button className="slide-arrow" disabled={atEnd} aria-label="เลื่อนไปทางขวา" onClick={() => slide(1)}>
        <svg viewBox="0 0 24 24" aria-hidden><path d="m8 4 9 8-9 8" /></svg>
      </button>
    </section>
  );
}

export default function DeckPicker() {
  const [selected, setSelected] = useState(["Thai"]);

  useLayoutEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(selectionKey) ?? "null");
      if (!Array.isArray(saved)) return;
      const available = cuisines
        .filter(({ tag, cards }) => cards.length && saved.includes(tag))
        .map(({ tag }) => tag);
      if (available.length) setSelected(available);
    } catch {
      // Keep the default if storage is unavailable or the saved value is malformed.
    }
  }, []);

  const ids = useMemo(() => dishes.flatMap((dish, id) =>
    selected.includes(dish.tag) ? [id] : []
  ), [selected]);

  function toggle(tag: string) {
    const next = selected.includes(tag)
      ? selected.filter(item => item !== tag)
      : [...selected, tag];
    if (!next.length) return;

    setSelected(next);
    try {
      localStorage.setItem(selectionKey, JSON.stringify(next));
    } catch {
      // Selection still works in memory when the browser blocks storage.
    }
  }

  return (
    <>
      <DeckSlider selected={selected} toggle={toggle} />
      <Deck key={selected.join("-")} ids={ids} />
    </>
  );
}
