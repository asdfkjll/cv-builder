import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer'

const styles = StyleSheet.create({
  // global
  page: {
    fontSize: '18px',
    flexDirection: 'column',
    backgroundColor: '#fff',
    color: '#444',
  },
  // personal / header
  name: {
    fontSize: '32px',
    fontWeight: 'bold',
  },
  // section
  section: {
    margin: '10px',
    padding: '10px',
    flexGrow: 1,
  },
  sectionBody: {
    gap: '15px',
  },
  sectionTitle: {
    color: '#222',
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '8px',
    textTransform: 'capitalize',
    backgroundColor: '#eee',
    padding: '5px 0',
    textAlign: 'center',
  },
  // item: job, education
  item: {
    flexDirection: 'colmn',
  },
  itemHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  itemTitle: {
    color: '#222',
    fontWeight: 'bold',
  },
  itemPeriod: {
    fontSize: '14px',
  },
  itemDescription: {
    marginLeft: '8px',
  },
  personalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
})

function JobItem({ job }) {
  return (
    <div style={styles.item}>
      <div style={styles.itemHeader}>
        <Text style={styles.itemPeriod}>{job.startDate} – {job.isPresent === "true" ? 'Present' : job.endDate}</Text>
        <div>
          <Text style={styles.itemTitle}>{job.title}</Text>
          <Text style={styles.itemSubtitle}>{job.employer}</Text>
        </div>
      </div>
      <Text style={styles.itemDescription}>{job.description}</Text>
    </div>
  )
}

function EducationItem({ education }) {
  return (
    <div style={styles.item}>
      <div style={styles.itemHeader}>
        <Text style={styles.itemPeriod}>{education.startDate} – {education.endDate}</Text>
        <div>
          <Text style={styles.itemTitle}>{education.degree}</Text>
          <Text style={styles.itemSubtitle}>{education.school}</Text>
        </div>
      </div>
    </div>
  )
}

function ResumeSection({ children, title, section }) {
  const render = Array.isArray(section)
    ? section.length !== 0
    : section

  return (
    <View style={styles.section}>
      {
        render
          ? (
            <>
              <div style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>{title}</Text>
              </div>
              <div style={styles.sectionBody}>
                {children}
              </div>
            </>
          )
          : null
      }
    </View>
  )
}

function Personal({ resume }) {
  return (
    <View style={{ ...styles.section, ...styles.personalSection }}>
      <div>
        <Text style={styles.name}>{resume.personal.firstName + ' ' + resume.personal.lastName}</Text>
        <Text style={styles.professionalTittle}>{resume.personal.professionalTitle}</Text>
      </div>
      <div>
        <Text>{resume.personal.location}</Text>
        <Text>{resume.personal.email}</Text>
        <Text>{resume.personal.phone}</Text>
        <Text>{resume.personal.link}</Text>
      </div>
    </View>
  )
}

function Summary({ resume }) {
  return (
    <ResumeSection title="profile" section={resume.personal}>
      <Text>{resume.personal.summary}</Text>
    </ResumeSection>
  )
}

function Experience({ resume }) {
  return (
    <ResumeSection title="experience" section={resume.experience}>
      {resume.experience.map(job => <JobItem key={job.id} job={job} />)}
    </ResumeSection>
  )
}

function Education({ resume }) {
  return (
    <ResumeSection title="education" section={resume.education}>
      {resume.education.map(edu => <EducationItem key={edu.id} education={edu} />)}
    </ResumeSection>
  )
}

function Skills({ resume }) {
  return (
    <ResumeSection title="skills" section={resume.skills}>
      <div>
        {resume.skills.map(skill => <Text key={skill.id}>{skill.title}</Text>)}
      </div>
    </ResumeSection>
  )
}

export default function ResumeDocument({ resume }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Personal resume={resume} />
        <Summary resume={resume} />
        <Experience resume={resume} />
        <Education resume={resume} />
        <Skills resume={resume} />
      </Page>
    </Document>
  )
}
