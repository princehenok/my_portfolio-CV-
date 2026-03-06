// src/components/sections/Projects.jsx
import { useEffect, useRef, useState } from 'react';
import '../../styles/sections/projects.css';

const projects = [
  {
    title: 'Portfolio Website',
    tag: 'React · CSS',
    year: '2024',
    description: 'A modern React portfolio with smooth animations, responsive design, and a clean dark aesthetic built from scratch.',
    link: '#',
    featured: true,
    index: '01',
  },
  {
    title: 'E-commerce App',
    tag: 'React · Node.js',
    year: '2024',
    description: 'Full-featured e-commerce platform with cart management, auth, product filtering, and a Node.js REST API backend.',
    link: '#',
    featured: false,
    index: '02',
  },
  {
    title: 'Task Manager',
    tag: 'React · LocalStorage',
    year: '2023',
    description: 'Productivity app with CRUD operations, drag-and-drop reordering, priority labels, and persistent local storage.',
    link: '#',
    featured: false,
    index: '03',
  },
  {
    title: 'Blog Platform',
    tag: 'React · Firebase',
    year: '2023',
    description: 'Responsive blog platform with Firebase auth, real-time Firestore database, rich text editing, and comment system.',
    link: '#',
    featured: false,
    index: '04',
  },
];

const ProjectCard = ({ project, i }) => {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), i * 100);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [i]);

  return (
    <div
      ref={ref}
      className={`pc ${visible ? 'pc--visible' : ''} ${project.featured ? 'pc--featured' : ''} ${hovered ? 'pc--hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {project.featured && (
        <div className="pc__featured-badge">Featured</div>
      )}

      <div className="pc__top">
        <span className="pc__index">{project.index}</span>
        <span className="pc__year">{project.year}</span>
      </div>

      <div className="pc__body">
        <div className="pc__tag">{project.tag}</div>
        <h3 className="pc__title">{project.title}</h3>
        <p className="pc__desc">{project.description}</p>
      </div>

      <div className="pc__footer">
        <a href={project.link} className="pc__link">
          <span>View Project</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
        <a href={project.link} className="pc__icon-link" aria-label="Open">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 12L12 2M12 2H6M12 2v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
        </a>
      </div>

      <div className="pc__glow" />
    </div>
  );
};

const Projects = () => {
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
    <section id="projects" className="projects">
      <div className="projects__inner">

        <div
          ref={titleRef}
          className={`projects__header ${titleVisible ? 'projects__header--visible' : ''}`}
        >
          <div className="projects__eyebrow">
            <span className="projects__eyebrow-line" />
            <span>Selected Work</span>
            <span className="projects__eyebrow-line" />
          </div>
          <h2 className="projects__title">My Projects</h2>
          <p className="projects__subtitle">
            A curated selection of things I've built — from side projects to full products.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} i={i} />
          ))}
        </div>

        <div className={`projects__footer ${titleVisible ? 'projects__footer--visible' : ''}`}>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="projects__all">
            <span>See all on GitHub</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 12L12 2M12 2H6M12 2v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;