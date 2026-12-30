import type { CSSProperties } from "react";
import type { Side } from "@/lib/battle";
import CoinArt from "./CoinArt";
import "./coin.css";

export const flipDuration = 1200;

export function BattleCoin({ side, spinning }: { side: Side; spinning: boolean }) {
  return (
    <div className="coin-stage" aria-hidden="true" data-spinning={spinning}
      style={{ "--flip-time": `${flipDuration}ms`, "--landing": side === 0 ? "0deg" : "180deg" } as CSSProperties}>
      <div className="coin-flight">
        <div className="coin-spin">
          <CoinArt className="coin-face" />
          <CoinArt className="coin-face coin-tails" tails />
          {/* Tangent strips form the milled rim when the coin turns edge-on. */}
          {Array.from({ length: 32 }, (_, i) => (
            <i key={i} style={{ transform: `rotateZ(${i * 360 / 32}deg) translateY(-495%) rotateX(90deg)` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TossButton({ busy, spinning, result, toss }: {
  busy: boolean;
  spinning: boolean;
  result: string;
  toss: () => void;
}) {
  return (
    <div className="battle-toss">
      <div className="coin-controls" data-hidden={!!result}>
        <span aria-hidden="true">← หัว</span>
        <button type="button" onClick={toss} disabled={busy} aria-describedby="coin-help">
          <CoinArt />
          {spinning ? "กำลังทอย…" : "ทอยเหรียญ"}
        </button>
        <span aria-hidden="true">ก้อย →</span>
      </div>
      <span className="sr-only" id="coin-help">ออกหัวเลือกเมนูซ้าย ออกก้อยเลือกเมนูขวา</span>
      <p className="coin-result" role="status" aria-atomic="true">{result}</p>
    </div>
  );
}
