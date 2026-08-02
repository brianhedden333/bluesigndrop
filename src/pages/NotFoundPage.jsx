import { Link } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import './NotFoundPage.css'

export default function NotFoundPage() {
  return (
    <div className="nf">
      <SiteHeader />

      <main className="nf-main grain">
        <div className="container nf-content">
          <div className="nf-sign" aria-hidden="true">
            <div className="nf-sign__stake" />
            <div className="nf-sign__board">
              <span className="nf-sign__code">404</span>
              <span className="nf-sign__office">Page Not Found</span>
            </div>
          </div>

          <span className="eyebrow nf-eyebrow">Wrong address</span>
          <h1 className="nf-title">This page didn&rsquo;t make it to the doorstep.</h1>
          <p className="nf-sub">
            The link you followed is broken, or the page moved. Let&rsquo;s get you back on route.
          </p>
          <div className="nf-actions">
            <Link to="/" className="btn btn-primary">Back to Home</Link>
            <Link to="/washington-for-president" className="btn btn-ghost nf-ghost">View Sample Campaign</Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
