import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { US_STATES } from '../constants.js'
import Star from '../components/Star.jsx'
import signPhoto from '../assets/washington-sign.jpg'
import './WashingtonForPresident.css'

const SIZES = [
  { id: '18x24', label: '18" x 24"', desc: 'Standard yard sign', price: 25 },
]

const SALES_TAX_RATE = 0.0825

const STYLES = [
  { id: 'red', label: 'Bold Blue', desc: 'Navy field with white text', swatch: ['#1e3a5f', '#b0242f', '#ffffff'] },
]

function bulkDiscount(qty) {
  if (qty >= 10) return 2
  if (qty >= 3) return 1
  return 0
}

function SignPreview() {
  return (
    <div className="sign-preview">
      <img src={signPhoto} alt="Washington for President yard sign" className="sign-preview__photo" />
    </div>
  )
}

export default function WashingtonForPresident() {
  const [size, setSize] = useState('18x24')
  const [style, setStyle] = useState('red')
  const [qty, setQty] = useState(1)

  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address1: '', address2: '', city: '', state: 'TX', zip: '',
    notes: '',
    card: '', exp: '', cvc: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const pricing = useMemo(() => {
    const sizeObj = SIZES.find((s) => s.id === size)
    const unit = sizeObj.price - bulkDiscount(qty)
    const signsTotal = unit * qty
    const salesTax = signsTotal * SALES_TAX_RATE
    const total = signsTotal + salesTax
    return { unit, signsTotal, salesTax, total, discount: bulkDiscount(qty) }
  }, [size, qty])

  function updateField(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function validate() {
    const req = ['name', 'email', 'phone', 'address1', 'city', 'state', 'zip', 'card', 'exp', 'cvc']
    const next = {}
    req.forEach((k) => {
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
      <div className="sg-topbar">
        <div className="container sg-topbar__row">
          <span>Paid for by Washington for President. Not authorized by any candidate or candidate&rsquo;s committee.</span>
          <Link to="/" className="sg-topbar__powered">
            Fulfillment by <strong>BlueSignDrop</strong>
          </Link>
        </div>
      </div>

      <header className="sg-header">
        <div className="container sg-header__row">
          <div className="sg-brand">
            <span className="sg-brand__seal">&#9733;</span>
            <div>
              <div className="sg-brand__name">Washington</div>
              <div className="sg-brand__office">for President</div>
            </div>
          </div>
          <p className="sg-header__tag">Order a yard sign — shipped straight to your address in 2&ndash;4 days.</p>
        </div>
      </header>

      <main className="container sg-main">
        <form className="sg-grid" onSubmit={handleSubmit} noValidate>
          {/* LEFT: sign selection */}
          <section className="sg-panel sg-select" aria-labelledby="select-heading">
            <h2 id="select-heading" className="sg-panel__title">Choose Your Sign</h2>

            <SignPreview />

            <fieldset className="sg-field">
              <legend>Size</legend>
              <div className="sg-size-options">
                {SIZES.map((s) => (
                  <label key={s.id} className={`sg-size-option ${size === s.id ? 'is-active' : ''}`}>
                    <input
                      type="radio"
                      name="size"
                      value={s.id}
                      checked={size === s.id}
                      onChange={() => setSize(s.id)}
                    />
                    <span className="sg-size-option__label">{s.label}</span>
                    <span className="sg-size-option__desc">{s.desc}</span>
                    <span className="sg-size-option__price">${s.price}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="sg-field">
              <legend>Style</legend>
              <div className="sg-style-options">
                {STYLES.map((s) => (
                  <label key={s.id} className={`sg-style-option ${style === s.id ? 'is-active' : ''}`}>
                    <input
                      type="radio"
                      name="style"
                      value={s.id}
                      checked={style === s.id}
                      onChange={() => setStyle(s.id)}
                    />
                    <span className="sg-style-option__swatch">
                      {s.swatch.map((c, i) => (
                        <i key={i} style={{ background: c }} />
                      ))}
                    </span>
                    <span className="sg-style-option__text">
                      <strong>{s.label}</strong>
                      <small>{s.desc}</small>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="sg-field sg-field--row">
              <div>
                <label htmlFor="qty" className="sg-label">Quantity</label>
                <div className="sg-stepper">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">{'−'}</button>
                  <input
                    id="qty"
                    type="number"
                    min="1"
                    max="500"
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Math.min(500, Number(e.target.value) || 1)))}
                  />
                  <button type="button" onClick={() => setQty((q) => Math.min(500, q + 1))} aria-label="Increase quantity">+</button>
                </div>
                {pricing.discount > 0 && (
                  <p className="sg-hint">Bulk pricing applied: {'−'}${pricing.discount}/sign</p>
                )}
                {pricing.discount === 0 && (
                  <p className="sg-hint">Order 3+ and save $1/sign, 10+ and save $2/sign</p>
                )}
              </div>
              <div>
                <span className="sg-label">H-Stakes</span>
                <p className="sg-included">
                  <Star className="sg-included__icon" /> Collapsable steel H-Stakes included with every sign
                </p>
              </div>
            </div>
          </section>

          {/* RIGHT: checkout */}
          <section className="sg-panel sg-checkout" aria-labelledby="checkout-heading">
            <h2 id="checkout-heading" className="sg-panel__title">Your Order</h2>

                <div className="sg-order-summary">
                  <div className="sg-order-summary__row">
                    <span>{qty} &times; {SIZES.find((s) => s.id === size).label} ({STYLES.find((s) => s.id === style).label})</span>
                    <span>${pricing.signsTotal.toFixed(2)}</span>
                  </div>
                  <div className="sg-order-summary__row">
                    <span>1 &times; H-Stakes</span>
                    <span>Included</span>
                  </div>
                  <div className="sg-order-summary__row">
                    <span>Shipping</span>
                    <span>FREE</span>
                  </div>
                  <div className="sg-order-summary__row">
                    <span>Sales tax</span>
                    <span>${pricing.salesTax.toFixed(2)}</span>
                  </div>
                  <div className="sg-order-summary__row sg-order-summary__row--total">
                    <span>Total</span>
                    <span>${pricing.total.toFixed(2)}</span>
                  </div>
                </div>

                <fieldset className="sg-fieldset">
                  <legend>Contact</legend>
                  <div className="sg-inputs">
                    <TextInput label="Full name" field="name" form={form} errors={errors} onChange={updateField} full />
                    <TextInput label="Email" field="email" type="email" form={form} errors={errors} onChange={updateField} />
                    <TextInput label="Phone" field="phone" type="tel" form={form} errors={errors} onChange={updateField} />
                  </div>
                </fieldset>

                <fieldset className="sg-fieldset">
                  <legend>Shipping address</legend>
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
                </fieldset>

                <fieldset className="sg-fieldset">
                  <legend>Payment</legend>
                  <div className="sg-inputs">
                    <TextInput label="Card number" field="card" form={form} errors={errors} onChange={updateField} full placeholder="4242 4242 4242 4242" />
                    <TextInput label="Expiration" field="exp" form={form} errors={errors} onChange={updateField} placeholder="MM/YY" />
                    <TextInput label="CVC" field="cvc" form={form} errors={errors} onChange={updateField} placeholder="123" />
                  </div>
                </fieldset>

                <p className="sg-fineprint">
                  By placing this order you authorize BlueSignDrop to print and ship on behalf of Washington for
                  President. Contributions and merchandise purchases may be subject to state disclosure
                  requirements. This sample page does not process real payments.
                </p>

                <button type="submit" className="btn btn-primary sg-submit">
                  Place Order &mdash; ${pricing.total.toFixed(2)}
                </button>

                {submitted && (
                  <p className="sg-testnotice">
                    <Star className="sg-testnotice__icon" /> This is a test page &mdash; no order was actually
                    placed and no payment was processed.
                  </p>
                )}
          </section>
        </form>
      </main>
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
