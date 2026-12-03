import Section from './Section'
import { education } from '../data'

export default function Education() {
  return (
    <Section id="education" title="Education">
      {education.map(({ degree, school }) => (
        <div className="education" key={degree}>
          <h3>{degree}</h3>
          <p>{school}</p>
        </div>
      ))}
    </Section>
  )
}
