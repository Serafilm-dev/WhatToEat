"use client";

import { useEffect, useState } from "react";
import FoodCard from "./FoodCard";
import { readSetting, saveSetting } from "@/lib/storage";

const skins = ["Original", "Diner Ticket", "Calico", "ตำรากับข้าว"];

export function useSkin() {
  const [skin, setSkin] = useState(skins[0]);
  useEffect(() => {
    const previous = readSetting("skin");
    const saved = previous === "Pocket Chef" ? "ตำรากับข้าว" : previous;
    if (saved && skins.includes(saved)) setSkin(saved);
  }, []);
  return [skin, (value: string) => {
    setSkin(value);
    saveSetting("skin", value);
  }] as const;
}

export default function Skin() {
  const [skin, choose] = useSkin();
  return (
    <main className="py-12 text-center">
      <h1 className="mb-10 text-4xl">Skin</h1>
      <div className="mx-auto grid max-w-2xl justify-items-center gap-8 px-5 sm:grid-cols-2 lg:max-w-6xl lg:grid-cols-4">
        {skins.map(name => (
          <button key={name} data-skin={name} aria-label={name} aria-pressed={skin === name}
            className="w-full max-w-64 text-xl hover:-translate-y-1" onClick={() => choose(name)}>
            <div className="card frame mb-5"><FoodCard id={0} skin={name} /></div>
            {skin === name && "✓ "}{name}
          </button>
        ))}
      </div>
    </main>
  );
}
