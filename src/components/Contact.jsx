import { useState } from 'react'
import { WEB3FORMS_ACCESS_KEY } from '../config'
import './Contact.css'

const emptyForm = { name: '', email: '', message: '' }

function Contact({ t }) {
  const [form, setForm] = useState(emptyForm)
  // 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState('idle')

  // One handler for all fields: the input's `name` attribute says which field changed.
  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    setStatus('sending')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: t.form.subject,
          from_name: form.name,
          ...form,
          botcheck: event.target.botcheck.checked, // spam trap, see below
        }),
      })
      const result = await response.json()

      if (result.success) {
        setStatus('success')
        setForm(emptyForm)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error') // network error, service down…
    }
  }

  const isSending = status === 'sending'

  return (
    <section id="contact" className="section">
      <h2 className="section-heading">{t.heading}</h2>

      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="contact-intro">{t.intro}</p>

          <label className="contact-field">
            <span>{t.form.name}</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </label>

          <label className="contact-field">
            <span>{t.form.email}</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </label>

          <label className="contact-field">
            <span>{t.form.message}</span>
            <textarea
              name="message"
              rows="6"
              value={form.message}
              onChange={handleChange}
              required
            />
          </label>

          {/* Honeypot: hidden from people, but bots fill in every field.
              Web3Forms rejects any message where it is checked. */}
          <input
            type="checkbox"
            name="botcheck"
            className="contact-honeypot"
            tabIndex="-1"
            autoComplete="off"
          />

          <button type="submit" className="button contact-submit" disabled={isSending}>
            {isSending ? t.form.sending : t.form.send}
          </button>

          {status === 'success' && (
            <p className="contact-status contact-status--success" role="status">
              {t.form.success}
            </p>
          )}
          {status === 'error' && (
            <p className="contact-status contact-status--error" role="alert">
              {t.form.error}
            </p>
          )}
        </form>

        <aside className="contact-direct">
          <h3 className="contact-direct-title">{t.directTitle}</h3>
          <ul className="contact-links">
            {t.links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  target={link.id === 'email' ? undefined : '_blank'}
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}

export default Contact
