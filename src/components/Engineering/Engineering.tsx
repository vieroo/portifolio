import { useEffect, useRef } from 'react'
import './Engineering.css'

export default function Engineering() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('engineering--visible')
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
    <section ref={sectionRef}>
      <div className="engineering">
        <div className="manifesto mono">
          SOFTWARE
          <br />
          SHOULD FEEL
          <br />
          SIMPLE.
        </div>
        <div className="terminal mono">
          <div>
            <span className="prompt">$</span> ./eduardo
          </div>
          <br />
          <div>&gt; building products...</div>
          <div>&gt; designing APIs...</div>
          <div>&gt; automating workflows...</div>
          <div>&gt; integrating AI...</div>
          <div>&gt; shipping software...</div>
          <br />
          <div>
            status: <span className="prompt">available</span>
          </div>
        </div>
      </div>
    </section>
  )
}
