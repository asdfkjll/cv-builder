import Header from './components/Header.jsx'
import Navigation from './components/Navigation.jsx'
import ResumeEditor from './components/ResumeEditor.jsx'
import ResumePreview from './components/ResumePreview.jsx'

function App() {
  return (
    <>
      <Header />
      <Navigation />
      <ResumeEditor activeSection="personal" />
      <ResumePreview />
    </>
  )
}

export default App
