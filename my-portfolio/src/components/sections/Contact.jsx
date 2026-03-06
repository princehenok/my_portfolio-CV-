// src/components/sections/Contact.jsx
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "../../styles/sections/contact.css";

const socials = [
  { label: "GitHub",   href: "https://github.com",                                    handle: "@henokteshome" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/henok-teshome-320a63349",   handle: "Henok Teshome" },
  { label: "Twitter",  href: "https://twitter.com",                                   handle: "@henokteshome" },
];

const Contact = () => {
  const [visible,  setVisible]  = useState(false);
  const [status,   setStatus]   = useState("idle"); // idle | sending | sent | error
  const [focused,  setFocused]  = useState(null);
  const [form,     setForm]     = useState({ name: "", email: "", message: "" });
  const sectionRef              = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        "service_poxd8kk",    // ← replace with your EmailJS Service ID
        "template_39xIsIn",   // ← replace with your EmailJS Template ID
        {
          from_name:  form.name,
          from_email: form.email,
          message:    form.message,
        },
        "zpj4o6qVjV7EFMBMe"     // ← replace with your EmailJS Public Key
      );

      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);

    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`contact ${visible ? "contact--visible" : ""}`}
    >
      <div className="contact__orb contact__orb--1" />
      <div className="contact__orb contact__orb--2" />
      <div className="contact__grid" />

      <div className="contact__inner">

        {/* ── Header ── */}
        <div className="contact__header">
          <div className="contact__eyebrow">
            <span className="contact__eyebrow-line" />
            <span>Contact</span>
            <span className="contact__eyebrow-line" />
          </div>
          <h2 className="contact__title">Let's Work Together</h2>
          <p className="contact__subtitle">
            Have a project in mind or just want to say hi?<br />
            My inbox is always open — I'll get back to you within 24 hours.
          </p>
        </div>

        {/* ── Body ── */}
        <div className="contact__body">

          {/* LEFT */}
          <div className="contact__left">

            <div className="contact__info-block">
              <div className="contact__info-label">Direct Email</div>
              <a href="mailto:henokteshome80@gmail.com" className="contact__email">
                henokteshome80@gmail.com
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 12L12 2M12 2H6M12 2v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </a>
            </div>

            <div className="contact__info-block">
              <div className="contact__info-label">Based In</div>
              <div className="contact__info-value">
                <span className="contact__dot" />
                Addis Ababa, Ethiopia
              </div>
            </div>

            <div className="contact__info-block">
              <div className="contact__info-label">Availability</div>
              <div className="contact__availability">
                <span className="contact__avail-dot" />
                <span>Open to freelance & full-time</span>
              </div>
            </div>

            <div className="contact__socials">
              <div className="contact__info-label">Find Me Online</div>
              {socials.map((s, i) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact__social"
                  style={{ transitionDelay: visible ? `${0.5 + i * 0.08}s` : "0s" }}
                >
                  <span className="contact__social-label">{s.label}</span>
                  <span className="contact__social-handle">{s.handle}</span>
                  <svg className="contact__social-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 10L10 2M10 2H5M10 2v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </a>
              ))}
            </div>

          </div>

          {/* RIGHT */}
          <div className="contact__right">
            <form
              className={`contact__form ${status === "sent" ? "contact__form--sent" : ""}`}
              onSubmit={handleSubmit}
              noValidate
            >
              {status === "sent" ? (
                <div className="contact__success">
                  <div className="contact__success-icon">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M5 14l7 7L23 7" stroke="#63ffc4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3>Message Sent!</h3>
                  <p>Thanks for reaching out. I'll get back to you soon.</p>
                </div>
              ) : (
                <>
                  <div className="contact__row">

                    {/* Name */}
                    <div className={`contact__field ${focused === "name" ? "contact__field--focused" : ""} ${form.name ? "contact__field--filled" : ""}`}>
                      <label className="contact__label">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        onFocus={() => setFocused("name")}
                        onBlur={() => setFocused(null)}
                        className="contact__input"
                        required
                        autoComplete="off"
                      />
                      <div className="contact__field-line" />
                    </div>

                    {/* Email */}
                    <div className={`contact__field ${focused === "email" ? "contact__field--focused" : ""} ${form.email ? "contact__field--filled" : ""}`}>
                      <label className="contact__label">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        onFocus={() => setFocused("email")}
                        onBlur={() => setFocused(null)}
                        className="contact__input"
                        required
                        autoComplete="off"
                      />
                      <div className="contact__field-line" />
                    </div>

                  </div>

                  {/* Message */}
                  <div className={`contact__field contact__field--textarea ${focused === "message" ? "contact__field--focused" : ""} ${form.message ? "contact__field--filled" : ""}`}>
                    <label className="contact__label">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      className="contact__input contact__textarea"
                      rows={5}
                      required
                    />
                    <div className="contact__field-line" />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className={`contact__submit ${status === "sending" ? "contact__submit--sending" : ""} ${status === "error" ? "contact__submit--error" : ""}`}
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        <span className="contact__spinner" />
                        Sending…
                      </>
                    ) : status === "error" ? (
                      "Failed — Try Again"
                    ) : (
                      <>
                        Send Message
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                          <path d="M1 7.5h13M8 2l6 5.5L8 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;