"use client";

import { memo, useEffect, useRef, useState } from "react";
import FoodCard from "@/components/FoodCard";
import { FavoriteButton } from "@/components/Favorites";
import { dishes } from "@/data/cuisines";

const initialCount = 8;
const allIds = dishes.map((_, id) => id);

const IndexCard = memo(function IndexCard({ id, active }: { id: number; active: boolean }) {
  const dish = dishes[id];
  return (
    <div data-index={id} className="card frame index-card">
      {active ? <FoodCard id={id} /> : (
        <div className="index-placeholder">
          <span className="sr-only">{dish.tag} {dish.name} {dish.detail}</span>
        </div>
      )}
      <FavoriteButton id={id} />
    </div>
  );
});

export default function FoodGrid({ ids = allIds }: { ids?: number[] }) {
  const grid = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(() => new Set(ids.slice(0, initialCount)));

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
  }, [ids]);

  return (
    <div ref={grid} className="grid justify-items-center gap-7 sm:grid-cols-2 lg:grid-cols-4">
      {ids.map(id => <IndexCard key={id} id={id} active={active.has(id)} />)}
    </div>
  );
}
