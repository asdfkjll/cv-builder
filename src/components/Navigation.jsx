function SectionItem({ icon, title, status }) {
  return (
    <button type="button">
      <span className="material-symbols-outlined">{icon}</span> {title} {status === 'done' ? (<span className="material-symbols-outlined">check</span>) : null}
    </button>
  )
}

export default function Navigation() {
  return (
    <aside>
      <div className="navigation__header">
        <h2 className="navigation__title">YOUR RESUME</h2>
        <p className="navigation__tagline">Make it your next move.</p>
      </div>
      <nav className="navigation__sections">
        <ul>
          <li>
            <SectionItem icon="person" title="personal details" status="check" />
          </li>
          <li>
            <SectionItem icon="work" title="experience" status="pending" />
          </li>
          <li>
            <SectionItem icon="school" title="education" status="pending" />
          </li>
          <li>
            <SectionItem icon="star" title="skills" status="pending" />
          </li>
        </ul>
      </nav>
    </aside>
  )
}
