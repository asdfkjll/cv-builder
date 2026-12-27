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

  addExperience(title = 'Untitled', employer = '', startDate = '', endDate = '', isPresent = false, location = '', description = '') {
    this.experience.push({
      id: crypto.randomUUID(),
      title,
      employer,
      startDate,
      endDate,
      isPresent,
      location,
      description
    })
  },
  addEducation(degree = 'Untitled', school = '', startDate = '', endDate = '', isPresent = false, location = '') {
    this.education.push({
      id: crypto.randomUUID(),
      degree,
      school,
      startDate,
      endDate,
      isPresent,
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
  false,
  'San Francisco, CA',
  'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Alias, minima voluptatum corrupti quasi culpa tenetur?'
)

RESUME_DATA.addEducation(
  'Computer Science Bachelor Degree',
  'Cambridge',
  '2013-01',
  '2016-01',
  false,
  'San Francisco, CA'
)

RESUME_DATA.addSkill('HTML', 'webdev')
RESUME_DATA.addSkill('CSS', 'webdev')
RESUME_DATA.addSkill('JavaScript', 'webdev')
RESUME_DATA.addSkill('React', 'webdev')

export default RESUME_DATA
