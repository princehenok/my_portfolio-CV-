// src/components/sections/Footer.jsx
import { useEffect, useRef, useState } from 'react';
import '../../styles/sections/footer.css';

const navLinks = [
  { label: 'Hero', href: '#hero' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  'UI Development',
  'React Applications',
  'Responsive Design',
  'Performance Tuning',
  'API Integration',
];

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
];

const Footer = () => {
  const [visible, setVisible] = useState(false);
  const [year] = useState(new Date().getFullYear());
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

 const handleDownload = () => {
  const link = document.createElement('a');
  link.href = '/cv.pdf';
  link.download = 'cv.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  return (
    <footer
      ref={footerRef}
      className={`footer ${visible ? 'footer--visible' : ''}`}
    >
      {/* ── CTA Band ── */}
      <div className="footer__cta-band">
        <div className="footer__cta-band-inner">
          <div className="footer__cta-left">
            <span className="footer__cta-tag">Available for work</span>
            <h3 className="footer__cta-heading">
              Have a project in mind?<br />
              <span className="footer__cta-accent">Let's build it together.</span>
            </h3>
          </div>
          <div className="footer__cta-right">
            <a href="#contact" className="footer__cta-btn">
              Start a Conversation
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path
                  d="M1 7.5h13M8 2l6 5.5L8 13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <button onClick={handleDownload} className="footer__cta-secondary">
              Download CV ↗
            </button>
          </div>
        </div>
      </div>

      {/* ── Main columns ── */}
      <div className="footer__main">
        <div className="footer__main-inner">
          {/* Col 1 — Brand */}
          <div className="footer__col footer__col--brand">
            <div className="footer__logo">
              <span className="footer__logo-bracket">&lt;</span>
              Henok
              <span className="footer__logo-dot">.</span>
              <span className="footer__logo-bracket">/&gt;</span>
            </div>
            <p className="footer__bio">
              Frontend Developer specialising in React & modern web interfaces. Based in Addis Ababa,
              open to global remote opportunities.
            </p>
            <div className="footer__status">
              <span className="footer__status-dot" />
              <span>Open to opportunities</span>
            </div>
            <div className="footer__socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social"
                  aria-label={social.label}
                >
                  {social.icon}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Navigation */}
          <div className="footer__col">
            <h4 className="footer__col-title">Navigation</h4>
            <ul className="footer__list">
              {navLinks.map((link, index) => (
                <li
                  key={link.label}
                  style={{ transitionDelay: visible ? `${0.15 + index * 0.06}s` : '0s' }}
                  className="footer__list-item"
                >
                  <a href={link.href} className="footer__list-link">
                    <span className="footer__list-dash">—</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Services */}
          <div className="footer__col">
            <h4 className="footer__col-title">Services</h4>
            <ul className="footer__list">
              {services.map((service, index) => (
                <li
                  key={service}
                  style={{ transitionDelay: visible ? `${0.2 + index * 0.06}s` : '0s' }}
                  className="footer__list-item"
                >
                  <span className="footer__list-link footer__list-link--plain">
                    <span className="footer__list-dash">—</span>
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <div className="footer__contact-list">
              <div className="footer__contact-item">
                <span className="footer__contact-label">Email</span>
                <a
                  href="mailto:henok@example.com"
                  className="footer__contact-value footer__contact-value--link"
                >
                  henok@example.com
                </a>
              </div>
              <div className="footer__contact-item">
                <span className="footer__contact-label">Location</span>
                <span className="footer__contact-value">Addis Ababa, Ethiopia</span>
              </div>
              <div className="footer__contact-item">
                <span className="footer__contact-label">Response</span>
                <span className="footer__contact-value">Within 24 hours</span>
              </div>
              <div className="footer__contact-item">
                <span className="footer__contact-label">Timezone</span>
                <span className="footer__contact-value">EAT — UTC+3</span>
              </div>
              <div className="footer__contact-item">
                <span className="footer__contact-label">Resume</span>
                <button
                  onClick={handleDownload}
                  className="footer__contact-value footer__contact-value--link footer__contact-value--btn"
                >
                  Download PDF ↗
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="footer__bar">
        <div className="footer__bar-inner">
          <p className="footer__copy">
            © {year} Henok Teshome. All rights reserved.
          </p>
          <div className="footer__bar-center">
            <span className="footer__bar-dot" />
            <span className="footer__bar-text">
              Built with React · Vite · Pure CSS
            </span>
            <span className="footer__bar-dot" />
          </div>
          <button className="footer__top-btn" onClick={scrollToTop} aria-label="Back to top">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path
                d="M6.5 11V2M2 6.5l4.5-4.5 4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;