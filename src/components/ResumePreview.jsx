export default function ResumePreview() {
  return (
    <div>
      <div className="personal-details">
        <h1>Alex Morgan</h1>
        <p>Senior Product Designer</p>
        <ul>
          <li>San Francisco, CA</li>
          <li>alex.morgan@gmail.com</li>
          <li>+1 (415) 555-0128</li>
          <li>alexmorgan.design</li>
        </ul>
      </div>
      <div className="professional-background">
        <section className="summary">
          <h2>Profile</h2>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Neque, minima sunt voluptatem cumque fugiat beatae impedit nostrum? Animi temporibus dignissimos quasi perferendis necessitatibus ab, nam quidem eaque, odio fuga saepe.</p>
        </section>

        <section className="experience">
          <h2>Experience</h2>
          <article>
            <time dateTime="2025/2026">
              {2025} – {2026}
            </time>
            <h4>Senior Developer</h4>
            <p>Company Name</p>
            <p>Description</p>
          </article>
        </section>

        <section className="education">
          <h2>Education</h2>
          <article>
            <time dateTime="2025/2026">
              {2025} – {2026}
            </time>
            <h4>Degree / Certification</h4>
            <p>University Name</p>
            <p>Description</p>
          </article>
        </section>

        <section className="skills">
          <h2>Skills</h2>
          <ul>
            <li>HTMl</li>
            <li>CSS</li>
            <li>JavaScript</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
