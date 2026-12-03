import { profile } from '../data'

export default function Header() {
  return (
    <header className="header">
      <div className="wrap">
        <div className="bar label">
          <span>{profile.name}</span>
          <nav>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>

        {/* SVG text stretches "PORTFOLIO" to exactly the full width at any screen size */}
        <svg className="masthead" viewBox="0 0 1000 170" aria-label="Portfolio">
          <text x="0" y="160" fontSize="212" textLength="1000" lengthAdjust="spacingAndGlyphs">
            PORTFOLIO
          </text>
        </svg>

        <div className="intro">
          <h1>
            {profile.name}
            <span>{profile.role}</span>
          </h1>
          <div>
            <p>{profile.tagline}</p>
            <div className="links">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
