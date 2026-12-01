function PersonalForm() {
  return (
    <form>
      <h2>Personal details</h2>

      <div>
        <label htmlFor="first-name">First name</label>
        <input id="first-name" name="firstName" type="text" autoComplete="given-name" />
      </div>

      <div>
        <label htmlFor="last-name">Last name</label>
        <input id="last-name" name="lastName" type="text" autoComplete="family-name" />
      </div>

      <div>
        <label htmlFor="professional-title">Professional title</label>
        <input id="professional-title" name="professionalTitle" type="text" autoComplete="organization-title" />
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" />
      </div>

      <div>
        <label htmlFor="phone">Phone</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" />
      </div>

      <div>
        <label htmlFor="location">Location</label>
        <input id="location" name="location" type="text" />
      </div>

      <div>
        <label htmlFor="linkedin-or-website">LinkedIn or website</label>
        <input id="linkedin-or-website" name="website" type="url" />
      </div>

      <div>
        <label htmlFor="professional-summary">Professional summary</label>
        <textarea id="professional-summary" name="summary" rows={5} />
      </div>

      <button type="submit">Submit</button>
    </form>
  )
}

function ExperienceForm() {
  return (
    <form>
      <h2>Experience</h2>

      <div>
        <label htmlFor="job-title">Job title</label>
        <input id="job-title" name="jobTitle" type="text" autoComplete="organization-title" />
      </div>

      <div>
        <label htmlFor="employer">Employer</label>
        <input id="employer" name="employer" type="text" autoComplete="organization" />
      </div>

      <div>
        <label htmlFor="start-date">Start date</label>
        <input id="start-date" name="startDate" type="month" />
      </div>

      <div>
        <label htmlFor="end-date">End date</label>
        <input id="end-date" name="endDate" type="month" />
      </div>

      <div>
        <input id="is-present" name="isPresent" type="checkbox" />
        <label htmlFor="is-present">I currently work here</label>
      </div>

      <div>
        <label htmlFor="city-state">City, state</label>
        <input id="city-state" name="location" type="text" />
      </div>

      <div>
        <label htmlFor="job-description">Description</label>
        <textarea id="job-description" name="description" rows={5} />
      </div>

      <button type="submit">Submit</button>
    </form>
  )
}

function EducationForm() {
  return (
    <form>
      <h2>Education</h2>

      <div>
        <label htmlFor="school">School</label>
        <input id="school" name="school" type="text" />
      </div>

      <div>
        <label htmlFor="degree">Degree</label>
        <input id="degree" name="degree" type="text" />
      </div>

      <div>
        <label htmlFor="start-date">Start date</label>
        <input id="start-date" name="startDate" type="month" />
      </div>

      <div>
        <label htmlFor="end-date">End date</label>
        <input id="end-date" name="endDate" type="month" />
      </div>

      <div>
        <input id="is-present" name="isPresent" type="checkbox" />
        <label htmlFor="is-present">I currently study here</label>
      </div>

      <div>
        <label htmlFor="city">City</label>
        <input id="city" name="city" type="text" />
      </div>

      <div>
        <label htmlFor="education-description">Description</label>
        <textarea id="education-description" name="description" rows={5} />
      </div>

      <button type="submit">Submit</button>
    </form>
  )
}

function SkillsForm() {
  return (
    <form>
      <h2>Skill</h2>

      <div>
        <label htmlFor="skill">Skill</label>
        <input id="skill" name="skill" type="text" />
      </div>
    </form>
  )
}

export default function ResumeEditor({ activeSection }) {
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
    <div>
      {content}
    </div>
  )
}
