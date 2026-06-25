export default function Navbar() {
  return (
    <header className="navbar">
      <a href="/" className="navbar-logo">
        <span className="logo-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L22 7V17L12 22L2 17V7L12 2Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M12 8L16 10.5V15.5L12 18L8 15.5V10.5L12 8Z"
              fill="currentColor"
            />
          </svg>
        </span>
        <span className="logo-text">traedebot</span>
      </a>

      <nav className="navbar-links" aria-label="Main navigation">
        <a href="#faq">FAQ</a>
        <a href="#contact">Contact us</a>
        <a href="#app" className="btn-ghost">
          App
        </a>
      </nav>
    </header>
  )
}
