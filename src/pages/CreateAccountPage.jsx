import { useState } from 'react'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Star from '../components/Star.jsx'
import { US_STATES } from '../constants.js'
import './CreateAccountPage.css'

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9-]/g, '')
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function CreateAccountPage() {
  const [wantsCustomDomain, setWantsCustomDomain] = useState(false)
  const [images, setImages] = useState([])
  const [dragActive, setDragActive] = useState(false)

  const [form, setForm] = useState({
    candidate: '', district: '', state: '',
    subdomain: '', customDomain: '',
    signCount: '', stakeCount: '',
    name: '', email: '', phone: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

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
    const req = ['candidate', 'district', 'state', 'signCount', 'stakeCount', 'name', 'email', 'phone']
    const next = {}
    req.forEach((k) => {
      if (!form[k] || !form[k].trim()) next[k] = 'Required'
    })
    if (!wantsCustomDomain && !form.subdomain.trim()) next.subdomain = 'Required'
    if (wantsCustomDomain && !form.customDomain.trim()) next.customDomain = 'Required'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
    if (images.length === 0) next.images = 'Upload at least one campaign graphic'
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
          <p className="ca-intro__sub">
            A $1,000 refundable deposit reserves your account &mdash; refunded once 250 signs have
            shipped to your supporters.
          </p>
        </div>

        <div className="ca-panel">
          <form onSubmit={handleSubmit} noValidate>
            <fieldset className="ca-fieldset ca-fieldset--first">
              <legend>Your order page</legend>
              <div className={`ca-input ${errors.subdomain ? 'has-error' : ''}`}>
                <label htmlFor="subdomain">Choose your subdomain<span className="ca-req">*</span></label>
                <div className="ca-subdomain">
                  <input
                    id="subdomain"
                    value={form.subdomain}
                    disabled={wantsCustomDomain}
                    onChange={(e) => updateField('subdomain', slugify(e.target.value))}
                    placeholder="yourcampaign"
                  />
                  <span className="ca-subdomain__suffix">.bluesigndrop.com</span>
                </div>
                {errors.subdomain && <span className="ca-error">{errors.subdomain}</span>}
              </div>
              <label className="ca-checkbox">
                <input
                  type="checkbox"
                  checked={wantsCustomDomain}
                  onChange={(e) => setWantsCustomDomain(e.target.checked)}
                />
                <span>I&rsquo;ll use my own custom domain instead (e.g. signs.yourcampaign.com)</span>
              </label>
              {wantsCustomDomain && (
                <div className={`ca-input ${errors.customDomain ? 'has-error' : ''}`}>
                  <label htmlFor="customDomain">Custom domain</label>
                  <input
                    id="customDomain"
                    value={form.customDomain}
                    onChange={(e) => updateField('customDomain', e.target.value)}
                    placeholder="signs.yourcampaign.com"
                  />
                  {errors.customDomain && <span className="ca-error">{errors.customDomain}</span>}
                </div>
              )}
            </fieldset>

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
              <legend>Inventory you&rsquo;re shipping to us</legend>
              <div className="ca-inputs">
                <TextInput label="Number of signs" field="signCount" type="number" form={form} errors={errors} onChange={updateField} placeholder="e.g. 500" />
                <TextInput label="Number of H-stakes" field="stakeCount" type="number" form={form} errors={errors} onChange={updateField} placeholder="e.g. 500" />
              </div>
              <p className="ca-hint">
                We&rsquo;ll email your dedicated warehouse shipping address once your account is created.
                Orders ship while supplies last, so keep us posted before you run low.
              </p>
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

            <p className="ca-fineprint">
              This sample page does not process real payments or upload files anywhere &mdash; it&rsquo;s a demo
              of the BlueSignDrop account creation flow. A $1,000 refundable deposit applies to real accounts;
              we&rsquo;ll follow up with payment details separately.
            </p>

            <button type="submit" className="btn btn-primary ca-submit">
              Create My Account
            </button>

            {submitted && (
              <p className="ca-testnotice">
                <Star className="ca-testnotice__icon" /> This is a test page &mdash; no account was actually
                created. Your order page would be live at{' '}
                <strong>{wantsCustomDomain ? form.customDomain : `${form.subdomain}.bluesigndrop.com`}</strong>{' '}
                with {images.length} image{images.length === 1 ? '' : 's'} uploaded.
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
