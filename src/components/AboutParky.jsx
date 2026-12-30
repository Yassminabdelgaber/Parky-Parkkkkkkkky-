import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext.jsx";
import Reveal from "./Reveal/Reveal.jsx";
import "./AboutParky.css";

export default function AboutParky() {
  const { t, isRTL } = useLang();
  const copy = t.aboutParky;

  return (
    <section
      className={`about-parky ${isRTL ? "about-parky--rtl" : "about-parky--ltr"}`}
      id="why"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <img
        className="about-parky__background"
        src="/about-garage.webp"
        alt={copy.imageAlt}
        loading="lazy"
        decoding="async"
      />
      <div className="about-parky__overlay" aria-hidden="true" />
      <div className="about-parky__ambient about-parky__ambient--one" aria-hidden="true" />
      <div className="about-parky__ambient about-parky__ambient--two" aria-hidden="true" />

      <div className="container about-parky__inner">
        <Reveal className="about-parky__copy" variant={isRTL ? "left" : "right"}>
          <span className="about-parky__eyebrow">
            <i />
            {copy.eyebrow}
            <i />
          </span>
          <h2>
            {copy.title}
            <br />
            <em>{copy.accent}</em>
          </h2>
          <p>{copy.description}</p>
          <div className="about-parky__actions">
            <Link className="btn btn--salmon btn--lg" to="/partner">
              {copy.primary}
              <span aria-hidden="true">{isRTL ? "↖" : "↗"}</span>
            </Link>
            <Link className="btn btn--glass btn--lg" to="/#features">
              {copy.secondary}
            </Link>
          </div>
          <div className="about-parky__proof">
            <span className="about-parky__proof-dot" aria-hidden="true" />
            <span>{copy.proof}</span>
          </div>
        </Reveal>
      </div>

      <span className="about-parky__edge" aria-hidden="true" />
    </section>
  );
}
