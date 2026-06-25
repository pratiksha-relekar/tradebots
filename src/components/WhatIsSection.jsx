import { useRef } from 'react'
import useInView from '../hooks/useInView'
import '../styles/what-is.css'

const FEATURES = [
  {
    icon: 'lock',
    title: 'Limit-orders on any DEX',
    description:
      'Any DEX or aggregator can be traded with limit orders on any chain. Our relayer system doesn\'t require a maker to fill an order allowing reliable fills at any time.',
  },
  {
    icon: 'aggregate',
    title: 'Strongest Aggregation',
    description:
      'traedebot has the strongest aggregation system powered by the Mirai Liquidity Engine. This allows other aggregators to be aggregated from or even futures, margin, or options.',
  },
  {
    icon: 'chain',
    title: 'Cross Chain',
    description:
      'Any chain is supported in the traedebot terminal with support for Polkadot, Binance Smart Chain, Cosmos, Avalanche, Solana, or ETH.',
  },
]

const CANDLES = [
  { x: 30, open: 120, close: 90, high: 80, low: 130, bullish: true },
  { x: 55, open: 90, close: 110, high: 85, low: 115, bullish: false },
  { x: 80, open: 110, close: 85, high: 75, low: 115, bullish: true },
  { x: 105, open: 85, close: 100, high: 80, low: 105, bullish: false },
  { x: 130, open: 100, close: 70, high: 60, low: 105, bullish: true },
  { x: 155, open: 70, close: 90, high: 65, low: 95, bullish: false },
  { x: 180, open: 90, close: 60, high: 50, low: 95, bullish: true },
  { x: 205, open: 60, close: 75, high: 55, low: 80, bullish: false },
  { x: 230, open: 75, close: 50, high: 42, low: 80, bullish: true },
  { x: 255, open: 50, close: 65, high: 45, low: 70, bullish: false },
  { x: 280, open: 65, close: 45, high: 38, low: 70, bullish: true },
  { x: 305, open: 45, close: 58, high: 40, low: 62, bullish: false },
  { x: 330, open: 58, close: 40, high: 32, low: 62, bullish: true },
  { x: 355, open: 40, close: 52, high: 35, low: 55, bullish: false },
  { x: 380, open: 52, close: 35, high: 28, low: 55, bullish: true },
]

function FeatureIcon({ type }) {
  if (type === 'lock') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
    )
  }
  if (type === 'aggregate') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="6" cy="6" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="12" cy="18" r="2" />
        <path d="M8 6h8M7.5 7.5L10.5 16M16.5 7.5L13.5 16" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7l3 5h-6l3-5z" />
      <path d="M9 14h6v3H9v-3z" />
    </svg>
  )
}

function CandlestickChart({ animated }) {
  return (
    <div className={`candle-chart ${animated ? 'candle-chart--animated' : ''}`}>
      <svg className="candle-chart-svg" viewBox="0 0 420 160" preserveAspectRatio="xMidYMid meet">
        {[40, 70, 100, 130].map((y) => (
          <line
            key={y}
            x1="20"
            y1={y}
            x2="400"
            y2={y}
            className="candle-grid-line"
            strokeDasharray="3 6"
          />
        ))}

        {CANDLES.map((c, i) => {
          const bodyTop = Math.min(c.open, c.close)
          const bodyHeight = Math.abs(c.open - c.close) || 2
          const color = c.bullish ? '#00d4aa' : '#ff4d4d'

          return (
            <g key={c.x} className="candle-group" style={{ '--candle-delay': `${i * 0.06}s` }}>
              <line x1={c.x} y1={c.high} x2={c.x} y2={c.low} stroke={color} strokeWidth="1.5" />
              <rect
                x={c.x - 8}
                y={bodyTop}
                width="16"
                height={bodyHeight}
                fill={color}
                rx="1"
              />
            </g>
          )
        })}
      </svg>

      <span className="candle-label candle-label--red">Limit Buy (Uniswap)</span>
      <span className="candle-label candle-label--teal">Limit Buy (Pancake)</span>

      <div className="candle-chart-reflection" aria-hidden="true">
        <svg viewBox="0 0 420 80" preserveAspectRatio="xMidYMid meet">
          {CANDLES.map((c) => {
            const bodyTop = Math.min(c.open, c.close)
            const bodyHeight = Math.abs(c.open - c.close) || 2
            const color = c.bullish ? '#00d4aa' : '#ff4d4d'
            const yOffset = 160

            return (
              <g key={c.x} opacity="0.15">
                <line
                  x1={c.x}
                  y1={yOffset - c.high + 80}
                  x2={c.x}
                  y2={yOffset - c.low + 80}
                  stroke={color}
                  strokeWidth="1.5"
                />
                <rect
                  x={c.x - 8}
                  y={yOffset - bodyTop - bodyHeight + 80}
                  width="16"
                  height={bodyHeight}
                  fill={color}
                  rx="1"
                />
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

export default function WhatIsSection() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, 0.15)

  return (
    <section
      className={`what-is ${inView ? 'what-is--visible' : ''}`}
      ref={sectionRef}
    >
      <div className="what-is-grid">
        <div className="what-is-content">
          <h2 className="what-is-title">WHAT IS traedebot?</h2>
          <p className="what-is-desc">
            traedebot is a trading aggregator that combines all of your financial
            activity into one place. Swaps, options, futures, and more are all
            aggregated to give you the best rates and lowest fees across every
            supported chain and exchange.
          </p>
          <CandlestickChart animated={inView} />
        </div>

        <div className="what-is-features">
          {FEATURES.map((feature, i) => (
            <article
              key={feature.title}
              className="feature-card"
              style={{ '--card-delay': `${0.2 + i * 0.15}s` }}
            >
              <div className="feature-card-icon">
                <FeatureIcon type={feature.icon} />
              </div>
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-desc">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
