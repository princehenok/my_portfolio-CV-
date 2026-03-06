// src/components/sections/Hero.jsx
import { useEffect, useRef, useState } from 'react';
import '../../styles/sections/hero.css';

const ROLES = ['Frontend Developer', 'React Specialist', 'UI Craftsman', 'Web Architect'];

const Hero = () => {
  const [displayed, setDisplayed]     = useState('');
  const [cursorOn, setCursorOn]       = useState(true);
  const [mounted, setMounted]         = useState(false);
  const [roleIndex, setRoleIndex]     = useState(0);
  const [deleting, setDeleting]       = useState(false);
  const [mousePos, setMousePos]       = useState({ x: 0, y: 0 });
  const [particles, setParticles]     = useState([]);
  const timeoutRef                    = useRef(null);
  const heroRef                       = useRef(null);

  /* ── mount ── */
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 120);
    return () => clearTimeout(t);
  }, []);

  /* ── typewriter ── */
  useEffect(() => {
    const current = ROLES[roleIndex];
    const speed   = deleting ? 45 : 95;
    timeoutRef.current = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, displayed.length + 1));
        if (displayed.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 2000);
        }
      } else {
        setDisplayed(current.slice(0, displayed.length - 1));
        if (displayed.length === 0) {
          setDeleting(false);
          setRoleIndex(i => (i + 1) % ROLES.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeoutRef.current);
  }, [displayed, deleting, roleIndex]);

  /* ── cursor blink ── */
  useEffect(() => {
    const id = setInterval(() => setCursorOn(v => !v), 520);
    return () => clearInterval(id);
  }, []);

  /* ── mouse parallax ── */
  useEffect(() => {
    const handler = (e) => {
      if (!heroRef.current) return;
      const { left, top, width, height } = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - left) / width  - 0.5) * 2,
        y: ((e.clientY - top)  / height - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  /* ── floating particles ── */
  useEffect(() => {
    setParticles(
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        x:    Math.random() * 100,
        y:    Math.random() * 100,
        size: Math.random() * 3 + 1,
        dur:  Math.random() * 12 + 8,
        del:  Math.random() * 6,
        op:   Math.random() * 0.4 + 0.1,
      }))
    );
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`hero ${mounted ? 'hero--mounted' : ''}`}
    >
      {/* ── background layers ── */}
      <div className="hero__grid" />

      <div
        className="hero__orb hero__orb--1"
        style={{ transform: `translate(${mousePos.x * -18}px, ${mousePos.y * -14}px)` }}
      />
      <div
        className="hero__orb hero__orb--2"
        style={{ transform: `translate(${mousePos.x * 14}px, ${mousePos.y * 10}px)` }}
      />
      <div
        className="hero__orb hero__orb--3"
        style={{ transform: `translate(${mousePos.x * -8}px, ${mousePos.y * 18}px)` }}
      />

      {/* floating particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className="hero__particle"
          style={{
            left:            `${p.x}%`,
            top:             `${p.y}%`,
            width:           `${p.size}px`,
            height:          `${p.size}px`,
            opacity:         p.op,
            animationDuration:`${p.dur}s`,
            animationDelay:  `${p.del}s`,
          }}
        />
      ))}

      {/* diagonal accent line */}
      <div className="hero__line-v" />
      <div className="hero__line-h" />

      {/* corner brackets */}
      <div className="hero__corner hero__corner--tl" />
      <div className="hero__corner hero__corner--br" />

      {/* ── content ── */}
      <div className="hero__inner">

        {/* available badge */}
        <div className="hero__badge">
          <span className="hero__badge-ring" />
          <span className="hero__badge-dot" />
          <span className="hero__badge-text">Available for work</span>
          <span className="hero__badge-arrow">→</span>
        </div>

        {/* greeting */}
        <div className="hero__greeting">
          <span className="hero__greeting-line" />
          <span className="hero__greeting-text">Hello, world. I'm</span>
        </div>

        {/* name */}
        <h1 className="hero__name">
          <span className="hero__name-first">Henok</span>
          <br />
          <span className="hero__name-last">Teshome</span>
          <span className="hero__name-dot">.</span>
        </h1>

        {/* typewriter */}
        <div className="hero__role">
          <span className="hero__role-prefix">{'{ '}</span>
          <span className="hero__role-text">{displayed}</span>
          <span className={`hero__cursor ${cursorOn ? 'hero__cursor--on' : ''}`}>|</span>
          <span className="hero__role-suffix">{' }'}</span>
        </div>

        {/* description */}
        <p className="hero__desc">
          Crafting fast, accessible, pixel-perfect interfaces<br />
          with React & modern web tech — based in{' '}
          <span className="hero__desc-accent">Addis Ababa</span>.
        </p>

        {/* CTAs */}
        <div className="hero__ctas">
          <a href="#projects" className="hero__cta hero__cta--primary">
            <span>View My Work</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#contact" className="hero__cta hero__cta--ghost">
            <span>Let's Talk</span>
          </a>
        </div>

        {/* social row */}
        <div className="hero__socials">
          <span className="hero__socials-label">Find me on</span>
          {[
            { name: 'GitHub',   href: 'https://github.com' },
            { name: 'LinkedIn', href: 'https://linkedin.com' },
            { name: 'Twitter',  href: 'https://twitter.com' },
          ].map(s => (
            <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="hero__social-link">
              {s.name}
            </a>
          ))}
        </div>
      </div>

      {/* ── stats ── */}
      <div className="hero__stats">
        {[
          { num: '3+',   label: 'Yrs Experience' },
          { num: '20+',  label: 'Projects Built' },
          { num: '15+',  label: 'Happy Clients' },
          { num: '100%', label: 'Passion' },
        ].map((s, i) => (
          <div key={i} className="hero__stat">
            <span className="hero__stat-num">{s.num}</span>
            <span className="hero__stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* scroll hint */}
      <div className="hero__scroll">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span className="hero__scroll-text">Scroll</span>
      </div>
    </section>
  );
};

export default Hero;