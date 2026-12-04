import { useEffect } from 'react'
import './Walyt.css'

const features: [string, string, string][] = [
  ['01', 'Your money at a glance.', 'Balance, income, spending and period results share the same view, with comparisons against the previous month.'],
  ['02', 'Patterns made visible.', 'Financial evolution, spending categories, payment methods and time-of-spend charts turn activity into a visual overview, with rule-based highlights of what changed.'],
  ['03', 'Installments and what comes next.', 'Purchases split into installments are tracked as a group — edit one or all at once — and future months show what is already committed.'],
  ['04', 'Purchase simulator.', 'Estimates the monthly budget from the last three complete months to show whether a new purchase fits before you make it.'],
]

const stack: [string, string][] = [
  ['WEB', 'React · TypeScript · Vite · Tailwind CSS · shadcn/ui'],
  ['DATA & AUTH', 'Supabase (PostgreSQL + Auth)'],
  ['STATE & FORMS', 'TanStack Query · React Hook Form · Zod'],
  ['TOOLING', 'pnpm workspaces · ESLint · Node test runner'],
  ['HOSTING', 'Vercel'],
]

const decisions: [string, string, string][] = [
  ['01', 'Domain logic outside the UI.', 'A pnpm workspace separates the web app from a shared package with the domain types, Zod schemas and Supabase services, keeping business rules out of the components.'],
  ['02', 'A backend without a server to run.', 'Supabase provides PostgreSQL and authentication, so the product focuses on the client experience while data stays in a relational database.'],
  ['03', 'Server state handled as server state.', 'TanStack Query caches and invalidates transaction data, and forms are validated with React Hook Form and Zod before anything reaches the database.'],
  ['04', 'Logic that is tested.', 'Budget estimation for the purchase simulator lives in pure functions covered by unit tests, independent of the UI.'],
]

export default function Walyt() {
  useEffect(() => {
    const previous = document.title
    document.title = 'Walyt — Eduardo Viero'
    return () => { document.title = previous }
  }, [])
  return <article className="case-study">
    <header className="case-header">
      <a className="case-back mono" href="/#work">← BACK TO SELECTED WORK</a>
      <div className="case-kicker mono">01 / WALYT <span>FINANCE · WEB APP · SAAS</span></div>
      <h1>WALYT<span>®</span></h1>
      <div className="case-intro"><h2>A clearer view<br />of your money.</h2><div><p>Walyt brings income, spending, installments and upcoming expenses into one focused web experience.</p><a className="case-button mono" href="https://walyt-alpha.vercel.app/" target="_blank" rel="noopener noreferrer">VISIT LIVE PROJECT ↗</a></div></div>
    </header>
    <figure className="case-image"><img src="/projects/walyt/insights.png" alt="Walyt Insights dashboard showing balances, financial evolution and spending categories" width="1489" height="939" /><figcaption className="mono">01 / PRODUCT INTERFACE <span>INSIGHTS & ANALYTICS</span></figcaption></figure>
    <section className="case-section"><div className="case-label mono">01 / OVERVIEW</div><div><h2>From transactions<br />to understanding.</h2><p>Financial information becomes more useful when it has context. Walyt brings balances, income and expenses together with visual comparisons, helping make patterns easier to see.</p><dl className="case-facts"><div><dt>PRODUCT</dt><dd>Personal finance platform</dd></div><div><dt>PLATFORMS</dt><dd>Web app · live on Vercel</dd></div><div><dt>ROLE</dt><dd>Solo — product, design & code</dd></div></dl></div></section>
    <section className="case-section"><div className="case-label mono">02 / THE EXPERIENCE</div><div><h2>The details behind<br />the bigger picture.</h2><div className="case-features">{features.map(([number, title, description]) => <div key={number}><span className="mono">{number}</span><h3>{title}</h3><p>{description}</p></div>)}</div></div></section>
    <section className="case-section"><div className="case-label mono">03 / UNDER THE HOOD</div><div><h2>Stack and<br />architecture.</h2><dl className="case-stack">{stack.map(([label, value]) => <div key={label}><dt className="mono">{label}</dt><dd>{value}</dd></div>)}</dl><div className="case-features">{decisions.map(([number, title, description]) => <div key={number}><span className="mono">{number}</span><h3>{title}</h3><p>{description}</p></div>)}</div></div></section>
    <section className="case-section"><div className="case-label mono">04 / HOW IT WAS BUILT</div><div><h2>Spec first,<br />then code.</h2><p>Walyt was built with AI-assisted development driven by written guidelines. Before each feature I documented the design system, the business rules and the edge cases — how installment edits behave, how periods and empty months are handled — and used those docs to guide AI coding agents like Claude through implementation, reviewing and testing every change.</p><p>The result is a codebase whose decisions are written down, not just implied by the code.</p></div></section>
    <footer className="case-end"><span className="mono">EXPLORE WALYT</span><a href="https://walyt-alpha.vercel.app/" target="_blank" rel="noopener noreferrer">See it in action. ↗</a><p className="case-note">The source code is private — happy to walk through it in an interview.</p><a className="case-back mono" href="/#work">← ALL PROJECTS</a></footer>
  </article>
}
