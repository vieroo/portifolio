import './Navigation.css'

const navLinks = [
  { label: 'WORK', href: '#work' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Navigation() {
  return (
    <nav className="nav" id="main-navigation" role="navigation" aria-label="Main navigation">
      <div className="nav__inner">
        <a href="/" className="nav__logo" id="nav-logo">
          EDUARDO VIERO
        </a>

        <ul className="nav__links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="nav__link" id={`nav-link-${link.label.toLowerCase()}`}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
