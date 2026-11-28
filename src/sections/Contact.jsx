import { useState } from 'react'
import Section from '../components/Section.jsx'
import Social from '../components/Social.jsx'
import { useLang } from '../hooks/useLang.jsx'
import { site } from '../data/site.js'
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
export default function Contact() {
  const { t } = useLang()
  const f = t.contact.form
  const [v, setV] = useState({ name: '', email: '', message: '' })
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)
  const on = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const n = v.name.trim(), em = v.email.trim(), m = v.message.trim()
    const next = {}
    if (n.length < 2) next.name = f.errName
    if (!emailOk(em)) next.email = f.errEmail
    if (m.length < 10) next.message = f.errMsg
    setErr(next); setSent(false)
    if (Object.keys(next).length) return
    const body = `${m}\n\n${n} <${em}>`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  const field = (k, label) => (
    <div className="field">
      <label htmlFor={`c-${k}`}>{label}</label>
      {k === 'message'
        ? <textarea id="c-message" rows="5" maxLength="2000" value={v.message} onChange={on('message')} aria-invalid={!!err.message} aria-describedby={err.message ? 'e-message' : undefined} />
        : <input id={`c-${k}`} type={k === 'email' ? 'email' : 'text'} maxLength="120" autoComplete={k} value={v[k]} onChange={on(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `e-${k}` : undefined} />}
      {err[k] && <p className="err" id={`e-${k}`} role="alert">{err[k]}</p>}
    </div>
  )
  return (
    <Section id="contact" title={t.contact.title}>
      <div className="contact-grid">
        <div>
          <p className="lead">{t.contact.lead}</p>
          <p><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
          <Social />
        </div>
        <form onSubmit={submit} noValidate className="card form">
          {field('name', f.name)}{field('email', f.email)}{field('message', f.message)}
          <button className="btn primary" type="submit">{f.send}</button>
          <p className="muted small">{f.note}</p>
          {sent && <p className="ok" role="status">{f.ok} {site.email}.</p>}
        </form>
      </div>
    </Section>
  )
}
