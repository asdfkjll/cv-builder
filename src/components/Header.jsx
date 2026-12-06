export default function Header() {
  return (
    <header class="app-header">
      <div className="app-header__brand">
        <a className="app-header__brand-link" href="#">
          <span className="app-header__brand-icon material-symbols-outlined">document_scanner</span>
          folio
        </a>
      </div>

      <div className="app-header__file-opts">
        <button className="btn" type="button">
          <span className="btn-icon material-symbols-outlined">visibility</span>
          Preview
        </button>
        <button className="btn btn--accent" type="button">
          <span className="btn-icon material-symbols-outlined">download</span>
          Download PDF
        </button>
      </div>
    </header>
  )
}
