import { Link } from 'react-router-dom'
import logo from '../assets/logo-white.png'
import './SiteChrome.css'

export default function SiteHeader() {
  return (
    <header className="lp-nav">
      <div className="container lp-nav__row">
        <Link to="/" className="lp-logo">
          <img src={logo} alt="BlueSignDrop" className="lp-logo__img" />
        </Link>
        <nav className="lp-nav__links">
          <a href="/#how">How it Works</a>
          <a href="/#features">Features</a>
          <a href="/#pricing">Pricing</a>
          <a href="/#faq">FAQ</a>
          <Link to="/washington-for-president">Sample Campaign</Link>
        </nav>
        <Link to="/contact" className="btn btn-primary lp-nav__cta">Get Started</Link>
      </div>
    </header>
  )
}
