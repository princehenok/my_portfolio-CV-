// src/components/sections/Skills.jsx
import { useEffect, useRef, useState } from 'react';
import '../../styles/sections/skills.css';

const skills = [
  { name: 'HTML',       level: 90, tag: 'Markup',     color: '#ff6b35' },
  { name: 'CSS',        level: 85, tag: 'Styling',     color: '#63b4ff' },
  { name: 'JavaScript', level: 80, tag: 'Language',    color: '#f7df1e' },
  { name: 'React',      level: 75, tag: 'Framework',   color: '#63ffc4' },
  { name: 'Node.js',    level: 65, tag: 'Runtime',     color: '#8cc84b' },
  { name: 'Python',     level: 70, tag: 'Language',    color: '#ea80fc' },
];

const SkillCard = ({ skill, index }) => {
  const [animated, setAnimated] = useState(false);
  const [visible, setVisible]   = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 80);
          setTimeout(() => setAnimated(true), index * 80 + 200);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className={`skill-card ${visible ? 'skill-card--visible' : ''}`}
    >
      <div className="skill-card__top">
        <div>
          <span className="skill-card__tag" style={{ color: skill.color, borderColor: `${skill.color}33` }}>
            {skill.tag}
          </span>
          <h3 className="skill-card__name">{skill.name}</h3>
        </div>
        <span className="skill-card__pct" style={{ color: skill.color }}>
          {animated ? skill.level : 0}
          <span>%</span>
        </span>
      </div>

      <div className="skill-card__track">
        <div
          className="skill-card__fill"
          style={{
            width: animated ? `${skill.level}%` : '0%',
            background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
            boxShadow: animated ? `0 0 12px ${skill.color}55` : 'none',
          }}
        />
      </div>

      <div className="skill-card__dots">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="skill-card__dot"
            style={{
              background: i < Math.round(skill.level / 10)
                ? skill.color
                : 'rgba(255,255,255,0.06)',
              boxShadow: i < Math.round(skill.level / 10)
                ? `0 0 6px ${skill.color}88`
                : 'none',
              transitionDelay: animated ? `${i * 40}ms` : '0ms',
              opacity: animated ? 1 : 0,
              transform: animated ? 'scale(1)' : 'scale(0)',
            }}
          />
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTitleVisible(true); },
      { threshold: 0.3 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills">
      <div className="skills__inner">

        <div ref={titleRef} className={`skills__header ${titleVisible ? 'skills__header--visible' : ''}`}>
          <div className="skills__eyebrow">
            <span className="skills__eyebrow-line" />
            <span>Expertise</span>
            <span className="skills__eyebrow-line" />
          </div>
          <h2 className="skills__title">Tech Stack</h2>
          <p className="skills__subtitle">
            Technologies I use to build fast, clean, modern web experiences.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;