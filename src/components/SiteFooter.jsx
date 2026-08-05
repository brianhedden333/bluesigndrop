import { Link } from 'react-router-dom'
import Star from './Star.jsx'
import './SiteChrome.css'

export default function SiteFooter() {
  return (
    <footer className="lp-footer">
      <div className="container lp-footer__row">
        <div>
          <Link to="/" className="lp-logo lp-logo--footer">
            <Star className="lp-logo__star" />
            BlueSignDrop
          </Link>
          <p className="lp-footer__note">
            BlueSignDrop is a warehousing and fulfillment platform. Campaign material is produced for and
            paid for by individual campaigns and committees.
          </p>
        </div>
        <div className="lp-footer__links">
          <a href="/#how">How it Works</a>
          <a href="/#features">Features</a>
          <a href="/#pricing">Pricing</a>
          <a href="/#faq">FAQ</a>
          <Link to="/washington-for-president">Sample Campaign</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  )
}
