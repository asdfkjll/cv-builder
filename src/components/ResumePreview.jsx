export default function ResumePreview() {
  return (
    <div className="resume-preview">
      <div className="resume">
        <div className="resume__personal-details">
          <div>
            <h1 className="resume__fullname">Alex Morgan</h1>
            <p className="resume__professional-title">Senior Product Designer</p>
          </div>
          <ul className="resume__contact-details">
            <li className="resume__contact-details__item">San Francisco, CA</li>
            <li className="resume__contact-details__item">alex.morgan@gmail.com</li>
            <li className="resume__contact-details__item">+1 (415) 555-0128</li>
            <li className="resume__contact-details__item">alexmorgan.design</li>
          </ul>
        </div>
        <div className="resume__background">
          <section className="resume__section">
            <h2 className="resume__section-title">Profile</h2>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Neque, minima sunt voluptatem cumque fugiat beatae impedit nostrum? Animi temporibus dignissimos quasi perferendis necessitatibus ab, nam quidem eaque, odio fuga saepe.</p>
          </section>

          <section className="resume__section">
            <h2 className="resume__section-title">Experience</h2>
            <article className="item">
              <time className="item__period" dateTime="2025/2026">
                {2025} – {2026}
              </time>
              <h4 className="item__position">Senior Developer</h4>
              <p className="item__company">Company Name</p>
              <p className="item__desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam et ab repellendus doloribus cum id nemo nostrum alias? Rerum, iure! Ullam asperiores, voluptates at ut facilis earum molestiae illo debitis.</p>
            </article>
          </section>

          <section className="resume__section">
            <h2 className="resume__section-title">Education</h2>
            <article className="item">
              <time className="item__period" dateTime="2025/2026">
                {2025} – {2026}
              </time>
              <h4 className="item__position">Full-Stack Developer</h4>
              <p className="item__company">The Odin Project</p>
            </article>
          </section>

          <section className="resume__section">
            <h2 className="resume__section-title">Skills</h2>
            <ul>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
