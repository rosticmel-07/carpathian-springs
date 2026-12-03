import { OWNER_DEMO } from "@/data/content";
import AdminCard from "../AdminCard";
import { ICheck } from "../Icons";

const STEPS = [
  ["Гість обирає дати", "і бачить лише вільне житло з ціною на свої ночі, з урахуванням сезону й акції"],
  ["Бронює за хвилину", "ім'я, телефон, побажання — без дзвінка на чотири номери"],
  ["Дати закриваються", "у Google Таблиці адміністратора і в календарі на сайті, двічі не продасте"],
];

export default function Owner() {
  return (
    <section className="sec dark ow" aria-labelledby="owner-title">
      <div className="wrap ow__grid">
        <div>
          <p className="kicker">
            {OWNER_DEMO.kicker} <span className="demo-tag">Демо</span>
          </p>
          <h2 className="h2" id="owner-title">
            {OWNER_DEMO.title}
          </h2>
          <p className="lead">{OWNER_DEMO.lead}</p>
          <ol className="ow__steps">
            {STEPS.map(([b, t], i) => (
              <li key={b}>
                <span className="num">{i + 1}</span>
                <p>
                  <b>{b}</b> {t}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div className="ow__phone">
          <AdminCard
            title="Нова заявка: Геокупол"
            lines={["19.12 → 21.12, 2 ночі, гостей: 2", "Сума: 9 920 ₴ (−20% до 25.12)", "Олена, +38 067 •••• •• 12", "Побажання: приїдемо о 16:00, чан на суботу"]}
            time="21:47"
          />
          <AdminCard title="Запис: Чан" lines={["20.12, 18:00, 2 години, 4 людини", "Олена, +38 067 •••• •• 12"]} time="21:48" />
          <div className="ow__sheet" aria-hidden="true">
            <div className="ow__row ow__row--h">
              <span>Номер</span>
              <span>Заїзд</span>
              <span>Виїзд</span>
              <span>Статус</span>
            </div>
            <div className="ow__row">
              <span>Геокупол</span>
              <span className="num">19.12</span>
              <span className="num">21.12</span>
              <span className="ow__new">
                <ICheck width={14} height={14} /> з сайту
              </span>
            </div>
            <div className="ow__row">
              <span>Котедж</span>
              <span className="num">27.12</span>
              <span className="num">03.01</span>
              <span>підтверджено</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
