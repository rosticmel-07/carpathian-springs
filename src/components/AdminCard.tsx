/** Як заявка виглядатиме в Telegram адміністратора. Показуємо власнику в демо. */
export default function AdminCard({ title, lines, time = "щойно" }: { title: string; lines: string[]; time?: string }) {
  return (
    <div className="tg" role="img" aria-label={`Повідомлення адміністратору: ${title}. ${lines.join(". ")}`}>
      <div className="tg__head">
        <span className="tg__ava" aria-hidden="true">КД</span>
        <span>
          <b>Бронювання · Карпатські джерела</b>
          <small>бот сайту</small>
        </span>
      </div>
      <div className="tg__msg">
        <p className="tg__title">{title}</p>
        {lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
        <span className="tg__time">{time}</span>
      </div>
    </div>
  );
}
