import { PDFViewer } from '@react-pdf/renderer'
import ResumeDocument from './ResumeDocument.jsx'

export default function ResumePreview({ resume }) {
  return (
    <div className="resume-preview">
      <PDFViewer>
        <ResumeDocument resume={resume} />
      </PDFViewer>
    </div>
  )
}
