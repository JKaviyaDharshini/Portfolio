import { useEffect, useState } from 'react'
import './App.css'

const PROFILE = {
  name: 'Kaviya Dharshini',
  roles: ['Python Developer', 'WordPress Developer', 'React Learner'],
  headline: 'I build fast, clean web apps & websites.',
  location: 'India',
  email: 'jkaviyadharshini711@gmail.com',
  phone: '+91  9787332827',
  githubUrl: 'https://github.com/JKaviyaDharshini',
  linkedinUrl: 'https://www.linkedin.com/in/kaviya-dharshini-j-',
  photoUrl: '/WhatsApp Image 2026-04-24 at 12.21.24 PM.jpeg',
}

const STATS = []

const FEATURES = [
  {
    title: 'Python',
    desc: 'APIs, automation, data tasks, and clean backend architecture.',
    icon: '🐍',
  },
  {
    title: 'WordPress',
    desc: 'Custom themes, performance, SEO basics, and plugin integrations.',
    icon: '🧩',
  },
  {
    title: 'React',
    desc: 'Modern UI, component-driven development, and good UX.',
    icon: '⚛️',
  },
  {
    title: 'Database',
    desc: 'Schema design, queries, and practical data modeling.',
    icon: '🗄️',
  },
]

const SKILLS = [
  { name: 'Python', icon: '🐍', accent: 'sun', level: 90 },
  { name: 'Django', icon: '🧩', accent: 'ocean', level: 78 },
  { name: 'React', icon: '⚛️', accent: 'violet', level: 72 },
  { name: 'JavaScript', icon: '✨', accent: 'ember', level: 78 },
  { name: 'HTML', icon: '🏗️', accent: 'lime', level: 88 },
  { name: 'CSS', icon: '🎨', accent: 'mint', level: 86 },
  { name: 'WordPress', icon: '🧱', accent: 'ember', level: 84 },
  { name: 'Database', icon: '🗄️', accent: 'ocean', level: 74 },
]

const PROJECT_SECTIONS = [
  {
    title: 'WordPress',
    subtitle: '2 projects',
    projects: [
      {
        title: 'WooCommerce Store - Dress',
        desc: 'WooCommerce store with custom landing pages and performance tuning.',
        accent: 'ember',
        stack: ['WordPress', 'WooCommerce', 'SEO', 'Caching'],
      },
      {
        title: 'WooCommerce Store - DecorThings',
        desc: 'Clean business site with Elementor layout, responsive sections, and on-page SEO.',
        accent: 'lime',
        stack: ['WordPress', 'Elementor', 'Performance', 'SEO'],
      },
    ],
  },
  {
    title: 'Web Development',
    subtitle: '3 projects',
    projects: [
      {
        title: 'Banking Application',
        desc: 'A secure banking application that allows users to manage accounts, transfer money, check balances, and perform online transactions easily.',
        accent: 'violet',
        stack: ['HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/JKaviyaDharshini',
      },
      {
        title: 'Cosmetic Shop Website',
        desc: 'Modern Website, animations, and Pink theme.',
        accent: 'sun',
        stack: ['React', 'Vite', 'CSS'],
        github: 'https://github.com/JKaviyaDharshini',
      },
      {
        title: 'Django Smart Healthcare System ',
        desc: 'Simple Django CRUD app with database integration and clean templates.',
        accent: 'ocean',
        stack: ['Django', 'Python', 'Database'],
        github: 'https://github.com/JKaviyaDharshini',
      },
    ],
  },
]

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'contact']

function useActiveSection() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      { root: null, threshold: [0.2, 0.35, 0.5, 0.65], rootMargin: '-25% 0px -60% 0px' },
    )

    for (const el of sections) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return active
}

function useRevealOnScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    const items = Array.from(document.querySelectorAll('[data-reveal]'))
    if (!items.length) return

    if (prefersReduced) {
      for (const el of items) el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )

    for (const el of items) observer.observe(el)
    return () => observer.disconnect()
  }, [])
}

function Nav({ active }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-text">{PROFILE.name}</span>
        </a>

        <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary">
          {SECTION_IDS.filter((id) => id !== 'contact').map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'nav-link is-active' : 'nav-link'}
              onClick={() => setOpen(false)}
            >
              {id === 'home' ? 'Home' : id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
            Contact
          </a>
        </nav>

        <button
          className={open ? 'nav-toggle is-open' : 'nav-toggle'}
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open ? 'true' : 'false'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

function Badge({ children }) {
  return <span className="badge">{children}</span>
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card accent-${project.accent}`} data-reveal>
      <div className="project-top" aria-hidden="true" />
      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.desc}</p>
        <div className="tags" aria-label="Tech stack">
          {project.stack.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        {project.github ? (
          <div className="project-actions">
            <a className="btn btn-primary" href={project.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        ) : null}
      </div>
    </article>
  )
}

function ProjectSection({ section }) {
  return (
    <div className="project-section" data-reveal>
      <div className="project-section-head">
        <h3 className="project-section-title">{section.title}</h3>
        <div className="project-section-sub">{section.subtitle}</div>
      </div>
      <div className="projects-grid">
        {section.projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </div>
  )
}

function SkillTile({ skill }) {
  return (
    <div className={`skill-tile accent-${skill.accent}`} data-reveal>
      <div className="skill-tile-top" aria-hidden="true" />
      <div className="skill-tile-body">
        <div className="skill-tile-row">
          <div className="skill-tile-icon" aria-hidden="true">
            {skill.icon}
          </div>
          <div className="skill-tile-meta">
            <div className="skill-tile-name">{skill.name}</div>
            <div className="skill-tile-level">{skill.level}%</div>
          </div>
        </div>
        <div className="skill-meter" aria-hidden="true">
          <div className="skill-meter-fill" style={{ width: `${skill.level}%` }} />
        </div>
      </div>
    </div>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const canSend =
    form.name.trim().length >= 2 && form.email.includes('@') && form.message.trim().length >= 10

  const onSubmit = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!canSend || status !== 'idle') return
    setStatus('sending')
    window.setTimeout(() => {
      setStatus('sent')
      window.setTimeout(() => {
        setStatus('idle')
        setForm({ name: '', email: '', message: '' })
      }, 2200)
    }, 700)
  }

  return (
    <form className="form" onSubmit={onSubmit} action="https://formsubmit.co/jkaviyadharshini711@gmail.com" method="POST" data-reveal>
      <div className="form-row">
        <label className="label">
          Name
          <input
            className="input"
            value={form.name}
            onChange={(e) => setForm((v) => ({ ...v, name: e.target.value }))}
            placeholder="Your name"
            autoComplete="name"
            name="name"
          />
        </label>
        <label className="label">
          Email
          <input
            className="input"
            value={form.email}
            onChange={(e) => setForm((v) => ({ ...v, email: e.target.value }))}
            placeholder="you@email.com"
            autoComplete="email"
            name="email"
          />
        </label>
      </div>
      <label className="label">
        Message
        <textarea
          className="textarea"
          value={form.message}
          onChange={(e) => setForm((v) => ({ ...v, message: e.target.value }))}
          placeholder="Tell me about your project..."
          rows={5}
          name="message"
        />
      </label>
      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={!canSend || status !== 'idle'}>
          {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent!' : 'Send Message'}
        </button>
        <div className={status === 'sent' ? 'form-success is-show' : 'form-success'} role="status">
          Message sent successfully. I’ll reply soon!
        </div>
      </div>
    </form>
  )
}

export default function App() {
  const active = useActiveSection()
  useRevealOnScroll()

  return (
    <div className="app">
      <div className="bg-grid" aria-hidden="true" />
      <div className="blob blob-a" aria-hidden="true" />
      <div className="blob blob-b" aria-hidden="true" />

      <Nav active={active} />

      <main className="main">
        <section id="home" className="section hero">
          <div className="container hero-inner" data-reveal>
            <div className="hero-left">
              <div className="kicker">
                <span className="k-dot" aria-hidden="true" />
                <span>Available for freelance • {PROFILE.location}</span>
              </div>
              <h1 className="h1">
                {PROFILE.name}
                <span className="accent">.</span>
              </h1>
              <p className="roles">{PROFILE.roles.join(' • ')}</p>
              <p className="lead">{PROFILE.headline}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a className="btn btn-ghost" href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
              <div className="hero-hint">Tip: Update your details in `src/App.jsx`.</div>
            </div>

            <div className="hero-right">
              <div className="avatar" aria-label="Animated avatar">
                <div className="avatar-ring" aria-hidden="true" />
                <div className="avatar-core">
                  <img
                    className="avatar-img"
                    src={encodeURI(PROFILE.photoUrl)}
                    alt={PROFILE.name}
                    loading="lazy"
                  />
                </div>
                <div className="avatar-badges">
                  <Badge>Python</Badge>
                  <Badge>WordPress</Badge>
                </div>
              </div>
              <div className="hero-mini" data-reveal>
                <div className="mini-card">
                  <div className="mini-title">Fast builds</div>
                  <div className="mini-sub">Performance-first</div>
                </div>
                <div className="mini-card">
                  <div className="mini-title">Clean UI</div>
                  <div className="mini-sub">Modern & responsive</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2 className="h2">
                About <span className="accent">Me</span>
              </h2>
              <p className="sub">
                I enjoy building reliable products—from Python APIs to WordPress sites—with clean design
                and real-world performance.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-card" data-reveal>
                <h3 className="card-title">My story</h3>
                <p className="card-text">
                  I started with Python and quickly fell in love with solving problems through code. Over
                  the years, I’ve delivered websites, dashboards, and automation tools for clients and
                  teams—always focusing on speed, clarity, and maintainability.
                </p>
                <div className="stats">
                  {STATS.map((s) => (
                    <div key={s.label} className="stat">
                      <div className="stat-val">{s.value}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="feature-grid">
                {FEATURES.map((f) => (
                  <div key={f.title} className="feature" data-reveal>
                    <div className="feature-icon" aria-hidden="true">
                      {f.icon}
                    </div>
                    <div className="feature-body">
                      <div className="feature-title">{f.title}</div>
                      <div className="feature-desc">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2 className="h2">
                Skills <span className="accent">Stack</span>
              </h2>
              <p className="sub">The core technologies I work with.</p>
            </div>
            <div className="skills-tiles">
              {SKILLS.map((s) => (
                <SkillTile key={s.name} skill={s} />
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2 className="h2">
                Projects <span className="accent">Showcase</span>
              </h2>
              <p className="sub">Grouped by topic—replace demos with your real links.</p>
            </div>
            <div className="project-sections">
              {PROJECT_SECTIONS.map((s) => (
                <ProjectSection key={s.title} section={s} />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2 className="h2">
                Contact <span className="accent">Me</span>
              </h2>
              <p className="sub">Have an idea? Let’s build it. I reply fast.</p>
            </div>

            <div className="contact-grid">
              <div className="contact-card" data-reveal>
                <h3 className="card-title">Reach out</h3>
                <div className="contact-list">
                  <a className="contact-item" href={`mailto:${PROFILE.email}`}>
                    <span className="contact-k">Email</span>
                    <span className="contact-v">{PROFILE.email}</span>
                  </a>
                  <a className="contact-item" href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>
                    <span className="contact-k">Phone</span>
                    <span className="contact-v">{PROFILE.phone}</span>
                  </a>
                  <a className="contact-item" href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
                    <span className="contact-k">LinkedIn</span>
                    <span className="contact-v">Connect</span>
                  </a>
                  <a className="contact-item" href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
                    <span className="contact-k">GitHub</span>
                    <span className="contact-v">Follow</span>
                  </a>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="container footer-inner">
            <div className="footer-left">© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</div>
            <div className="footer-right">
              <a href="#home">Back to top</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
