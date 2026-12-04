import { useEffect, useRef } from 'react'
import './Work.css'

interface Project {
  num: string
  name: string
  title: string
  desc: string
  tags: string
  artClass: string
  artLabel: string
  imageSrc?: string
}

const projects: Project[] = [
  {
    num: '01',
    name: 'WALYT',
    title: 'WALYT',
    desc: 'A clearer view of your money.',
    tags: 'React / Supabase / Vercel',
    artClass: 'walyt',
    artLabel: 'PRODUCT INTERFACE / WALYT',
    imageSrc: '/projects/walyt/insights.png',
  },
]

interface MoreWork {
  name: string
  context: string
  desc: string
  stack: string
  impact?: string
  href?: string
}

const moreWork: MoreWork[] = [
  {
    name: 'Freight Payment Module',
    context: 'Alfa Transportes · In production',
    desc: 'Backend service integrated with the TMS: groups trips by vehicle and owner into freight contracts (carta-frete), calculates payment and income tax for individual contractors and generates the contract document. Work is pulled from a database-backed queue in a containerized worker, with daily reports for validation.',
    stack: 'Python · PostgreSQL · SQL · Docker',
    impact: '~12,500 trips → ~700 contracts / month · runs every 10 min',
  },
  {
    name: 'Project Management Platform',
    context: 'Freelance client',
    impact: '34-table data model · 27 API route modules',
    desc: 'Complete operations platform: projects managed through stages, file attachments, PDF generation, trip logistics (lodging, tickets, vehicles), a shared calendar and a planner for team demands — backed by a REST API with JWT auth and role- and permission-based access control.',
    stack: 'Next.js · TypeScript · Fastify · Drizzle · PostgreSQL · Zod · S3',
  },
  {
    name: 'Raízes do Nordeste API',
    context: 'Backend / Final project',
    desc: 'Food service REST API with layered architecture, role-based JWT auth and versioned migrations — orders, inventory, payments, loyalty and auditing.',
    stack: 'Java 21 · Spring Boot · Spring Security · JWT · PostgreSQL · Flyway',
    href: 'https://github.com/vieroo/projeto-back-end',
  },
  {
    name: 'AI-Generated KPI Reports',
    context: 'Alfa Transportes · Prototype',
    desc: 'A bot opens the Power BI dashboards, captures the previous day\'s charts, has the OpenAI API turn them into a KPI analysis and sends it to managers on WhatsApp. Built and validated end to end; paused when I moved to another project.',
    stack: 'Python · BotCity (RPA) · OpenAI API (vision) · WhatsApp Web',
    impact: 'Daily · previous-day KPIs, already analyzed',
  },
  {
    name: 'Fiscal Document Processing',
    context: 'Alfa Transportes',
    desc: 'Invoice (XML) ingestion that extracts and structures fiscal and product data, plus RPA bots that upload documents to external systems.',
    stack: 'Python · BotCity · SQL',
    impact: '~3,000 invoices / day · ~400 receipts uploaded / day',
  },
]

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('work--visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const items = sectionRef.current?.querySelectorAll('.work')
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="work" ref={sectionRef}>
      <div className="section-head">
        <div className="section-title">SELECTED WORK</div>
        <div className="section-index mono">02 / 05</div>
      </div>

      <div className="works">
        {projects.map((project) => (
          <article key={project.title} className="work">
            <div className="work-num mono">
              <span className="work-num-cyan">{project.num}</span> / {project.name}
            </div>
            <div className="work-body">
              <div className="work-top">
                <h2>{project.name === 'WALYT' ? <a href="/projects/walyt">{project.title} ↗</a> : project.title}</h2>
                <div className="work-desc">
                  {project.desc}
                  <br />
                  <br />
                  {project.tags}
                </div>
              </div>

              {project.name === 'WALYT' && <a className="project-link mono" href="/projects/walyt">EXPLORE PROJECT ↗</a>}
              <div className={`project-art ${project.artClass}`}>
                {project.imageSrc ? (
                  <img
                    src={project.imageSrc}
                    alt={`${project.title} — ${project.desc}`}
                    className="project-art-img"
                    loading="lazy"
                  />
                ) : (
                  <div className="mock">
                    <div className="bar"></div>
                    <div className="rows">
                      <div className="row"></div>
                      <div className="row"></div>
                      <div className="row"></div>
                      <div className="row"></div>
                    </div>
                  </div>
                )}
                <div className="art-label mono">{project.artLabel}</div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="more-work">
        <div className="more-work-head mono">MORE WORK</div>
        <ul className="more-work-list">
          {moreWork.map((item, i) => {
            const Tag = item.href ? 'a' : 'div'
            return (
              <li key={item.name}>
                <Tag
                  className="more-work-row"
                  {...(item.href ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="more-work-num mono">{String(i + 2).padStart(2, '0')}</span>
                  <div className="more-work-main">
                    <h3>
                      {item.name}
                      {item.href && <span className="more-work-arrow"> ↗</span>}
                    </h3>
                    <span className="more-work-context mono">{item.context}</span>
                  </div>
                  <div className="more-work-info">
                    <p>{item.desc}</p>
                    {item.impact && <p className="more-work-impact mono">{item.impact}</p>}
                    <p className="more-work-stack mono">{item.stack}</p>
                  </div>
                </Tag>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
