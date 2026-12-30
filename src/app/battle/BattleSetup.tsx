import { useState } from "react";
import CuisineFlag from "@/components/CuisineFlag";
import { cuisines } from "@/data/cuisines";
import { battlePlan, bracketSizes, type BracketSize } from "@/lib/battle";
import { drawTournament, type Tournament } from "./tournament";

const availableTags = cuisines.filter(c => c.cards.length).map(c => c.tag);

export function Trophy() {
  return (
    <svg viewBox="0 0 100 90" className="battle-trophy boil" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M29 24Q3 10 15 34Q21 45 34 45M71 24Q97 10 85 34Q79 45 66 45" />
        <path d="M25 16Q50 19 75 16Q74 51 54 56L55 67Q69 68 68 75H32Q31 68 45 67L46 56Q26 51 25 16Z" fill="#ffc94b" />
        <path d="M34 24Q34 33 39 39" stroke="#fff6d4" />
        <path d="M24 11Q49 13 76 11L77 18Q50 21 23 18ZM29 75H71L73 82H27Z" fill="#ffda76"/>
        <path fill="#e3422e" strokeWidth="2.4" d="M50 46Q32 34 44 30Q48 29 50 34Q55 25 60 33Q62 38 50 46Z"/>
        <path d="M6 52l9-3m-2 15 8-7m73-5-9-3m2 15-8-7M9 11l6 3m76-3-6 3" />
      </g>
    </svg>
  );
}

export default function BattleSetup({ game, start, resume }: {
  game: Tournament | null;
  start: (game: Tournament) => void;
  resume: () => void;
}) {
  const [tags, setTags] = useState(game?.tags ?? ["Thai"]);
  const [limit, setLimit] = useState<BracketSize>(game?.limit ?? 32);
  const all = tags.length === availableTags.length;
  const count = cuisines.reduce((n, c) => n + (tags.includes(c.tag) ? c.cards.length : 0), 0);
  const plan = battlePlan(count, limit);

  return (
    <div className="battle-setup">
      <h1><Trophy />Food Battle</h1>
      <p>แตะการ์ดที่ชอบหรือทอยเหรียญ ตัดสินทีละคู่จนได้แชมป์</p>
      <section aria-label="เลือกสำรับ">
        <div className="battle-label">
          <h2>เลือกสำรับ <small>{count} เมนู</small></h2>
          <button onClick={() => setTags(all ? [] : availableTags)}>{all ? "ล้างทั้งหมด" : "เลือกทั้งหมด"}</button>
        </div>
        <div className="battle-cuisines">
          {cuisines.map(({ tag, name, cards }) => {
            const selected = tags.includes(tag);
            return (
              <button key={tag} disabled={!cards.length} aria-pressed={selected}
                onClick={() => setTags(selected ? tags.filter(t => t !== tag) : [...tags, tag])}>
                <span className="tag"><CuisineFlag tag={tag} /></span>
                {name}
                <small>{cards.length}</small>
              </button>
            );
          })}
        </div>
      </section>
      <section aria-label="ขนาดสาย">
        <h2>ขนาดสาย</h2>
        <div className="battle-sizes">
          {bracketSizes.map(size => (
            <button key={size} aria-pressed={limit === size} onClick={() => setLimit(size)}>
              {size} <small>เมนู</small>
            </button>
          ))}
        </div>
      </section>
      <div role="status" className="battle-plan">
        {count < 2 ? "เลือกอย่างน้อยหนึ่งสำรับเพื่อเริ่มแข่ง" : (
          <>
            <strong>{count > limit ? `สุ่ม ${limit} จาก ${count} เมนู` : `ลงแข่งทั้ง ${count} เมนู`} · แข่งทั้งหมด {plan.total} คู่</strong>
            <p>
              {plan.size < limit && `ข้ามรอบว่างไปเริ่มที่รอบ ${plan.size} เมนู · `}
              {plan.byes ? `รอบแรกแข่ง ${plan.count - plan.size / 2} คู่ อีก ${plan.byes} เมนูได้ Bye เข้ารอบ ${plan.size / 2} อัตโนมัติ` :
                `รอบแรกแข่ง ${plan.size / 2} คู่ ครบทุกเมนู`}
            </p>
          </>
        )}
      </div>
      <div className="battle-actions">
        {game && <button className="battle-link" onClick={resume}>กลับไป{game.choices.length === game.draw.length - 1 ? "ดูผล" : "แข่งต่อ"}</button>}
        <button className="battle-primary" disabled={count < 2} onClick={() => start(drawTournament(tags, limit))}>
          {game ? "เริ่มการแข่งใหม่" : "เริ่มแข่ง"}
          <svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 12Q9 11 22 12M14 4L22 12 14 20" />
          </svg>
        </button>
      </div>
    </div>
  );
}
