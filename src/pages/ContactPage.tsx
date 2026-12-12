import { useState, type FormEvent } from "react";
import { brand } from "../brand";
import { faqs, interests, story, values as academyValues } from "../content/site";
import { ArrowUpRight, Check } from "../components/Icons";
import { PageHero, SectionHead } from "../components/sections";
import { Reveal, usePageMeta } from "../components/primitives";
import { Faq } from "../components/Faq";
import { ContactMap } from "../components/Graphics";
import { photos } from "../content/photos";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  consent: boolean;
};

const emptyForm: FormValues = {
  name: "",
  email: "",
  phone: "",
  interest: "",
  message: "",
  consent: false,
};

type Status = "idle" | "sending" | "sent" | "offline" | "error";

export function ContactPage() {
  usePageMeta(
    "Contact Us — Unique Education Academy",
    "Speak to Unique Education Academy about university admissions, visas, IELTS or PTE preparation, and government exam coaching. Phone, email, address and map.",
  );

  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [draftLink, setDraftLink] = useState("");
  const [serverError, setServerError] = useState("");

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (values.name.trim().length < 2) next.name = "Please share your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
      next.email = "A valid email helps us reply.";
    if (values.phone && !/^[+\d][\d\s-]{7,15}$/.test(values.phone.trim()))
      next.phone = "Please use a valid phone number.";
    if (!values.interest) next.interest = "Choose the area you are exploring.";
    if (!values.consent) next.consent = "Please agree to be contacted.";
    return next;
  };

  const mailtoDraft = () => {
    const subject = `Enquiry · ${values.interest} · ${values.name.trim()}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.phone ? `Phone: ${values.phone.trim()}` : "Phone: not shared",
      `Interested in: ${values.interest}`,
      "",
      values.message.trim() || "No additional message.",
    ].join("\n");
    return `${brand.contact.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const whatsappLink = () => {
    const digits = brand.contact.phoneHref.replace(/\D/g, "");
    const text = [
      "Enquiry from the academy website",
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.phone.trim() ? `Phone: ${values.phone.trim()}` : "",
      `Interested in: ${values.interest}`,
      values.message.trim() ? `Message: ${values.message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    setServerError("");
    if (Object.keys(next).length > 0) {
      setStatus("idle");
      return;
    }

    setDraftLink(mailtoDraft());
    setStatus("sending");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          interest: values.interest,
          message: values.message.trim(),
          consent: values.consent,
          company: "",
        }),
      });

      if (response.ok) {
        const data = (await response.json().catch(() => ({}))) as { delivered?: boolean };
        // Local development logs the enquiry instead of emailing it.
        setStatus(data.delivered === false ? "offline" : "sent");
        if (data.delivered === false) {
          setServerError(
            "Your enquiry was recorded locally. Inbox delivery is not connected on this environment yet.",
          );
        }
        return;
      }

      if (response.status === 503) {
        setStatus("offline");
        return;
      }

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      // Rate limiting is the visitor's to fix; anything else (mail provider
      // down, no delivery configured) hands the written message straight to
      // WhatsApp or email so an enquiry is never lost.
      if (data.error !== "too_many_requests" && data.error !== "invalid_enquiry") {
        setStatus("offline");
        return;
      }

      setServerError(
        data.error === "too_many_requests"
          ? "Too many enquiries from this connection. Please try again shortly, or call the academy."
          : "Please check the highlighted fields and send again.",
      );
      setStatus("error");
    } catch {
      setStatus("offline");
    }
  };

  const reset = () => {
    setValues(emptyForm);
    setStatus("idle");
    setServerError("");
  };

  return (
    <>
      <PageHero
        photo={{ src: photos.desk.src, alt: photos.desk.alt }}
        crumb="Contact Us"
        eyebrow="Begin here"
        title={
          <>
            Tell us where you are. <em>We will map the rest.</em>
          </>
        }
        side="One conversation is usually enough to know whether a route is realistic. Appointments are free, and the advisor who meets you keeps your file."
      />

      <section className="shell">
        <div className="contact-cards">
          <div className="contact-card contact-card--accent">
            <span className="contact-card__label">Call the academy</span>
            <a className="contact-card__phone" href={brand.contact.phoneHref}>
              {brand.contact.phone}
            </a>
            <a className="contact-card__phone" href={brand.contact.phoneAltHref}>
              {brand.contact.phoneAlt}
            </a>
            <span className="contact-card__note">{brand.contact.hours}</span>
          </div>
          <a className="contact-card" href={brand.contact.emailHref}>
            <span className="contact-card__label">Email</span>
            <strong>{brand.contact.email}</strong>
            <span className="contact-card__note">Replies within one working day</span>
            <span className="contact-card__icon" aria-hidden="true">
              <ArrowUpRight size={14} />
            </span>
          </a>
          <div className="contact-card">
            <span className="contact-card__label">Visit</span>
            <strong>{brand.contact.address}</strong>
            <span className="contact-card__note">{brand.contact.addressLine2}</span>
            {brand.map.directionsUrl ? (
              <a
                className="contact-card__note contact-card__link"
                href={brand.map.directionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Get directions →
              </a>
            ) : null}
          </div>
          <div className="contact-card">
            <span className="contact-card__label">Follow</span>
            <div className="social-list">
              {brand.socials.map((s) =>
                s.href ? (
                  <a
                    key={s.label}
                    className="social-list__row"
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="social-list__platform">{s.label}</span>
                    <span className="social-list__handle">{s.handle ?? "Open profile"}</span>
                    <ArrowUpRight size={12} />
                  </a>
                ) : (
                  <span key={s.label} className="social-list__row social-list__row--soon">
                    <span className="social-list__platform">{s.label}</span>
                    <span className="social-list__handle">Link coming soon</span>
                  </span>
                ),
              )}
            </div>
            <span className="contact-card__note">Updates on intakes and deadlines</span>
          </div>
        </div>
      </section>

      <section className="shell" style={{ paddingTop: "clamp(2rem,4vw,3rem)" }}>
        <div className="visit-band">
          <ContactMap />
        </div>
      </section>

      <section className="section shell before-visit" id="before-visit">
        <div className="before-visit__intro">
          <p className="eyebrow">Before you visit</p>
          <h2>
            Bring the file, <em>not the folder.</em>
          </h2>
          <p>
            A first consultation takes about forty-five minutes and costs nothing. Bring what you
            already have — we will tell you what is missing.
          </p>
        </div>
        <ul className="before-visit__list">
          <li>
            <strong>Marksheets and certificates</strong>
            <span>Latest marksheet, and any degree or diploma already completed.</span>
          </li>
          <li>
            <strong>Passport, if you hold one</strong>
            <span>Photo ID is enough when a passport has not been issued yet.</span>
          </li>
          <li>
            <strong>Language score, if already taken</strong>
            <span>IELTS, PTE or a mock result — even an old one helps us place you.</span>
          </li>
        </ul>
      </section>

      <section className="shell">
        <div className="contact">
          <Reveal>
            <div className="contact__intro">
              <p className="eyebrow">About the academy</p>
              <p className="contact__statement" style={{ marginTop: "1rem" }}>
                Three services, <em className="serif-em">one standard of honesty.</em>
              </p>
              <p className="body-copy" style={{ marginTop: "1.2rem" }}>
                {story[0]}
              </p>
              <div className="contact__facts">
                <div>
                  <strong>03</strong>
                  <span>Service wings</span>
                </div>
                <div>
                  <strong>Bahadurgarh</strong>
                  <span>Jhajjar, Haryana</span>
                </div>
                <div>
                  <strong>10–PhD</strong>
                  <span>Study levels advised</span>
                </div>
              </div>
              <ul className="contact__values">
                {academyValues.map((v) => (
                  <li key={v.title}>
                    <Check size={12} />
                    <span>
                      <strong>{v.title}.</strong> {v.copy}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="form-card">
              {status === "sent" ? (
                <div className="form-success">
                  <div className="form-success__mark" aria-hidden="true">
                    <Check size={16} />
                  </div>
                  <h3>Thank you, {values.name.trim().split(" ")[0]}.</h3>
                  <p>
                    Your enquiry has been delivered to the academy inbox. An advisor will reply
                    within one working day, usually sooner. If it is urgent, call {brand.contact.phone}.
                  </p>
                  <button type="button" className="btn" onClick={reset}>
                    <span>Send another enquiry</span>
                  </button>
                </div>
              ) : status === "offline" ? (
                <div className="handoff">
                  <p className="eyebrow eyebrow--plain">One tap to finish</p>
                  <h3>Your enquiry is ready to send.</h3>
                  <p>
                    Pick whichever is easier — your details are already written into the message.
                    An advisor replies within one working day.
                  </p>

                  <div className="handoff__receipt">
                    <div>
                      <span>Name</span>
                      <strong>{values.name.trim()}</strong>
                    </div>
                    <div>
                      <span>Interest</span>
                      <strong>{values.interest}</strong>
                    </div>
                    {values.phone.trim() && (
                      <div>
                        <span>Phone</span>
                        <strong>{values.phone.trim()}</strong>
                      </div>
                    )}
                  </div>

                  <div className="handoff__actions">
                    <a
                      href={whatsappLink()}
                      className="btn"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>Send on WhatsApp</span>
                      <ArrowUpRight />
                    </a>
                    <a href={draftLink || mailtoDraft()} className="btn btn--ghost">
                      <span>Email instead</span>
                    </a>
                  </div>

                  <a href={brand.contact.phoneHref} className="handoff__call">
                    Or call {brand.contact.phone}
                  </a>

                  <button
                    type="button"
                    className="link-underline"
                    onClick={() => setStatus("idle")}
                  >
                    Back to the form
                  </button>
                </div>
              ) : status === "error" ? (
                <div className="form-fallback">
                  <p className="eyebrow eyebrow--plain">One more step</p>
                  <h3>That did not go through.</h3>
                  <p>{serverError}</p>
                  <div className="form-fallback__actions">
                    <a href={whatsappLink()} className="btn" target="_blank" rel="noreferrer">
                      <span>Send on WhatsApp</span>
                      <ArrowUpRight />
                    </a>
                    <a href={brand.contact.phoneHref} className="link-underline">
                      Call instead
                    </a>
                  </div>
                  <button type="button" className="link-underline" onClick={() => setStatus("idle")}>
                    Back to the form
                  </button>
                </div>
              ) : (
                <>
                  <div className="form-card__head">
                    <h2>Request a consultation</h2>
                    <span>Free · 45 min</span>
                  </div>
                  <form className="form" onSubmit={onSubmit} noValidate>
                    <div className="form__row">
                      <div className={`field ${errors.name ? "has-error" : ""}`.trim()}>
                        <label htmlFor="name">Full name *</label>
                        <input
                          id="name"
                          name="name"
                          autoComplete="name"
                          placeholder="Your name"
                          value={values.name}
                          onChange={(e) => update("name", e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                        />
                        {errors.name && <span className="field__error">{errors.name}</span>}
                      </div>
                      <div className={`field ${errors.email ? "has-error" : ""}`.trim()}>
                        <label htmlFor="email">Email *</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={(e) => update("email", e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && <span className="field__error">{errors.email}</span>}
                      </div>
                    </div>

                    <div className="form__row">
                      <div className={`field ${errors.phone ? "has-error" : ""}`.trim()}>
                        <label htmlFor="phone">Phone (optional)</label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+91"
                          value={values.phone}
                          onChange={(e) => update("phone", e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                        />
                        {errors.phone && <span className="field__error">{errors.phone}</span>}
                      </div>
                      <div className={`field ${errors.interest ? "has-error" : ""}`.trim()}>
                        <label htmlFor="interest">I am exploring *</label>
                        <select
                          id="interest"
                          name="interest"
                          value={values.interest}
                          onChange={(e) => update("interest", e.target.value)}
                          aria-invalid={Boolean(errors.interest)}
                        >
                          <option value="">Select an area</option>
                          {interests.map((i) => (
                            <option key={i} value={i}>
                              {i}
                            </option>
                          ))}
                        </select>
                        {errors.interest && <span className="field__error">{errors.interest}</span>}
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="message">Where are you in the journey? (optional)</label>
                      <textarea
                        id="message"
                        name="message"
                        placeholder="Current qualification, target course or country, and the question you need answered."
                        value={values.message}
                        onChange={(e) => update("message", e.target.value)}
                      />
                    </div>

                    {/* Honeypot — hidden from people, filled by bots. */}
                    <div className="hp-field" aria-hidden="true">
                      <label htmlFor="company">Company</label>
                      <input id="company" name="company" tabIndex={-1} autoComplete="off" />
                    </div>

                    <div className={`field field--check ${errors.consent ? "has-error" : ""}`.trim()}>
                      <label htmlFor="consent">
                        <input
                          id="consent"
                          type="checkbox"
                          checked={values.consent}
                          onChange={(e) => update("consent", e.target.checked)}
                          aria-invalid={Boolean(errors.consent)}
                        />
                        <span>
                          I agree to be contacted about this enquiry. Details are never sold or
                          shared with third parties.
                        </span>
                      </label>
                      {errors.consent && <span className="field__error">{errors.consent}</span>}
                    </div>

                    <div className="form__foot">
                      <p className="form__note">
                        No spam, no sales calls. We reply within one working day.
                      </p>
                      <button type="submit" className="btn" disabled={status === "sending"}>
                        <span>{status === "sending" ? "Sending…" : "Send enquiry"}</span>
                        <ArrowUpRight />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section shell" style={{ paddingTop: 0 }} id="map">
        <SectionHead
          eyebrow="Find us"
          title={
            <>
              The academy, <em>on the map.</em>
            </>
          }
          side="Campus visits are by appointment so the right advisor is free. Call ahead and we will keep the files you want to see on the table."
        />
        <CampusMap />
      </section>

      <section className="section shell" style={{ paddingTop: 0 }}>
        <SectionHead
          eyebrow="Questions"
          title={
            <>
              Before you <em>ask.</em>
            </>
          }
          side="The questions candidates and families ask most often, answered without a sales script."
        />
        <Faq items={faqs} />
      </section>
    </>
  );
}

function CampusMap() {
  const { lat, lng, zoom, directionsUrl, placeUrl } = brand.map;
  const hasCoords = typeof lat === "number" && typeof lng === "number";

  if (hasCoords) {
    const src = `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&hl=en&output=embed`;

    return (
      <div className="map-embed">
        <iframe
          title={`Map showing ${brand.fullName}`}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="map-embed__card">
          <p className="eyebrow eyebrow--plain">Campus</p>
          <strong>{brand.fullName}</strong>
          <span>
            {brand.contact.address}, {brand.contact.addressLine2}
          </span>
          <span>{brand.contact.hours}</span>
          <span className="map-embed__pin">
            {lat.toFixed(4)}° N · {lng.toFixed(4)}° E
          </span>
          <div className="map-embed__actions">
            {directionsUrl ? (
              <a href={directionsUrl} className="link-underline" target="_blank" rel="noreferrer">
                Get directions
                <ArrowUpRight size={12} />
              </a>
            ) : null}
            {placeUrl ? (
              <a href={placeUrl} className="link-underline" target="_blank" rel="noreferrer">
                Open in Maps
                <ArrowUpRight size={12} />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="map-pending">
      <div className="map-pending__art" aria-hidden="true">
        <span className="map-pending__road" style={{ width: "78%", left: "8%", top: "30%", transform: "rotate(-11deg)" }} />
        <span className="map-pending__road" style={{ width: "66%", left: "24%", top: "68%", transform: "rotate(7deg)" }} />
        <span className="map-pending__road" style={{ width: "52%", left: "52%", top: "14%", transform: "rotate(76deg)" }} />
        <span className="map-pending__pin" />
        <span className="map-pending__label">Campus pin</span>
      </div>
      <div className="map-pending__copy">
        <p className="eyebrow eyebrow--plain">Map</p>
        <h3>Awaiting the final campus address.</h3>
        <p>
          The interactive map appears here automatically once the studio coordinates are entered in{" "}
          <code>src/brand.ts</code> under <code>map.lat</code> and <code>map.lng</code>. Until then,
          call or email and we will send directions.
        </p>
        <div className="map-pending__actions">
          <a href={brand.contact.phoneHref} className="btn">
            <span>Call for directions</span>
          </a>
          <a href={brand.contact.emailHref} className="link-underline">
            Email the academy
          </a>
        </div>
      </div>
    </div>
  );
}
