import { useId, type ReactNode } from "react";
import { dishes } from "@/data/cuisines";
import CuisineFlag from "./CuisineFlag";

// Both sides share the corner cuts and the two punches at the tear line.
const outline = "M24 3H336A21 21 0 0 0 357 24V379a21 21 0 0 0 0 42V456a21 21 0 0 0-21 21H24a21 21 0 0 0-21-21V421a21 21 0 0 0 0-42V24A21 21 0 0 0 24 3Z";

export default function DinerTicket({ id, children }: { id: number; children: ReactNode }) {
  const checks = useId();
  const dish = dishes[id];
  return (
    <>
      <article className="food ticket">
        <svg className="skin-paper" viewBox="0 0 360 480" aria-hidden="true">
          <path d={outline} fill="currentColor" stroke="currentColor" strokeWidth="5" />
          <path d="M30 10H330Q334 26 350 30V373Q331 376 329 397H31Q29 376 10 373V30Q26 26 30 10Z"
            fill="var(--stock)" />
          <path d="M35 17H325Q330 31 343 35V369Q326 375 324 390H36Q34 375 17 369V35Q30 31 35 17Z"
            fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M28 405H332" stroke="var(--stock)" strokeWidth="3" strokeDasharray="8 6" />
        </svg>
        <div className="ticket-brand" aria-hidden="true">What to Eat?</div>
        <div className="ticket-art">{children}</div>
        <div className="ticket-copy">
          <h2>{dish.name}</h2>
          <p>{dish.detail}</p>
        </div>
        <div className="ticket-stub">
          <span className="tag"><CuisineFlag tag={dish.tag} />{dish.tag}</span>
          <span className="ticket-bars" aria-hidden="true" />
          <span className="ticket-number"><small>No.</small> {String(id + 1).padStart(3, "0")}</span>
        </div>
      </article>
      <svg className="skin-back" viewBox="0 0 360 480" aria-hidden="true">
        <defs>
          <pattern id={checks} width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="var(--stock)" />
            <path fill="currentColor" d="M0 0h20v20H0zM20 20h20v20H20z" />
          </pattern>
        </defs>
        <path d={outline} fill={`url(#${checks})`} stroke="currentColor" strokeWidth="5" />
      </svg>
    </>
  );
}
