import { useEffect, useRef } from 'react'
import './About.css'

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('about--visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef}>
      <div className="section-head">
        <div className="section-title">ABOUT</div>
        <div className="section-index mono">03 / 04</div>
      </div>
      <div className="about">
        <div className="about-copy">
          Fullstack developer focused on building products, APIs and systems that solve real-world problems.
        </div>
        <div className="facts">
          <div className="fact">
            <span>BASED IN</span>
            <span>JOINVILLE, BRAZIL</span>
          </div>
          <div className="fact">
            <span>FOCUS</span>
            <span>FULLSTACK DEVELOPMENT</span>
          </div>
          <div className="fact">
            <span>EXPERIENCE</span>
            <span>3+ YEARS</span>
          </div>
          <div className="fact">
            <span>CURRENTLY</span>
            <span>BUILDING / LEARNING / SHIPPING</span>
          </div>
        </div>
      </div>
    </section>
  )
}
