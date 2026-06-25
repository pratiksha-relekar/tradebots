import { useRef } from 'react'
import useInView from '../hooks/useInView'
import '../styles/features-showcase.css'

const ENGINE_NODES = [
  { icon: 'line', label: 'Line chart' },
  { icon: 'candle', label: 'Candlesticks' },
  { icon: 'bar', label: 'Bar chart' },
  { icon: 'globe', label: 'Global markets' },
  { icon: 'arrow', label: 'Growth' },
  { icon: 'dollar', label: 'Dollar' },
]

function NodeIcon({ type }) {
  const icons = {
    line: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 18L9 12L14 15L20 6" />
      </svg>
    ),
    candle: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="8" y1="6" x2="8" y2="18" />
        <rect x="5" y="9" width="6" height="6" fill="currentColor" stroke="none" />
        <line x1="16" y1="4" x2="16" y2="20" />
        <rect x="13" y="8" width="6" height="8" fill="currentColor" stroke="none" />
      </svg>
    ),
    bar: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="12" width="4" height="8" fill="currentColor" stroke="none" />
        <rect x="10" y="8" width="4" height="12" fill="currentColor" stroke="none" />
        <rect x="16" y="4" width="4" height="16" fill="currentColor" stroke="none" />
      </svg>
    ),
    globe: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </svg>
    ),
    arrow: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 16l6-10 6 10" />
        <path d="M12 6v14" />
      </svg>
    ),
    dollar: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v20M8 6c0-2 8-2 8 0s-8 2-8 6 8 2 8 6-8 2-8 0" />
      </svg>
    ),
  }

  return icons[type] || null
}

function LiquidityEngineGraphic({ animated }) {
  return (
    <div className={`engine-graphic ${animated ? 'engine-graphic--animated' : ''}`}>
      <div className="engine-frame engine-frame--outer" />
      <div className="engine-frame engine-frame--inner" />

      <svg className="engine-lines" viewBox="0 0 320 280" aria-hidden="true">
        {[
          [160, 55, 55, 130],
          [160, 55, 130, 130],
          [160, 55, 205, 130],
          [160, 55, 55, 200],
          [160, 55, 130, 200],
          [160, 55, 205, 200],
        ].map(([x1, y1, x2, y2], i) => (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            className="engine-line"
            style={{ '--line-delay': `${0.3 + i * 0.1}s` }}
          />
        ))}
      </svg>

      <div className="engine-hub">
        <div className="engine-hub-icon">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="white" strokeWidth="1.5" />
            <path d="M16 11L21 14V20L16 23L11 20V14L16 11Z" fill="white" />
          </svg>
        </div>
      </div>

      <div className="engine-nodes">
        {ENGINE_NODES.map((node, i) => (
          <div
            key={node.icon}
            className="engine-node"
            style={{ '--node-delay': `${0.5 + i * 0.1}s` }}
          >
            <NodeIcon type={node.icon} />
          </div>
        ))}
      </div>
    </div>
  )
}

function WalletRebateGraphic({ animated }) {
  return (
    <div className={`wallet-graphic ${animated ? 'wallet-graphic--animated' : ''}`}>
      {[1, 2, 3, 4].map((ring) => (
        <span
          key={ring}
          className="wallet-ring"
          style={{ '--ring-index': ring }}
        />
      ))}

      <div className="wallet-eth">
        <span>Ξ</span>
      </div>

      <div className="wallet-icon">
        <svg viewBox="0 0 48 48" fill="none">
          <rect x="6" y="14" width="36" height="26" rx="4" stroke="white" strokeWidth="2" />
          <path d="M6 20h36" stroke="white" strokeWidth="2" />
          <circle cx="34" cy="28" r="3" fill="white" />
        </svg>
      </div>
    </div>
  )
}

function FeatureBlock({ reversed, title, description, graphic, blockRef, inView }) {
  return (
    <div
      ref={blockRef}
      className={`feature-block ${reversed ? 'feature-block--reversed' : ''} ${inView ? 'feature-block--visible' : ''}`}
    >
      <div className="feature-block-text">
        <h2 className="feature-block-title">{title}</h2>
        <p className="feature-block-desc">{description}</p>
        <a href="#read-more" className="btn-gradient">
          Read more
        </a>
      </div>
      <div className="feature-block-graphic">{graphic}</div>
    </div>
  )
}

export default function FeaturesShowcase() {
  const sectionRef = useRef(null)
  const block1Ref = useRef(null)
  const block2Ref = useRef(null)
  const sectionInView = useInView(sectionRef, 0.1)
  const block1InView = useInView(block1Ref, 0.25)
  const block2InView = useInView(block2Ref, 0.25)

  return (
    <section
      className={`features-showcase ${sectionInView ? 'features-showcase--visible' : ''}`}
      ref={sectionRef}
    >
      <FeatureBlock
        blockRef={block1Ref}
        inView={block1InView}
        title="MIRAI LIQUIDITY ENGINE"
        description="The backbone of the traedebot trading terminal. Allows for margin trading, options trading, swaps, and more to be aggregated allowing for unparalleled arbitrage opportunity."
        graphic={<LiquidityEngineGraphic animated={block1InView} />}
      />

      <FeatureBlock
        blockRef={block2Ref}
        inView={block2InView}
        reversed
        title="FEELESS TRADING & REBATES"
        description="50% of all trades gets distributed to token holders automatically and daily. No need for complicated staking systems or vaults. Just hold and get airdropped ETH."
        graphic={<WalletRebateGraphic animated={block2InView} />}
      />
    </section>
  )
}
