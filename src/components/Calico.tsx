import { useId, type ReactNode } from "react";
import { dishes } from "@/data/cuisines";
import CuisineFlag from "./CuisineFlag";

const silhouette = "M5 135Q4 100 23 73Q22 42 32 12Q36 1 48 7Q80 21 106 40Q178 19 251 39Q277 19 312 7Q324 2 328 15Q337 42 337 75Q356 100 355 135V412Q355 475 290 475H70Q5 475 5 412Z";

function Cat() {
  return (
    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4">
      <path fill="#ec9346" stroke="none" d="M5 128Q4 100 23 73Q22 42 32 12Q36 1 48 7Q80 21 106 40L136 33Q141 53 114 62Q76 70 65 100Q60 120 42 128Z" />
      <path fill="#4c4654" stroke="none" d="M225 34L251 39Q277 19 312 7Q324 2 328 15Q337 42 337 75Q355 100 355 128L311 127Q297 120 288 98Q277 73 252 65Q221 56 225 34Z" />
      <path fill="#ffb4a1" strokeWidth="3.5" d="M41 64Q42 44 47 26Q64 33 80 48Q57 52 41 64ZM280 47Q298 33 313 27Q319 45 319 65Q302 51 280 47Z" />
      <path fill="none" d="M94 44Q110 38 124 36M240 36L263 43" />
      <path fill="#f7a48b" stroke="none" d="M84 102a16 8 0 1 0 32 0a16 8 0 1 0-32 0M244 102a16 8 0 1 0 32 0a16 8 0 1 0-32 0" />
      <path fill="none" d="M72 92L41 85M68 103L35 107M288 92L319 85M292 103L325 107" />
      <g className="calico-eyes" stroke="none">
        {[122, 238].map(x => (
          <g key={x}>
            <ellipse cx={x} cy="81" rx="9" ry="12" fill="currentColor" />
            <circle cx={x - 2} cy="77" r="3" fill="white" />
          </g>
        ))}
      </g>
      <path className="calico-smile" d="M109 86Q122 65 135 86M225 86Q238 65 251 86" strokeWidth="7" fill="none" />
      <path d="M169 96C171 117 190 117 191 96L180 91Z" fill="#fb8078" />
      <path d="M163 92Q170 103 180 91Q190 103 197 92" fill="none" />
      <path d="M173 82Q180 79 187 82Q188 85 180 91Q172 85 173 82Z" fill="currentColor" />
    </g>
  );
}

export default function Calico({ id, children }: { id: number; children: ReactNode }) {
  const pattern = useId();
  const dish = dishes[id];
  return (
    <>
      <article className="food calico">
        <svg className="skin-paper" viewBox="0 0 360 480" aria-hidden="true">
          <path d={silhouette} fill="var(--fur)" />
          <Cat />
          <g stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
            <path fill="#99dcd2" d="M5 125Q180 121 355 125V310H5Z" />
            <path fill="var(--apron)" d="M5 280Q180 342 355 280V412Q355 475 290 475H70Q5 475 5 412Z" />
            <path fill="none" d={silhouette} strokeWidth="6" />
            {[0, 1].map(side => (
              <g key={side} transform={side ? "translate(360 0) scale(-1 1)" : undefined}>
                <path fill="var(--fur)" d="M29 139C25 101 82 94 88 130C93 163 31 166 29 139Z" />
                <path fill="none" strokeWidth="3.5" d="M48 153Q44 147 46 140M66 154Q62 148 65 141" />
                <path fill="none" stroke="#fff9e9" strokeWidth="6" d="M47 208L31 201M44 227L25 229M53 245L41 253" />
              </g>
            ))}
          </g>
        </svg>
        <div className="calico-art">{children}</div>
        <div className="calico-copy">
          <h2>{dish.name}</h2>
          <p>{dish.detail}</p>
        </div>
        <div className="calico-label">
          <span className="tag"><CuisineFlag tag={dish.tag} />{dish.tag}</span>
          <svg viewBox="0 0 54 26" aria-hidden="true" fill="currentColor">
            <path fillRule="evenodd" d="M2 13Q13-7 37 13Q13 33 2 13ZM11 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0ZM35 13L51 3L48 13L51 23Z" />
          </svg>
          <span>No. {String(id + 1).padStart(3, "0")}</span>
        </div>
      </article>
      <svg className="skin-back" viewBox="0 0 360 480" aria-hidden="true">
        <defs>
          <pattern id={pattern} width="72" height="84" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
            <rect width="72" height="84" fill="var(--apron)" />
            <g fill="#83d4c6">
              {[0, 1].map(row => (
                <g key={row} transform={`translate(${18 + 36 * row} ${21 + 42 * row})`}>
                  <path d="M-10 6Q0-10 10 6Q14 14 5 12Q0 10-5 12Q-14 14-10 6Z" />
                  <circle cx="-11" cy="-4" r="3.6" /><circle cy="-10" r="4" /><circle cx="11" cy="-4" r="3.6" />
                </g>
              ))}
            </g>
          </pattern>
        </defs>
        <path d={silhouette} fill={`url(#${pattern})`} stroke="currentColor" strokeWidth="6" />
      </svg>
    </>
  );
}
