import { services } from "../data/site";
import { images } from "../data/images";
import Reveal from "../components/Reveal";

function ServiceDetails() {
  return (
    <section className="amz-section amz-service-details">
      <div className="container">
        {services.map((s, i) => (
          <div id={s.slug} className="amz-service-row row g-5 align-items-center" key={s.slug}>
            <div className={`col-lg-6 ${i % 2 ? "order-lg-2" : ""}`}>
              <Reveal className="amz-service-row__img">
                <img src={images[s.image]} alt={s.title} />
              </Reveal>
            </div>
            <div className="col-lg-6">
              <Reveal delay={120}>
                <span className="amz-service-row__icon"><i className={s.icon} /></span>
                <h2 className="amz-h2">{s.title}</h2>
                <p className="amz-lead">{s.short}</p>
                <ul className="amz-checklist amz-checklist--single">
                  {s.points.map((p) => <li key={p}><i className="fa-solid fa-check" /> {p}</li>)}
                </ul>
              </Reveal>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServiceDetails;
