function JobItem({ job }) {
  return (
    <article className="item">
      <time className="item__period" dateTime={job.startDate.split('-')[0] + '/' + job.endDate.split('-')[0]}>
        {job.startDate} – {job.endDate}
      </time>
      <h4 className="item__position">{job.title}</h4>
      <p className="item__company">{job.employer}</p>
      <p className="item__desc">{job.description}</p>
    </article>
  )
}

function EducationItem({ education }) {
  return (
    <article className="item">
      <time className="item__period" dateTime={education.startDate.split('-')[0] + '/' + education.endDate.split('-')[0]}>
        {education.startDate} – {education.endDate}
      </time>
      <h4 className="item__position">{education.degree}</h4>
      <p className="item__company">{education.school}</p>
    </article>
  )
}

export default function ResumePreview({ resume }) {
  return (
    <div className="resume-preview">
      <div className="resume">
        <div className="resume__personal-details">
          <div>
            <h1 className="resume__fullname">{resume.personal.firstName + ' ' + resume.personal.lastName}</h1>
            <p className="resume__professional-title">{resume.personal.professionalTitle}</p>
          </div>
          <ul className="resume__contact-details">
            <li className="resume__contact-details__item">{resume.personal.location}</li>
            <li className="resume__contact-details__item">{resume.personal.email}</li>
            <li className="resume__contact-details__item">{resume.personal.phone}</li>
            <li className="resume__contact-details__item">{resume.personal.link}</li>
          </ul>
        </div>
        <div className="resume__background">
          {
            resume.personal.summary
              ? (
                <section className="resume__section">
                  <h2 className="resume__section-title">Profile</h2>
                  <p>{resume.personal.summary}</p>
                </section>
              ) : null
          }

          {
            resume.experience.length !== 0
              ? (
                <section className="resume__section">
                  <h2 className="resume__section-title">Experience</h2>
                  {resume.experience.map(job => <JobItem key={job.id} job={job} />)}
                </section>
              ) : null
          }

          {
            resume.education.length !== 0
              ? (
                <section className="resume__section">
                  <h2 className="resume__section-title">Education</h2>
                  {resume.education.map(edu => <EducationItem key={edu.id} education={edu} />)}
                </section>
              ) : null
          }

          {
            resume.skills.length !== 0
              ? (
                <section className="resume__section">
                  <h2 className="resume__section-title">Skills</h2>
                  <ul>
                    {resume.skills.map(skill => <li key={skill.id}>{skill.title}</li>)}
                  </ul>
                </section>
              ) : null
          }
        </div>
      </div>
    </div>
  )
}
