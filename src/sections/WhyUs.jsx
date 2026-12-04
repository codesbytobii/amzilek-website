import { whyUs } from "../data/site";
import { images } from "../data/images";
import Reveal from "../components/Reveal";

function WhyUs() {
  return (
    <section className="amz-section amz-why">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-5 order-lg-2">
            <Reveal className="amz-why__visual">
              <img src={images.haulage} alt="Amzilek delivery truck on the road" />
            </Reveal>
          </div>
          <div className="col-lg-7 order-lg-1">
            <span className="amz-eyebrow">Why Choose Us</span>
            <h2 className="amz-h2">Straightforward, careful and dependable.</h2>
            <div className="row g-4 mt-2">
              {whyUs.map((w, i) => (
                <div className="col-sm-6" key={w.title}>
                  <Reveal className="amz-feature" delay={i * 100}>
                    <span className="amz-feature__icon"><i className={w.icon} /></span>
                    <div>
                      <h3>{w.title}</h3>
                      <p>{w.text}</p>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyUs;
