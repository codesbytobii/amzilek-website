import { useState } from "react";
import { faqs } from "../data/site";

function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="amz-section amz-faq">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <span className="amz-eyebrow">FAQs</span>
            <h2 className="amz-h2">Questions we often get</h2>
            <p className="amz-lead">Can’t find your answer? Call or email us and we’ll respond quickly.</p>
          </div>
          <div className="col-lg-8">
            <div className="amz-accordion">
              {faqs.map((f, i) => (
                <div className={`amz-accordion__item ${open === i ? "is-open" : ""}`} key={f.q}>
                  <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                    {f.q}
                    <i className="fa-regular fa-plus" />
                  </button>
                  <div className="amz-accordion__body"><p>{f.a}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Faq;
