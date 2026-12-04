import { Link } from "react-router-dom";
import { company, navLinks, services } from "../data/site";
import { brand } from "../data/images";
import SocialLinks from "./SocialLinks";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="amz-footer">
      <img className="amz-footer__watermark" src={brand.markLight} alt="" aria-hidden="true" />
      <div className="container">
        <div className="row g-5 amz-footer__grid">
          <div className="col-lg-4 col-md-6">
            <img className="amz-footer__logo" src={brand.logoLight} alt={company.name} />
            <p className="amz-footer__about">
              Import and export of agricultural produce, logistics services and general trading,
              from Ibadan to buyers across Nigeria and beyond.
            </p>
            <SocialLinks />
          </div>

          <div className="col-lg-2 col-md-6">
            <h4 className="amz-footer__title">Company</h4>
            <ul className="amz-footer__links">
              {navLinks.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h4 className="amz-footer__title">What We Do</h4>
            <ul className="amz-footer__links">
              {services.map((s) => (
                <li key={s.slug}><Link to={`/services#${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h4 className="amz-footer__title">Get In Touch</h4>
            <ul className="amz-footer__contact">
              <li><i className="fa-solid fa-location-dot" /><span>{company.address.line1}<br />{company.address.line2}</span></li>
              <li><i className="fa-solid fa-phone" /><a href={company.phoneHref}>{company.phone}</a></li>
              <li><i className="fa-solid fa-envelope" /><a href={company.emailHref}>{company.email}</a></li>
              <li><i className="fa-solid fa-clock" /><span>{company.hours}</span></li>
            </ul>
          </div>
        </div>

        <div className="amz-footer__bottom">
          <p>© {year} {company.name}. All rights reserved.</p>
          <p>{company.rc}</p>
        </div>
      </div>
      {/* Echoes the green/gold band at the foot of the company letterhead */}
      <div className="amz-footer__band" aria-hidden="true"><span /></div>
    </footer>
  );
}

export default Footer;
