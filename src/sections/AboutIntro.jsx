import { useState } from "react";
import { Link } from "react-router-dom";
import { values } from "../data/site";
import { images } from "../data/images";
import Reveal from "../components/Reveal";

const tabs = [
  { key: "about", label: "Who We Are" },
  { key: "mission", label: "Our Mission" },
  { key: "vision", label: "Our Vision" },
];

const highlights = [
  "Agricultural produce, import & export",
  "Haulage, storage & delivery",
  "Quality checks on every order",
  "General trading & supply",
];

function AboutIntro({ showButton = true }) {
  const [active, setActive] = useState("about");

  return (
    <section className="amz-section amz-about">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <Reveal className="amz-about__images">
              <img className="amz-about__img1" src={images.farmland} alt="Farmland with crop rows" />
              <img className="amz-about__img2" src={images.warehouse} alt="Bagged produce stacked on pallets in a warehouse" />
              <div className="amz-about__chip">
                <i className="fa-light fa-seedling" />
                <span>From Nigerian farms</span>
              </div>
            </Reveal>
          </div>
          <div className="col-lg-6">
            <Reveal delay={150}>
              <span className="amz-eyebrow">About Amzilek</span>
              <h2 className="amz-h2">A trusted link between Nigerian farms and the markets that need their produce.</h2>

              <div className="amz-tabs" role="tablist">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    role="tab"
                    aria-selected={active === t.key}
                    className={active === t.key ? "is-active" : ""}
                    onClick={() => setActive(t.key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <p className="amz-lead" key={active}>{values[active]}</p>

              <ul className="amz-checklist">
                {highlights.map((h) => <li key={h}><i className="fa-solid fa-check" /> {h}</li>)}
              </ul>

              {showButton && <Link className="btn-two mt-4" to="/about">More About Us</Link>}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutIntro;
