import RESUME_DATA from '../src/utils/resume.js'
import ResumeBuilder from './components/ResumeBuilder.jsx'

function App() {
  return (
    <ResumeBuilder initialResume={RESUME_DATA} />
  )
}

export default App
