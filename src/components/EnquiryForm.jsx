import { useRef, useState } from 'react'
import Arrow from './Arrow'
import { useSearchParams } from 'react-router-dom'
import { enquiry, brand, events } from '../data/content'

// Set VITE_WEB3FORMS_KEY in .env to receive enquiries by email
// (free key at https://web3forms.com). Placeholder contact details are never
// used as a delivery fallback.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

function initial(params) {
  const ev = events.find((e) => e.slug === params.get('event'))
  const intent = params.get('intent')
  const typeIndex = ['Enter a team', 'Host an event', 'Partner with Corpverse'].indexOf(intent)
  const sport = ev?.sport || params.get('sport')
  return {
    name: '', company: '', email: '', phone: '',
    type: enquiry.types[ev ? 0 : typeIndex] || '',
    sport: enquiry.sports.includes(sport) ? sport : '',
    size: '',
    message: ev ? `Interested in: ${ev.title}` : '',
  }
}

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Required'
  if (!v.company.trim()) e.company = 'Required'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Invalid email'
  if (v.phone.replace(/\D/g, '').length < 7) e.phone = 'Invalid number'
  if (!v.type) e.type = 'Choose one'
  return e
}

export default function EnquiryForm() {
  const form = useRef(null)
  const [params] = useSearchParams()
  const [values, setValues] = useState(() => initial(params))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => form.current?.querySelector('input[aria-invalid="true"], fieldset[aria-invalid="true"] input')?.focus())
      return
    }

    if (!WEB3FORMS_KEY) {
      setStatus('unconfigured')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Corpverse enquiry — ${values.company}`,
          from_name: 'Corpverse Website',
          ...values,
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const input = (k, label, props = {}) => (
    <label className={`field ${errors[k] ? 'field--err' : ''}`}>
      <span>{label}{errors[k] && <em>{errors[k]}</em>}</span>
      <input id={`enquiry-${k}`} name={k} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} {...props} />
    </label>
  )

  const choice = (k, label, options) => (
    <fieldset className={`chips ${errors[k] ? 'field--err' : ''}`} aria-invalid={!!errors[k]}>
      <legend>{label}{errors[k] && <em>{errors[k]}</em>}</legend>
      <div>
        {options.map((o) => (
          <label key={o} className={values[k] === o ? 'is-on' : ''}>
            <input type="radio" name={k} value={o} checked={values[k] === o} onChange={set(k)} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  )

  if (status === 'sent') {
    return (
      <div className="form-done">
        <strong className="display">Received.</strong>
        <p>Your enquiry is with the Corpverse team. We will be in touch within 24 hours.</p>
        <button className="btn" onClick={() => setStatus('idle')}>Send another <Arrow/></button>
      </div>
    )
  }

  return (
    <form ref={form} className="form" onSubmit={onSubmit} noValidate aria-busy={status === 'sending'}>
      <div className="form__columns">
        <div className="form__group">
          {choice('type', '01 — I want to *', enquiry.types)}
          <div className="form__grid">
            {input('name', 'Full name *', { autoComplete: 'name' })}
            {input('company', 'Company *', { autoComplete: 'organization' })}
            {input('email', 'Work email *', { type: 'email', autoComplete: 'email' })}
            {input('phone', 'Phone *', { type: 'tel', autoComplete: 'tel', placeholder: '+971' })}
          </div>
        </div>
        <div className="form__group">
          {choice('sport', '02 — Sport', enquiry.sports)}
          {choice('size', '03 — Number of players', enquiry.sizes)}
          <label className="field">
            <span>Message</span>
            <textarea id="enquiry-message" name="message" rows="3" value={values.message} onChange={set('message')} placeholder="Category, dates, anything else" />
          </label>
        </div>
      </div>
      {status === 'error' && <p className="form__error" role="alert">Something went wrong. Please try again.</p>}
      {status === 'unconfigured' && <p className="form__error" role="alert">Online delivery is awaiting final configuration. Please contact <a href={brand.instagram} target="_blank" rel="noreferrer">{brand.instagramHandle} on Instagram <Arrow dir="upright"/></a>.</p>}
      <button type="submit" className="btn btn--xl" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : <>Send enquiry <Arrow/></>}
      </button>
    </form>
  )
}
