import Navbar from './Navbar'
import Typewriter from './Typewriter'
import OrbitalGraphic from './OrbitalGraphic'
import StatsBar from './StatsBar'
import DashboardPreview from './DashboardPreview'
import WhatIsSection from './WhatIsSection'
import FeaturesShowcase from './FeaturesShowcase'
import SupportedProtocols from './SupportedProtocols'
import MeetTheTeam from './MeetTheTeam'
import '../styles/landing.css'

export default function LandingPage() {
  return (
    <div className="landing">
      <div className="landing-bg">
        <div className="bg-gradient bg-gradient--pink" />
        <div className="bg-gradient bg-gradient--teal" />
      </div>

      <Navbar />

      <main className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            THE MOST POWERFUL TRADING AGGREGATOR FOR{' '}
            <Typewriter />
          </h1>
          <p className="hero-subtitle">
            Hundreds of liquidity sources, multiple aggregators, and cross-chain
            trading. Never worry about liquidity for any financial instrument
            ever again.
          </p>
          <a href="#beta" className="btn-primary">
            Enter Beta
          </a>
        </div>

        <div className="hero-visual">
          <OrbitalGraphic />
        </div>
      </main>

      <StatsBar />

      <DashboardPreview />

      <WhatIsSection />

      <FeaturesShowcase />

      <SupportedProtocols />

      <MeetTheTeam />
    </div>
  )
}
