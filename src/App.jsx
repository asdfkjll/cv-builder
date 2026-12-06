import Header from './components/Header.jsx'
import Navigation from './components/Navigation.jsx'
import ResumeSectionEditor from './components/ResumeEditor.jsx'
import ResumePreview from './components/ResumePreview.jsx'

function Resume() {
  return (
    <>
      <Navigation />
      <ResumeSectionEditor activeSection="personal" />
      <ResumePreview />
    </>
  )
}

function App() {
  return (
    <>
      <Header />
      <div className="app-body">
        <Resume />
      </div>
    </>
  )
}

export default App
