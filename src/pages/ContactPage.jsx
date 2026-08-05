import { useState } from 'react'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Star from '../components/Star.jsx'
import { US_STATES } from '../constants.js'
import './ContactPage.css'

const BUDGETS = [
  'Under $30,000',
  '$30,000 – $100,000',
  '$100,000 – $1 Million',
  'Over $1 Million',
]

export default function ContactPage() {
  const [form, setForm] = useState({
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

  return (
    <div className="cp">
      <SiteHeader />

      <main className="container cp-main">
        <div className="cp-intro">
          <span className="eyebrow cp-intro__eyebrow"><Star /> Let&rsquo;s get your signs moving</span>
          <h1 className="cp-intro__title">Start Your Campaign</h1>
          <p className="cp-intro__sub">
            Tell us about your campaign and we will reply within 1 business day.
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
              <div style={{ display: 'none' }} aria-hidden="true">
                <label htmlFor="f-gotcha">Leave this field blank</label>
                <input
                  id="f-gotcha"
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  data-lpignore="true"
                  data-1p-ignore="true"
                  data-form-type="other"
                  value={form._gotcha}
                  onChange={(e) => updateField('_gotcha', e.target.value)}
                />
              </div>
              <fieldset className="cp-fieldset cp-fieldset--first">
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
