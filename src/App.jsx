import Header from './components/Header.jsx'
import Navigation from './components/Navigation.jsx'
import ResumeSectionEditor from './components/ResumeEditor.jsx'
import ResumePreview from './components/ResumePreview.jsx'

function App() {
  return (
    <>
      <Header />
      <div className="app-body">
        <Navigation />
        <ResumeSectionEditor activeSection="personal" />
        <ResumePreview />
      </div>
    </>
  )
}

export default App
