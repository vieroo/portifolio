import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    /* --- Scroll parallax for portrait --- */
    const handleScroll = () => {
      if (!imageRef.current || !heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, -rect.top / rect.height))
      imageRef.current.style.transform = `translateY(${progress * 60}px)`
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  /* --- Reveal animation on mount --- */
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const timer = setTimeout(() => {
      heroRef.current?.classList.add('hero--visible')
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="hero" id="hero" ref={heroRef} aria-label="Hero introduction">
      <div className="hero__content">

        {/* --- HEADLINE --- */}
        <div className="hero__headline" ref={headlineRef}>
          <div className="hero__line hero__line--1">
            <span className="hero__word">I BUILD</span>
          </div>
          <div className="hero__line hero__line--2">
            <span className="hero__word hero__word--indent">SOFTWARE</span>
          </div>
          <div className="hero__line hero__line--3">
            <span className="hero__word">THAT SOLVES</span>
          </div>
          <div className="hero__line hero__line--4">
            <span className="hero__word hero__word--indent">REAL PROBLEMS</span>
            <span className="hero__period">.</span>
          </div>
        </div>

        {/* --- PORTRAIT BLOCK --- */}
        <div className="hero__portrait-block" ref={imageRef}>
          <div className="hero__image-wrapper">
            <img
              src="/eduardo-portrait.jpg"
              alt="Eduardo Viero — Editorial portrait photograph"
              className="hero__image"
              loading="eager"
            />
          </div>
          <div className="hero__image-meta">
            <span className="hero__meta-line">EDUARDO VIERO</span>
            <span className="hero__meta-line">FULLSTACK DEVELOPER</span>
            <span className="hero__meta-line hero__meta-line--muted">BRAZIL / 2026</span>
          </div>
        </div>

        {/* --- METADATA --- */}
        <div className="hero__metadata">
          <div className="hero__role">
            <span className="hero__role-title">Fullstack Developer</span>
            <span className="hero__role-stack">React · Next · Node · TypeScript · Python</span>
          </div>

          <div className="hero__status">
            <div className="hero__status-header">SYSTEM STATUS</div>
            <div className="hero__status-line">
              <span className="hero__status-dot"></span>
              AVAILABLE FOR SELECTED OPPORTUNITIES
            </div>
          </div>
        </div>

        {/* --- SCROLL INDICATOR --- */}
        <div className="hero__scroll">
          <span className="hero__scroll-arrow">↓</span>
          <span className="hero__scroll-text">SCROLL TO EXPLORE</span>
        </div>

      </div>
    </section>
  )
}
