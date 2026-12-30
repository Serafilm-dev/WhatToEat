"use client";

import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";
import { dishes } from "@/data/cuisines";
import { readSetting, saveSetting } from "@/lib/storage";

const storageKey = "favorite-dishes";
// The same dish can move to another index when a cuisine is expanded.
const idBySource = new Map(dishes.map((dish, id) => [dish.src, id]));

function parseFavorites(raw: string | null): Set<number> {
  try {
    const saved: unknown = JSON.parse(raw ?? "[]");
    if (Array.isArray(saved)) return new Set(saved.flatMap(src => idBySource.get(src) ?? []));
  } catch {
    // Ignore corrupted data without overwriting storage on mount.
  }
  return new Set();
}

const FavoritesContext = createContext<{
  favorites: ReadonlySet<number>;
  toggleFavorite: (id: number) => void;
} | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState(() => new Set<number>());
  const [temporary, setTemporary] = useState(false);

  useLayoutEffect(() => {
    function sync(event?: StorageEvent) {
      if (event && event.key !== storageKey && event.key !== null) return;
      setFavorites(parseFavorites(readSetting(storageKey)));
      setTemporary(false);
    }
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function toggleFavorite(id: number) {
    const next = new Set(favorites);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setFavorites(next);
    const sources = [...next].map(index => dishes[index].src);
    setTemporary(!saveSetting(storageKey, JSON.stringify(sources)));
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {temporary && <p className="text-center text-sm" role="status">
        บันทึกลงเครื่องไม่ได้ เมนูโปรดที่เปลี่ยนจะอยู่จนกว่าจะโหลดหน้านี้ใหม่
      </p>}
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("FavoritesProvider is missing");
  return context;
}

export function Star({ filled = false }: { filled?: boolean }) {
  return (
    <svg className="favorite-star" viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
      <path d="M15 3Q16 1 17 3L21 11L30 12Q32 12 30 14L23 20L25 29Q25 31 23 30L16 25L7 30Q5 31 6 28L8 20L2 14Q0 12 3 12L11 11Z"
        fill={filled ? "#ffc94b" : "none"} stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

export function FavoriteButton({ id, disabled = false }: { id: number; disabled?: boolean }) {
  const { favorites, toggleFavorite } = useFavorites();
  const dish = dishes[id];
  const saved = favorites.has(id);
  const label = saved ? `นำ${dish.name}ออกจากเมนูโปรด` : `เพิ่ม${dish.name}ในเมนูโปรด`;
  return (
    <button type="button" className="favorite-toggle" aria-pressed={saved} disabled={disabled}
      aria-label={label} title={label} onClick={() => toggleFavorite(id)}>
      <Star filled={saved} />
    </button>
  );
}
