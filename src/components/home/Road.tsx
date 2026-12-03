import { CONTACT, FAQ } from "@/data/content";
import { IPhone, IPin } from "../Icons";

export default function Road() {
  return (
    <section className="sec rd" id="road" aria-labelledby="road-title">
      <div className="wrap rd__grid">
        <div>
          <p className="kicker">Питання перед приїздом</p>
          <h2 className="h2" id="road-title">
            Те, що зазвичай питають по телефону
          </h2>
          <div className="rd__faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="rd__side">
          <div className="rd__map">
            <iframe
              title="Карпатські джерела на мапі"
              src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&z=14&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="rd__addr">
            <IPin /> {CONTACT.address}
          </p>
          <div className="rd__tels">
            {CONTACT.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="btn btn-line num">
                <IPhone /> {p.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
