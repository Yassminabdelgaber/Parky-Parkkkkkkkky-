import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import {
  isGuardServiceConfigured,
  submitGuardAccountRequest,
} from "../../services/guardService.js";
import { validateGuardForm } from "../../utils/validation.js";
import "./GuardRequestPage.css";

const initial = { name: "", phone: "", garage: "", email: "", notes: "" };

export default function GuardRequestPage() {
  const { t, lang, isRTL } = useLang();
  const g = t.guardRequest;
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | demo | sent | error
  const [submitError, setSubmitError] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status === "error") {
      setStatus("idle");
      setSubmitError("");
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validateGuardForm(form, g.validation);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitError("");

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      garage: form.garage.trim(),
      email: form.email.trim(),
      notes: form.notes.trim(),
    };

    if (!isGuardServiceConfigured()) {
      setStatus("demo");
      return;
    }

    setStatus("sending");
    try {
      await submitGuardAccountRequest(payload);
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setSubmitError(err?.message || g.submitError);
    }
  };

  const isCompleted = status === "demo" || status === "sent";

  return (
    <main className="guard-request" lang={lang} dir={isRTL ? "rtl" : "ltr"}>
      <section className="guard-request__hero">
        <div className="guard-request__orb guard-request__orb--one" aria-hidden="true" />
        <div className="guard-request__orb guard-request__orb--two" aria-hidden="true" />

        <div className="container guard-request__layout">
          <Reveal className="guard-request__intro" variant={isRTL ? "right" : "left"}>
            <nav className="guard-request__crumb" aria-label="breadcrumb">
              <Link to="/">Parky</Link>
              <span aria-hidden="true">/</span>
              <span>{g.crumb}</span>
            </nav>

            <span className="guard-request__eyebrow">{g.eyebrow}</span>
            <h1>{g.title}</h1>
            <p>{g.sub}</p>

            <div className="guard-request__mini">
              <span aria-hidden="true">✓</span>
              <p>{g.note}</p>
            </div>
          </Reveal>

          <Reveal className="guard-request__panel" variant="zoom" delay={100}>
            {isCompleted ? (
              <div className="guard-request__success" role="status" aria-live="polite">
                <span className="guard-request__check" aria-hidden="true">
                  ✓
                </span>
                <h2>{status === "sent" ? g.sent : g.demoSent}</h2>
                <p>{status === "sent" ? g.sentSub : g.demoSentSub}</p>
                <div className="guard-request__success-actions">
                  <Link to="/" className="btn btn--salmon btn--block guard-request__submit">
                    {g.back}
                  </Link>
                  <button
                    type="button"
                    className="btn btn--glass btn--block"
                    onClick={() => setStatus("idle")}
                  >
                    {g.submitAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="guard-request__panel-head">
                  <span className="guard-request__icon" aria-hidden="true">
                    P
                  </span>
                  <div>
                    <h2>{g.panelTitle}</h2>
                    <p>{g.panelSub}</p>
                  </div>
                </div>

                <div className={`guard-field ${errors.name ? "is-error" : ""}`}>
                  <label htmlFor="guard-name">{g.name}</label>
                  <input
                    id="guard-name"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder={g.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "guard-name-err" : undefined}
                    required
                  />
                  {errors.name && (
                    <small id="guard-name-err" className="guard-field__err" role="alert">
                      {errors.name}
                    </small>
                  )}
                </div>

                <div className={`guard-field ${errors.phone ? "is-error" : ""}`}>
                  <label htmlFor="guard-phone">{g.phone}</label>
                  <input
                    id="guard-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={onChange}
                    placeholder={g.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "guard-phone-err" : undefined}
                    required
                  />
                  {errors.phone && (
                    <small id="guard-phone-err" className="guard-field__err" role="alert">
                      {errors.phone}
                    </small>
                  )}
                </div>

                <div className={`guard-field ${errors.garage ? "is-error" : ""}`}>
                  <label htmlFor="guard-garage">{g.garage}</label>
                  <input
                    id="guard-garage"
                    name="garage"
                    value={form.garage}
                    onChange={onChange}
                    placeholder={g.garagePlaceholder}
                    aria-invalid={Boolean(errors.garage)}
                    aria-describedby={errors.garage ? "guard-garage-err" : undefined}
                    required
                  />
                  {errors.garage && (
                    <small id="guard-garage-err" className="guard-field__err" role="alert">
                      {errors.garage}
                    </small>
                  )}
                </div>

                <div className={`guard-field ${errors.email ? "is-error" : ""}`}>
                  <label htmlFor="guard-email">{g.email}</label>
                  <input
                    id="guard-email"
                    name="email"
                    type="email"
                    dir="ltr"
                    value={form.email}
                    onChange={onChange}
                    placeholder={g.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "guard-email-err" : undefined}
                  />
                  {errors.email && (
                    <small id="guard-email-err" className="guard-field__err" role="alert">
                      {errors.email}
                    </small>
                  )}
                </div>

                <div className="guard-field">
                  <label htmlFor="guard-notes">{g.notes}</label>
                  <textarea
                    id="guard-notes"
                    name="notes"
                    value={form.notes}
                    onChange={onChange}
                    placeholder={g.notesPlaceholder}
                    rows="3"
                  />
                </div>

                {status === "error" && submitError && (
                  <p className="guard-request__error" role="alert">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn--salmon btn--block guard-request__submit"
                  disabled={status === "sending"}
                >
                  <span>{status === "sending" ? g.sending : g.send}</span>
                  <span aria-hidden="true">{isRTL ? "←" : "→"}</span>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
