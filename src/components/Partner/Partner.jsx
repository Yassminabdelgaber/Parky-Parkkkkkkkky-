import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import { Users, Chart, Check } from "../Icons/Icons.jsx";
import "./Partner.css";

const QrIcon = (p) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <path d="M14 14h3v3h-3zM20 17v4M14 20h3" />
  </svg>
);

const PERK_ICONS = [Users, QrIcon, Chart];

export default function Partner() {
  const { t, isRTL } = useLang();
  const p = t.partner;
  const frameRef = useRef(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const k = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        el.style.setProperty("--py", `${(k * -32).toFixed(1)}px`);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="pt" id="partner-cta" dir={isRTL ? "rtl" : "ltr"}>
      <div className="container">
        <Reveal variant="zoom" className="pt__photo">
          <div ref={frameRef} className="pt__frame">
            <img src="/parking-cars-realistic.jpg" alt={p.photoAlt} loading="lazy" draggable="false" />
          </div>
          <div className="pt__shade" aria-hidden="true" />
          <div className="pt__copy">
            <h2>
              {p.title}
              <br />
              <span>{p.titleB}</span>
            </h2>
            <ul className="pt__perks">
              {p.perks.map((label, i) => {
                const Icon = PERK_ICONS[i];
                return (
                  <Reveal as="li" key={label} delay={220 + i * 100}>
                    <Icon width={17} height={17} />
                    <span>{label}</span>
                  </Reveal>
                );
              })}
            </ul>
            <div className="pt__actions">
              <Link to="/partner" className="btn btn--salmon btn--lg pt__action">
                {p.cta}
              </Link>
              <Link to="/guard-account-request" className="btn btn--glass btn--lg pt__action pt__action--guard">
                {p.guardCta}
              </Link>
            </div>
          </div>
          <span className="pt__chip">
            <Check width={15} height={15} aria-hidden="true" />
            <span>{p.photoChip}</span>
          </span>
        </Reveal>
      </div>
    </section>
  );
}
