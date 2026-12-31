"use client";

import Link from "next/link";
import { Star, useFavorites } from "@/components/Favorites";
import FoodGrid from "@/components/FoodGrid";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  return (
    <main className="mx-auto max-w-6xl px-6 py-12 text-center">
      <h1 className="mb-3 text-4xl">เมนูโปรด</h1>
      {favorites.size ? (
        <>
          <p className="mb-9 text-base" role="status">เก็บไว้ {favorites.size} เมนู</p>
          <FoodGrid ids={[...favorites].reverse()} />
        </>
      ) : (
        <div className="empty-favorites">
          <Star filled />
          <h2 className="text-2xl">ยังไม่มีเมนูโปรด</h2>
          <p>กดดาวที่เมนูที่ชอบ แล้วกลับมาดูได้ที่นี่</p>
          <Link href="/index">เลือกจากเมนูทั้งหมด</Link>
        </div>
      )}
    </main>
  );
}
