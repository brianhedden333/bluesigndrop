import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Star from '../components/Star.jsx'
import { PLANS, US_STATES } from '../constants.js'
import './ContactPage.css'

const SIZE_OPTIONS = [...PLANS, { slug: 'unsure', name: 'Not Sure Yet', blurb: "We'll help you figure out the right fit." }]

const BUDGETS = [
  'Under $30,000',
  '$30,000 – $100,000',
  '$100,000 – $1 Million',
  'Over $1 Million',
]

function validPlanSlug(value) {
  return SIZE_OPTIONS.some((p) => p.slug === value) ? value : 'unsure'
}

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  const initialSize = validPlanSlug(searchParams.get('plan'))

  const [form, setForm] = useState({
    size: initialSize,
    candidate: '',
    district: '',
    state: '',
    budget: '',
    name: '',
    email: '',
    phone: '',
    _gotcha: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(false)

  function updateField(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function validate() {
    const req = ['candidate', 'district', 'state', 'name', 'email', 'phone']
    const next = {}
    req.forEach((k) => {
      if (!form[k] || !form[k].trim()) next[k] = 'Required'
    })
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    setSubmitError(false)
    try {
      const response = await fetch('https://formspree.io/f/meeyyeyr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _subject: 'BlueSignDrop contact request',
          _gotcha: form._gotcha,
          fundingModel: selectedPlan.name,
          candidate: form.candidate,
          district: form.district,
          state: form.state,
          budget: form.budget,
          name: form.name,
          email: form.email,
          phone: form.phone,
        }),
      })
      if (response.ok) {
        setSubmitted(true)
      } else {
        setSubmitError(true)
      }
    } catch {
      setSubmitError(true)
    } finally {
      setSubmitting(false)
    }
  }

  const selectedPlan = SIZE_OPTIONS.find((p) => p.slug === form.size)

  return (
    <div className="cp">
      <SiteHeader />

      <main className="container cp-main">
        <div className="cp-intro">
          <span className="eyebrow cp-intro__eyebrow"><Star /> Let&rsquo;s get your signs moving</span>
          <h1 className="cp-intro__title">Start Your Campaign</h1>
          <p className="cp-intro__sub">
            Tell us about the race and we&rsquo;ll set up a branded order page within one business day.
          </p>
        </div>

        <div className="cp-panel">
          {submitted ? (
            <div className="cp-success">
              <span className="cp-success__star"><Star /></span>
              <h2>Thanks, {form.name.split(' ')[0] || 'friend'}!</h2>
              <p>
                We&rsquo;ve got your request for {form.candidate || 'your campaign'}.
                Someone from BlueSignDrop will reach out within one business day.
              </p>
              <button type="button" className="btn btn-ghost cp-success__reset" onClick={() => setSubmitted(false)}>
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form._gotcha}
                onChange={(e) => updateField('_gotcha', e.target.value)}
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
              />
              <fieldset className="cp-field">
                <legend>How will signs be paid for?</legend>
                <div className="cp-size-options">
                  {SIZE_OPTIONS.map((p) => (
                    <label key={p.slug} className={`cp-size-option ${form.size === p.slug ? 'is-active' : ''}`}>
                      <input
                        type="radio"
                        name="size"
                        value={p.slug}
                        checked={form.size === p.slug}
                        onChange={() => updateField('size', p.slug)}
                      />
                      <span className="cp-size-option__name">{p.name}</span>
                      <span className="cp-size-option__blurb">{p.blurb}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="cp-fieldset">
                <legend>About the race</legend>
                <div className="cp-inputs">
                  <TextInput label="Candidate or initiative name" field="candidate" form={form} errors={errors} onChange={updateField} full />
                  <TextInput label="District / region" field="district" form={form} errors={errors} onChange={updateField} placeholder="e.g. House District 12, City of Austin" />
                  <div className={`cp-input ${errors.state ? 'has-error' : ''}`}>
                    <label htmlFor="state">State<span className="cp-req">*</span></label>
                    <select id="state" value={form.state} onChange={(e) => updateField('state', e.target.value)}>
                      <option value="" disabled>Select a state</option>
                      {US_STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                    </select>
                    {errors.state && <span className="cp-error">{errors.state}</span>}
                  </div>
                  <div className="cp-input cp-input--full">
                    <label htmlFor="budget">Estimated campaign budget</label>
                    <select id="budget" value={form.budget} onChange={(e) => updateField('budget', e.target.value)}>
                      <option value="" disabled>Select a budget range</option>
                      {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
              </fieldset>

              <fieldset className="cp-fieldset">
                <legend>Your contact info</legend>
                <div className="cp-inputs">
                  <TextInput label="Full name" field="name" form={form} errors={errors} onChange={updateField} full />
                  <TextInput label="Email" field="email" type="email" form={form} errors={errors} onChange={updateField} />
                  <TextInput label="Phone" field="phone" type="tel" form={form} errors={errors} onChange={updateField} />
                </div>
              </fieldset>

              {submitError && (
                <p className="cp-error cp-error--form">
                  Something went wrong sending your request. Please try again.
                </p>
              )}

              <button type="submit" className="btn btn-primary cp-submit" disabled={submitting}>
                {submitting ? 'Sending…' : 'Send My Request'}
              </button>
            </form>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}

function TextInput({ label, field, form, errors, onChange, type = 'text', full = false, placeholder }) {
  const id = `c-${field}`
  return (
    <div className={`cp-input ${full ? 'cp-input--full' : ''} ${errors[field] ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}<span className="cp-req">*</span></label>
      <input
        id={id}
        type={type}
        value={form[field]}
        placeholder={placeholder}
        onChange={(e) => onChange(field, e.target.value)}
      />
      {errors[field] && <span className="cp-error">{errors[field]}</span>}
    </div>
  )
}
