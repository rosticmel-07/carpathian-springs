import Image from "next/image";
import Link from "next/link";
import { KITCHEN } from "@/data/content";
import { photo } from "@/data/images";
import Carousel from "../Carousel";
import { IArrow } from "../Icons";

const DISHES = ["forel", "strava", "strava-5", "strava-6", "strava-3", "strava-7", "strava-4"].map((id) => ({ id, cap: id === "forel" ? "Форель" : "Страва з ресторану, подана на вишитому рушнику" }));

export default function Kitchen() {
  return (
    <section className="sec mist2 kt" aria-labelledby="kitchen-title">
      <div className="wrap kt__grid">
        <div className="kt__text">
          <p className="kicker">{KITCHEN.kicker}</p>
          <h2 className="h2" id="kitchen-title">
            {KITCHEN.title}
          </h2>
          <p className="lead">{KITCHEN.lead}</p>
          <dl className="kt__menu">
            <div>
              <dt>Банош</dt>
              <dd>на домашній сметані, з бринзою, білими грибами і шкварками</dd>
            </div>
            <div>
              <dt>Форель</dt>
              <dd>її обов&apos;язково варто скуштувати</dd>
            </div>
            <div>
              <dt>Наливки</dt>
              <dd>власного виробництва</dd>
            </div>
            <div>
              <dt>Пивна дошка</dt>
              <dd>для компанії</dd>
            </div>
          </dl>
          <Link href="/uk/poslugy/restoran" className="btn btn-ink">
            Забронювати столик <IArrow />
          </Link>
        </div>
        <div className="kt__car">
          <Carousel label="Страви ресторану" slide="78%" desk="62%" gap={14}>
            {DISHES.map((d) => (
              <figure key={d.id} className="kt__dish">
                <div className="kt__ph">
                  <Image src={photo(d.id)} alt={d.cap} fill sizes="(min-width: 900px) 34vw, 78vw" placeholder="blur" />
                </div>
              </figure>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
