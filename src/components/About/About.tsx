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
        <div className="section-index mono">03 / 05</div>
      </div>
      <div className="about">
        <div className="about-copy">
          Software engineer building web platforms, APIs and integrations end to end — core systems for high-volume logistics at work, and products of my own on the side.
        </div>
        <div className="facts">
          <div className="fact">
            <span>BASED IN</span>
            <span>JOINVILLE, BRAZIL</span>
          </div>
          <div className="fact">
            <span>FOCUS</span>
            <span>FULLSTACK · BACKEND · APIs</span>
          </div>
          <div className="fact">
            <span>EXPERIENCE</span>
            <span>3+ YEARS</span>
          </div>
          <div className="fact">
            <span>EDUCATION</span>
            <span>SYSTEMS ANALYSIS & DEV. — UNINTER, 2026</span>
          </div>
          <div className="fact">
            <span>LANGUAGES</span>
            <span>PORTUGUESE · ENGLISH (ADVANCED)</span>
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
