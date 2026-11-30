import Header from './components/Header.jsx'
import Navigation from './components/Navigation.jsx'
import ResumeEditor from './components/ResumeEditor.jsx'

function App() {
  return (
    <>
      <Header />
      <Navigation />
      <ResumeEditor activeSection="personal" />
    </>
  )
}

export default App
