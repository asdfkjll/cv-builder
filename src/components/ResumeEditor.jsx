function PersonalForm() {
  return (
    <form>
      <h2>Personal Details</h2>

      <div>
        <label htmlFor="first-name">First Name:</label>
        <input type="text" id="first-name" name="first_name" placeholder="Jane" required />
      </div>

      <div>
        <label htmlFor="last-name">Last Name:</label>
        <input type="text" id="last-name" name="last_name" placeholder="Doe" required />
      </div>

      <div>
        <label htmlFor="professional-title">Professional Title:</label>
        <input type="text" id="professional-title" name="professional_title" placeholder="Senior Product Designer" required />
      </div>

      <div>
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="user_email" placeholder="jane@example.com" required />
      </div>

      <div>
        <label htmlFor="phone">Phone:</label>
        <input type="number" id="phone" name="user_phone" placeholder="(+00) 0000-0000000" required />
      </div>

      <div>
        <label htmlFor="location">Location:</label>
        <input type="text" id="location" name="user_location" placeholder="San Francisco, CA" required />
      </div>

      <div>
        <label htmlFor="website">LinkedIn or Website URL:</label>
        <input type="text" id="website" name="user_website" placeholder="janedoe.design" required />
      </div>

      <div>
        <label htmlFor="professional-summary">Professional Summary:</label>
        <textarea id="professional-summary" name="user_summary" rows="4" placeholder="Product designer with 6+ years of experience turning complex problems into thoughtful, intuitive digital experiences. I bring a blend of systems thinking, craft, and curiosity to help ambitious teams build products people love." required></textarea>
      </div>

      <button type="submit">Save</button>
    </form>
  )
}

function ExperienceForm() {
  return (
    <h2>Experience</h2>
  )
}

function EducationForm() {
  return (
    <h2>Education</h2>
  )
}

function SkillsForm() {
  return (
    <h2>Skills</h2>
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
