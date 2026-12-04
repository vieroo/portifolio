import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const timer = setTimeout(() => {
      heroRef.current?.classList.add('hero--visible')
    }, 100)

    const handleScroll = () => {
      if (!portraitRef.current || !heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        const progress = Math.max(0, Math.min(1, -rect.top / rect.height))
        portraitRef.current.style.transform = `translateY(${progress * 30}px)`
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section className="hero" ref={heroRef} aria-label="Hero introduction">
      <div className="hero-left">
        <div className="eyebrow mono">FULLSTACK DEVELOPER / <span className="eyebrow-highlight">SOFTWARE ENGINEER</span></div>
        <h1>
          <span className="hero-span hero-span--1">I BUILD</span>
          <span className="hero-span hero-span--2 indent">SOFTWARE</span>
          <span className="hero-span hero-span--3">THAT SOLVES</span>
          <span className="hero-span hero-span--4 indent">REAL PROBLEMS.</span>
        </h1>
        <div className="hero-meta">
          <div className="role">Fullstack Software Engineer</div>
          <div className="stackline mono">React · Next.js · Node.js · TypeScript · Python · AI</div>
        </div>
      </div>

      <div className="portrait" ref={portraitRef}>
        <img
          src="/eduardo-portrait.jpg"
          alt="Eduardo Viero — Fullstack Software Engineer"
          className="portrait-img"
        />
        <div className="portrait-label mono">EDUARDO / 2026</div>
      </div>

      <div className="status mono">
        <b>●</b> AVAILABLE FOR SELECTED OPPORTUNITIES
      </div>
      <div className="scroll mono">
        <span className="scroll-arrow">↓</span> SCROLL TO EXPLORE
      </div>
    </section>
  )
}
