import React from "react";
import Icon, { Stars } from "./Icon";
import { business, trust, services, promises, steps, reviews } from "../data/site";

export function Hero() {
  return (
    <section className="hero" id="top">
      <img className="hero__bg" src="/images/hero.webp" alt="" width="2000" height="1405" fetchpriority="high" />
      <div className="wrap hero__in">
        <div className="hero__copy">
          <p className="tag">
            <span className="tag__dot" /> {business.category} · {business.city}
          </p>
          <h1>
            We're here to <em>nail</em> your next project!
          </h1>
          <p className="hero__lead">
            <b>{business.name}</b> builds and repairs roofs across the Olympic Peninsula, plus remodels, additions, concrete,
            siding, decks and more. Local, honest and on the job every day.
          </p>
          <div className="hero__ctas">
            <a className="btn btn--red btn--lg" href={business.phoneHref}>
              <Icon name="phone" size={20} /> Call {business.phone}
            </a>
            <a className="btn btn--ghost btn--lg" href="/#work">
              See our work <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
        <div className="hero__card">
          <div className="hero__score">5.0</div>
          <div>
            <Stars size={18} />
            <p>
              {business.reviewCount} Google reviews
              <br />
              100% recommended on Facebook
            </p>
          </div>
        </div>
      </div>
      <div className="trust">
        <div className="wrap trust__in">
          {trust.map((t) => (
            <div key={t.small} className="trust__item">
              <b>{t.big}</b>
              <span>{t.small}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">What we do</p>
          <h2>Roofing first. Everything else, too.</h2>
          <p>Roofs and roof repairs are our main focus, and our crew handles the rest of the house from the dirt up.</p>
        </div>
        <div className="cards">
          {services.map((s) => (
            <article key={s.title} className={`card${s.featured ? " card--featured" : ""}`}>
              <div className="card__img">
                <img src={s.img} alt={s.title} loading="lazy" width="1000" height="667" />
                {s.featured && <span className="card__badge">Main focus</span>}
              </div>
              <div className="card__body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about__in">
        <div className="about__media">
          <img src="/images/about.webp" alt="Roofer working on a shingle roof" loading="lazy" width="1600" height="1066" />
          <div className="about__stamp">
            <b>Sequim</b>
            <span>Locally owned</span>
          </div>
        </div>
        <div className="about__copy">
          <p className="eyebrow">About us</p>
          <h2>A local crew that shows up and stands behind its work.</h2>
          <p>
            {business.name} is a general contractor based in Sequim, Washington, led by Jim and a hard-working crew. We started on
            roofs and still treat every roof like it's over our own heads, then grew into remodels, additions, siding, decks,
            concrete and more.
          </p>
          <p>Neighbors call us because we answer the phone, keep them in the loop and leave the place cleaner than we found it.</p>
          <ul className="checks">
            {promises.map((p) => (
              <li key={p}>
                <Icon name="check" size={20} /> {p}
              </li>
            ))}
          </ul>
          <a className="btn btn--dark" href={business.phoneHref}>
            <Icon name="phone" size={18} /> Talk to Jim · {business.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section process">
      <div className="wrap">
        <div className="head head--light">
          <p className="eyebrow">How it works</p>
          <h2>Simple from first call to final nail.</h2>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="steps__n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">Reviews</p>
          <h2>5.0 stars from our neighbors.</h2>
          <p>
            Rated 5.0 on Google from {business.reviewCount} reviews and 100% recommended on Facebook.
          </p>
        </div>
        <div className="quotes">
          {reviews.map((r) => (
            <figure key={r.author} className="quote">
              <div className="quote__top">
                <Stars />
                <span className="quote__src">{r.source}</span>
              </div>
              <blockquote>"{r.text}"</blockquote>
              <figcaption>
                <span className="quote__avatar">{r.author[0]}</span> {r.author}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="center">
          <a className="btn btn--outline" href={business.mapsLink} target="_blank" rel="noreferrer">
            Read all reviews on Google <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap contact__in">
        <div className="contact__copy">
          <p className="eyebrow">Get started</p>
          <h2>Got a roof or project in mind? Let's nail it.</h2>
          <p>Call or text and talk straight to the crew. Storm damage or a leak? Tell us, and we'll get out fast.</p>
          <a className="contact__phone" href={business.phoneHref}>
            <Icon name="phone" size={30} /> {business.phone}
          </a>
        </div>
        <div className="contact__card">
          <h3>{business.name}</h3>
          <p className="contact__cat">{business.category}</p>
          <ul>
            <li>
              <Icon name="pin" size={20} />
              <span>
                {business.address}
                <small>Serving {business.area}</small>
              </span>
            </li>
            <li>
              <Icon name="clock" size={20} />
              <span>{business.hours}</span>
            </li>
            <li>
              <Icon name="star" size={20} />
              <span>5.0 rating · {business.reviewCount} Google reviews</span>
            </li>
          </ul>
          <div className="contact__btns">
            <a className="btn btn--red" href={business.phoneHref}>
              <Icon name="phone" size={18} /> Call now
            </a>
            <a className="btn btn--outline" href={business.mapsLink} target="_blank" rel="noreferrer">
              <Icon name="pin" size={18} /> Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
