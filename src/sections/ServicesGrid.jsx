import { Link } from "react-router-dom";
import { services } from "../data/site";
import Reveal from "../components/Reveal";

function ServicesGrid() {
  return (
    <section className="amz-section amz-services">
      <div className="container">
        <div className="amz-head amz-head--split">
          <div>
            <span className="amz-eyebrow amz-eyebrow--light">What We Do</span>
            <h2 className="amz-h2 text-white">Produce, logistics and trade, handled by one team.</h2>
          </div>
          <Link className="btn-one" to="/services">All Services</Link>
        </div>
        <div className="row g-4">
          {services.map((s, i) => (
            <div className="col-md-6 col-xl-3" key={s.slug}>
              <Reveal className="amz-service-card" delay={i * 100}>
                <span className="amz-service-card__num">0{i + 1}</span>
                <span className="amz-service-card__icon"><i className={s.icon} /></span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <Link to={`/services#${s.slug}`} className="amz-service-card__link">
                  Learn more <i className="fa-regular fa-arrow-right" />
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesGrid;
