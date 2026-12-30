"use client";

import { useEffect, useRef, useState } from "react";
import { readSetting, saveSetting } from "@/lib/storage";

export default function BackgroundMusic() {
  const player = useRef<HTMLAudioElement>(null);
  const clickSound = useRef<HTMLAudioElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const sound = clickSound.current!;
    sound.volume = 0.35;

    function playClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest("button:enabled, a[href]");
      if (!control || control === button.current || readSetting("music-off") === "true") return;
      sound.currentTime = 0;
      void sound.play().catch(() => {});
    }

    document.addEventListener("click", playClick, true);
    return () => document.removeEventListener("click", playClick, true);
  }, []);

  useEffect(() => {
    const audio = player.current!;
    audio.volume = 0.25;
    if (readSetting("music-off") === "true") return;

    function start(event: MouseEvent) {
      window.removeEventListener("click", start, true);
      if (button.current?.contains(event.target as Node)) return;
      void audio.play().catch(() => setFailed(true));
    }

    window.addEventListener("click", start, true);
    return () => window.removeEventListener("click", start, true);
  }, []);

  function toggle() {
    const audio = player.current!;
    if (audio.paused) {
      void audio.play().catch(() => setFailed(true));
      saveSetting("music-off", null);
    } else {
      audio.pause();
      clickSound.current?.pause();
      saveSetting("music-off", "true");
    }
  }

  const label = playing ? "ปิดเสียง" : failed ? "ลองเปิดเสียงอีกครั้ง" : "เปิดเสียง";
  return (
    <>
      <audio ref={player} src="/BG_Music.mp3" loop preload="none"
        onPlay={() => { setPlaying(true); setFailed(false); }}
        onPause={() => setPlaying(false)}
        onError={() => { setFailed(true); setPlaying(false); }}
      />
      <audio ref={clickSound} src="/Clicking_Sound.mp3" preload="auto" />
      <button ref={button} className="ink-toggle" onClick={toggle} title={label} aria-label={label}>
        <svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor"
          strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M2 9h4l6-5v16l-6-5H2z" />
          <path d={playing ? "M16 9q3 3 0 6M19 6q6 6 0 12" : "M16 10l5 5m0-5-5 5"} />
        </svg>
      </button>
    </>
  );
}
