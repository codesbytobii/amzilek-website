import { Link } from "react-router-dom";
import { products } from "../data/site";
import Reveal from "../components/Reveal";

function ProductsGrid({ showHeading = true }) {
  return (
    <section className="amz-section amz-products">
      <div className="container">
        {showHeading && (
          <div className="amz-head text-center">
            <span className="amz-eyebrow">Our Products</span>
            <h2 className="amz-h2">Agricultural produce we supply</h2>
            <p className="amz-lead mx-auto">
              Cleaned, graded and bagged to your specification, for local buyers and export.
            </p>
          </div>
        )}
        <div className="row g-3 g-md-4">
          {products.map((p, i) => (
            <div className="col-6 col-lg-3" key={p.name}>
              <Reveal className="amz-product-card" delay={(i % 4) * 80}>
                <span className="amz-product-card__icon"><i className={p.icon} /></span>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
        <p className="amz-products__note">
          Need a product, grade or quantity that isn’t listed? <Link to="/contact">Send us a request</Link>, and we’ll source it.
        </p>
      </div>
    </section>
  );
}

export default ProductsGrid;
