import { Link } from 'react-router-dom'
import Star from '../components/Star.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import { PLANS } from '../constants.js'
import yardSignPhoto from '../assets/democratic-campaign-yard-sign-18x24.png'
import samplePageScreenshot from '../assets/sample-page-screenshot.jpg'
import './LandingPage.css'

const STATES = ['TX', 'GA', 'AZ', 'PA', 'MI', 'WI', 'NV', 'NC', 'OH', 'CO', 'VA', 'NM']

const STEPS = [
  {
    n: '01',
    title: 'Create your account',
    body: 'Enter your campaign info, upload your sign graphic, and pay a deposit. We build your custom order page within 24 hours.',
  },
  {
    n: '02',
    title: (
      <>
        Share your <Link to="/washington-for-president" className="lp-steps__link">Order Page</Link>
      </>
    ),
    body: 'A branded, white-labeled checkout page goes live at yourcandidate.signdrop.com which you can share with your hard-to-reach supporters.',
  },
  {
    n: '03',
    title: 'Supporters check out',
    body: 'Voters and supporters order straight from the page. No minimum orders. No hidden fees. Bulk savings options.',
  },
  {
    n: '04',
    title: 'We print & ship it',
    body: 'High quality vinyl signs, UV-stable, and collapsable metal H-stakes. Out the door in 24–48 hours, tracked to every doorstep.',
  },
]

const FEATURES = [
  {
    title: 'Zero inventory risk',
    body: 'No pallets in the campaign office. No leftover signs after election night. We print to order, every time.',
  },
  {
    title: 'Address-verified fulfillment',
    body: 'Every order runs through USPS address validation before it prints, so nothing bounces back undeliverable.',
  },
  {
    title: 'White-label checkout',
    body: 'Your candidate’s colors, your disclaimer language, your domain.',
  },
  {
    title: 'Live order dashboard',
    body: 'Real-time totals by precinct and ZIP, exportable for your field team, updated the moment an order lands.',
  },
  {
    title: 'Volume pricing, automatic',
    body: 'Price breaks kick in at 3, 10, and 50 signs — no coupon codes, no calls to a sales rep.',
  },
  {
    title: 'Free digital proofs',
    body: 'Every sign gets a proof emailed for approval before it goes to press, so a typo never ends up on 500 lawns.',
  },
]

export default function LandingPage() {
  return (
    <div className="lp">
      <SiteHeader />

      <main id="top">
        <section className="lp-hero grain">
          <div className="lp-hero__field" aria-hidden="true">
            {Array.from({ length: 18 }).map((_, i) => (
              <Star key={i} className="lp-hero__field-star" />
            ))}
          </div>
          <div className="container lp-hero__content">
            <div className="lp-hero__text">
              <span className="eyebrow lp-hero__eyebrow">
                <Star /> Yard Sign Dropshipping for Democratic campaigns
              </span>
              <h1 className="lp-hero__title">
                <span className="lp-hero__title-line">Yard Sign Distribution,</span>
                <br />
                <span className="lp-hero__title-accent">Solved.</span>
              </h1>
              <ul className="lp-hero__zeros">
                <li><Star className="lp-hero__zeros-icon" /> No inventory</li>
                <li><Star className="lp-hero__zeros-icon" /> No volunteers needed</li>
                <li><Star className="lp-hero__zeros-icon" /> No hassle</li>
              </ul>
              <div className="lp-hero__actions">
                <Link to="/washington-for-president" className="btn btn-primary">View a Live Sample Page</Link>
                <Link to="/contact" className="btn btn-ghost lp-hero__ghost">Start Your Campaign</Link>
              </div>
              <dl className="lp-hero__stats">
                <div>
                  <dt>24&ndash;48hr</dt>
                  <dd>print &amp; ship</dd>
                </div>
                <div>
                  <dt>18x24</dt>
                  <dd>Standard Yard Size<br />with metal H-stakes</dd>
                </div>
                <div>
                  <dt>100%</dt>
                  <dd>union manufactured in the USA</dd>
                </div>
              </dl>
            </div>

            <div className="lp-hero__visual">
              <img
                src={yardSignPhoto}
                alt="18x24 campaign yard sign with H-stake"
                className="lp-hero__sign-photo"
              />
            </div>
          </div>
        </section>

        <div className="lp-ticker" aria-hidden="true">
          <div className="lp-ticker__track">
            {[...STATES, ...STATES].map((s, i) => (
              <span key={i} className="lp-ticker__item">
                {s} <Star className="lp-ticker__star" />
              </span>
            ))}
          </div>
        </div>

        <section id="how" className="lp-section">
          <div className="container">
            <div className="lp-section__head">
              <span className="eyebrow lp-section__eyebrow">How it works</span>
              <h2 className="lp-section__title">From email to doorstep in four steps</h2>
            </div>
            <ol className="lp-steps">
              {STEPS.map((s) => (
                <li key={s.n} className="lp-steps__item">
                  <span className="lp-steps__n">{s.n}</span>
                  <h3>{s.title}</h3>
                  {s.n === '01' && <span className="lp-steps__badge">Takes 5 Minutes!</span>}
                  <p>{s.body}</p>
                  {s.n === '01' && (
                    <Link to="/createaccount" className="btn btn-primary lp-steps__cta">Get Started</Link>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className="lp-section lp-section--navy grain">
          <div className="container">
            <div className="lp-section__head">
              <span className="eyebrow lp-section__eyebrow lp-section__eyebrow--on-navy">Built for campaigns</span>
              <h2 className="lp-section__title lp-section__title--on-navy">
                Exactly what a field team needs, no added logistics
              </h2>
            </div>
            <div className="lp-features">
              {FEATURES.map((f) => (
                <div key={f.title} className="lp-features__card">
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="lp-section">
          <div className="container">
            <div className="lp-section__head">
              <span className="eyebrow lp-section__eyebrow">Pricing</span>
              <h2 className="lp-section__title">One deposit. Three ways to get signs on lawns.</h2>
            </div>

            <div className="lp-deposit">
              <div className="lp-deposit__amount">
                $1,000<small>/ 40-sign deposit</small>
              </div>
              <p className="lp-deposit__copy">
                Every campaign starts with a refundable $1,000 deposit &mdash; enough to cover your
                first 40 signs at $25 each. From there, it&rsquo;s your call how those signs get paid for.
              </p>
            </div>

            <div className="lp-plans">
              {PLANS.map((p) => (
                <div key={p.slug} className="lp-plans__card">
                  <h3>{p.name}</h3>
                  <div className="lp-plans__price">
                    <span>{p.headline}</span>
                  </div>
                  <p className="lp-plans__blurb">{p.blurb}</p>
                </div>
              ))}
            </div>

            <div className="lp-plans__cta">
              <Link to="/contact" className="btn btn-primary">Get Started</Link>
            </div>
          </div>
        </section>

        <section className="lp-section lp-section--navy grain">
          <div className="container lp-sample">
            <div className="lp-sample__copy">
              <span className="eyebrow lp-section__eyebrow lp-section__eyebrow--on-navy">See it in action</span>
              <h2 className="lp-section__title lp-section__title--on-navy">Washington for President</h2>
              <p className="lp-sample__copy-text">
                Every campaign gets a white-labeled order page like this one &mdash; their colors, their
                candidate, their disclaimer &mdash; with sign selection and checkout built right in.
              </p>
              <Link to="/washington-for-president" className="btn btn-primary">Open the Sample Page &rarr;</Link>
            </div>
            <Link to="/washington-for-president" className="lp-sample__frame">
              <img
                src={samplePageScreenshot}
                alt="Washington for President sample order page"
                className="lp-sample__screenshot"
              />
            </Link>
          </div>
        </section>

        <section className="lp-cta grain">
          <div className="container lp-cta__inner">
            <h2>Ready to get signs to the doorstep?</h2>
            <Link to="/contact" className="btn btn-primary">Contact Us</Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
