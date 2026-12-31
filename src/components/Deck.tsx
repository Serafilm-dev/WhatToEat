"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import FoodCard from "./FoodCard";
import { FavoriteButton } from "./Favorites";
import { dishes } from "@/data/cuisines";
import { shuffle } from "@/lib/shuffle";
import { useSkin } from "./Skin";

function Choice({ yes, choose }: { yes: boolean; choose: () => void }) {
  return (
    <button className={yes ? "choice yes" : "choice no"} onClick={choose}>
      <svg viewBox="0 0 80 72" className="mark boil" aria-hidden="true">
        <path fill="currentColor" fillRule="evenodd" d={yes
          ? "M39 67C31 57 2 42 5 21 8 1 30 3 39 19 49-1 76 2 75 23 75 42 50 56 39 67ZM14 26Q19 13 27 13 15 9 14 26"
          : "M12 11l7-6Q45 24 69 59l-6 6Q36 33 12 11Z"}/>
        {!yes && <path fill="currentColor" d="M8 56Q37 25 62 7l6 7Q42 34 15 65Z"/>}
      </svg>
      <span>{yes ? "เอาอันนี้!" : "ไม่เอา"}</span>
      <svg className="arrow boil" viewBox="0 0 110 44" aria-hidden="true">
        <path d="M6 10Q45 53 102 12M79 10l24 1-10 21" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

type Motion = "idle" | "drag" | "skip" | "accept" | "return" | "undo";

export default function Deck({ ids }: { ids: number[] }) {
  // Mixed decks only mount after a selection. Shuffle before showing the first card.
  const mixed = ids.some(id => dishes[id].tag !== dishes[ids[0]].tag);
  const [queue, setQueue] = useState(() => mixed ? shuffle(ids) : ids);
  const [picked, setPicked] = useState(false);
  const [motion, setMotion] = useState<Motion>("idle");
  const front = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const frame = useRef<number | null>(null);
  const drag = useRef<{ x: number; time: number; pointer: number } | null>(null);
  const [history, setHistory] = useState<{ id: number; picked: boolean }[]>([]);
  const previous = history.at(-1);
  const [skin] = useSkin();
  const empty = queue.length === 0;
  const finished = empty || (picked && queue.length === 1);
  const browsing = !empty && !picked;

  useEffect(() => {
    if (!mixed) setQueue([ids[0], ...shuffle(ids.slice(1))]);
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [ids, mixed]);

  useLayoutEffect(() => {
    if (motion !== "undo" || !front.current) return;
    const animation = front.current.animate([
      { transform: "translate(-110%, 8%) rotate(-18deg)" },
      { transform: "translate(0, 0) rotate(0deg)" },
    ], {
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 290,
      easing: "cubic-bezier(.2,.85,.3,1.12)",
    });
    animation.onfinish = () => setMotion("idle");
    return () => animation.cancel();
  }, [motion]);

  // Pointer events can arrive faster than the display refreshes.
  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointer !== event.pointerId) return;
    offset.current = event.clientX - drag.current.x;
    if (frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      const card = front.current;
      if (!card) return;
      const dx = offset.current;
      const progress = Math.min(1, Math.abs(dx) / 165);
      const tilt = Math.max(-18, Math.min(18, dx / 13));
      card.style.transform = `translate3d(${dx}px, ${-12 * progress}px, 0) rotate(${tilt}deg)`;
      stack.current?.style.setProperty("--pull", String(progress));
      card.style.setProperty("--swipe", String(dx / 82.5));
    });
  }

  function restart() {
    const order = shuffle(ids);
    if (order.length > 1 && order[0] === (queue[0] ?? previous?.id)) {
      [order[0], order[1]] = [order[1], order[0]];
    }
    setPicked(false);
    setHistory([]);
    setQueue(order);
  }

  function undo() {
    if (motion !== "idle") return;
    // Accept leaves the card on top. Undo that decision before restoring skips.
    if (picked) {
      setPicked(false);
    } else if (previous) {
      setHistory(history.slice(0, -1));
      setQueue([previous.id, ...queue]);
      setPicked(previous.picked);
      setMotion("undo");
    }
  }

  function release(action: "skip" | "accept" | "return") {
    const card = front.current;
    if (!card || (motion !== "idle" && motion !== "drag")) return;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    drag.current = null;
    setMotion(action);
    const from = getComputedStyle(card).transform;
    const width = card.offsetWidth;
    const distance = Math.max(innerWidth / 2 + width, Math.abs(offset.current) + width);
    // Keep the resting transform at the animation endpoint until React removes the card.
    const end = action === "skip"
      ? `translate(-${distance}px, 12%) rotate(-29deg)`
      : "translate(0, 0) rotate(0deg)";
    const frames: Keyframe[] = [{ transform: from }];
    if (action === "accept") {
      frames.push({
        transform: `translate(${Math.max(offset.current, width * 0.43)}px, -8%) rotate(13deg)`,
        offset: 0.35,
        easing: "cubic-bezier(.2,.85,.3,1.23)",
      });
    }
    frames.push({ transform: end });
    const animation = card.animate(frames, {
      duration: action === "skip" ? 370 : action === "accept" ? 580 : 310,
      easing: action === "skip" ? "cubic-bezier(.32,0,.6,1)" :
        action === "return" ? "cubic-bezier(.2,.9,.35,1.2)" : "linear",
      fill: "backwards",
    });
    offset.current = 0;
    card.style.transform = action === "skip" ? end : "";
    card.style.removeProperty("--swipe");
    stack.current?.style.removeProperty("--pull");
    animation.onfinish = () => {
      if (action === "skip") {
        setHistory([...history, { id: queue[0], picked }]);
        setQueue(queue.slice(1));
        setPicked(false);
      }
      if (action === "accept") setPicked(true);
      setMotion("idle");
    };
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!browsing || motion !== "idle" || !event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, time: event.timeStamp, pointer: event.pointerId };
    setMotion("drag");
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerId !== drag.current?.pointer) return;
    const dx = event.clientX - drag.current.x;
    const speed = Math.abs(dx) / Math.max(1, event.timeStamp - drag.current.time);
    const commit = Math.abs(dx) > event.currentTarget.offsetWidth * 0.24 ||
      (Math.abs(dx) > 32 && speed > 0.55);
    release(commit ? (dx > 0 ? "accept" : "skip") : "return");
  }

  return (
    <section className="tabletop" aria-label="กองการ์ดอาหาร" data-skin={skin} data-motion={motion}>
      {browsing && <Choice yes={false} choose={() => release("skip")} />}
      {empty ? (
        <div className="stack empty-deck" role="status">
          <h2 className="text-2xl">กองการ์ดหมดแล้ว</h2>
          <p>ดูครบทั้ง {ids.length} เมนูแล้ว</p>
        </div>
      ) : (
        <div className="stack" ref={stack}>
          <span className="sr-only" aria-live="polite">{dishes[queue[0]].name}</span>
          {queue.slice(0, 3).map((id, depth) => (
            <div key={id} className="card frame" data-depth={depth}
              data-grabbable={depth === 0 && browsing && motion === "idle" ? "" : undefined}
              aria-hidden={depth !== 0} ref={depth === 0 ? front : null}
              style={depth === 0 ? {
                cursor: picked ? "default" : undefined,
              } : undefined}
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
              onPointerUp={endDrag}
              onLostPointerCapture={event => {
                if (drag.current?.pointer === event.pointerId) release("return");
              }}
            >
              <FoodCard id={id} skin={skin} />
              {depth === 0 && picked && <strong className="picked">♥ มื้อนี้กินเมนูนี้!</strong>}
              {depth === 0 && browsing && motion !== "idle" && (
                <>
                  <span aria-hidden className="stamp keep">♥ เอาอันนี้!</span>
                  <span aria-hidden className="stamp pass">× ไม่เอา</span>
                </>
              )}
            </div>
          ))}
        </div>
      )}
      {browsing && <Choice yes choose={() => release("accept")} />}
      {picked && finished && (
        <p role="status" className="col-start-2 row-start-1 self-end translate-y-9 whitespace-nowrap text-base max-[740px]:col-span-3">
          กองการ์ดหมดแล้ว
        </p>
      )}
      <div className="deck-tools">
        <button type="button" className="undo" onClick={undo} disabled={motion !== "idle" || (!picked && !previous)}
          aria-label="ย้อนกลับ" title={picked ? "ยกเลิกการเลือก" : "ย้อนกลับ"}>
          <svg viewBox="0 0 28 28" width="25" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 4 3 11l7 6M4 11q20-4 20 7 0 5-6 6" />
          </svg>
        </button>
        <button className="shuffle" disabled={motion !== "idle"} onClick={finished ? restart : () => release("skip")}>
          <svg viewBox="0 0 24 24" width="23" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 6h3c6 0 7 12 13 12h4m-4-4 4 4-4 4M2 18h3q3 0 5-4m4-6q2-2 4-2h4m-4-4 4 4-4 4"/>
          </svg>
          {finished ? "สับไพ่ใหม่" : picked ? "เลือกใหม่" : "สับไพ่"}
        </button>
        {!empty && <FavoriteButton id={queue[0]} disabled={motion !== "idle"} />}
      </div>
    </section>
  );
}
