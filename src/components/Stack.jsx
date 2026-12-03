import Section from './Section'
import { stack } from '../data'

export default function Stack() {
  return (
    <Section id="stack" title="Tech stack">
      <dl className="stack">
        {stack.map(({ group, items }) => (
          <div className="stack-row" key={group}>
            <dt>{group}</dt>
            <dd>{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
