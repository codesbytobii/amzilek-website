import { processSteps } from "../data/site";
import Reveal from "../components/Reveal";

function Process() {
  return (
    <section className="amz-section amz-process">
      <div className="container">
        <div className="amz-head text-center">
          <span className="amz-eyebrow">How It Works</span>
          <h2 className="amz-h2">From your request to delivery in four steps</h2>
        </div>
        <div className="row g-4">
          {processSteps.map((s, i) => (
            <div className="col-sm-6 col-lg-3" key={s.number}>
              <Reveal className="amz-step" delay={i * 100}>
                <span className="amz-step__num">{s.number}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;
