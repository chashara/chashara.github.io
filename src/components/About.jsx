import Section from './Section'
import { about } from '../data'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="about">
        {about.map((paragraph) => (
          <p key={paragraph.slice(0, 20)}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}