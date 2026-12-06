function PersonalForm() {
  return (
    <form className="editor">
      <h2 className="editor__title">Personal details</h2>

      <div className="editor__field-group">
        <div className="editor__field">
          <label className="editor__field-label" htmlFor="first-name">First name</label>
          <input className="editor__field-input" id="first-name" name="firstName" type="text" autoComplete="given-name" />
        </div>

        <div className="editor__field">
          <label className="editor__field-label" htmlFor="last-name">Last name</label>
          <input className="editor__field-input" id="last-name" name="lastName" type="text" autoComplete="family-name" />
        </div>
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="professional-title">Professional title</label>
        <input className="editor__field-input" id="professional-title" name="professionalTitle" type="text" autoComplete="organization-title" />
      </div>

      <div className="editor__field-group">
        <div className="editor__field">
          <label className="editor__field-label" htmlFor="email">Email</label>
          <input className="editor__field-input" id="email" name="email" type="email" autoComplete="email" />
        </div>

        <div className="editor__field">
          <label className="editor__field-label" htmlFor="phone">Phone</label>
          <input className="editor__field-input" id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
      </div>

      <div className="editor__field-group">
        <div className="editor__field">
          <label className="editor__field-label" htmlFor="location">Location</label>
          <input className="editor__field-input" id="location" name="location" type="text" />
        </div>

        <div className="editor__field">
          <label className="editor__field-label" htmlFor="linkedin-or-website">LinkedIn or website</label>
          <input className="editor__field-input" id="linkedin-or-website" name="website" type="url" />
        </div>
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="professional-summary">Professional summary</label>
        <textarea className="editor__field-input editor__field-textarea" id="professional-summary" name="summary" />
      </div>

      <div className="editor__opts">
        <button className="editor__btn btn btn--accent" type="submit">
          Save
          <span className="btn-icon material-symbols-outlined">arrow_right</span>
        </button>
      </div>
    </form>
  )
}

function ExperienceForm() {
  return (
    <form className="editor">
      <h2 className="editor__title">Experience</h2>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="job-title">Job title</label>
        <input className="editor__field-input" id="job-title" name="jobTitle" type="text" autoComplete="organization-title" />
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="employer">Employer</label>
        <input className="editor__field-input" id="employer" name="employer" type="text" autoComplete="organization" />
      </div>

      <div className="editor__field-group">
        <div className="editor__field">
          <label className="editor__field-label" htmlFor="start-date">Start date</label>
          <input className="editor__field-input" id="start-date" name="startDate" type="month" />
        </div>

        <div className="editor__field">
          <label className="editor__field-label" htmlFor="end-date">End date</label>
          <input className="editor__field-input" id="end-date" name="endDate" type="month" />
        </div>
      </div>

      <div className="editor__field">
        <div className="editor__field-group">
          <input className="editor__field-check" id="is-present" name="isPresent" type="checkbox" />
          <label className="editor__field-label" htmlFor="is-present">I currently work here</label>
        </div>
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="city-state">City, state</label>
        <input className="editor__field-input" id="city-state" name="location" type="text" />
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="job-description">Description</label>
        <textarea className="editor__field-input editor__field-textarea" id="job-description" name="description" rows={5} />
      </div>

      <div className="editor__opts">
        <button className="editor__btn btn btn--accent" type="submit">
          Save
          <span className="btn-icon material-symbols-outlined">arrow_right</span>
        </button>
      </div>
    </form>
  )
}

function EducationForm() {
  return (
    <form className="editor">
      <h2 className="editor__title">Education</h2>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="school">School</label>
        <input className="editor__field-input" id="school" name="school" type="text" />
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="degree">Degree</label>
        <input className="editor__field-input" id="degree" name="degree" type="text" />
      </div>

      <div className="editor__field-group">
        <div className="editor__field">
          <label className="editor__field-label" htmlFor="start-date">Start date</label>
          <input className="editor__field-input" id="start-date" name="startDate" type="month" />
        </div>

        <div className="editor__field">
          <label className="editor__field-label" htmlFor="end-date">End date</label>
          <input className="editor__field-input" id="end-date" name="endDate" type="month" />
        </div>
      </div>

      <div className="editor__field">
        <div className="editor__field-group">
          <input className="editor__field-check" id="is-present" name="isPresent" type="checkbox" />
          <label className="editor__field-label" htmlFor="is-present">I currently study here</label>
        </div>
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="city">City</label>
        <input className="editor__field-input" id="city" name="city" type="text" />
      </div>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="education-description">Description</label>
        <textarea className="editor__field-input editor__field-textarea" id="education-description" name="description" rows={5} />
      </div>

      <div className="editor__opts">
        <button className="editor__btn btn btn--accent" type="submit">
          Save
          <span className="btn-icon material-symbols-outlined">arrow_right</span>
        </button>
      </div>
    </form>
  )
}

function SkillsForm() {
  return (
    <form className="editor">
      <h2 className="editor__title">Skill</h2>

      <div className="editor__field">
        <label className="editor__field-label" htmlFor="skill">Skill</label>
        <input className="editor__field-input" id="skill" name="skill" type="text" />
      </div>

      <div className="editor__opts">
        <button className="editor__btn btn btn--accent" type="submit">
          Save
          <span className="btn-icon material-symbols-outlined">arrow_right</span>
        </button>
      </div>
    </form>
  )
}

export default function ResumeSectionEditor({ activeSection }) {
  let content

  switch (activeSection) {
    case 'personal':
      content = <PersonalForm />
      break
    case 'experience':
      content = <ExperienceForm />
      break
    case 'education':
      content = <EducationForm />
      break
    case 'skills':
      content = <SkillsForm />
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
