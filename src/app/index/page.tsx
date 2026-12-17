"use client";

import { memo, useEffect, useRef, useState } from "react";
import FoodCard from "@/components/FoodCard";
import { dishes } from "@/data/cuisines";

const initialCount = 8;

const IndexCard = memo(function IndexCard({ id, active }: { id: number; active: boolean }) {
  const dish = dishes[id];
  return (
    <div data-index={id} className="card frame">
      {active ? <FoodCard id={id} /> : (
        <div className="index-placeholder">
          <span className="sr-only">{dish.tag} {dish.name} {dish.detail}</span>
        </div>
      )}
    </div>
  );
});

export default function FoodIndex() {
  const grid = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(() =>
    new Set(dishes.slice(0, initialCount).map((_, id) => id))
  );

  useEffect(() => {
    // Keep the full scroll height but mount image filters and animated paths only nearby.
    const observer = new IntersectionObserver(entries => {
      setActive(previous => {
        const next = new Set(previous);
        for (const entry of entries) {
          const id = Number((entry.target as HTMLElement).dataset.index);
          if (entry.isIntersecting) next.add(id);
          else next.delete(id);
        }
        return next;
      });
    }, { rootMargin: "500px 0px" });
    for (const card of grid.current!.children) observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 text-center">
      <h1 className="mb-10 text-4xl">Index</h1>
      <div ref={grid} className="grid justify-items-center gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {dishes.map((dish, id) => (
          <IndexCard key={dish.src} id={id} active={active.has(id)} />
        ))}
      </div>
    </main>
  );
}
