import Navigation from './Navigation.jsx'
import ResumeSectionEditor from './ResumeSectionEditor.jsx'
import ResumePreview from './ResumePreview.jsx'
import { useState } from 'react'

export default function ResumeBuilder({ initialResume }) {
  const [showPreview, setShowPreview] = useState(true)
  const [activeSection, setActiveSection] = useState('personal')
  const [resume, setResume] = useState(initialResume)

  /* Code runs in the backend
  import ResumeDocument from './ResumeDocument.jsx'
  import ReactPDF from '@react-pdf/renderer'

  function handleDownload(__dirname = '.') {
    ReactPDF.render(<ResumeDocument resume={resume} />, `${__dirname}/resume.pdf`)
  }

  <button className="btn btn--accent" type="button" onClick={handleDownload}>
      <span className="btn-icon material-symbols-outlined">download</span>
      Download PDF
  </button>
  */

  function handleShowPreview() {
    setShowPreview(!showPreview)
  }

  return (
    <>
      <header class="app-header">
        <div className="app-header__brand">
          <a className="app-header__brand-link" href="#">
            <span className="app-header__brand-icon material-symbols-outlined">document_scanner</span>
            folio
          </a>
        </div>

        <div className="app-header__file-opts">
          <button className="btn" type="button" onClick={handleShowPreview}>
            <span className="btn-icon material-symbols-outlined">{showPreview ? 'visibility_off' : 'visibility'}</span>
            Preview
          </button>

        </div>
      </header>
      <div className="app-body">
        <Navigation setActiveSection={setActiveSection} />
        <ResumeSectionEditor resume={resume} setResume={setResume} activeSection={activeSection} />
        {showPreview ? <ResumePreview resume={resume} /> : null}
      </div>
    </>
  )
}

