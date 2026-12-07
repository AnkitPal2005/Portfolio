import { useState, useEffect, useRef } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaDownload, FaCopy, FaCheck, FaArrowRight, FaArrowUp,
} from 'react-icons/fa';
import './App.css';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const profile = {
  name: 'Ankit Pal',
  role: 'Software Engineer',
  company: 'WottaCore Digital Solutions',
  intro:
    'Full stack developer building production web applications with ASP.NET Core, Angular, React and Node.js — from database design and secure APIs to the interfaces people use every day.',
  about: [
    'I am a Software Engineer at WottaCore Digital Solutions, where I build and maintain enterprise web applications using ASP.NET Core, Angular, SQL Server and PostgreSQL.',
    'My work spans frontend development, backend API design, database modelling, authentication systems, bug fixing and manual testing on live production applications. I enjoy turning real-world problems into reliable software, and I keep sharpening my engineering skills through hands-on projects.',
  ],
  email: 'ap70232789@gmail.com',
  phone: '+91 88180 65531',
  phoneRaw: '+918818065531',
  location: 'Yamunanagar, Haryana, India',
  github: 'https://github.com/AnkitPal2005',
  linkedin: 'https://www.linkedin.com/in/ankit-pal-971859280',
  resume: '/resume/Ankit_Pal_Resume.pdf',
  photo: '/images/AnkitPhoto.jpg',
};

const skills = [
  {
    group: 'Frontend',
    items: ['Angular', 'React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'jQuery', 'Razor Views'],
  },
  {
    group: 'Backend',
    items: ['ASP.NET Core MVC', 'ASP.NET Core Web API', 'C#', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    group: 'Databases',
    items: ['SQL Server', 'PostgreSQL', 'MongoDB', 'Dapper'],
  },
  {
    group: 'Security & Tools',
    items: ['ASP.NET Core Identity', 'JWT', 'Role-Based Authorization', 'Git', 'GitHub', 'Manual Testing', 'Bug Tracking'],
  },
];

const experience = [
  {
    role: 'Software Engineer',
    company: 'WottaCore Digital Solutions',
    period: 'Mar 2026 — Present',
    current: true,
    points: [
      'Build enterprise web applications with ASP.NET Core and Angular.',
      'Design secure REST APIs, role-based authentication and database schemas.',
      'Optimise SQL Server and PostgreSQL queries for production workloads.',
      'Ship features with product and development teams in an Agile workflow.',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'WottaCore Digital Solutions',
    period: 'Jan 2026 — Mar 2026',
    points: [
      'Developed Angular components and pages for dynamic user portals.',
      'Worked on ASP.NET Core backend services and database design.',
      'Handled API integration, feature enhancements and manual testing on production apps.',
    ],
  },
  {
    role: 'Industrial Trainee',
    company: 'CodeQuotient',
    period: 'Jul 2025 — Sep 2025',
    points: [
      'Built full stack applications with Node.js, Express.js and MongoDB.',
      'Developed responsive interfaces and REST APIs on sprint schedules.',
    ],
  },
  {
    role: 'Summer Trainee',
    company: 'CodeQuotient',
    period: 'Jul 2024 — Aug 2024',
    points: [
      'Strengthened fundamentals in HTML5, CSS3 and modern JavaScript.',
      'Built mini projects including a stopwatch and an online code compiler.',
    ],
  },
];

const education = [
  {
    degree: 'Bachelor of Computer Applications',
    field: 'Cloud Technology & Information Security',
    institution: 'Kurukshetra University',
    period: '2023 — Present',
    grade: '8.67 CGPA',
  },
  {
    degree: 'Senior Secondary (Non-Medical)',
    field: 'Physics, Chemistry, Mathematics',
    institution: 'Govt Model Sanskriti Sr Sec School, Chhachhrauli',
    period: '2022 — 2023',
    grade: '60%',
  },
  {
    degree: 'Secondary Education',
    field: 'General Studies',
    institution: 'Guru Nanak Public School, Chhachhrauli',
    period: '2020 — 2021',
    grade: '93%',
  },
];

const projects = [
  {
    title: 'School Management System',
    description:
      'An education ERP for managing academic workflows, with separate portals for admins, teachers and students.',
    highlights: ['Role-based authentication', 'Attendance & notes', 'Dashboards and reports', 'PDF generation'],
    tech: ['ASP.NET Core MVC', 'Dapper', 'SQL Server', 'Identity'],
    category: 'ASP.NET Core',
    github: 'https://github.com/AnkitPal2005',
  },
  {
    title: 'Teacher Management System',
    description:
      'An administration tool for managing teacher records with validation, search and filtering.',
    highlights: ['CRUD operations', 'Server-side validation', 'Search & filters', 'Responsive UI'],
    tech: ['ASP.NET Core MVC', 'Dapper', 'SQL Server'],
    category: 'ASP.NET Core',
    github: 'https://github.com/AnkitPal2005',
  },
  {
    title: 'Resume Builder',
    description:
      'A template-based resume designer that turns user input into a formatted, downloadable resume.',
    highlights: ['Dynamic resume creation', 'Template-based layouts', 'PDF export'],
    tech: ['ASP.NET Core MVC', 'SQL Server', 'jQuery'],
    category: 'ASP.NET Core',
    github: 'https://github.com/AnkitPal2005',
  },
  {
    title: 'Text Editor',
    description:
      'A rich text editor with formatting tools and secure, persistent document storage.',
    highlights: ['Rich text editing', 'Formatting toolbar', 'Secure storage'],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    category: 'React / Node',
    github: 'https://github.com/AnkitPal2005/Text-Editor',
  },
  {
    title: 'Schedule Sync',
    description:
      'A conflict-free staff timetable manager with a leave approval workflow.',
    highlights: ['Timetable management', 'Leave approvals', 'Role-based access'],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    category: 'React / Node',
    github: 'https://github.com/AnkitPal2005/time-table-mng',
  },
];

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const filters = ['All', 'ASP.NET Core', 'React / Node'];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <motion.header className="section-head" {...reveal}>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </motion.header>
        {children}
      </div>
    </section>
  );
}

function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const sectionIds = ['home', ...navItems.map((n) => n.id)];

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [copied, setCopied] = useState('');
  const [toast, setToast] = useState('');
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const toastTimer = useRef();
  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2600);
  };

  const copy = (text, label) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(label);
      showToast(`${label} copied to clipboard`);
      window.setTimeout(() => setCopied(''), 2600);
    });
  };

  const visibleProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        {/* Navigation */}
        <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
          <div className="container nav__inner">
            <a href="#home" className="nav__brand" onClick={() => setMenuOpen(false)}>
              <span className="nav__mark">AP</span>
              <span>Ankit Pal</span>
            </a>

            <ul className={`nav__links ${menuOpen ? 'is-open' : ''}`}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={active === item.id ? 'is-active' : ''}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="nav__cta-mobile">
                <a href={profile.resume} download="Ankit_Pal_Resume.pdf" className="btn btn--primary">
                  Resume <FaDownload />
                </a>
              </li>
            </ul>

            <a href={profile.resume} download="Ankit_Pal_Resume.pdf" className="btn btn--ghost btn--sm nav__cta">
              Resume <FaDownload />
            </a>

            <button
              className={`nav__toggle ${menuOpen ? 'is-open' : ''}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span /><span />
            </button>
          </div>
        </nav>

        {/* Hero */}
        <header id="home" className="hero">
          <div className="hero__backdrop" aria-hidden="true" />
          <div className="container hero__grid">
            <motion.div
              className="hero__text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="status">
                <span className="status__dot" />
                {profile.role} at {profile.company}
              </span>
              <h1>
                Hi, I'm {profile.name}.
                <span className="hero__sub">I build reliable web applications.</span>
              </h1>
              <p className="hero__intro">{profile.intro}</p>

              <div className="hero__actions">
                <a href="#projects" className="btn btn--primary">
                  View my work <FaArrowRight />
                </a>
                <a
                  href={profile.resume}
                  download="Ankit_Pal_Resume.pdf"
                  className="btn btn--ghost"
                  onClick={() => showToast('Downloading resume…')}
                >
                  Download resume <FaDownload />
                </a>
              </div>

              <div className="hero__social">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
                <a href={`mailto:${profile.email}`} aria-label="Email"><FaEnvelope /></a>
                <span className="hero__location"><FaMapMarkerAlt /> {profile.location}</span>
              </div>
            </motion.div>

            <motion.div
              className="hero__photo"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
            </motion.div>
          </div>
        </header>

        {/* About */}
        <Section id="about" eyebrow="About" title="A little about me">
          <div className="about">
            <motion.div className="about__text" {...reveal}>
              {profile.about.map((p, i) => <p key={i}>{p}</p>)}
            </motion.div>
            <motion.dl className="stats" {...reveal}>
              <div className="stat">
                <dt>BCA CGPA</dt>
                <dd>8.67</dd>
              </div>
              <div className="stat">
                <dt>Featured projects</dt>
                <dd>{projects.length}</dd>
              </div>
              <div className="stat">
                <dt>Roles & trainings</dt>
                <dd>{experience.length}</dd>
              </div>
              <div className="stat">
                <dt>Core stack</dt>
                <dd className="stat__text">.NET · Angular</dd>
              </div>
            </motion.dl>
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" eyebrow="Experience" title="Where I've worked">
          <ol className="timeline">
            {experience.map((job, i) => (
              <motion.li key={i} className="timeline__item" {...reveal}>
                <div className="timeline__meta">
                  <span className="timeline__period">{job.period}</span>
                  {job.current && <span className="tag tag--accent">Current</span>}
                </div>
                <div className="timeline__body">
                  <h3>{job.role}</h3>
                  <p className="timeline__org">{job.company}</p>
                  <ul>
                    {job.points.map((pt, j) => <li key={j}>{pt}</li>)}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>

          <h3 className="subhead">Education</h3>
          <div className="edu">
            {education.map((e, i) => (
              <motion.article key={i} className="card edu__card" {...reveal}>
                <span className="timeline__period">{e.period}</span>
                <h4>{e.degree}</h4>
                <p className="edu__field">{e.field}</p>
                <p className="edu__school">{e.institution}</p>
                <span className="tag">{e.grade}</span>
              </motion.article>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" eyebrow="Projects" title="Things I've built">
          <div className="filters" role="tablist">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`filters__btn ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <motion.div layout className="projects">
            {visibleProjects.map((p) => (
              <motion.article
                layout
                key={p.title}
                className="card project"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <div className="project__top">
                  <span className="project__category">{p.category}</span>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project__link"
                    aria-label={`${p.title} on GitHub`}
                  >
                    <FaGithub />
                  </a>
                </div>
                <h3>{p.title}</h3>
                <p className="project__desc">{p.description}</p>
                <ul className="project__highlights">
                  {p.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <div className="project__tech">
                  {p.tech.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </Section>

        {/* Skills */}
        <Section id="skills" eyebrow="Skills" title="Tools I work with">
          <div className="skills">
            {skills.map((s) => (
              <motion.div key={s.group} className="skills__row" {...reveal}>
                <h3>{s.group}</h3>
                <div className="skills__items">
                  {s.items.map((it) => <span key={it} className="tag tag--lg">{it}</span>)}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container">
            <motion.div className="contact" {...reveal}>
              <span className="eyebrow">Contact</span>
              <h2>Let's build something together.</h2>
              <p className="contact__lead">
                I'm open to full stack and .NET roles, freelance work and collaborations.
                The quickest way to reach me is by email.
              </p>

              <div className="contact__rows">
                <div className="contact__row">
                  <FaEnvelope className="contact__icon" />
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <button
                    className="icon-btn"
                    onClick={() => copy(profile.email, 'Email')}
                    aria-label="Copy email"
                  >
                    {copied === 'Email' ? <FaCheck /> : <FaCopy />}
                  </button>
                </div>
                <div className="contact__row">
                  <FaPhone className="contact__icon" />
                  <a href={`tel:${profile.phoneRaw}`}>{profile.phone}</a>
                  <button
                    className="icon-btn"
                    onClick={() => copy(profile.phoneRaw, 'Phone number')}
                    aria-label="Copy phone number"
                  >
                    {copied === 'Phone number' ? <FaCheck /> : <FaCopy />}
                  </button>
                </div>
              </div>

              <div className="contact__actions">
                <a href={`mailto:${profile.email}`} className="btn btn--primary">
                  Send an email <FaArrowRight />
                </a>
                <a
                  href={profile.resume}
                  download="Ankit_Pal_Resume.pdf"
                  className="btn btn--ghost"
                  onClick={() => showToast('Downloading resume…')}
                >
                  Download resume <FaDownload />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="container footer__inner">
            <p>© {new Date().getFullYear()} Ankit Pal</p>
            <div className="footer__links">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><FaEnvelope /></a>
              <a href="#home" aria-label="Back to top"><FaArrowUp /></a>
            </div>
          </div>
        </footer>

        {toast && (
          <div className="toast" role="status">
            <FaCheck /> {toast}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
