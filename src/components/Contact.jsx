import { useState } from 'react'
import { profile } from '../data'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const linkedinLabel = profile.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
  const githubLabel = profile.github.replace(/^https?:\/\//, '')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard not available; the email is still visible to copy by hand
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="wrap section-grid">
        <div className="label">Contact</div>
        <div>
          <h2>Let's build something.</h2>
          <p>Open to new roles and collaborations. Drop me an email and I'll get back to you.</p>

          <div className="email-row">
            <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="copy-btn" onClick={copyEmail}>
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>

          <div className="links">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{linkedinLabel}</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">{githubLabel}</a>
          </div>
        </div>
      </div>
    </section>
  )
}