"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BackgroundMusic from "./BackgroundMusic";

const links = [
  ["/", "Home", "M2 11L12 2l10 9M5 9v12h5v-7h4v7h5V9"],
  ["/skin", "Skin", "M3 13Q1 3 12 2C24 2 25 16 17 15Q13 14 14 18C15 24 4 22 3 13ZM7 11h1m2-5 1 1m5 1 1 1"],
  ["/index", "Index", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"],
];

export default function Navbar() {
  const path = usePathname();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("ink-paused") === "true";
    setPaused(saved);
    document.documentElement.classList.toggle("ink-paused", saved);
  }, []);

  function toggleInk() {
    const next = !paused;
    setPaused(next);
    document.documentElement.classList.toggle("ink-paused", next);
    localStorage.setItem("ink-paused", String(next));
  }

  const label = paused ? "เปิดลายเส้นขยับ" : "พักลายเส้นขยับ";
  return (
    <header className="navbar">
      <Link href="/" className="brand" aria-label="What to Eat? v0.1">
        <svg className="boil" viewBox="0 0 52 48" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="2.7" fill="none" strokeLinecap="round">
            <path d="M4 21Q26 25 48 20Q44 40 26 40Q9 40 4 21Z" fill="var(--red)" />
            <path d="M18 40l-1 3q9 2 18 0l-1-4M15 16C8 11 21 9 16 5M25 15C18 9 32 7 26 2M35 16C29 11 41 9 37 5"/>
            <path d="M12 27q2 4 6 6" stroke="white"/>
          </g>
        </svg>
        <span>What to Eat<span className="text-[var(--red)]">?</span> <small className="text-[0.55em] tracking-normal opacity-70">v0.1</small></span>
      </Link>
      <nav className="flex items-center gap-3 sm:gap-6 lg:gap-10">
        {links.map(([href, label, icon]) => (
          <Link href={href} key={href} aria-current={path === href ? "page" : undefined}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="hidden size-5 sm:block">
              <path d={icon} fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
            {label}
          </Link>
        ))}
        <BackgroundMusic />
        <button className="ink-toggle" onClick={toggleInk} aria-label={label} title={label}>
          <svg viewBox="0 0 24 24" width="18" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M6 3L21 12 6 21Z" : "M5 4h5v16H5zM14 4h5v16h-5z"} />
          </svg>
        </button>
      </nav>
    </header>
  );
}
