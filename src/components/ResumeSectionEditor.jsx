import { useState } from 'react'
import { Panel } from './Accordion'

function Editor({ children, section, setResume, _this }) {
  const [isEditing, setIsEditing] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()

    const form = e.target
    const formData = new FormData(form)
    const data = Object.fromEntries(formData.entries())

    console.log(data)

    if(_this) {
      setResume((prev) => ({
	...prev,
	[section]: prev[section].map((item) => 
	  item.id === _this.id 
	  ? { ...item, ...data }
	  : item
	)
      }))
    } else {
      setResume((prev) => ({
	...prev,
	[section]: {
	  ...prev[section],
	  ...data
	}
      }))
    }

    handleEdit()
  }

  function handleRemove() {
    if(!_this) return
    setResume((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== _this.id)
    }))
  }

  function handleEdit() {
    setIsEditing((prev) => !prev)
  }

  return (
    <>
      <form className="editor" onSubmit={handleSubmit}>
	{children({ isEditing, handleSubmit, handleEdit })}

	<div className="editor__opts">
	  {
	    _this
	    ? (
	      <button className="btn btn--remove btn--rounded" type="button" onClick={handleRemove}>
		<span className="navigation__list-btn-icon material-symbols-outlined">delete</span>
	      </button>
	    )
	    : null
	  }
	  {
	    isEditing
	      ? (
		<button key="personal--save-btn" className="btn btn--rounded btn--save" type="submit">
		  <span className="navigation__list-btn-icon material-symbols-outlined">check</span>
		</button>
	      )
	      : (
		<button key="personal--edit-btn" className="btn btn--rounded btn--edit" type="button" onClick={handleEdit}>
		  <span className="navigation__list-btn-icon material-symbols-outlined">edit</span>
		</button>
	      )
	  }
	</div>
      </form>
    </>
  )
}

Editor.field = ({ children, className='' }) => (
  <div className={`editor__field ${className}`}>
    {children}
  </div>
)

Editor.inputField = ({ id, name, type, autoComplete, defaultValue, defaultChecked, checked, disabled, labelText, onChange, value, attrs }) => {
  const label = (
    id
    ? (
      <label className="editor__field-label" htmlFor={id}>{ labelText || id.split('-').join(' ') }</label>
    )
    : null
  )

  return (
    (type === 'checkbox' || type === 'radio')
    ? (
      <Editor.field>
	<Editor.group>
	  <input
	    className="editor__field-check"
	    id={id}
	    name={name}
	    type={type}
	    disabled={disabled}
	    defaultChecked={defaultChecked}
	    checked={checked}
	    onChange={onChange}
	    value={value}
	    {...attrs}
	  />
	  {label}
	</Editor.group>
      </Editor.field>
    )
    : (
      <Editor.field className={type === 'hidden' ? 'hidden' : ''}>
	{label}
	<input
	  className="editor__field-input"
	  id={id}
	  name={name}
	  type={type}
	  autoComplete={autoComplete}
	  defaultValue={defaultValue}
	  disabled={disabled}
	  onChange={onChange}
	  value={value}
	  {...attrs}
	/>
      </Editor.field>
    )
  )
}

Editor.textareaField = ({ id, name, type, defaultValue, disabled, labelText }) => {
  const label = (
    id
    ? (
      <label className="editor__field-label" htmlFor={id}>{ labelText || id.split('-').join(' ') }</label>
    )
    : null
  )

  return (
    <Editor.field>
      {label}
      <textarea
	className="editor__field-input editor__field-textarea"
	id={id}
	name={name}
	defaultValue={defaultValue}
	disabled={disabled}
      />
    </Editor.field>
  )
}

Editor.group = ({ children }) => (
  <div className="editor__field-group">
    {children}
  </div>
)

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
        <button className="btn btn--remove" type="button" onClick={handleRemove}>
          <span className="navigation__list-btn-icon material-symbols-outlined">delete</span>
        </button>
      </div>
    </form>
  )
}

export default function ResumeSectionEditor({ resume, setResume, activeSection }) {
  let content
  const expItem = resume.experience.find(item => item.isPresent === true)
  const eduItem = resume.education.find(item => item.isPresent === true)

  const [activeExperience, setActiveExperience] = useState(0)
  const [activeEducation, setActiveEducation] = useState(0)
  const [activeSkill, setActiveSkill] = useState(0)
  const [presentExperienceId, setPresentExperienceId] = useState(expItem ? expItem.id : 0)
  const [presentEducationId, setPresentEducationId] = useState(eduItem ? eduItem.id : 0)

  const handleAdd = {
    copy: { ...resume },
    experience() {
      this.copy.addExperience()
      setResume(this.copy)
    },
    education() {
      this.copy.addEducation()
      setResume(this.copy)
    },
    skills() {
      this.copy.addSkill()
      setResume(this.copy)
    }
  }

  function handlePresentExperience(id) {
    const newId = id === presentExperienceId ? 0 : id
    setPresentExperienceId(newId)
  }

  function handlePresentEducation(id) {
    const newId = id === presentEducationId ? 0 : id
    setPresentEducationId(newId)
  }

  switch (activeSection) {
    case 'personal':
      content = (
	<Editor section="personal" setResume={setResume}>
	  {({ isEditing }) => (
	    <>
	      <Editor.group>
		<Editor.inputField
		  id="first-name"
		  name="firstName"
		  type="text"
		  autoComplete="given-name"
		  defaultValue={resume.personal.firstName}
		  disabled={!isEditing}
		/>

		<Editor.inputField
		  id="last-name"
		  name="lastName"
		  type="text"
		  autoComplete="family-name"
		  defaultValue={resume.personal.lastName}
		  disabled={!isEditing}
		/>
	      </Editor.group>

	      <Editor.inputField
		id="professional-title"
		name="professionalTitle"
		type="text"
		autoComplete="organization-title"
		defaultValue={resume.personal.professionalTitle}
		disabled={!isEditing}
	      />

	      <Editor.group>
		<Editor.inputField
		  id="email"
		  name="email"
		  type="email"
		  autoComplete="email"
		  defaultValue={resume.personal.email}
		  disabled={!isEditing}
		/>

		<Editor.inputField
		  id="phone"
		  name="phone"
		  type="tel"
		  autoComplete="tel"
		  defaultValue={resume.personal.phone}
		  disabled={!isEditing}
		/>
	      </Editor.group>

	      <Editor.group>
		<Editor.inputField
		  id="location"
		  name="location"
		  type="text"
		  defaultValue={resume.personal.location}
		  disabled={!isEditing}
		/>

		<Editor.inputField
		  id="website"
		  name="website"
		  type="text"
		  defaultValue={resume.personal.link}
		  disabled={!isEditing}
		/>
	      </Editor.group>

	      <Editor.textareaField
		id="professional-summary"
		name="summary"
		defaultValue={resume.personal.summary}
		disabled={!isEditing}
	      />
	    </>
	  )}
	</Editor>
      ) 
      break
    case 'experience':
      content = (
        <>
          {
            resume.experience.map(item => (
              <Panel key={item.id} title={item.title} isActive={activeExperience === item.id} onShow={
                item.id === activeExperience
                  ? () => setActiveExperience(0)
                  : () => setActiveExperience(item.id)
		}
              >
		<Editor section="experience" setResume={setResume} _this={item}>
		  {({ isEditing, handleRemove }) => (
		    <>
		      <Editor.inputField
			id="job-title"
			name="title"
			type="text"
			autoComplete="organization-title"
			defaultValue={item.title}
			disabled={!isEditing}
		      />

		      <Editor.inputField
			id="employer"
			name="employer"
			type="text"
			autoComplete="organization"
			defaultValue={item.employer}
			disabled={!isEditing}
		      />

		      <Editor.group>
			<Editor.inputField
			  id="start-date"
			  name="startDate"
			  type="month"
			  defaultValue={item.startDate}
			  disabled={!isEditing}
			/>

			<Editor.inputField
			  id="end-date"
			  name="endDate"
			  type="month"
			  defaultValue={item.endDate}
			  disabled={!isEditing || presentExperienceId === item.id}
			/>
		      </Editor.group>

		      <Editor.inputField 
			type="hidden" 
			name="isPresent" 
			value={false}
		      />

		      <Editor.inputField
			id="is-present"
			name="isPresent"
			type="checkbox"
			labelText="I currently work here"
			disabled={!isEditing}
			value={true}
			checked={presentExperienceId === item.id}
			onChange={(e) => handlePresentExperience(item.id)}
		      />

		      <Editor.inputField
			id="city-state"
			name="location"
			type="text"
			defaultValue={item.location}
			disabled={!isEditing}
		      />

		      <Editor.textareaField
			id="job-description"
			name="description"
			defaultValue={item.description}
			disabled={!isEditing}
		      />
		    </>
		  )}
		</Editor>
              </Panel>
            ))
          }
        </>
      )
      break
    case 'education':
      content = (
        <>
          {
            resume.education.map(item => (
              <Panel key={item.id} title={item.degree} isActive={activeEducation === item.id} onShow={
                item.id === activeEducation
                  ? () => setActiveEducation(0)
                  : () => setActiveEducation(item.id)}
              >
		<Editor section="education" setResume={setResume} _this={item}>
		  {({ isEditing, handleRemove }) => (
		    <>
		      <Editor.inputField
			id="degree"
			name="degree"
			type="text"
			defaultValue={item.degree}
			disabled={!isEditing}
		      />

		      <Editor.inputField
			id="school"
			name="school"
			type="text"
			defaultValue={item.school}
			disabled={!isEditing}
		      />

		      <Editor.group>
			<Editor.inputField
			  id="start-date"
			  name="startDate"
			  type="month"
			  defaultValue={item.startDate}
			  disabled={!isEditing}
			/>

			<Editor.inputField
			  id="end-date"
			  name="endDate"
			  type="month"
			  defaultValue={item.endDate}
			  disabled={!isEditing || presentEducationId === item.id}
			/>
		      </Editor.group>

		      <Editor.inputField 
			type="hidden" 
			name="isPresent" 
			value={false}
		      />

		      <Editor.inputField
			id="is-present"
			name="isPresent"
			type="checkbox"
			labelText="I currently study here"
			disabled={!isEditing}
			value={true}
			checked={presentEducationId === item.id}
			onChange={(e) => handlePresentEducation(item.id)}
		      />

		      <Editor.inputField
			id="city"
			name="city"
			type="text"
			defaultValue={item.location}
			disabled={!isEditing}
		      />
		    </>
		  )}
		</Editor>
              </Panel>
            ))
          }
        </>
      )
      break
    case 'skills':
      content = (
        <>
          {
            resume.skills.map(item => (
              <Panel key={item.id} title={item.title} isActive={activeSkill === item.id} onShow={
                item.id === activeSkill
                  ? () => setActiveSkill(0)
                  : () => setActiveSkill(item.id)}
              >
		<Editor section="skills" setResume={setResume} _this={item}>
		  {({ isEditing }) => (
		    <>
		      <Editor.inputField
			id="skill"
			name="title"
			type="text"
			defaultValue={item.title}
			disabled={!isEditing}
		      />

		      <Editor.inputField
			id="category"
			name="category"
			type="text"
			defaultValue={item.category}
			disabled={!isEditing}
		      />
		    </>
		  )}
		</Editor>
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
      <div className="resume-editor__header">
        <h2 className="editor__title">{activeSection}</h2>
        {
          Array.isArray(resume[activeSection])
            ? (
              <button onClick={() => handleAdd[activeSection]()} className="btn">
                <span className="navigation__list-btn-icon material-symbols-outlined">add</span>
              </button>
            )
            : null
        }
      </div>

      <div className="resume-editor__body">
        {content}
      </div>
    </div>
  )
}
