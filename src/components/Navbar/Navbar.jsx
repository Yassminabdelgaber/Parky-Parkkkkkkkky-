import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import { Globe } from "../Icons/Icons.jsx";
import "./Navbar.css";

const TARGETS = ["home", "why", "features", "how", "contact"];
const SPY_IDS = ["why", "features", "how", "contact"];
const MOBILE_BREAKPOINT = 1024;

const hashFor = (id) => ({ pathname: "/", hash: id === "home" ? "" : `#${id}` });

export default function Navbar() {
  const { t, lang, toggle } = useLang();
  const { pathname, hash, key } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      if (pathname !== "/") {
        setActive(null);
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      let current = "home";
      for (const id of SPY_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 130) current = id;
      }
      setActive(atBottom ? "contact" : current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, lang]);

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash, key]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const isClear = pathname === "/" && !scrolled && !open;

  return (
    <header
      className={`navbar ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""} ${
        isClear ? "is-clear" : ""
      }`}
    >
      <div className="container navbar__inner">
        <Link className="logo" to="/" aria-label="Parky">
          <span className="logo__text">Parky</span>
          <span className="logo__mark" aria-hidden="true">P</span>
        </Link>

        <nav className="navbar__links" aria-label="Primary">
          {t.nav.links.map((label, i) => (
            <Link
              key={TARGETS[i]}
              to={hashFor(TARGETS[i])}
              className={active === TARGETS[i] ? "active" : ""}
              style={{ animationDelay: `${0.15 + i * 0.05}s` }}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="lang"
            onClick={toggle}
            aria-label={t.nav.switchLabel}
          >
            <Globe width={14} height={14} aria-hidden="true" />
            <span key={lang} className="lang__txt">{t.nav.switchTo}</span>
          </button>

          <Link to="/partner" className="btn btn--dark navbar__cta">
            {t.nav.partner}
          </Link>

          <button
            type="button"
            className={`burger ${open ? "is-open" : ""}`}
            onClick={() => setOpen((prev) => !prev)}
            aria-label={t.nav.menu}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        className={`mbackdrop ${open ? "is-open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <nav id="mobile-nav" className={`mnav ${open ? "is-open" : ""}`} aria-label="Mobile">
        {t.nav.links.map((label, i) => (
          <Link
            key={TARGETS[i]}
            to={hashFor(TARGETS[i])}
            className={`mlink ${active === TARGETS[i] ? "active" : ""}`}
            style={{ "--i": i }}
          >
            {label}
          </Link>
        ))}
        <div className="mnav__actions" style={{ "--i": 5 }}>
          <Link to="/partner" className="btn btn--dark btn--block">
            {t.nav.partner}
          </Link>
          <Link to="/guard-account-request" className="btn btn--salmon btn--block">
            {t.hero.guardCTA}
          </Link>
        </div>
      </nav>
    </header>
  );
}
