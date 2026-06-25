import { useRef } from 'react'
import useInView from '../hooks/useInView'
import '../styles/team.css'

const PARTNERS = [
  {
    id: 'xbto',
    name: 'XBTO',
    logo: (
      <div className="partner-logo partner-logo--xbto">
        <svg className="partner-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 2L28 9V23L16 30L4 23V9L16 2Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 10L22 14V22L16 26L10 22V14L16 10Z" fill="currentColor" />
        </svg>
        <span className="partner-name">XBTO</span>
      </div>
    ),
  },
  {
    id: 'three-arrows',
    name: 'Three Arrows Capital',
    logo: (
      <div className="partner-logo partner-logo--arrows">
        <svg className="partner-icon" viewBox="0 0 40 32" fill="none" aria-hidden="true">
          <path d="M20 4L20 20M20 4L12 12M20 4L28 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 24L20 16L32 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="partner-name partner-name--small">THREE ARROWS CAPITAL</span>
      </div>
    ),
  },
  {
    id: 'framework',
    name: 'Framework',
    logo: (
      <div className="partner-logo partner-logo--framework">
        <span className="partner-name partner-name--bold">Framework</span>
      </div>
    ),
  },
  {
    id: 'iosg',
    name: 'IOSG Ventures',
    logo: (
      <div className="partner-logo partner-logo--iosg">
        <span className="partner-iosg-box">
          <span>IO</span>
          <span>SG</span>
        </span>
        <span className="partner-name">IOSG Ventures</span>
      </div>
    ),
  },
  {
    id: 'spartan',
    name: 'Spartan',
    logo: (
      <div className="partner-logo partner-logo--spartan">
        <svg className="partner-icon" viewBox="0 0 36 32" fill="none" aria-hidden="true">
          <path
            d="M18 4C14 4 10 8 10 14v4c0 2 1 4 3 5l-2 9h14l-2-9c2-1 3-3 3-5v-4c0-6-4-10-8-10z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M14 14h8M16 10h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="partner-name partner-name--wide">SPARTAN</span>
      </div>
    ),
  },
  {
    id: 'hashed',
    name: '#Hashed',
    logo: (
      <div className="partner-logo partner-logo--hashed">
        <span className="partner-name partner-name--hashed">#HASHED</span>
      </div>
    ),
  },
]

export default function MeetTheTeam() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, 0.2)

  return (
    <section
      className={`team-section ${inView ? 'team-section--visible' : ''}`}
      ref={sectionRef}
    >
      <h2 className="team-title">MEET THE TEAM</h2>
      <p className="team-subtitle">
        Our early integrations and capitals helping us grow
      </p>

      <div className="team-grid">
        {PARTNERS.map((partner, i) => (
          <article
            key={partner.id}
            className="team-card"
            style={{ '--card-delay': `${0.1 + i * 0.1}s` }}
          >
            {partner.logo}
          </article>
        ))}
      </div>
    </section>
  )
}
