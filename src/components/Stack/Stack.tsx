import { useEffect, useRef } from 'react'
import './Stack.css'

interface StackGroup {
  category: string
  items: string[]
}

const stackData: StackGroup[] = [
  { category: 'FRONTEND', items: ['React', 'Next.js', 'TypeScript'] },
  { category: 'BACKEND', items: ['Node.js', 'Python', 'FastAPI'] },
  { category: 'DATA', items: ['PostgreSQL', 'Prisma', 'Drizzle'] },
  { category: 'INFRASTRUCTURE', items: ['Docker', 'AWS', 'Git'] },
]

export default function Stack() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('stack--visible')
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
    <section id="stack" ref={sectionRef}>
      <div className="section-head">
        <div className="section-title">STACK</div>
        <div className="section-index mono">04 / 04</div>
      </div>
      <div className="stack">
        {stackData.map((group) => (
          <div key={group.category} className="stack-col">
            <h3 className="mono">{group.category}</h3>
            {group.items.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
