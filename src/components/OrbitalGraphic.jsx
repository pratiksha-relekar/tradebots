const ORBIT_ICONS = [
  { label: 'ETH', color: '#627eea', angle: 0 },
  { label: 'SOL', color: '#9945ff', angle: 72 },
  { label: 'BNB', color: '#f3ba2f', angle: 144 },
  { label: 'DOT', color: '#e6007a', angle: 216 },
  { label: 'AVA', color: '#e84142', angle: 288 },
]

const INNER_ICONS = [
  { label: 'DEX', color: '#00d4aa', angle: 45 },
  { label: 'CEX', color: '#ff6b6b', angle: 135 },
  { label: 'BOT', color: '#ff3366', angle: 225 },
  { label: 'AI', color: '#4ecdc4', angle: 315 },
]

const STARS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  top: `${10 + ((i * 37) % 80)}%`,
  left: `${5 + ((i * 53) % 90)}%`,
  delay: `${(i * 0.3) % 3}s`,
  size: i % 3 === 0 ? 3 : 2,
}))

function OrbitIcon({ label, color, angle, radius }) {
  const rad = (angle * Math.PI) / 180
  const x = 50 + (radius / 200) * 50 * Math.cos(rad)
  const y = 50 + (radius / 200) * 50 * Math.sin(rad)

  return (
    <div
      className="orbit-icon"
      style={{
        top: `${y}%`,
        left: `${x}%`,
        '--icon-color': color,
      }}
    >
      <span className="orbit-icon-inner">{label}</span>
    </div>
  )
}

export default function OrbitalGraphic() {
  return (
    <div className="orbital-container" aria-hidden="true">
      <div className="orbital-glow orbital-glow--pink" />
      <div className="orbital-glow orbital-glow--teal" />

      {STARS.map((star) => (
        <span
          key={star.id}
          className="orbital-star"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
        />
      ))}

      <div className="orbit orbit--outer">
        <svg className="orbit-ring" viewBox="0 0 400 400">
          <circle
            cx="200"
            cy="200"
            r="185"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
        </svg>
        {ORBIT_ICONS.map((icon) => (
          <OrbitIcon key={icon.label} {...icon} radius={185} />
        ))}
      </div>

      <div className="orbit orbit--middle">
        <svg className="orbit-ring" viewBox="0 0 400 400">
          <circle
            cx="200"
            cy="200"
            r="140"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
        </svg>
        {INNER_ICONS.map((icon) => (
          <OrbitIcon key={icon.label} {...icon} radius={140} />
        ))}
      </div>

      <div className="orbit orbit--inner">
        <svg className="orbit-ring" viewBox="0 0 400 400">
          <circle
            cx="200"
            cy="200"
            r="95"
            fill="none"
            stroke="rgba(255,51,102,0.2)"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
        </svg>
      </div>

      <div className="orbit-center">
        <div className="orbit-center-glow" />
        <div className="orbit-center-icon">
          <svg viewBox="0 0 48 48" fill="none">
            <path
              d="M24 4L42 14V34L24 44L6 34V14L24 4Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M24 14L32 19V29L24 34L16 29V19L24 14Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
