import { useEffect, useRef } from 'react'
import './Work.css'

interface Project {
  id: string
  number: string
  title: string
  tagline: string
  description: string
  image: string
  category: string
  stack: string
  linkText: string
  linkUrl: string
  layout: 'wide' | 'offset' | 'accent'
}

const projects: Project[] = [
  {
    id: 'walyt',
    number: '01',
    title: 'WALYT',
    tagline: 'Personal finance, without the friction.',
    description:
      'Full-stack financial tracking suite featuring intelligent expense categorization, multi-currency accounting, and real-time cashflow analytics.',
    image: '/walyt.jpg',
    category: 'FINANCE / AI / SAAS',
    stack: 'NEXT.JS / TYPESCRIPT / SUPABASE',
    linkText: 'VIEW CASE STUDY →',
    linkUrl: '#walyt',
    layout: 'wide',
  },
  {
    id: 'sif',
    number: '02',
    title: 'SIF',
    tagline: 'Enterprise software for complex operations.',
    description:
      'Distributed operational control center for server fleet telemetry, automated node pipeline execution, and high-volume audit logging.',
    image: '/sif.jpg',
    category: 'ENTERPRISE / SAAS',
    stack: 'NEXT.JS / NODE.JS / POSTGRESQL',
    linkText: 'VIEW PROJECT →',
    linkUrl: '#sif',
    layout: 'offset',
  },
  {
    id: 'pulse',
    number: '03',
    title: 'PULSE',
    tagline: 'High-throughput API gateway & event pipeline.',
    description:
      'Sub-millisecond routing engine processing 14M+ events/hr with automated circuit breaking, real-time health telemetry, and zero-downtime deploys.',
    image: '/pulse.jpg',
    category: 'SYSTEMS / INFRASTRUCTURE',
    stack: 'PYTHON / FASTAPI / REDIS / DOCKER',
    linkText: 'VIEW REPO ↗',
    linkUrl: '#pulse',
    layout: 'accent',
  },
]

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('work-card--visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    const cards = sectionRef.current?.querySelectorAll('.work-card')
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section className="work" id="work" ref={sectionRef} aria-label="Selected Work">
      <div className="work__inner">
        {/* --- SECTION HEADER --- */}
        <header className="work__header">
          <div className="work__header-meta">
            <span className="work__section-num">01</span>
            <span className="work__section-tag">// SELECTED WORK</span>
          </div>
          <h2 className="work__title">FEATURED PROJECTS</h2>
        </header>

        {/* --- PROJECTS LIST --- */}
        <div className="work__list">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`work-card work-card--${project.layout}`}
              id={`project-${project.id}`}
            >
              {/* LAYOUT A: WIDE (FULL WIDTH EDITORIAL FRAME) */}
              {project.layout === 'wide' && (
                <div className="work-card__content work-card__content--wide">
                  <div className="work-card__top">
                    <div className="work-card__header-line">
                      <span className="work-card__num">{project.number}</span>
                      <span className="work-card__category">{project.category}</span>
                    </div>
                    <h3 className="work-card__title">{project.title}</h3>
                    <p className="work-card__tagline">{project.tagline}</p>
                  </div>

                  <div className="work-card__image-container">
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot — ${project.tagline}`}
                      className="work-card__image"
                      loading="lazy"
                    />
                    <div className="work-card__image-overlay"></div>
                  </div>

                  <div className="work-card__footer">
                    <p className="work-card__desc">{project.description}</p>
                    <div className="work-card__bottom-meta">
                      <span className="work-card__stack">{project.stack}</span>
                      <a href={project.linkUrl} className="work-card__link">
                        {project.linkText}
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* LAYOUT B: OFFSET (MAGAZINE SPREAD) */}
              {project.layout === 'offset' && (
                <div className="work-card__content work-card__content--offset">
                  <div className="work-card__info-col">
                    <div className="work-card__num">{project.number}</div>
                    <h3 className="work-card__title">{project.title}</h3>
                    <p className="work-card__tagline">{project.tagline}</p>
                    <p className="work-card__desc">{project.description}</p>
                    <div className="work-card__meta-group">
                      <span className="work-card__category">{project.category}</span>
                      <span className="work-card__stack">{project.stack}</span>
                    </div>
                    <a href={project.linkUrl} className="work-card__link">
                      {project.linkText}
                    </a>
                  </div>

                  <div className="work-card__visual-col">
                    <div className="work-card__image-container">
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot — ${project.tagline}`}
                        className="work-card__image"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* LAYOUT C: ACCENT (EDITORIAL CYAN / MAGENTA PANEL INTERVENTION) */}
              {project.layout === 'accent' && (
                <div className="work-card__content work-card__content--accent">
                  <div className="work-card__accent-banner">
                    <div className="work-card__accent-header">
                      <span className="work-card__num work-card__num--accent">
                        {project.number}
                      </span>
                      <span className="work-card__category work-card__category--accent">
                        {project.category}
                      </span>
                    </div>

                    <div className="work-card__accent-body">
                      <h3 className="work-card__title work-card__title--accent">
                        {project.title}
                      </h3>
                      <p className="work-card__tagline work-card__tagline--accent">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="work-card__accent-visual">
                      <div className="work-card__image-container work-card__image-container--accent">
                        <img
                          src={project.image}
                          alt={`${project.title} screenshot — ${project.tagline}`}
                          className="work-card__image"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    <div className="work-card__accent-footer">
                      <p className="work-card__desc work-card__desc--accent">
                        {project.description}
                      </p>
                      <div className="work-card__accent-meta">
                        <span className="work-card__stack work-card__stack--accent">
                          {project.stack}
                        </span>
                        <a href={project.linkUrl} className="work-card__link work-card__link--accent">
                          {project.linkText}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
