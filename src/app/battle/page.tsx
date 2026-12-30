"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import FoodCard from "@/components/FoodCard";
import { FavoriteButton } from "@/components/Favorites";
import { useSkin } from "@/components/Skin";
import { dishes } from "@/data/cuisines";
import { buildBracket, type Round, type Side } from "@/lib/battle";
import BattleSetup, { Trophy } from "./BattleSetup";
import { BattleCoin, flipDuration, TossButton } from "./BattleCoin";
import { drawTournament, loadTournament, saveTournament, type Tournament } from "./tournament";
import "./battle.css";

function roundTitle(size: number) {
  if (size === 2) return "รอบชิงชนะเลิศ";
  if (size === 4) return "รอบรองชนะเลิศ";
  return `รอบ ${size} เมนู`;
}

function Results({ rounds, limit, disabled }: { rounds: Round[]; limit: number; disabled: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const first = rounds[0];
  return (
    <>
      <button className="battle-link" disabled={disabled} aria-haspopup="dialog" onClick={() => {
        setOpen(true);
        dialog.current?.showModal();
      }}>ดูสายการแข่งขัน</button>
      <dialog ref={dialog} className="battle-results" aria-label="สายการแข่งขัน" onClose={() => setOpen(false)}>
        <header>
          <h2>สายการแข่งขัน</h2>
          <button aria-label="ปิด" onClick={() => dialog.current?.close()}>×</button>
        </header>
        {first.size < limit && <p>สาย {limit} เมนู ข้ามรอบว่างมาเริ่มที่รอบ {first.size} เมนู</p>}
        {open && [...rounds].reverse().map(({ size, byes, matches }) => (
          <section key={size}>
            <h3>{roundTitle(size)}</h3>
            {byes.length > 0 && (
              <details>
                <summary>Bye · {byes.length} เมนูผ่านเข้ารอบ {size / 2} โดยอัตโนมัติ</summary>
                <ul>{byes.map(id => <li key={id}>{dishes[id].name}</li>)}</ul>
              </details>
            )}
            <ol>
              {matches.map(({ pair, winner }, i) => (
                <li key={i}>
                  <span>{i + 1}</span>
                  {pair.map(id => winner === id
                    ? <strong key={id}>✓ {dishes[id].name}</strong>
                    : <span key={id}>{dishes[id].name}</span>)}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </dialog>
    </>
  );
}

type Vote = { side: Side; phase: "manual" | "flipping" | "landed" };
const voteDuration = { manual: 230, flipping: flipDuration, landed: 1500 };

function Battle({ game, update, edit }: {
  game: Tournament;
  update: (next: Tournament) => void;
  edit: () => void;
}) {
  const [skin] = useSkin();
  const [vote, setVote] = useState<Vote | null>(null);
  const busy = vote !== null;
  const spinning = vote?.phase === "flipping";
  const picked = spinning ? undefined : vote?.side;
  const { draw, limit, choices } = game;
  const { rounds, current, champion } = buildBracket(draw, choices);
  const total = draw.length - 1;

  function toss() {
    if (busy) return;
    const side = Math.random() < .5 ? 0 : 1;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setVote({ side, phase: reduced ? "landed" : "flipping" });
  }

  useEffect(() => {
    if (!vote) return;
    const timer = window.setTimeout(() => {
      if (vote.phase === "flipping") {
        setVote({ ...vote, phase: "landed" });
      } else {
        update({ ...game, choices: [...choices, vote.side] });
        setVote(null);
      }
    }, voteDuration[vote.phase]);
    return () => window.clearTimeout(timer);
  }, [vote, game, choices, update]);

  return (
    <div className="battle-play" data-skin={skin}>
      {current ? (
        <>
          <div className="battle-score" aria-live="polite">
            <h1>{roundTitle(current.round.size)}</h1>
            <p>คู่ที่ {current.index + 1} จาก {current.round.matches.length}
              {current.round.byes.length > 0 && ` · Bye ${current.round.byes.length} เมนู`}
            </p>
            <progress aria-label="จำนวนคู่ที่แข่งแล้ว" max={total} value={choices.length} />
            <span className="sr-only">{current.pair.map(id => dishes[id].name).join(" หรือ ")}</span>
          </div>
          <div className="battle-duel">
            {([0, 1] as const).map(side => {
              const id = current.pair[side];
              return (
                <button key={side} className="battle-option" aria-label={`เลือก${dishes[id].name}`}
                  data-result={picked === undefined ? undefined : picked === side ? "win" : "lose"}
                  aria-disabled={busy} onClick={() => { if (!busy) setVote({ side, phase: "manual" }); }}>
                  <div key={id} className="card frame"><FoodCard id={id} skin={skin} /></div>
                  <span>{dishes[id].name}</span>
                </button>
              );
            })}
            {vote && vote.phase !== "manual"
              ? <BattleCoin side={vote.side} spinning={spinning} />
              : <span className="battle-vs" aria-hidden="true">VS</span>}
          </div>
          <TossButton busy={busy} spinning={spinning} toss={toss}
            result={vote?.phase === "landed"
              ? `ออก${vote.side === 0 ? "หัว" : "ก้อย"} · ${dishes[current.pair[vote.side]].name} ชนะ`
              : ""} />
        </>
      ) : (
        <div className="battle-champion">
          <h1 role="status"><Trophy />แชมป์มื้อนี้<span className="sr-only"> {dishes[champion].name}</span></h1>
          <div className="card frame"><FoodCard id={champion} skin={skin} /></div>
          <div className="battle-actions">
            <FavoriteButton id={champion} />
            <button className="battle-primary" onClick={() => update(drawTournament(game.tags, limit))}>แข่งอีกครั้ง</button>
          </div>
        </div>
      )}
      <footer>
        <button className="battle-link" disabled={!choices.length || busy}
          onClick={() => update({ ...game, choices: choices.slice(0, -1) })}>ย้อนกลับ</button>
        <Results rounds={rounds} limit={limit} disabled={busy} />
        <button className="battle-link" disabled={busy} onClick={edit}>เปลี่ยนสำรับ</button>
      </footer>
    </div>
  );
}

export default function BattlePage() {
  const [game, setGame] = useState<Tournament | null>(null);
  const [editing, setEditing] = useState(false);
  useLayoutEffect(() => setGame(loadTournament()), []);

  function update(next: Tournament) {
    setGame(next);
    setEditing(false);
    saveTournament(next);
  }

  return (
    <main className="battle">
      {!game || editing
        ? <BattleSetup game={game} start={update} resume={() => setEditing(false)} />
        : <Battle game={game} update={update} edit={() => setEditing(true)} />}
    </main>
  );
}
