import './Navigation.css'

export default function Navigation() {
  return (
    <nav>
      <a href="/" className="mono nav-logo">
        EDUARDO VIERO
      </a>
      <div className="links">
        <a href="/#work" className="mono">WORK</a>
        <a href="/#about" className="mono">ABOUT</a>
        <a href="/#experience" className="mono">EXPERIENCE</a>
        <a href="/#contact" className="mono">CONTACT</a>
      </div>
    </nav>
  )
}
