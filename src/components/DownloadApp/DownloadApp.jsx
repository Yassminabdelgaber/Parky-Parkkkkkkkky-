import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import QrPlaceholder from "../QrPlaceholder/QrPlaceholder.jsx";
import { Apple, Play } from "../Icons/Icons.jsx";
import "./DownloadApp.css";

function FloatIcon({ type }) {
  const paths = {
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    qr: (
      <>
        <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z" />
        <path d="M14 14h2v2h-2zM18 14h2v6h-2zM14 18h2v2h-2z" />
      </>
    ),
    card: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18M7 15h4" />
      </>
    ),
    chart: <path d="M4 20V11h4v9M10 20V5h4v15M16 20v-8h4v8" />,
  };

  return (
    <span className={`dl__floatIcon dl__floatIcon--${type}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {paths[type]}
      </svg>
    </span>
  );
}

function PhoneSplash() {
  return (
    <div className="ph ph--back">
      <div className="ph__screen ph__screen--splash">
        <svg viewBox="0 0 100 124" className="ph__pin" aria-hidden="true">
          <defs>
            <linearGradient id="dl-pg" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor="#FFE4CC" />
              <stop offset="0.55" stopColor="#F2A48D" />
              <stop offset="1" stopColor="#8F2757" />
            </linearGradient>
          </defs>
          <path d="M50 4C26 4 8 22 8 46c0 30 42 74 42 74s42-44 42-74C92 22 74 4 50 4Z" fill="url(#dl-pg)" />
          <circle cx="50" cy="46" r="27" fill="#3A0B1D" />
          <text x="50" y="58" textAnchor="middle" fontSize="34" fontWeight="800" fill="#FFE4CC" fontFamily="Plus Jakarta Sans, sans-serif">
            P
          </text>
        </svg>
        <b dir="ltr">Parky</b>
        <div className="ph__city" aria-hidden="true">
          <i /><i /><i /><i /><i /><i />
          <span className="ph__miniCar" />
        </div>
        <i className="ph__ring" />
        <i className="ph__ring ph__ring--2" />
      </div>
    </div>
  );
}

function PhoneMap({ d }) {
  return (
    <div className="ph ph--front">
      <div className="ph__screen ph__screen--map">
        <i className="mp__road mp__road--a" />
        <i className="mp__road mp__road--b" />
        <i className="mp__road mp__road--c" />
        <i className="mp__block mp__block--1" />
        <i className="mp__block mp__block--2" />
        <i className="mp__block mp__block--3" />
        <svg className="mp__route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M18 78 C40 70 30 46 58 44 S76 24 78 20" />
        </svg>
        <span className="mp__pin mp__pin--1">P</span>
        <span className="mp__pin mp__pin--2">P</span>
        <span className="mp__pin mp__pin--3">P</span>
        <span className="mp__me" />
        <div className="mp__sheet">
          <small>{d.phoneSpots}</small>
          <b>{d.phoneNear}</b>
          <span className="mp__btn">
            {d.phoneBook} <i aria-hidden="true">→</i>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function DownloadApp() {
  const { t } = useLang();
  const d = t.download;

  return (
    <section className="dl" id="download">
      <div className="dl__backdrop" aria-hidden="true">
        <span className="dl__backdrop-glow dl__backdrop-glow--one" />
        <span className="dl__backdrop-glow dl__backdrop-glow--two" />
        <span className="dl__light-arc" />
        <span className="dl__light-arc dl__light-arc--two" />
        <span className="dl__light-streak" />
        <span className="dl__light-streak dl__light-streak--two" />
        <span className="dl__floor" />
      </div>

      <div className="container dl__inner">
        <div className="dl__text">
          <Reveal as="span" className="dl__eyebrow">
            <i />
            {d.eyebrow}
          </Reveal>
          <Reveal as="h2" delay={70}>
            {d.title}
          </Reveal>
          <Reveal as="p" delay={140}>
            {d.sub}
          </Reveal>

          <Reveal delay={210} className="dl__stores">
            <span className="dl__store dl__store--apple" aria-disabled="true">
              <Apple width={28} height={28} aria-hidden="true" />
              <span>
                <small>{d.storeAppleTop}</small>
                <b>{d.ios}</b>
              </span>
            </span>
            <span className="dl__store dl__store--google" aria-disabled="true">
              <Play width={26} height={26} aria-hidden="true" />
              <span>
                <small>{d.storeGoogleTop}</small>
                <b>{d.android}</b>
              </span>
            </span>
          </Reveal>

          <Reveal delay={280} className="dl__qrCard">
            <div className="dl__qr">
              <QrPlaceholder size={96} />
              <span className="dl__scan" aria-hidden="true" />
            </div>
            <div className="dl__qrCopy">
              <b>{d.qrTitle}</b>
              <small>{d.qrDemo}</small>
            </div>
          </Reveal>
        </div>

        <Reveal variant="zoom" className="dl__phones" aria-hidden="true">
          <span className="dl__orbit" />
          <span className="dl__orbit dl__orbit--two" />
          <span className="dl__orbit dl__orbit--three" />
          <span className="dl__stage" />
          <span className="dl__spark dl__spark--one" />
          <span className="dl__spark dl__spark--two" />
          <FloatIcon type="bell" />
          <FloatIcon type="qr" />
          <FloatIcon type="card" />
          <FloatIcon type="chart" />
          <PhoneSplash />
          <PhoneMap d={d} />
        </Reveal>
      </div>
    </section>
  );
}
