import { useEffect, useMemo, useRef, useState } from 'react';
import type { IconType } from 'react-icons';
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaMoon,
  FaSun,
} from 'react-icons/fa';
import {
  MdBuildCircle,
  MdCloudQueue,
  MdDesignServices,
  MdDevices,
  MdSecurity,
  MdTrendingUp,
} from 'react-icons/md';
import { HiBars3, HiChevronLeft, HiChevronRight, HiXMark } from 'react-icons/hi2';
import type { Project, Service } from './data/portfolioData';
import {
  contact,
  experiences,
  navItems,
  profile,
  projects,
  services,
  socialLinks,
  technologies,
  testimonials,
} from './data/portfolioData';

type Theme = 'dark' | 'light';

const socialIconMap: Record<string, IconType> = {
  LinkedIn: FaLinkedinIn,
  GitHub: FaGithub,
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
};

const serviceIconMap: Record<Service['icon'], IconType> = {
  devices: MdDevices,
  performance: MdTrendingUp,
  cloud: MdCloudQueue,
  design: MdDesignServices,
  security: MdSecurity,
  testing: MdBuildCircle,
};

const initialsFromName = (name: string): string => {
  const parts = name.trim().split(' ').filter(Boolean);
  if (parts.length === 0) {
    return '';
  }
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? '' : '';
  return `${first}${last}`.toUpperCase();
};

const techFallback = (name: string): string => {
  const cleaned = name
    .replace(/[^a-zA-Z0-9 ]/g, '')
    .split(' ')
    .filter(Boolean);
  if (cleaned.length > 1) {
    return `${cleaned[0][0]}${cleaned[1][0]}`.toUpperCase();
  }
  return cleaned[0]?.slice(0, 2).toUpperCase() ?? 'TS';
};

const toAssetUrl = (path: string): string => {
  if (/^https?:\/\//.test(path)) {
    return path;
  }
  const trimmedBase = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const trimmedPath = path.replace(/^\/+/, '');
  return `${trimmedBase}/${trimmedPath}`;
};

function App() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(navItems[0].id);
  const [typedAbout, setTypedAbout] = useState('');
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [profileImageMissing, setProfileImageMissing] = useState(false);
  const [techImageErrors, setTechImageErrors] = useState<Record<string, boolean>>({});

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const activeTestimonial = testimonials[testimonialIndex];

  const socialItems = useMemo(
    () =>
      socialLinks.map((social) => ({
        ...social,
        Icon: socialIconMap[social.label],
      })),
    [],
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    let index = 0;
    const typingInterval = window.setInterval(() => {
      index += 1;
      setTypedAbout(profile.about.slice(0, index));
      if (index >= profile.about.length) {
        window.clearInterval(typingInterval);
      }
    }, 16);

    return () => {
      window.clearInterval(typingInterval);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: '-30% 0px -45% 0px',
      },
    );

    navItems.forEach((item) => {
      const section = sectionRefs.current[item.id];
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', onEscape);
    return () => {
      window.removeEventListener('keydown', onEscape);
    };
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      return;
    }
    document.body.style.overflow = '';
  }, [selectedProject]);

  const scrollToSection = (id: string) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  const nextTestimonial = () => {
    setTestimonialIndex((current) => (current + 1) % testimonials.length);
  };

  const previousTestimonial = () => {
    setTestimonialIndex((current) =>
      current === 0 ? testimonials.length - 1 : current - 1,
    );
  };

  const setSectionRef = (id: string) => (element: HTMLElement | null) => {
    sectionRefs.current[id] = element;
  };

  return (
    <div className="app-shell">
      <div className="ambient-orb orb-a" aria-hidden="true" />
      <div className="ambient-orb orb-b" aria-hidden="true" />
      <div className="ambient-orb orb-c" aria-hidden="true" />

      <header className="site-header">
        <div className="glass nav-wrapper">
          <button
            type="button"
            className="logo-button"
            onClick={() => scrollToSection('about')}
            aria-label="Go to About Me"
          >
            {profile.shortName}
          </button>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="cv-button" href={profile.cvUrl} target="_blank" rel="noreferrer">
              CV
            </a>
            <button
              type="button"
              className="theme-button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </button>
            <button
              type="button"
              className="menu-button"
              onClick={() => setMenuOpen((current) => !current)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <HiXMark /> : <HiBars3 />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="about" ref={setSectionRef('about')} className="section about-section">
          <div className="section-title-row">
            <h2>
              About <span>Me</span>
            </h2>
          </div>

          <div className="about-layout">
            <div className="profile-visual">
              {profileImageMissing ? (
                <div className="profile-fallback">{profile.shortName}</div>
              ) : (
                <img
                  src={toAssetUrl(profile.profileImagePath)}
                  alt="Kaung Khant Shein Oo"
                  onError={() => setProfileImageMissing(true)}
                />
              )}
            </div>

            <div className="glass about-copy">
              <h1>
                <span>{profile.fullNameTop}</span>
                <span>{profile.fullNameBottom}</span>
              </h1>

              <p className="typing-text">
                {typedAbout}
                <span className="typing-cursor" aria-hidden="true">
                  |
                </span>
              </p>

              <div className="social-row">
                {socialItems.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    className="social-link"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                  >
                    <social.Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="tech-section">
            <h3>Technologies & Tools</h3>
            <div className="tech-grid" role="list">
              {technologies.map((tech) => (
                <div key={tech.name} className="tech-chip" role="listitem">
                  <div className="tech-icon-wrap">
                    {techImageErrors[tech.name] ? (
                      <span>{techFallback(tech.name)}</span>
                    ) : (
                      <img
                        src={toAssetUrl(tech.assetPath)}
                        alt={`${tech.name} logo`}
                        onError={() =>
                          setTechImageErrors((current) => ({ ...current, [tech.name]: true }))
                        }
                      />
                    )}
                  </div>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" ref={setSectionRef('services')} className="section">
          <div className="section-title-row">
            <h2>
              <span>Services</span>
            </h2>
          </div>

          <div className="card-grid services-grid">
            {services.map((service) => {
              const Icon = serviceIconMap[service.icon];
              return (
                <article key={service.title} className="glass info-card service-card">
                  <div className="service-icon">
                    <Icon />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="testimonials"
          ref={setSectionRef('testimonials')}
          className="section testimonials-section"
        >
          <div className="section-title-row">
            <h2>
              <span>Testimonials</span>
            </h2>
          </div>

          <article className="glass testimonial-card">
            <div className="testimonial-avatar">{initialsFromName(activeTestimonial.name)}</div>
            <h3>{activeTestimonial.name}</h3>
            <p className="testimonial-role">{activeTestimonial.role}</p>
            <blockquote>{activeTestimonial.text}</blockquote>
          </article>

          <div className="testimonial-controls">
            <button
              type="button"
              className="control-button"
              onClick={previousTestimonial}
              aria-label="Previous testimonial"
            >
              <HiChevronLeft />
            </button>

            <div className="dot-row" aria-hidden="true">
              {testimonials.map((item, index) => (
                <button
                  type="button"
                  key={item.name}
                  className={`dot ${index === testimonialIndex ? 'active' : ''}`}
                  onClick={() => setTestimonialIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="control-button"
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <HiChevronRight />
            </button>
          </div>
        </section>

        <section id="experience" ref={setSectionRef('experience')} className="section">
          <div className="section-title-row">
            <h2>
              <span>Experience</span>
            </h2>
          </div>

          <div className="timeline">
            {experiences.map((experience, index) => (
              <div
                key={`${experience.title}-${experience.company}`}
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              >
                <span className={`timeline-dot ${experience.isHighlighted ? 'active' : ''}`} />
                <article className={`experience-card ${experience.isHighlighted ? 'highlighted' : 'glass'}`}>
                  <h3>{experience.title}</h3>
                  <p className="company">{experience.company}</p>
                  <p className="dates">{experience.dates}</p>
                </article>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" ref={setSectionRef('projects')} className="section">
          <div className="section-title-row">
            <h2>
              <span>Projects</span>
            </h2>
          </div>

          <div className="card-grid projects-grid">
            {projects.map((project) => (
              <button
                key={project.title}
                type="button"
                className="glass info-card project-card"
                onClick={() => setSelectedProject(project)}
              >
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <span className="view-pill">View Details</span>
              </button>
            ))}
          </div>
        </section>

        <section id="contact" ref={setSectionRef('contact')} className="section contact-section">
          <div className="contact-layout">
            <div className="contact-column">
              <div className="section-title-row left">
                <h2>
                  <span>Contact</span>
                </h2>
              </div>
              <a href={`mailto:${contact.email}`} className="contact-item">
                {contact.email}
              </a>
              <a href={`tel:${contact.phone}`} className="contact-item">
                {contact.phone}
              </a>
              <p className="copyright">
                COPYRIGHT {new Date().getFullYear()} | ALL RIGHTS RESERVED
              </p>
            </div>

            <div className="contact-column social-column">
              <h3>SOCIAL</h3>
              <div className="social-row">
                {socialItems.map((social) => (
                  <a
                    key={`contact-${social.label}`}
                    href={social.url}
                    className="social-link"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                  >
                    <social.Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {selectedProject ? (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dialog-title"
          onClick={() => setSelectedProject(null)}
        >
          <article className="modal-panel" onClick={(event) => event.stopPropagation()}>
            <header className="modal-header">
              <h3 id="project-dialog-title">{selectedProject.title}</h3>
              <button
                type="button"
                className="close-button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <HiXMark />
              </button>
            </header>
            <div className="modal-content">
              <h4>Project Description</h4>
              <p>{selectedProject.description}</p>
            </div>
          </article>
        </div>
      ) : null}
    </div>
  );
}

export default App;
