import Image from "next/image";
import Link from "next/link";
import { photo } from "@/data/images";
import { uah } from "@/data/prices";
import { IArrow } from "../Icons";

// З їхнього сайту: дитяча кімната, майданчик, альтанки з мангалом, квадроцикли.
const FREE = [
  ["Дитяча кімната", "PlayStation, настільний футбол і хокей, сухий басейн, мольберт"],
  ["Майданчик", "гойдалки, батут, велика гойдалка, настільний теніс"],
  ["Альтанки", "на передньому дворі, для пари й великої компанії; мангал — за доплату"],
  ["Санки, бадмінтон, теніс", "для гостей готелю"],
];

export default function Grounds() {
  return (
    <section className="sec gr" aria-labelledby="grounds-title">
      <div className="wrap gr__grid">
        <figure className="gr__big">
          <Image src={photo("zyma")} alt="Зимова тераса готелю" fill sizes="(min-width: 900px) 42vw, 92vw" placeholder="blur" />
        </figure>
        <div className="gr__text">
          <p className="kicker">Ще на території</p>
          <h2 className="h2" id="grounds-title">
            Дітям — своя кімната, дорослим — квадроцикли
          </h2>
          <ul className="gr__list">
            {FREE.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <span>{d}</span>
                <em>безкоштовно</em>
              </li>
            ))}
          </ul>
          <Link href="/uk/poslugy/kvadrotsykly" className="gr__quad">
            <span className="gr__qph">
              <Image src={photo("kvadro")} alt="Квадроцикл біля готелю" fill sizes="160px" placeholder="blur" />
            </span>
            <span>
              <b>Квадроцикли з інструктором</b>
              <span className="num">{uah(2800)} за годину</span>
            </span>
            <IArrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
