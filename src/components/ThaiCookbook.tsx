import type { ReactNode } from "react";
import { cuisines, dishes } from "@/data/cuisines";

const pageNumbers = new Intl.NumberFormat("th-TH", { numberingSystem: "thai" });

export default function ThaiCookbook({ id, children }: { id: number; children: ReactNode }) {
  const dish = dishes[id];
  const cuisine = cuisines.find(({ tag }) => tag === dish.tag);
  return (
    <>
      <article className="food cookbook" lang="th">
        <div className="book-title">ตำรากับข้าว</div>
        <div className="book-section">สำรับ{cuisine?.name}</div>
        <div className="book-plate">{children}</div>
        <div className="book-entry">
          <h2>{dish.name}</h2>
          <p>{dish.detail}</p>
        </div>
        <div className="book-page">หน้า {pageNumbers.format(id + 1)}</div>
      </article>
      <div className="skin-back cookbook-cover" aria-hidden="true" />
    </>
  );
}
