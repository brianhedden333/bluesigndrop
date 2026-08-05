import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Star from '../components/Star.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import yardSignPhoto from '../assets/democratic-campaign-yard-sign-18x24.png'
import samplePageScreenshot from '../assets/sample-page-screenshot.jpg'
import './LandingPage.css'

const STATES = ['TX', 'GA', 'AZ', 'PA', 'MI', 'WI', 'NV', 'NC', 'OH', 'CO', 'VA', 'NM']

const STEPS = [
  {
    n: '01',
    title: 'Create your account',
    body: 'Tell us about your campaign, pay a refundable deposit, then ship your bulk 18x24 signs and H-stakes to our warehouse. No printing on our end — just fulfillment.',
  },
  {
    n: '02',
    title: (
      <>
        Share your <Link to="/washington-for-president" className="lp-steps__link">Order Page</Link>
      </>
    ),
    body: 'A branded order page goes live at yourcampaign.bluesigndrop.com — or your own custom domain — ready to share with supporters.',
  },
  {
    n: '03',
    title: 'Supporters check out',
    body: 'Supporters pay a per-sign fulfillment fee starting at $4 plus real shipping cost (average $7.50) — no markup on the sign itself, ever.',
  },
  {
    n: '04',
    title: 'We fulfill it',
    body: 'We pick, pack, and ship within 24 hours of the order, while supplies last. Signs typically arrive within 5 business days.',
  },
]

const FEATURES = [
  {
    title: 'Zero inventory at HQ',
    body: 'No pallets in the campaign office. No leftover signs cluttering headquarters after election night — your inventory lives in our warehouse, not yours.',
  },
  {
    title: 'Address-verified fulfillment',
    body: 'Every order runs through USPS address validation before it ships, so nothing bounces back undeliverable.',
  },
  {
    title: 'White-label checkout',
    body: 'Your candidate’s colors, your disclaimer language, your own subdomain or custom domain.',
  },
  {
    title: 'Live order dashboard',
    body: 'Real-time order totals and remaining inventory, exportable for your field team, updated the moment an order lands.',
  },
  {
    title: 'Fulfillment fee starts at $4, no markup',
    body: 'Supporters pay a per-sign fulfillment fee starting at $4, plus real shipping cost — we never mark up the sign itself.',
  },
  {
    title: 'Low-stock alerts',
    body: "We'll flag it before your warehouse inventory runs out, so you can ship more signs before supporters see “out of stock.”",
  },
]

const FAQS = [
  {
    q: 'Do you print the signs?',
    a: 'No — BlueSignDrop is fulfillment only. You order your 18x24 corrugated signs and H-stakes in bulk from your own printer, then ship them to our warehouse for storage.',
  },
  {
    q: 'How much does it cost my supporters?',
    a: 'A per-sign fulfillment fee starting at $4 for a single sign, increasing as a supporter orders more at once to cover additional packaging, plus real shipping cost (about $7.50 on average). The sign itself is free to them — your campaign already paid for it.',
  },
  {
    q: 'How fast do orders ship?',
    a: 'We pick, pack, and ship within 24 hours of the order, while supplies last.',
  },
  {
    q: 'How long until supporters receive their sign?',
    a: 'Usually within 5 business days.',
  },
  {
    q: 'What happens if we run out of inventory?',
    a: "Orders pause until you ship more signs and H-stakes to our warehouse. We'll send a low-stock alert before that happens so you can stay ahead of it.",
  },
  {
    q: 'Can I use my own domain instead of a bluesigndrop.com subdomain?',
    a: 'Yes. You can use a free yourcampaign.bluesigndrop.com subdomain, or point your own custom domain — like signs.yourcampaign.com — at your order page.',
  },
  {
    q: 'Is there a cost to create an account?',
    a: 'A $1,000 refundable deposit reserves your account. It’s fully refunded once 250 signs have shipped to your supporters. Beyond that, you only pay for your own bulk sign order and the shipping to get it to our warehouse.',
  },
  {
    q: 'Do you handle campaign finance disclaimers?',
    a: 'Your white-labeled order page includes your own "paid for by" disclaimer language, so it stays compliant with your state’s requirements.',
  },
]

function FaqItem({ q, a, isOpen, onToggle }) {
  return (
    <div className={`lp-faq__item ${isOpen ? 'is-open' : ''}`}>
      <button type="button" className="lp-faq__question" onClick={onToggle} aria-expanded={isOpen}>
        <span>{q}</span>
        <span className="lp-faq__icon">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && <p className="lp-faq__answer">{a}</p>}
    </div>
  )
}

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(0)
  const location = useLocation()

  useEffect(() => {
    if (location.hash === '#pricing-cta') {
      const el = document.getElementById('pricing-cta')
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'auto', block: 'end' })
        })
      }
    }
  }, [location])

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
                <Star /> Yard Sign Fulfillment for Democratic Campaigns
              </span>
              <h1 className="lp-hero__title">
                <span className="lp-hero__title-line">Yard Sign Distribution,</span>
                <br />
                <span className="lp-hero__title-accent">Solved.</span>
              </h1>
              <ul className="lp-hero__zeros">
                <li><Star className="lp-hero__zeros-icon" /> No storage headaches</li>
                <li><Star className="lp-hero__zeros-icon" /> No volunteers needed</li>
                <li><Star className="lp-hero__zeros-icon" /> No hassle</li>
              </ul>
              <div className="lp-hero__actions">
                <Link to="/washington-for-president" className="btn btn-primary">View a Live Sample Page</Link>
                <Link to="/contact" className="btn btn-ghost lp-hero__ghost">Start Your Campaign</Link>
              </div>
              <dl className="lp-hero__stats">
                <div>
                  <dt>24hr</dt>
                  <dd>order to ship-out</dd>
                </div>
                <div>
                  <dt>18x24</dt>
                  <dd>Standard Yard Size<br />with metal H-stakes</dd>
                </div>
                <div>
                  <dt>5 days</dt>
                  <dd>average delivery time</dd>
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

        <section id="donations" className="lp-section">
          <div className="container lp-donate">
            <div className="lp-donate__copy">
              <span className="eyebrow lp-section__eyebrow"><Star /> The best part</span>
              <h2 className="lp-section__title">Turn every sign request into a donation, too</h2>
              <p className="lp-donate__text">
                Every white-labeled order page includes a built-in donation prompt. Supporters
                requesting a free sign can add $5, $10, $25, or any amount right at checkout &mdash;
                no separate ActBlue link to share, no extra step for your team.
              </p>
              <ul className="lp-donate__list">
                <li><Star className="lp-donate__list-icon" /> Preset and custom donation amounts, built right into the order page</li>
                <li><Star className="lp-donate__list-icon" /> FEC-style occupation and employer capture, but only when a donation is added</li>
                <li><Star className="lp-donate__list-icon" /> Zero setup &mdash; it&rsquo;s on by default for every campaign, no integration required</li>
              </ul>
              <Link to="/washington-for-president" className="btn btn-primary">See It On The Sample Page &rarr;</Link>
            </div>

            <div className="lp-donate__visual">
              <div className="lp-donate__card">
                <p className="lp-donate__card-prompt">Would you like to add an additional donation to the campaign?</p>
                <div className="lp-donate__chips">
                  {[5, 10, 25, 50, 100, 250].map((amt) => (
                    <span key={amt} className={`lp-donate__chip ${amt === 25 ? 'is-active' : ''}`}>${amt}</span>
                  ))}
                </div>
              </div>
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
                candidate, their disclaimer &mdash; with fulfillment and checkout built right in.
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

        <section id="pricing" className="lp-section">
          <div className="container">
            <div className="lp-section__head">
              <span className="eyebrow lp-section__eyebrow">Pricing</span>
              <h2 className="lp-section__title">Per-sign pricing starting at $4. No markup, ever.</h2>
            </div>

            <div className="lp-price">
              <div className="lp-price__card">
                <div className="lp-price__row">
                  <span>18x24 sign + H-stake</span>
                  <span>Already paid for by your campaign</span>
                </div>
                <div className="lp-price__row">
                  <span>Fulfillment fee (bulk pricing applied)</span>
                  <span>Starts at $4.00</span>
                </div>
                <div className="lp-price__row">
                  <span>Shipping (real carrier rate)</span>
                  <span>~$7.50 avg</span>
                </div>
                <div className="lp-price__row lp-price__row--total">
                  <span>Supporter pays (1 sign)</span>
                  <span>~$11.50 avg</span>
                </div>
              </div>
              <p className="lp-price__copy">
                You handle your bulk sign order and ship it to our warehouse &mdash; that&rsquo;s the only
                cost on your end besides the refundable deposit. We handle the picking, packing, and
                shipping for a fee starting at $4 for a single sign, increasing as a supporter orders
                more at once to cover additional packaging. Supporters only ever cover real shipping cost
                on top of that. See the exact pricing by quantity on the{' '}
                <Link to="/washington-for-president">sample order page</Link>.
              </p>

              <div className="lp-price__deposit lp-price__deposit--spaced">
                <div className="lp-price__deposit-amount">
                  $1,000<small>refundable deposit</small>
                </div>
                <p className="lp-price__deposit-copy">
                  Reserves your account when you sign up &mdash; fully refunded once 250 signs have
                  shipped to your supporters.
                </p>
              </div>
            </div>

            <div id="pricing-cta" className="lp-plans__cta">
              <Link to="/contact" className="btn btn-primary">Get Started</Link>
            </div>
          </div>
        </section>

        <section id="faq" className="lp-section lp-section--navy grain">
          <div className="container lp-faq-container">
            <div className="lp-section__head">
              <span className="eyebrow lp-section__eyebrow lp-section__eyebrow--on-navy">FAQ</span>
              <h2 className="lp-section__title lp-section__title--on-navy">Common questions</h2>
            </div>
            <div className="lp-faq">
              {FAQS.map((f, i) => (
                <FaqItem
                  key={f.q}
                  q={f.q}
                  a={f.a}
                  isOpen={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </div>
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
