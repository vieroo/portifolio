import { useEffect, useRef } from 'react'
import './Experience.css'

interface Role {
  period: string
  title: string
  formal: string
  points: string[]
  current?: boolean
}

const roles: Role[] = [
  {
    period: 'APR 2026 — NOW',
    title: 'Mid-level Fullstack Developer',
    formal: 'Systems Analyst',
    current: true,
    points: [
      'Owning TMS features end to end — requirements with business teams, technical design, implementation and testing.',
      'Designing and building backend services and Flask REST APIs for the internal ecosystem, encoding complex business and financial rules.',
      'Optimizing PostgreSQL queries and data models to keep systems fast on high-volume logistics data.',
      'Testing with pytest and shipping through a CI/CD pipeline — Git webhooks triggering Jenkins builds.',
      'Integrating the OpenAI API into internal software for text extraction, and prototyping AI-generated KPI reports.',
    ],
  },
  {
    period: 'AUG 2023 — APR 2026',
    title: 'Junior Fullstack Developer',
    formal: 'Systems Analyst',
    points: [
      'Migrated features from a legacy desktop application to a new web platform.',
      'Built API integrations with customer systems to send shipment tracking events — each built for a different platform, payload format and authentication method, handling from dozens to hundreds of events per customer per day.',
      'Built complementary Python applications to fill functional gaps in the core system.',
      'Wrote SQL for data analysis, reporting and business rules.',
    ],
  },
  {
    period: 'MAY 2022 — AUG 2023',
    title: 'Technical Support',
    formal: 'Support Assistant',
    points: [
      'Diagnosed system and infrastructure issues — first contact with maintaining internal applications and the entry point into development.',
    ],
  },
]

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('experience--visible')
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={sectionRef}>
      <div className="section-head">
        <div className="section-title">EXPERIENCE</div>
        <div className="section-index mono">04 / 05</div>
      </div>

      <div className="experience">
        <div className="experience-company">
          <span className="mono">ALFA TRANSPORTES</span>
          <span className="mono">LOGISTICS · JOINVILLE, BR</span>
        </div>

        <ol className="experience-list">
          {roles.map((role) => (
            <li key={role.title} className={`role-item${role.current ? ' role-item--current' : ''}`}>
              <div className="role-period mono">{role.period}</div>
              <div>
                <h3>{role.title}</h3>
                <div className="role-formal mono">{role.formal}</div>
                <ul>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
