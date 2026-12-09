import Header from './components/Header.jsx'
import Navigation from './components/Navigation.jsx'
import ResumeSectionEditor from './components/ResumeSectionEditor.jsx'
import ResumePreview from './components/ResumePreview.jsx'
import { useState } from 'react'

const RESUME_DATA = {
  personal: {
    firstName: 'John',
    lastName: 'Doe',
    professionalTitle: 'Full-Stack Developer',
    email: 'johndoe.dev@gmail.com',
    phone: '+0 (000) 000-0000',
    location: 'San Francisco, CA',
    link: 'johndev.fullstack',
    summary: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Alias, minima voluptatum corrupti quasi culpa tenetur?'
  },
  experience: [],
  education: [],
  skills: [],

  addExperience(title = 'Untitled', employer = '', startDate = '', endDate = '', location = '', description = '') {
    this.experience.push({
      id: crypto.randomUUID(),
      title,
      employer,
      startDate,
      endDate,
      location,
      description
    })
  },
  addEducation(degree = 'Untitled', school = '', startDate = '', endDate = '', location = '') {
    this.education.push({
      id: crypto.randomUUID(),
      degree,
      school,
      startDate,
      endDate,
      location
    })
  },
  addSkill(title = 'Untitled', category = '') {
    this.skills.push({
      id: crypto.randomUUID(),
      title,
      category
    })
  }
}

RESUME_DATA.addExperience(
  'Senior Full-Stack Developer',
  'Google',
  '2025-01',
  '2026-01',
  'San Francisco, CA',
  'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Alias, minima voluptatum corrupti quasi culpa tenetur?'
)

RESUME_DATA.addEducation(
  'Cambridge',
  'Computer Science Bachelor Degree',
  '2013-01',
  '2016-01',
  'San Francisco, CA'
)

RESUME_DATA.addSkill('HTML', 'webdev')
RESUME_DATA.addSkill('CSS', 'webdev')
RESUME_DATA.addSkill('JavaScript', 'webdev')
RESUME_DATA.addSkill('React', 'webdev')

function ResumeBuilder({ initialResume }) {
  const [activeSection, setActiveSection] = useState('personal')
  const [resume, setResume] = useState(initialResume)

  return (
    <>
      <Navigation setActiveSection={setActiveSection} />
      <ResumeSectionEditor resume={resume} setResume={setResume} activeSection={activeSection} />
      <ResumePreview resume={resume} />
    </>
  )
}

function App() {
  return (
    <>
      <Header />
      <div className="app-body">
        <ResumeBuilder initialResume={RESUME_DATA} />
      </div>
    </>
  )
}

export default App
