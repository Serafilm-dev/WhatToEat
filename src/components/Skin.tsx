"use client";

import { useEffect, useState } from "react";
import FoodCard from "./FoodCard";

const skins = ["Original", "Mint", "Berry"];

export function useSkin() {
  const [skin, setSkin] = useState(skins[0]);
  useEffect(() => {
    const saved = localStorage.getItem("skin");
    if (saved && skins.includes(saved)) setSkin(saved);
  }, []);
  return [skin, (value: string) => {
    setSkin(value);
    localStorage.setItem("skin", value);
  }] as const;
}

export default function Skin() {
  const [skin, choose] = useSkin();
  return (
    <main className="py-12 text-center">
      <h1 className="mb-10 text-4xl">Skin</h1>
      <div className="flex flex-wrap justify-center gap-8">
        {skins.map(name => (
          <button key={name} data-skin={name} aria-pressed={skin === name}
            className="w-64 text-xl hover:-translate-y-1" onClick={() => choose(name)}>
            <div className="card frame mb-5"><FoodCard id={0} /></div>
            {skin === name && "✓ "}{name}
          </button>
        ))}
      </div>
    </main>
  );
}
