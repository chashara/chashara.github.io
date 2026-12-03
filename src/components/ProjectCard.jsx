import { useState } from 'react'

export default function ProjectCard({ project, index }) {
  const { name, description, tech, demo, code } = project
  const [flipped, setFlipped] = useState(false)
  const number = String(index + 1).padStart(2, '0')

  const flip = () => setFlipped((f) => !f)

  return (
    <article className={`flashcard ${flipped ? 'is-flipped' : ''}`} onClick={flip}>
      <div className="flashcard-inner">
        {/* FRONT */}
        <div className="face front" aria-hidden={flipped}>
          <span className="card-number">{number}</span>
          <h3>{name}</h3>
          <ul className="card-tech">
            {tech.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <button
            type="button"
            className="flip-hint"
            tabIndex={flipped ? -1 : 0}
            onClick={(e) => { e.stopPropagation(); flip() }}
          >
            Details ↻
          </button>
        </div>

        {/* BACK */}
        <div className="face back" aria-hidden={!flipped}>
          <h3>{name}</h3>
          <p>{description}</p>
          <div className="card-links" onClick={(e) => e.stopPropagation()}>
            {demo && <a href={demo} target="_blank" rel="noopener noreferrer" tabIndex={flipped ? 0 : -1}>Live demo →</a>}
            {code && <a href={code} target="_blank" rel="noopener noreferrer" tabIndex={flipped ? 0 : -1}>Code →</a>}
          </div>
          <button
            type="button"
            className="flip-hint"
            tabIndex={flipped ? 0 : -1}
            onClick={(e) => { e.stopPropagation(); flip() }}
          >
            ↺ Back
          </button>
        </div>
      </div>
    </article>
  )
}