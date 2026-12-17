import React, { useEffect, useState } from "react";
import Icon from "./Icon";
import { business, nav } from "../data/site";

/** The company's own Bigfoot logo, as a transparent dark or white cut-out. */
export const Logo = ({ light }) => (
  <a className="logo" href="/#top" aria-label={`${business.name} home`}>
    <img src={light ? "/images/logo-white.webp" : "/images/logo-dark.webp"} alt={business.name} width="520" height="281" />
  </a>
);

function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`header${solid || open ? " header--solid" : ""}`}>
      <div className="topbar">
        <div className="wrap topbar__in">
          <span>
            <Icon name="pin" size={15} /> {business.category} · {business.city}
          </span>
          <span className="topbar__rating">
            <Icon name="star" size={15} /> 5.0 on Google · {business.reviewCount} reviews
          </span>
        </div>
      </div>
      <div className="wrap header__in">
        <Logo />
        <nav className={`nav${open ? " nav--open" : ""}`} aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--red header__call" href={business.phoneHref}>
          <Icon name="phone" size={18} /> {business.phone}
        </a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <div className="footer__brand">
          <Logo light />
          <p>
            <b>{business.name}</b>
            <br />
            {business.category} · {business.city}
          </p>
          <p className="footer__slogan">{business.slogan}</p>
        </div>
        <div>
          <h4>Explore</h4>
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </div>
        <div>
          <h4>Get in touch</h4>
          <a href={business.phoneHref}>{business.phone}</a>
          <span>{business.address}</span>
          <a href={business.mapsLink} target="_blank" rel="noreferrer">
            Google reviews
          </a>
          <a href={business.facebook} target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>
      </div>
      <div className="wrap footer__base">
        © {new Date().getFullYear()} {business.name}. All rights reserved.
      </div>
    </footer>
  );
}

export default function Layout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <a className="mobilebar" href={business.phoneHref}>
        <Icon name="phone" size={20} /> Call Now · {business.phone}
      </a>
    </>
  );
}
