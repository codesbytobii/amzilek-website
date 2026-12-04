import { Link } from "react-router-dom";
import { company } from "../data/site";

function CtaBand() {
  return (
    <section className="amz-cta">
      <div className="container amz-cta__inner">
        <div>
          <h2>Looking for a reliable produce and logistics partner?</h2>
          <p>Tell us what you need. We’ll respond with availability, pricing and timelines.</p>
        </div>
        <div className="amz-cta__actions">
          <Link className="amz-btn-dark" to="/contact">Contact Us</Link>
          <a className="amz-btn-dark amz-btn-dark--ghost" href={company.phoneHref}>
            <i className="fa-solid fa-phone me-2" /> Call Now
          </a>
        </div>
      </div>
    </section>
  );
}

export default CtaBand;
