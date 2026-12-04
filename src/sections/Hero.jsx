import { Link } from "react-router-dom";
import { company } from "../data/site";
import { brand, images } from "../data/images";

function Hero() {
  return (
    <section className="amz-hero">
      <img className="amz-hero__watermark" src={brand.markLight} alt="" aria-hidden="true" />
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="amz-hero__content">
              <span className="amz-eyebrow amz-eyebrow--light">Agro Trade · Logistics · Ibadan, Nigeria</span>
              <h1>
                Quality Nigerian produce, <span>moved with care</span> from farm to market.
              </h1>
              <p>
                {company.name} handles the import and export of agricultural produce,
                along with logistics that get your goods where they need to be, safely and on time.
              </p>
              <div className="amz-hero__actions">
                <Link className="btn-one" to="/contact">Contact Us</Link>
                <Link className="amz-btn-outline" to="/products">View Our Products</Link>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="amz-hero__visual">
              <div className="amz-hero__frame">
                <img src={images.port} alt="Container ship loaded at port, ready for export" />
              </div>
              <div className="amz-hero__badge amz-hero__badge--top">
                <i className="fa-light fa-file-certificate" />
                <div><strong>CAC Registered</strong><span>{company.rc}</span></div>
              </div>
              <div className="amz-hero__badge amz-hero__badge--bottom">
                <i className="fa-light fa-location-dot" />
                <div><strong>Based in Ibadan</strong><span>Molete, Oyo State</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="amz-hero__strip">
        <div className="container">
          <span>Import &amp; Export of Agricultural Produce</span>
          <i />
          <span>Logistics Services</span>
          <i />
          <span>And Many More</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
