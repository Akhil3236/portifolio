import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Download, ExternalLink } from 'lucide-react'
import { profile } from '../data/content'
import { calButtonProps } from '../lib/cal'

export default function Resume() {
  useEffect(() => {
    const prev = document.title
    document.title = `Resume | ${profile.name}`
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <section className="resume">
      <div className="container">
        <div className="resume__head">
          <div>
            <Link to="/" className="link link--muted">
              <ArrowLeft size={16} aria-hidden="true" /> Back home
            </Link>
            <h1>Resume</h1>
          </div>
          <div className="resume__actions">
            <button type="button" className="btn btn--ghost" {...calButtonProps}>
              <CalendarDays size={18} aria-hidden="true" /> Hire me
            </button>
            <a href={profile.resume} download="Akhil_Tuluri_Resume.pdf" className="btn btn--primary">
              <Download size={18} aria-hidden="true" /> Download PDF
            </a>
          </div>
        </div>

        <div className="resume__viewer card">
          <object data={`${profile.resume}#view=FitH`} type="application/pdf" aria-label={`${profile.name} resume`}>
            <div className="resume__fallback">
              <p>Your browser can’t show the PDF inline.</p>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                Open resume <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </object>
        </div>
      </div>
    </section>
  )
}
