// src/components/sections/About.jsx
import { useEffect, useRef, useState } from 'react';
import '../../styles/sections/about.css';

const facts = [
  { num: '3+',   label: 'Years of Experience' },
  { num: '20+',  label: 'Projects Completed' },
  { num: '15+',  label: 'Happy Clients' },
  { num: '100%', label: 'Passion for Code' },
];

const traits = [
  'Clean Code',
  'Responsive Design',
  'Performance First',
  'Pixel Perfect',
  'Accessibility',
  'Modern Tooling',
];

const timeline = [
  { year: '2021', title: 'Started Coding', desc: 'Fell in love with HTML & CSS. Built my first static websites.' },
  { year: '2022', title: 'Learned React',  desc: 'Dived deep into React, state management, and component architecture.' },
  { year: '2023', title: 'First Clients',  desc: 'Delivered freelance projects — e-commerce apps and landing pages.' },
  { year: '2024', title: 'Full Stack Dip', desc: 'Explored Node.js, Firebase, and started building end-to-end apps.' },
];

const About = () => {
  const [visible, setVisible]           = useState(false);
  const [activeYear, setActiveYear]     = useState(0);
  const [countersOn, setCountersOn]     = useState(false);
  const sectionRef                      = useRef(null);
  const countersRef                     = useRef(null);

  useEffect(() => {
    const o1 = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); o1.disconnect(); } },
      { threshold: 0.15 }
    );
    if (sectionRef.current) o1.observe(sectionRef.current);
    return () => o1.disconnect();
  }, []);

  useEffect(() => {
    const o2 = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setCountersOn(true); o2.disconnect(); } },
      { threshold: 0.3 }
    );
    if (countersRef.current) o2.observe(countersRef.current);
    return () => o2.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={`about ${visible ? 'about--visible' : ''}`}>

      {/* background accents */}
      <div className="about__orb about__orb--1" />
      <div className="about__orb about__orb--2" />

      <div className="about__inner">

        {/* ── Header ── */}
        <div className="about__header">
          <div className="about__eyebrow">
            <span className="about__eyebrow-line" />
            <span>Who I Am</span>
            <span className="about__eyebrow-line" />
          </div>
          <h2 className="about__title">About Me</h2>
        </div>

        {/* ── Main two-column layout ── */}
        <div className="about__body">

          {/* LEFT — text + traits + CTAs */}
          <div className="about__left">

            <div className="about__bio">
              <p className="about__bio-lead">
                Hi, I'm <span className="about__accent">Henok Teshome</span> —
                a Frontend Developer based in{' '}
                <span className="about__accent">Addis Ababa, Ethiopia</span>.
              </p>
              <p className="about__bio-text">
                I specialise in building fast, accessible, and visually compelling
                web experiences using React and modern CSS. I care deeply about
                clean code, thoughtful design, and the small details that make
                an interface feel polished.
              </p>
              <p className="about__bio-text">
                When I'm not coding, I'm exploring new technologies, contributing
                to open source, or sketching UI concepts. I'm currently open to
                freelance work and full-time opportunities.
              </p>
            </div>

            {/* trait pills */}
            <div className="about__traits">
              {traits.map((t, i) => (
                <span
                  key={t}
                  className="about__trait"
                  style={{ transitionDelay: visible ? `${0.4 + i * 0.07}s` : '0s' }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="about__ctas">
              <a href="#projects" className="about__cta about__cta--primary">
                View Projects
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="/cv.pdf" download="cv.pdf" className="about__cta about__cta--ghost">
               Download CV
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M6.5 1v8M3 6l3.5 3.5L10 6M2 12h9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>

          {/* RIGHT — timeline */}
          <div className="about__right">
            <div className="about__timeline-label">My Journey</div>
            <div className="about__timeline">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`about__tl-item ${activeYear === i ? 'about__tl-item--active' : ''}`}
                  onClick={() => setActiveYear(i)}
                  style={{ transitionDelay: visible ? `${0.3 + i * 0.1}s` : '0s' }}
                >
                  <div className="about__tl-left">
                    <div className="about__tl-dot" />
                    <div className="about__tl-connector" />
                  </div>
                  <div className="about__tl-content">
                    <div className="about__tl-top">
                      <span className="about__tl-year">{item.year}</span>
                      <span className="about__tl-title">{item.title}</span>
                    </div>
                    <p className={`about__tl-desc ${activeYear === i ? 'about__tl-desc--open' : ''}`}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div ref={countersRef} className="about__stats">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className="about__stat"
              style={{ transitionDelay: countersOn ? `${i * 0.1}s` : '0s' }}
            >
              <span className={`about__stat-num ${countersOn ? 'about__stat-num--on' : ''}`}>
                {f.num}
              </span>
              <span className="about__stat-label">{f.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;