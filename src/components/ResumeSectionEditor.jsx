import { useState } from 'react'
import { Panel } from './Accordion'

function PersonalForm({ resume, setResume }) {
  function get() {
    return resume.personal
  }

  function handleSetPersonal(newValue, keyTarget) {
    setResume(
      {
        ...resume,
        personal: { ...resume.personal, [keyTarget]: newValue }
      }
    )
  }

  return (
    <form className="editor">
      <div className="editor__field-group">
        <div className="editor__field">
          <label className="editor__field-label" htmlFor="first-name">First name</label>
          <input
            className="editor__field-input"
            id="first-name" name="firstName"
            type="text"
            autoComplete="given-name"
            value={get().firstName}
            onChange={e => handleSetPersonal(e.target.value, 'firstName')}
          />
        </div>

        <div className="editor__field">
          <label className="editor__field-label" htmlFor="last-name">Last name</label>
          <input
            className="editor__field-input"
            id="last-name"
            name="lastName"
            type="text"
            autoComplete="family-name"
            value={get().lastName}
            onChange={e => handleSetPersonal(e.target.value, 'lastName')}
          />
        </div>
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="professional-title">Professional title</label>
        <input
          className="editor__field-input"
          id="professional-title"
          name="professionalTitle"
          type="text"
          autoComplete="organization-title"
          value={get().professionalTitle}
          onChange={e => handleSetPersonal(e.target.value, 'professionalTitle')}
        />
      </div>

      <div className="editor__field-group">
        <div className="editor__field">
          <label className="editor__field-label" htmlFor="email">Email</label>
          <input
            className="editor__field-input"
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={get().email}
            onChange={e => handleSetPersonal(e.target.value, 'email')}
          />
        </div>

        <div className="editor__field">
          <label className="editor__field-label" htmlFor="phone">Phone</label>
          <input
            className="editor__field-input"
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={get().phone}
            onChange={e => handleSetPersonal(e.target.value, 'phone')}
          />
        </div>
      </div>

      <div className="editor__field-group">
        <div className="editor__field">
          <label className="editor__field-label" htmlFor="location">Location</label>
          <input
            className="editor__field-input"
            id="location"
            name="location"
            type="text"
            value={get().location}
            onChange={e => handleSetPersonal(e.target.value, 'location')}
          />
        </div>

        <div className="editor__field">
          <label className="editor__field-label" htmlFor="linkedin-or-website">LinkedIn or website</label>
          <input
            className="editor__field-input"
            id="linkedin-or-website"
            name="website"
            type="url"
            value={get().link}
            onChange={e => handleSetPersonal(e.target.value, 'link')}
          />
        </div>
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="professional-summary">Professional summary</label>
        <textarea
          className="editor__field-input editor__field-textarea"
          id="professional-summary"
          name="summary"
          value={get().summary}
          onChange={e => handleSetPersonal(e.target.value, 'summary')}
        />
      </div>
    </form>
  )
}

function ExperienceForm({ experience, resume, setResume }) {
  function get() {
    return resume.experience.find(e => e.id === experience.id)
  }

  function handleSetExperience(newValue, keyTarget) {
    setResume(
      {
        ...resume,
        experience: resume.experience.map(e => e.id === experience.id
          ? {
            ...e, [keyTarget]: newValue
          }
          : e)
      }
    )
  }

  function handleRemove() {
    setResume(
      {
        ...resume,
        experience: resume.experience.filter((item) => item.id !== experience.id)
      }
    )
  }

  return (
    <form className="editor">
      <div className="editor__field">
        <label className="editor__field-label" htmlFor="job-title">Job title</label>
        <input
          className="editor__field-input"
          id="job-title"
          name="jobTitle"
          type="text"
          autoComplete="organization-title"
          value={get().title}
          onChange={e => handleSetExperience(e.target.value, 'title')}
        />
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="employer">Employer</label>
        <input
          className="editor__field-input"
          id="employer"
          name="employer"
          type="text"
          autoComplete="organization"
          value={get().employer}
          onChange={e => handleSetExperience(e.target.value, 'employer')}
        />
      </div>

      <div className="editor__field-group">
        <div className="editor__field">
          <label className="editor__field-label" htmlFor="start-date">Start date</label>
          <input
            className="editor__field-input"
            id="start-date"
            name="startDate"
            type="month"
            value={get().startDate}
            onChange={e => handleSetExperience(e.target.value, 'startDate')}
          />
        </div>

        <div className="editor__field">
          <label className="editor__field-label" htmlFor="end-date">End date</label>
          <input
            className="editor__field-input"
            id="end-date"
            name="endDate"
            type="month"
            value={get().endDate}
            onChange={e => handleSetExperience(e.target.value, 'endDate')}
          />
        </div>
      </div>

      <div className="editor__field">
        <div className="editor__field-group">
          <input
            className="editor__field-check"
            id="is-present"
            name="isPresent"
            type="checkbox"
          />
          <label className="editor__field-label" htmlFor="is-present">I currently work here</label>
        </div>
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="city-state">City, state</label>
        <input
          className="editor__field-input"
          id="city-state"
          name="location"
          type="text"
          value={get().location}
          onChange={e => handleSetExperience(e.target.value, 'location')}
        />
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="job-description">Description</label>
        <textarea
          className="editor__field-input editor__field-textarea"
          id="job-description"
          name="description"
          value={get().description}
          onChange={e => handleSetExperience(e.target.value, 'description')}
        />
      </div>

      <div className="editor__opts">
        <button className="btn btn--err" type="button" onClick={handleRemove}>
          <span className="navigation__list-btn-icon material-symbols-outlined">delete</span>
        </button>
      </div>
    </form>
  )
}

function EducationForm({ education, resume, setResume }) {
  function get() {
    return resume.education.find(e => e.id === education.id)
  }

  function handleSetEducation(newValue, keyTarget) {
    setResume(
      {
        ...resume,
        education: resume.education.map(e => e.id === education.id
          ? {
            ...e, [keyTarget]: newValue
          }
          : e)
      }
    )
  }

  function handleRemove() {
    setResume(
      {
        ...resume,
        education: resume.education.filter((item) => item.id !== education.id)
      }
    )
  }

  return (
    <form className="editor">
      <div className="editor__field">
        <label className="editor__field-label" htmlFor="degree">Degree</label>
        <input
          className="editor__field-input"
          id="degree"
          name="degree"
          type="text"
          value={get().degree}
          onChange={e => handleSetEducation(e.target.value, 'degree')}
        />
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="school">School</label>
        <input
          className="editor__field-input"
          id="school"
          name="school"
          type="text"
          value={get().school}
          onChange={e => handleSetEducation(e.target.value, 'school')}
        />
      </div>

      <div className="editor__field-group">
        <div className="editor__field">
          <label className="editor__field-label" htmlFor="start-date">Start date</label>
          <input
            className="editor__field-input"
            id="start-date"
            name="startDate"
            type="month"
            value={get().startDate}
            onChange={e => handleSetEducation(e.target.value, 'startDate')}
          />
        </div>

        <div className="editor__field">
          <label className="editor__field-label" htmlFor="end-date">End date</label>
          <input
            className="editor__field-input"
            id="end-date"
            name="endDate"
            type="month"
            value={get().endDate}
            onChange={e => handleSetEducation(e.target.value, 'endDate')}
          />
        </div>
      </div>

      <div className="editor__field">
        <div className="editor__field-group">
          <input
            className="editor__field-check"
            id="is-present"
            name="isPresent"
            type="checkbox"
          />
          <label className="editor__field-label" htmlFor="is-present">I currently study here</label>
        </div>
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="city">City</label>
        <input
          className="editor__field-input"
          id="city"
          name="city"
          type="text"
          value={get().location}
          onChange={e => handleSetEducation(e.target.value, 'location')}
        />
      </div>

      <div className="editor__opts">
        <button className="btn btn--err" type="button" onClick={handleRemove}>
          <span className="navigation__list-btn-icon material-symbols-outlined">delete</span>
        </button>
      </div>
    </form>
  )
}

function SkillForm({ skill, resume, setResume }) {
  function get() {
    return resume.skills.find(e => e.id === skill.id)
  }

  function handleSetSkill(newValue, keyTarget) {
    setResume(
      {
        ...resume,
        skills: resume.skills.map(e => e.id === skill.id
          ? {
            ...e, [keyTarget]: newValue
          }
          : e)
      }
    )
  }

  function handleRemove() {
    setResume(
      {
        ...resume,
        skills: resume.skills.filter((item) => item.id !== skill.id)
      }
    )
  }

  return (
    <form className="editor">
      <div className="editor__field">
        <label className="editor__field-label" htmlFor="skill">Skill</label>
        <input
          className="editor__field-input"
          id="skill"
          name="skill"
          type="text"
          value={get().title}
          onChange={e => handleSetSkill(e.target.value, 'title')}
        />
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="skill">Category</label>
        <input
          className="editor__field-input"
          id="category"
          name="category"
          type="text"
          value={get().category}
          onChange={e => handleSetSkill(e.target.value, 'category')}
        />
      </div>

      <div className="editor__opts">
        <button className="btn btn--err" type="button" onClick={handleRemove}>
          <span className="navigation__list-btn-icon material-symbols-outlined">delete</span>
        </button>
      </div>
    </form>
  )
}

export default function ResumeSectionEditor({ resume, setResume, activeSection }) {
  let content
  const [activeExperience, setActiveExperience] = useState(0)
  const [activeEducation, setActiveEducation] = useState(0)
  const [activeSkill, setActiveSkill] = useState(0)

  function handleAddExperience() {
    const resumeCopy = { ...resume }
    resumeCopy.addExperience()
    setResume(resumeCopy)
  }

  function handleAddEducation() {
    const resumeCopy = { ...resume }
    resumeCopy.addEducation()
    setResume(resumeCopy)
  }

  function handleAddSkill() {
    const resumeCopy = { ...resume }
    resumeCopy.addSkill()
    setResume(resumeCopy)
  }

  switch (activeSection) {
    case 'personal':
      content = (
        <>
          <div className="resume-editor__header">
            <h2 className="editor__title">{activeSection}</h2>
          </div>
          <PersonalForm resume={resume} setResume={setResume} />
        </>
      )
      break
    case 'experience':
      content = (
        <>
          <div className="resume-editor__header">
            <h2 className="editor__title">{activeSection}</h2>
            <button onClick={handleAddExperience} className="btn">
              <span className="navigation__list-btn-icon material-symbols-outlined">add</span>
            </button>
          </div>

          {
            resume.experience.map(e => (
              <Panel key={e.id} title={e.title} isActive={activeExperience === e.id} onShow={
                e.id === activeExperience
                  ? () => setActiveExperience(0)
                  : () => setActiveExperience(e.id)}
              >
                <ExperienceForm experience={e} resume={resume} setResume={setResume} />
              </Panel>
            ))
          }
        </>
      )
      break
    case 'education':
      content = (
        <>
          <div className="resume-editor__header">
            <h2 className="editor__title">{activeSection}</h2>
            <button onClick={handleAddEducation} className="btn">
              <span className="navigation__list-btn-icon material-symbols-outlined">add</span>
            </button>
          </div>

          {
            resume.education.map(e => (
              <Panel key={e.id} title={e.degree} isActive={activeEducation === e.id} onShow={
                e.id === activeEducation
                  ? () => setActiveEducation(0)
                  : () => setActiveEducation(e.id)}
              >
                <EducationForm education={e} resume={resume} setResume={setResume} />
              </Panel>
            ))
          }
        </>
      )
      break
    case 'skills':
      content = (
        <>
          <div className="resume-editor__header">
            <h2 className="editor__title">{activeSection}</h2>
            <button onClick={handleAddSkill} className="btn">
              <span className="navigation__list-btn-icon material-symbols-outlined">add</span>
            </button>
          </div>

          {
            resume.skills.map(e => (
              <Panel key={e.id} title={e.title} isActive={activeSkill === e.id} onShow={
                e.id === activeSkill
                  ? () => setActiveSkill(0)
                  : () => setActiveSkill(e.id)}
              >
                <SkillForm skill={e} resume={resume} setResume={setResume} />
              </Panel>
            ))
          }
        </>
      )
      break
    default:
      content = (<h2>Invalid section name: {activeSection}</h2>)
  }

  return (
    <div className="resume-editor">
      {content}
    </div>
  )
}
