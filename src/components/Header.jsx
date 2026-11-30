export default function Header() {
  return (
    <header class="app-header">
      <div className="app-header__brand">
        <a href="#">
          <span className="material-symbols-outlined">document_scanner</span>
          Resume Builder
        </a>
      </div>

      <div className="app-header__file-opts">
        <button className="btn" type="button">Preview</button>
        <button className="btn btn--accent" type="button">Download PDF</button>
      </div>
    </header>
  )
}
