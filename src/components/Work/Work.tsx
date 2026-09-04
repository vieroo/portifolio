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
    desc: 'Personal finance, without the friction.',
    tags: 'Finance / AI / SaaS',
    artClass: 'walyt',
    artLabel: 'PRODUCT INTERFACE / WALYT',
    imageSrc: '/walyt.png',
  },
  {
    num: '02',
    name: 'SIF',
    title: 'SIF',
    desc: 'Enterprise software for complex operations.',
    tags: 'Enterprise / SaaS',
    artClass: 'sif',
    artLabel: 'SYSTEM INTERFACE / SIF',
    imageSrc: '/sif.jpg',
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
        <div className="section-index mono">02 / 04</div>
      </div>

      <div className="works">
        {projects.map((project) => (
          <article key={project.title} className="work">
            <div className="work-num mono">
              <span className="work-num-cyan">{project.num}</span> / {project.name}
            </div>
            <div className="work-body">
              <div className="work-top">
                <h2>{project.title}</h2>
                <div className="work-desc">
                  {project.desc}
                  <br />
                  <br />
                  {project.tags}
                </div>
              </div>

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
    </section>
  )
}
