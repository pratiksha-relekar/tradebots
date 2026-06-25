import { useRef } from 'react'
import useInView from '../hooks/useInView'
import '../styles/protocols.css'

const PROTOCOLS = [
  { name: 'Uniswap', abbr: 'UNI', color: '#ff007a' },
  { name: 'Aave', abbr: 'AAVE', color: '#b6509e' },
  { name: 'Compound', abbr: 'COMP', color: '#00d395' },
  { name: 'Curve', abbr: 'CRV', color: '#40649f' },
  { name: 'SushiSwap', abbr: 'SUSHI', color: '#fa52a0' },
  { name: 'Maker', abbr: 'MKR', color: '#1aab9b' },
  { name: 'Chainlink', abbr: 'LINK', color: '#375bd2' },
  { name: 'Balancer', abbr: 'BAL', color: '#1e1e1e' },
  { name: 'Yearn', abbr: 'YFI', color: '#006ae3' },
  { name: '1inch', abbr: '1INCH', color: '#94a6c3' },
  { name: 'PancakeSwap', abbr: 'CAKE', color: '#d1884f' },
  { name: 'dYdX', abbr: 'DYDX', color: '#6966ff' },
  { name: 'Lido', abbr: 'LDO', color: '#00a3ff' },
  { name: 'Convex', abbr: 'CVX', color: '#3a3a3a' },
  { name: 'Frax', abbr: 'FRAX', color: '#000000' },
  { name: 'GMX', abbr: 'GMX', color: '#4da2ff' },
  { name: 'Synthetix', abbr: 'SNX', color: '#00d1ff' },
  { name: 'Rocket Pool', abbr: 'RPL', color: '#ff6e30' },
  { name: 'Olympus', abbr: 'OHM', color: '#c0c0c0' },
  { name: 'Liquity', abbr: 'LQTY', color: '#286cff' },
  { name: 'Badger', abbr: 'BADGER', color: '#f1a13f' },
  { name: 'Alpha', abbr: 'ALPHA', color: '#2b2e4a' },
  { name: 'Bancor', abbr: 'BNT', color: '#000d2d' },
  { name: 'Kyber', abbr: 'KNC', color: '#31cb9e' },
  { name: 'Ren', abbr: 'REN', color: '#001a3b' },
  { name: 'Loopring', abbr: 'LRC', color: '#1c60ff' },
  { name: 'Perpetual', abbr: 'PERP', color: '#3ceaaa' },
  { name: 'Ribbon', abbr: 'RBN', color: '#f4a4c0' },
  { name: 'Tokemak', abbr: 'TOKE', color: '#000000' },
  { name: 'Harvest', abbr: 'FARM', color: '#f9d71c' },
  { name: 'Beefy', abbr: 'BIFI', color: '#f9f4f0' },
  { name: 'Pendle', abbr: 'PENDLE', color: '#1a1a2e' },
  { name: 'Radiant', abbr: 'RDNT', color: '#00ffc2' },
  { name: 'Stargate', abbr: 'STG', color: '#ffffff' },
  { name: 'LayerZero', abbr: 'ZRO', color: '#000000' },
  { name: 'EigenLayer', abbr: 'EIGEN', color: '#170c68' },
  { name: 'Blur', abbr: 'BLUR', color: '#ff6b00' },
  { name: 'OpenSea', abbr: 'OS', color: '#2081e2' },
  { name: 'Arbitrum', abbr: 'ARB', color: '#28a0f0' },
  { name: 'Optimism', abbr: 'OP', color: '#ff0420' },
  { name: 'Polygon', abbr: 'MATIC', color: '#8247e5' },
  { name: 'Avalanche', abbr: 'AVAX', color: '#e84142' },
  { name: 'Solana', abbr: 'SOL', color: '#9945ff' },
  { name: 'Cosmos', abbr: 'ATOM', color: '#2e3148' },
  { name: 'Polkadot', abbr: 'DOT', color: '#e6007a' },
  { name: 'Near', abbr: 'NEAR', color: '#00c08b' },
  { name: 'Fantom', abbr: 'FTM', color: '#1969ff' },
  { name: 'Base', abbr: 'BASE', color: '#0052ff' },
]

function ProtocolIcon({ protocol, index }) {
  return (
    <div
      className="protocol-icon"
      style={{
        '--protocol-color': protocol.color,
        '--icon-delay': `${(index % 24) * 0.04}s`,
      }}
      title={protocol.name}
    >
      <span className="protocol-icon-inner">{protocol.abbr.slice(0, 3)}</span>
    </div>
  )
}

export default function SupportedProtocols() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, 0.15)

  const doubled = [...PROTOCOLS, ...PROTOCOLS]

  return (
    <section
      className={`protocols-section ${inView ? 'protocols-section--visible' : ''}`}
      ref={sectionRef}
    >
      <h2 className="protocols-title">200+ SUPPORTED PROTOCOLS</h2>
      <p className="protocols-desc">
        Countless DeFi integrations for your trading needs. The traedebot ecosystem
        connects the best from all trading protocols, lending markets, and yield
        optimizers for the largest cryptocurrency hub.
      </p>

      <div className="protocols-container">
        <div className="protocols-scroll protocols-scroll--auto">
          <div className="protocols-grid">
            {doubled.map((protocol, i) => (
              <ProtocolIcon key={`${protocol.name}-${i}`} protocol={protocol} index={i} />
            ))}
          </div>
        </div>
        <div className="protocols-scrollbar" aria-hidden="true">
          <div className="protocols-scrollbar-thumb" />
        </div>
      </div>
    </section>
  )
}
