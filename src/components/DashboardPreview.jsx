import { useRef } from 'react'
import useInView from '../hooks/useInView'
import '../styles/dashboard.css'

const TICKERS = [
  { symbol: 'BBP', change: '+4.2%', positive: true },
  { symbol: 'CVR', change: '-2.98%', positive: false },
  { symbol: 'API3', change: '+1.8%', positive: true },
  { symbol: 'INFI', change: '+3.1%', positive: true },
  { symbol: 'ZERO', change: '+0.9%', positive: true },
  { symbol: 'BADGER', change: '+2.4%', positive: true },
]

const ASSETS = [
  { name: 'Ethereum', amount: '0.42 ETH', value: '$1,240.00', color: '#627eea' },
  { name: 'Chainlink', amount: '120 LINK', value: '$1,680.00', color: '#375bd2' },
  { name: 'Sushi', amount: '850 SUSHI', value: '$920.00', color: '#fa52a0' },
]

const POOLS = [
  { pair: 'USDC/ETH', tokenGain: '+$124.50', netGain: '+$89.20' },
  { pair: 'DAI/WBTC', tokenGain: '+$67.30', netGain: '+$41.10' },
]

const CHART_POINTS = [
  [20, 180],
  [60, 140],
  [100, 160],
  [140, 100],
  [180, 120],
  [220, 80],
  [260, 110],
  [300, 60],
  [340, 90],
  [380, 50],
]

const LINE_POINTS = CHART_POINTS.map(([x, y]) => `${x + 20},${y}`).join(' ')
const AREA_POINTS = `40,175 ${LINE_POINTS} 400,175`

export default function DashboardPreview() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef)

  return (
    <section className="dashboard-preview" ref={sectionRef}>
      <div className="dashboard-preview-glow" />

      <div className="dashboard-preview-header">
        <span className="section-tag">Platform Preview</span>
        <h2 className="section-title">
          Your entire portfolio, one powerful dashboard
        </h2>
        <p className="section-subtitle">
          Track assets, liquidity pools, and market health across every chain —
          all in real time.
        </p>
      </div>

      <div className={`dashboard-mockup ${inView ? 'dashboard-mockup--visible' : ''}`}>
        {/* Left sidebar */}
        <aside className="dash-sidebar">
          <button type="button" className="dash-sidebar-icon" aria-label="Liquidity">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.32 0L12 2.69z" />
            </svg>
          </button>
          <div className="dash-sidebar-nav">
            <button type="button" className="dash-sidebar-icon dash-sidebar-icon--active" aria-label="Portfolio">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
              </svg>
            </button>
            <button type="button" className="dash-sidebar-icon" aria-label="History">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </button>
            <button type="button" className="dash-sidebar-icon" aria-label="Boost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2l2 7h7l-5.5 4 2 7L12 16l-5.5 4 2-7L3 9h7l2-7z" />
              </svg>
            </button>
            <button type="button" className="dash-sidebar-icon" aria-label="Settings">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            </button>
          </div>
          <div className="dash-sidebar-logo">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M8 8L16 4L24 8V16L16 28L8 16V8Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M12 12L16 10L20 12V16L16 22L12 16V12Z" fill="currentColor" />
            </svg>
          </div>
        </aside>

        {/* Main dashboard area */}
        <div className="dash-main">
          {/* Ticker bar */}
          <div className="dash-ticker-bar">
            {TICKERS.map((t) => (
              <div key={t.symbol} className="dash-ticker">
                <span className="dash-ticker-icon">₿</span>
                <span className="dash-ticker-symbol">{t.symbol}</span>
                <span className={`dash-ticker-change ${t.positive ? 'positive' : 'negative'}`}>
                  {t.change}
                </span>
              </div>
            ))}
          </div>

          {/* Portfolio chart */}
          <div className="dash-chart-card">
            <div className="dash-chart-header">
              <div>
                <div className="dash-chart-label">PORTFOLIO OVERVIEW</div>
                <div className="dash-chart-value">
                  <span className="dash-balance">$500.00</span>
                  <span className="dash-change negative">-10%</span>
                </div>
              </div>
              <div className="dash-timeframes">
                {['1H', '5H', '1D', '1W', '1M', 'MAX'].map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    className={`dash-tf-btn ${tf === '1W' ? 'active' : ''}`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            <div className="dash-chart-area">
              <svg className="dash-chart-svg" viewBox="0 0 400 200" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00d4aa" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#00d4aa" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Y-axis labels */}
                <text x="8" y="30" className="dash-axis-label">360</text>
                <text x="8" y="80" className="dash-axis-label">340</text>
                <text x="8" y="130" className="dash-axis-label">320</text>

                {/* Grid lines */}
                <line x1="40" y1="25" x2="400" y2="25" className="dash-grid-line" />
                <line x1="40" y1="75" x2="400" y2="75" className="dash-grid-line" />
                <line x1="40" y1="125" x2="400" y2="125" className="dash-grid-line" />
                <line x1="40" y1="175" x2="400" y2="175" className="dash-grid-line" />

                <polygon
                  className="dash-chart-area-fill"
                  points={AREA_POINTS}
                  fill="url(#chartGradient)"
                />

                <polyline
                  className="dash-chart-line"
                  points={LINE_POINTS}
                  fill="none"
                  stroke="#00d4aa"
                  strokeWidth="2"
                />

                {/* Crosshair */}
                <line x1="220" y1="20" x2="220" y2="180" className="dash-crosshair-v" />
                <line x1="40" y1="110" x2="400" y2="110" className="dash-crosshair-h" />
                <circle cx="220" cy="110" r="4" className="dash-crosshair-dot" />

                {/* X-axis labels */}
                <text x="80" y="195" className="dash-axis-label">Monday</text>
                <text x="200" y="195" className="dash-axis-label">Tuesday</text>
                <text x="320" y="195" className="dash-axis-label">Wednesday</text>
              </svg>

              <div className="dash-tooltip">
                <span className="dash-tooltip-price">$356.19</span>
                <span className="dash-tooltip-date">Jan 19, 2021 14:20</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating widgets */}
        <div className="dash-widget dash-widget--assets">
          <div className="dash-widget-header">
            <span>Token Assets</span>
            <a href="#more">View more</a>
          </div>
          <ul className="dash-asset-list">
            {ASSETS.map((asset) => (
              <li key={asset.name} className="dash-asset-item">
                <span className="dash-asset-icon" style={{ background: asset.color }}>
                  {asset.name[0]}
                </span>
                <div className="dash-asset-info">
                  <span className="dash-asset-name">{asset.name}</span>
                  <span className="dash-asset-amount">{asset.amount}</span>
                </div>
                <span className="dash-asset-value">{asset.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="dash-widget dash-widget--pools">
          <div className="dash-widget-header">
            <span>Liquidity Pools</span>
          </div>
          <table className="dash-pools-table">
            <thead>
              <tr>
                <th>Pair</th>
                <th>Token Gains / Losses</th>
                <th>Net Market Gains</th>
              </tr>
            </thead>
            <tbody>
              {POOLS.map((pool) => (
                <tr key={pool.pair}>
                  <td>
                    <span className="dash-pool-pair">{pool.pair}</span>
                  </td>
                  <td className="positive">{pool.tokenGain}</td>
                  <td className="positive">{pool.netGain}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right status cards */}
        <div className="dash-status-stack">
          <div className="dash-status-card dash-status-card--icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2L22 8.5V15.5L12 22L2 15.5V8.5L12 2Z" />
              <path d="M12 8L16 10.5V15.5L12 18L8 15.5V10.5L12 8Z" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <div className="dash-status-card">
            <span className="dash-status-icon">🧡</span>
            <span>Distributed: <strong>46 ETH</strong></span>
          </div>
          <div className="dash-status-card dash-status-card--health">
            <span className="dash-health-dot" />
            <span>Market Health: <strong>MOON</strong></span>
          </div>
          <div className="dash-status-card dash-status-card--eth">
            <span className="dash-eth-icon">Ξ</span>
          </div>
        </div>
      </div>
    </section>
  )
}
