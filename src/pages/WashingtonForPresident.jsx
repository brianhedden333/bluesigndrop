import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { US_STATES } from '../constants.js'
import Star from '../components/Star.jsx'
import signPhoto from '../assets/washington-sign.jpg'
import logo from '../assets/washington-logo.png'
import flagBanner from '../assets/flag-banner.jpg'
import './WashingtonForPresident.css'

const AVG_SHIPPING = 7.50
const TAX_RATE = 0.0825
const DONATION_PRESETS = [5, 10, 25, 50, 100, 250, 500, 1000]

// Fee for a single box: we stock boxes of 1, 4, and 8 signs, so any
// quantity 1-8 has a set box price. Larger orders decompose into as
// many boxes of 8 as possible, plus one smaller box for the remainder.
const FEE_TABLE = { 1: 4, 2: 8, 3: 9, 4: 10, 5: 12, 6: 13, 7: 14, 8: 16 }

function calcFulfillmentFee(qty) {
  if (qty <= 0) return 0
  const fullBoxesOf8 = Math.floor(qty / 8)
  const remainder = qty % 8
  return fullBoxesOf8 * FEE_TABLE[8] + (remainder > 0 ? FEE_TABLE[remainder] : 0)
}

export default function WashingtonForPresident() {
  const [qty, setQty] = useState(1)
  const [donation, setDonation] = useState(0)
  const [customDonation, setCustomDonation] = useState('')
  const [openSection, setOpenSection] = useState('contact')

  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address1: '', address2: '', city: '', state: 'TX', zip: '',
    notes: '',
    occupation: '', employer: '', unemployed: false,
    card: '', exp: '', cvc: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const requiresEmployment = donation > 0

  const hasAddress = useMemo(() => {
    return Boolean(
      form.address1.trim() && form.city.trim() && form.state.trim() &&
      /^\d{5}(-\d{4})?$/.test(form.zip.trim())
    )
  }, [form.address1, form.city, form.state, form.zip])

  const pricing = useMemo(() => {
    const fulfillment = calcFulfillmentFee(qty)
    const tax = fulfillment * TAX_RATE
    const shipping = hasAddress ? AVG_SHIPPING * qty : 0
    const total = fulfillment + tax + shipping + donation
    return { fulfillment, tax, shipping, total }
  }, [qty, donation, hasAddress])

  function updateField(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function toggleSection(id) {
    setOpenSection((cur) => (cur === id ? null : id))
  }

  function pickDonation(amount) {
    setDonation(amount)
    setCustomDonation('')
  }

  function applyCustomDonation() {
    setDonation(Math.max(0, Number(customDonation) || 0))
  }

  function clearDonation() {
    setDonation(0)
    setCustomDonation('')
  }

  const requiredFields = useMemo(() => {
    const req = ['name', 'email', 'phone', 'address1', 'city', 'state', 'zip', 'card', 'exp', 'cvc']
    if (requiresEmployment && !form.unemployed) req.push('occupation', 'employer')
    return req
  }, [requiresEmployment, form.unemployed])

  const isFormComplete = useMemo(() => {
    const allFilled = requiredFields.every((k) => form[k] && form[k].trim())
    const emailValid = /^\S+@\S+\.\S+$/.test(form.email)
    return allFilled && emailValid && hasAddress
  }, [requiredFields, form, hasAddress])

  function validate() {
    const next = {}
    requiredFields.forEach((k) => {
      if (!form[k] || !form[k].trim()) next[k] = 'Required'
    })
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
    if (form.zip && !/^\d{5}(-\d{4})?$/.test(form.zip)) next.zip = 'Enter a valid ZIP'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (validate()) setSubmitted(true)
  }

  return (
    <div className="sg">
      <header className="sg-header">
        <div className="sg-header__bg" style={{ backgroundImage: `url(${flagBanner})` }} />
        <div className="sg-header__overlay" />
        <div className="container sg-header__inner">
          <Link to="/#pricing-cta" className="btn sg-goback__btn">&larr; Go Back</Link>
          <div className="sg-header__note">
            <p className="sg-header__note-line sg-header__note-line--1">&bull; Your campaign logo.</p>
            <p className="sg-header__note-line sg-header__note-line--2">&bull; Custom banner image.</p>
            <p className="sg-header__note-line sg-header__note-line--3">&bull; Your campaign colors.</p>
          </div>
          <img src={logo} alt="Washington for President 2024" className="sg-header__logo" />
          <p className="sg-header__tag">Request your free yard sign — we ship within 24 hours, arriving in about 5 business days.</p>
        </div>
      </header>

      <main className="container sg-main">
        <p className="sg-shipnote">We currently ship within the United States only.</p>

        <div className="sg-donation">
          <p className="sg-donation__prompt">Would you like to add an additional donation to the campaign?</p>
          <div className="sg-donation__presets">
            {DONATION_PRESETS.map((amt) => (
              <button
                key={amt}
                type="button"
                className={`sg-donation__preset ${donation === amt ? 'is-active' : ''}`}
                onClick={() => pickDonation(amt)}
              >
                ${amt}
              </button>
            ))}
          </div>
          <div className="sg-donation__custom">
            <label htmlFor="customDonation">Other amount</label>
            <div className="sg-donation__custom-row">
              <span>$</span>
              <input
                id="customDonation"
                type="number"
                min="0"
                value={customDonation}
                onChange={(e) => setCustomDonation(e.target.value)}
              />
              <button type="button" className="btn btn-ghost sg-donation__add" onClick={applyCustomDonation}>Add</button>
            </div>
          </div>
          {donation > 0 && (
            <p className="sg-donation__active">
              ${donation.toFixed(2)} donation added.{' '}
              <button type="button" className="sg-donation__remove" onClick={clearDonation}>Remove</button>
            </p>
          )}
        </div>

        <form className="sg-grid" onSubmit={handleSubmit} noValidate>
          {/* MAIN: checkout flow */}
          <section className="sg-panel sg-checkout-main" aria-labelledby="checkout-heading">
            <h2 id="checkout-heading" className="sg-panel__title">Checkout</h2>

            <Drawer
              id="contact"
              title="Contact"
              summary={form.name && form.email ? `${form.name} · ${form.email}` : 'Not started'}
              isOpen={openSection === 'contact'}
              onToggle={() => toggleSection('contact')}
              first
            >
              <div className="sg-inputs">
                <TextInput label="Full name" field="name" form={form} errors={errors} onChange={updateField} full />
                <TextInput label="Email" field="email" type="email" form={form} errors={errors} onChange={updateField} />
                <TextInput label="Phone" field="phone" type="tel" form={form} errors={errors} onChange={updateField} />
              </div>
            </Drawer>

            <Drawer
              id="shipping"
              title="Shipping address"
              summary={hasAddress ? `${form.address1}, ${form.city}, ${form.state} ${form.zip}` : 'Not started'}
              isOpen={openSection === 'shipping'}
              onToggle={() => toggleSection('shipping')}
            >
              <div className="sg-inputs">
                <TextInput label="Street address" field="address1" form={form} errors={errors} onChange={updateField} full />
                <TextInput label="Apt / Unit (optional)" field="address2" form={form} errors={errors} onChange={updateField} full required={false} />
                <TextInput label="City" field="city" form={form} errors={errors} onChange={updateField} />
                <div className="sg-input">
                  <label htmlFor="state">State</label>
                  <select id="state" value={form.state} onChange={(e) => updateField('state', e.target.value)}>
                    {US_STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                  </select>
                </div>
                <TextInput label="ZIP code" field="zip" form={form} errors={errors} onChange={updateField} />
              </div>
              <div className="sg-input sg-input--full">
                <label htmlFor="notes">Delivery notes (optional)</label>
                <textarea id="notes" rows="2" value={form.notes} onChange={(e) => updateField('notes', e.target.value)} placeholder="Gate code, leave at side door, etc." />
              </div>
            </Drawer>

            <Drawer
              id="payment"
              title="Payment"
              summary={form.card ? `Card ending in ${form.card.slice(-4)}` : 'Not started'}
              isOpen={openSection === 'payment'}
              onToggle={() => toggleSection('payment')}
            >
              {requiresEmployment && (
                <>
                  <h3 className="sg-subhead">Employment</h3>
                  <p className="sg-hint">
                    Campaign finance law requires us to collect contributor information, including employment,
                    for donations. If you are self-employed, enter your own name as your employer.
                  </p>
                  <label className="sg-checkbox">
                    <input
                      type="checkbox"
                      checked={form.unemployed}
                      onChange={(e) => updateField('unemployed', e.target.checked)}
                    />
                    <span>I&rsquo;m retired or currently unemployed</span>
                  </label>
                  {!form.unemployed && (
                    <div className="sg-inputs">
                      <TextInput label="Occupation" field="occupation" form={form} errors={errors} onChange={updateField} />
                      <TextInput label="Employer" field="employer" form={form} errors={errors} onChange={updateField} />
                    </div>
                  )}
                </>
              )}

              <h3 className="sg-subhead">Checkout</h3>
              <div className="sg-inputs">
                <TextInput label="Card number" field="card" form={form} errors={errors} onChange={updateField} full placeholder="4242 4242 4242 4242" />
                <TextInput label="Expiration" field="exp" form={form} errors={errors} onChange={updateField} placeholder="MM/YY" />
                <TextInput label="CVC" field="cvc" form={form} errors={errors} onChange={updateField} placeholder="123" />
              </div>

              {requiresEmployment && (
                <>
                  <p className="sg-hint sg-hint--residency">
                    Contributions can only be made by individuals physically present in the United States
                    at the time of the transaction. By proceeding with this transaction, you agree to our
                    Terms of Service and Privacy Policy.
                  </p>
                  <div className="sg-rules">
                    <p className="sg-rules__title">Contribution rules</p>
                    <ol className="sg-rules__list">
                      <li>I am at least eighteen years old.</li>
                      <li>This contribution is made from my own funds, and funds are not being provided to me by another person or entity for the purpose of making this contribution.</li>
                      <li>I am not a federal contractor.</li>
                      <li>I am making this contribution with my own personal credit card and not with a corporate or business credit card or a card issued to another person.</li>
                      <li>I am a U.S. citizen or lawfully admitted permanent resident (i.e., green card holder).</li>
                    </ol>
                  </div>
                </>
              )}
            </Drawer>

            <button type="submit" className="btn btn-primary sg-submit" disabled={!isFormComplete}>
              {isFormComplete ? <>Place Order &mdash; ${pricing.total.toFixed(2)}</> : 'Place Order'}
            </button>

            <p className="sg-secure"><Star className="sg-secure__icon" /> Secure checkout</p>

            <p className="sg-fineprint">
              Your sign is already paid for by Washington for President &mdash; BlueSignDrop only fulfills
              and ships it. This charge covers our flat fulfillment fee plus applicable sales tax, real
              shipping cost, and any additional donation you choose to add. This sample page does not
              process real payments.
            </p>

            {submitted && (
              <p className="sg-testnotice">
                <Star className="sg-testnotice__icon" /> This is a test page &mdash; no order was actually
                placed and no payment was processed.
              </p>
            )}
          </section>

          {/* SIDEBAR: order summary */}
          <aside className="sg-panel sg-summary" aria-labelledby="summary-heading">
            <h2 id="summary-heading" className="sg-panel__title">Order Summary</h2>

            <div className="sg-summary-item">
              <img src={signPhoto} alt="Washington for President yard sign" className="sg-summary-item__photo" />
              <div className="sg-summary-item__row">
                <div className="sg-summary-item__info">
                  <span className="sg-summary-item__name">Washington for President (18" x 24" Coroplast Yard Sign)</span>
                  <div className="sg-stepper sg-stepper--small">
                    <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">{'−'}</button>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={qty}
                      onChange={(e) => setQty(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
                      aria-label="Quantity"
                    />
                    <button type="button" onClick={() => setQty((q) => Math.min(50, q + 1))} aria-label="Increase quantity">+</button>
                  </div>
                </div>
                <span className="sg-summary-item__price">FREE</span>
              </div>
            </div>

            <div className="sg-order-summary">
              <div className="sg-order-summary__row">
                <span>Fulfillment fee</span>
                <span>${pricing.fulfillment.toFixed(2)}</span>
              </div>
              {qty > 1 && (
                <div className="sg-order-summary__row sg-order-summary__row--sub">
                  <span>${(pricing.fulfillment / qty).toFixed(2)} per sign</span>
                </div>
              )}
              <div className="sg-order-summary__row">
                <span>Sales tax</span>
                <span>${pricing.tax.toFixed(2)}</span>
              </div>
              <div className="sg-order-summary__row">
                <span>Shipping</span>
                <span>{hasAddress ? `$${pricing.shipping.toFixed(2)}` : '--'}</span>
              </div>
              {donation > 0 && (
                <div className="sg-order-summary__row">
                  <span>Additional donation</span>
                  <span>${donation.toFixed(2)}</span>
                </div>
              )}
              <div className="sg-order-summary__row sg-order-summary__row--total">
                <span>Total</span>
                <span>{hasAddress ? `$${pricing.total.toFixed(2)}` : '--'}</span>
              </div>
            </div>
          </aside>
        </form>
      </main>

      <footer className="sg-topbar">
        <div className="container sg-topbar__row">
          <span>Paid for by Washington for President.</span>
          <Link to="/" className="sg-topbar__powered">
            Fulfillment by <strong>BlueSignDrop</strong>
          </Link>
        </div>
      </footer>
    </div>
  )
}

function Drawer({ id, title, summary, isOpen, onToggle, children, first = false }) {
  return (
    <div className={`sg-drawer ${first ? 'sg-drawer--first' : ''} ${isOpen ? 'is-open' : ''}`}>
      <button type="button" className="sg-drawer__header" onClick={onToggle} aria-expanded={isOpen} aria-controls={`drawer-${id}`}>
        <span className="sg-drawer__title">{title}</span>
        {!isOpen && <span className="sg-drawer__summary">{summary}</span>}
        <span className="sg-drawer__chevron">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && <div id={`drawer-${id}`} className="sg-drawer__body">{children}</div>}
    </div>
  )
}

function TextInput({ label, field, form, errors, onChange, type = 'text', full = false, required = true, placeholder }) {
  const id = `f-${field}`
  return (
    <div className={`sg-input ${full ? 'sg-input--full' : ''} ${errors[field] ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}{required && <span className="sg-req">*</span>}</label>
      <input
        id={id}
        type={type}
        value={form[field]}
        placeholder={placeholder}
        onChange={(e) => onChange(field, e.target.value)}
      />
      {errors[field] && <span className="sg-error">{errors[field]}</span>}
    </div>
  )
}
