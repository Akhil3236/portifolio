import { useRef, useState } from 'react'
import { CalendarDays, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { emailjsConfig, profile } from '../data/content'
import { calButtonProps } from '../lib/cal'
import SectionHeading from './SectionHeading.jsx'

export default function Contact() {
  const form = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      // Loaded only when someone actually sends a message.
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.sendForm(emailjsConfig.serviceId, emailjsConfig.templateId, form.current, {
        publicKey: emailjsConfig.publicKey,
      })
      setStatus('sent')
      form.current.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's build something."
          intro="Open to new projects, roles and collaborations. The fastest way to reach me is a quick call or an email."
        />

        <div className="contact">
          <div className="contact__info" data-reveal>
            <button type="button" className="btn btn--primary btn--lg" {...calButtonProps}>
              <CalendarDays size={18} aria-hidden="true" /> Book a 15 min call
            </button>

            <ul className="contact__list">
              <li>
                <Mail size={18} aria-hidden="true" />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button type="button" className="icon-btn icon-btn--sm" onClick={copyEmail} aria-label="Copy email address">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <span className="sr-only" aria-live="polite">{copied ? 'Email copied' : ''}</span>
              </li>
              <li>
                <Phone size={18} aria-hidden="true" />
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <span>{profile.location}</span>
              </li>
            </ul>
          </div>

          <form ref={form} onSubmit={onSubmit} className="card contact__form" data-reveal>
            <div className="field-row">
              <label className="field">
                <span>Name</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label className="field">
                <span>Email</span>
                <input type="email" name="email" autoComplete="email" required />
              </label>
            </div>
            <label className="field">
              <span>Message</span>
              <textarea name="message" rows="5" required />
            </label>
            <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : (
                <>
                  Send message <Send size={16} aria-hidden="true" />
                </>
              )}
            </button>
            <p className={`form-status form-status--${status}`} role="status" aria-live="polite">
              {status === 'sent' && "Thanks! Your message is on its way. I'll reply soon."}
              {status === 'error' && `Something went wrong. Please email me at ${profile.email}.`}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
