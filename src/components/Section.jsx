// Shared layout: section title on the left, content on the right (stacked on phones).
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap section-grid">
        <h2>{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  )
}
