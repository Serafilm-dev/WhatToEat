import Image from "next/image";
import Calico from "./Calico";
import CuisineFlag from "./CuisineFlag";
import DinerTicket from "./DinerTicket";
import InkOutline from "./InkOutline";
import ThaiCookbook from "./ThaiCookbook";
import { dishes } from "@/data/cuisines";

export default function FoodCard({ id, skin }: { id: number; skin?: string }) {
  const dish = dishes[id];
  const image = (
    <Image
      className="dish"
      src={dish.src}
      alt=""
      width={600}
      height={600}
      sizes="(max-width: 420px) 75vw, 350px"
      draggable={false}
    />
  );

  if (skin === "Diner Ticket") return <DinerTicket id={id}>{image}</DinerTicket>;
  if (skin === "Calico") return <Calico id={id}>{image}</Calico>;
  if (skin === "ตำรากับข้าว") return <ThaiCookbook id={id}>{image}</ThaiCookbook>;

  return (
    <article className="food">
      <div className="picture">
        <span>No. {String(id + 1).padStart(2, "0")}</span>
        {image}
        <svg viewBox="0 0 360 270" className="absolute inset-0 w-full boil" aria-hidden="true">
          <path d={dish.tag === "Thai" ? "M58 82l-14-14m27 6-5-17M48 95l-18-7M304 207l13 12m-26-4 5 15" : "M304 207l13 12m-26-4 5 15"} stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M300 35q1 18 15 20-14 1-15 19-3-17-16-19 14-3 16-20ZM327 70l3 8 7 3-7 2-3 9-3-9-7-2 7-4ZM41 190q1 15 13 17-12 1-13 16-2-14-13-16 11-2 13-17Z" fill="#ffca37" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="copy">
        <span className="tag">
          <CuisineFlag tag={dish.tag} />
          {dish.tag}
        </span>
        <h2>{dish.name}</h2>
        <p>{dish.detail}</p>
      </div>
      <InkOutline />
    </article>
  );
}
