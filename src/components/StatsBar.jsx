const STATS = [
  { value: '$40B', label: 'Instant accessible Liquidity' },
  { value: '100', label: 'DEX Integrations' },
  { value: '5', label: 'Any Blockchain (DOT/BSC/ETH/SOL/AVA)' },
  { value: '200', label: 'DeFi Integrations' },
]

export default function StatsBar() {
  return (
    <div className="stats-bar">
      {STATS.map((stat) => (
        <div key={stat.label} className="stat-item">
          <div className="stat-value">
            {stat.value}
            <span className="stat-plus">+</span>
          </div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
