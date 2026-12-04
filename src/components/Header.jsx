import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { company, navLinks } from "../data/site";
import { brand } from "../data/images";
import SocialLinks from "./SocialLinks";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes
  useEffect(() => setMenuOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header className={`amz-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="amz-topbar">
        <div className="container">
          <ul className="amz-topbar__info">
            <li><i className="fa-solid fa-location-dot" /> {company.address.line1} {company.address.line2}</li>
            <li><i className="fa-solid fa-envelope" /> <a href={company.emailHref}>{company.email}</a></li>
            <li><i className="fa-solid fa-phone" /> <a href={company.phoneHref}>{company.phone}</a></li>
          </ul>
          <div className="amz-topbar__right">
            <span className="amz-topbar__rc">{company.rc}</span>
            <SocialLinks className="amz-topbar__social" />
          </div>
        </div>
      </div>

      <div className="amz-mainbar">
        <div className="container amz-mainbar__inner">
          <Link to="/" className="amz-logo" aria-label={`${company.name} home`}>
            <img src={brand.logo} alt={company.name} />
          </Link>

          <div className="amz-mainbar__right">
            <nav className="amz-nav" aria-label="Main">
              <ul>
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink to={link.to} end={link.to === "/"}>{link.label}</NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              className="amz-burger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`amz-drawer ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="amz-drawer__backdrop" onClick={() => setMenuOpen(false)} />
        <div className="amz-drawer__panel">
          <div className="amz-drawer__head">
            <img src={brand.logoLight} alt={company.name} />
            <button aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <ul className="amz-drawer__nav">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === "/"}>{link.label}</NavLink>
              </li>
            ))}
          </ul>
          <ul className="amz-drawer__contact">
            <li><i className="fa-solid fa-phone" /><a href={company.phoneHref}>{company.phone}</a></li>
            <li><i className="fa-solid fa-envelope" /><a href={company.emailHref}>{company.email}</a></li>
            <li><i className="fa-solid fa-location-dot" /><span>{company.address.full}</span></li>
          </ul>
          <SocialLinks className="amz-drawer__social" />
        </div>
      </div>
    </header>
  );
}

export default Header;