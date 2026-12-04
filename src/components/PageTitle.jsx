import { Link } from "react-router-dom";
import { brand } from "../data/images";

function PageTitle({ title, text }) {
  return (
    <section className="amz-pagetitle">
      <img className="amz-pagetitle__mark" src={brand.markLight} alt="" aria-hidden="true" />
      <div className="container">
        <ul className="amz-breadcrumb">
          <li><Link to="/">Home</Link></li>
          <li>{title}</li>
        </ul>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}

export default PageTitle;
