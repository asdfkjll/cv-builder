function SectionItem({ icon, title, status }) {
  return (
    <button data-section-title={title} className="navigation__list-btn" type="button">
      <span className="navigation__list-btn-icon material-symbols-outlined">{icon}</span>
      {title} {status === 'done' ? (<span className="material-symbols-outlined">check</span>) : null}
    </button>
  )
}

export default function Navigation({ setActiveSection }) {
  function handleClick(e) {
    const sectionTitle = e.dataset.sectionTitle
    if (sectionTitle) setActiveSection(sectionTitle)
  }

  return (
    <aside className="navigation">
      <div className="navigation__header">
        <h2 className="navigation__title">YOUR RESUME</h2>
        <p className="navigation__tagline">Make it your next move.</p>
      </div>
      <nav className="navigation__sections">
        <ul className="navigation__list" onClick={e => handleClick(e.target)}>
          <li className="navigation__list-item">
            <SectionItem icon="person" title="personal" status="pending" />
          </li>
          <li className="navigation__list-item">
            <SectionItem icon="work" title="experience" status="pending" />
          </li>
          <li className="navigation__list-item">
            <SectionItem icon="school" title="education" status="pending" />
          </li>
          <li className="navigation__list-item">
            <SectionItem icon="star" title="skills" status="pending" />
          </li>
        </ul>
      </nav>
    </aside>
  )
}
