import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Star from '../components/Star.jsx'
import { PLANS, US_STATES } from '../constants.js'
import './CreateAccountPage.css'

function validPlanSlug(value) {
  return PLANS.some((p) => p.slug === value) ? value : PLANS[0].slug
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function CreateAccountPage() {
  const [searchParams] = useSearchParams()
  const [accountType, setAccountType] = useState(validPlanSlug(searchParams.get('plan')))
  const [wantsCustomCode, setWantsCustomCode] = useState(false)
  const [promoCode, setPromoCode] = useState('')
  const [images, setImages] = useState([])
  const [dragActive, setDragActive] = useState(false)

  const [form, setForm] = useState({
    candidate: '', district: '', state: '',
    name: '', email: '', phone: '',
    card: '', exp: '', cvc: '', zip: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const showPromoSection = accountType === 'free-signs' || accountType === 'campaign-pays'
  const selectedPlan = PLANS.find((p) => p.slug === accountType)

  function updateField(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function addFiles(fileList) {
    const files = Array.from(fileList).filter((f) => f.type.startsWith('image/'))
    const next = files.map((file) => ({
      id: `${file.name}-${file.size}-${file.lastModified}`,
      file,
      url: URL.createObjectURL(file),
    }))
    setImages((imgs) => {
      const existingIds = new Set(imgs.map((i) => i.id))
      return [...imgs, ...next.filter((i) => !existingIds.has(i.id))]
    })
  }

  function removeImage(id) {
    setImages((imgs) => {
      const target = imgs.find((i) => i.id === id)
      if (target) URL.revokeObjectURL(target.url)
      return imgs.filter((i) => i.id !== id)
    })
  }

  function handleFileInput(e) {
    addFiles(e.target.files)
    e.target.value = ''
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragActive(false)
    addFiles(e.dataTransfer.files)
  }

  function validate() {
    const req = ['candidate', 'district', 'state', 'name', 'email', 'phone', 'card', 'exp', 'cvc', 'zip']
    const next = {}
    req.forEach((k) => {
      if (!form[k] || !form[k].trim()) next[k] = 'Required'
    })
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
    if (images.length === 0) next.images = 'Upload at least one campaign graphic'
    if (showPromoSection && wantsCustomCode && !promoCode.trim()) next.promoCode = 'Enter a code or uncheck this option'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (validate()) setSubmitted(true)
  }

  return (
    <div className="ca">
      <SiteHeader />

      <main className="container ca-main">
        <div className="ca-intro">
          <span className="eyebrow ca-intro__eyebrow"><Star /> Reserve your spot</span>
          <h1 className="ca-intro__title">Create Your Account</h1>
          <span className="ca-intro__badge">Takes 5 Minutes!</span>
          <p className="ca-intro__sub">
            A refundable $1,000 deposit reserves your first 40 signs and gets your branded order page built.
          </p>
        </div>

        <div className="ca-panel">
          <form onSubmit={handleSubmit} noValidate>
            <fieldset className="ca-field">
              <legend>Account type</legend>
              <div className="ca-plan-options">
                {PLANS.map((p) => (
                  <label key={p.slug} className={`ca-plan-option ${accountType === p.slug ? 'is-active' : ''}`}>
                    <input
                      type="radio"
                      name="accountType"
                      value={p.slug}
                      checked={accountType === p.slug}
                      onChange={() => setAccountType(p.slug)}
                    />
                    <span className="ca-plan-option__name">{p.name}</span>
                    <span className="ca-plan-option__headline">{p.headline}</span>
                    <span className="ca-plan-option__blurb">{p.blurb}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {showPromoSection && (
              <fieldset className="ca-fieldset">
                <legend>Promo code</legend>
                <label className="ca-checkbox">
                  <input
                    type="checkbox"
                    checked={wantsCustomCode}
                    onChange={(e) => setWantsCustomCode(e.target.checked)}
                  />
                  <span>I&rsquo;d like to choose my own promo code</span>
                </label>
                {wantsCustomCode ? (
                  <div className={`ca-input ${errors.promoCode ? 'has-error' : ''}`}>
                    <label htmlFor="promoCode">Custom code</label>
                    <input
                      id="promoCode"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      placeholder="e.g. WASHINGTON2024"
                    />
                    {errors.promoCode && <span className="ca-error">{errors.promoCode}</span>}
                  </div>
                ) : (
                  <p className="ca-hint">No problem &mdash; we&rsquo;ll generate a code for you automatically.</p>
                )}
              </fieldset>
            )}

            <fieldset className="ca-fieldset">
              <legend>Race details</legend>
              <div className="ca-inputs">
                <TextInput label="Candidate or initiative name" field="candidate" form={form} errors={errors} onChange={updateField} full />
                <TextInput label="District / region" field="district" form={form} errors={errors} onChange={updateField} placeholder="e.g. House District 12, City of Austin" />
                <div className={`ca-input ${errors.state ? 'has-error' : ''}`}>
                  <label htmlFor="state">State<span className="ca-req">*</span></label>
                  <select id="state" value={form.state} onChange={(e) => updateField('state', e.target.value)}>
                    <option value="" disabled>Select a state</option>
                    {US_STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                  </select>
                  {errors.state && <span className="ca-error">{errors.state}</span>}
                </div>
              </div>
            </fieldset>

            <fieldset className="ca-fieldset">
              <legend>Campaign graphic</legend>
              <div
                className={`ca-dropzone ${dragActive ? 'is-active' : ''} ${errors.images ? 'has-error' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
              >
                <input
                  id="images"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileInput}
                  className="ca-dropzone__input"
                />
                <label htmlFor="images" className="ca-dropzone__label">
                  <Star className="ca-dropzone__icon" />
                  <span><strong>Click to upload</strong> or drag and drop</span>
                  <small>Logo, candidate photo, or full sign design &mdash; PNG, JPG, or SVG</small>
                </label>
              </div>
              {errors.images && <span className="ca-error">{errors.images}</span>}

              {images.length > 0 && (
                <ul className="ca-files">
                  {images.map((img) => (
                    <li key={img.id} className="ca-files__item">
                      <img src={img.url} alt={img.file.name} className="ca-files__thumb" />
                      <div className="ca-files__meta">
                        <span className="ca-files__name">{img.file.name}</span>
                        <span className="ca-files__size">{formatBytes(img.file.size)}</span>
                      </div>
                      <button type="button" className="ca-files__remove" onClick={() => removeImage(img.id)} aria-label={`Remove ${img.file.name}`}>
                        &times;
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </fieldset>

            <fieldset className="ca-fieldset">
              <legend>Your contact info</legend>
              <div className="ca-inputs">
                <TextInput label="Full name" field="name" form={form} errors={errors} onChange={updateField} full />
                <TextInput label="Email" field="email" type="email" form={form} errors={errors} onChange={updateField} />
                <TextInput label="Phone" field="phone" type="tel" form={form} errors={errors} onChange={updateField} />
              </div>
            </fieldset>

            <fieldset className="ca-fieldset">
              <legend>$1,000 deposit</legend>
              <p className="ca-deposit-note">
                Covers your first 40 signs at $25 each. Refundable once those 40 signs ship &mdash; or convert it
                into a promo code, your call.
              </p>
              <div className="ca-inputs">
                <TextInput label="Card number" field="card" form={form} errors={errors} onChange={updateField} full placeholder="4242 4242 4242 4242" />
                <TextInput label="Expiration" field="exp" form={form} errors={errors} onChange={updateField} placeholder="MM/YY" />
                <TextInput label="CVC" field="cvc" form={form} errors={errors} onChange={updateField} placeholder="123" />
                <TextInput label="Billing ZIP" field="zip" form={form} errors={errors} onChange={updateField} />
              </div>
            </fieldset>

            <p className="ca-fineprint">
              This sample page does not process real payments or upload files anywhere &mdash; it&rsquo;s a demo
              of the BlueSignDrop account creation flow.
            </p>

            <button type="submit" className="btn btn-primary ca-submit">
              Create My Account &mdash; $1,000.00
            </button>

            {submitted && (
              <p className="ca-testnotice">
                <Star className="ca-testnotice__icon" /> This is a test page &mdash; no account was created and
                no payment was processed. You selected <strong>{selectedPlan.name}</strong> with {images.length}{' '}
                image{images.length === 1 ? '' : 's'} uploaded.
              </p>
            )}
          </form>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}

function TextInput({ label, field, form, errors, onChange, type = 'text', full = false, placeholder }) {
  const id = `ca-${field}`
  return (
    <div className={`ca-input ${full ? 'ca-input--full' : ''} ${errors[field] ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}<span className="ca-req">*</span></label>
      <input
        id={id}
        type={type}
        value={form[field]}
        placeholder={placeholder}
        onChange={(e) => onChange(field, e.target.value)}
      />
      {errors[field] && <span className="ca-error">{errors[field]}</span>}
    </div>
  )
}
