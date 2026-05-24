import './Education.css';

export default function Education() {
  const educationData = [
    {
      id: 1,
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of California',
      location: 'Berkeley, CA',
      year: '2020',
      grade: '3.8 GPA',
      description: 'Specialized in Web Development and Software Engineering with honors',
      courses: ['Data Structures', 'Web Development', 'Database Systems', 'Algorithms']
    },
    {
      id: 2,
      degree: 'Diploma in Full-Stack Web Development',
      school: 'Tech Academy',
      location: 'San Francisco, CA',
      year: '2021',
      grade: 'With Distinction',
      description: 'Comprehensive training in modern web development technologies',
      courses: ['React', 'Node.js', 'MongoDB', 'Express.js']
    },
    {
      id: 3,
      degree: 'Advanced Certificate in Cloud Computing',
      school: 'AWS Training Center',
      location: 'Online',
      year: '2022',
      grade: 'Certified',
      description: 'Cloud infrastructure and deployment certification',
      courses: ['AWS EC2', 'S3 Storage', 'Lambda Functions', 'CloudFront']
    },
    {
      id: 4,
      degree: 'High School Diploma',
      school: 'Lincoln High School',
      location: 'San Jose, CA',
      year: '2016',
      grade: '4.0 GPA',
      description: 'Science and Mathematics Honors Program',
      courses: ['Advanced Physics', 'AP Calculus', 'Computer Science', 'Chemistry']
    }
  ];

  return (
    <div className="education-container">
      <div className="education-content">
        <h1>Education & Qualifications</h1>
        <p className="education-intro">My academic journey and professional certifications</p>

        <div className="timeline">
          {educationData.map((edu) => (
            <div key={edu.id} className="timeline-item">
              <div className="timeline-marker">
                <div className="marker-dot"></div>
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="degree">{edu.degree}</h3>
                  <span className="year-badge">{edu.year}</span>
                </div>
                <p className="school">
                  <strong>{edu.school}</strong> • {edu.location}
                </p>
                <p className="grade">Grade/Achievement: <span>{edu.grade}</span></p>
                <p className="description">{edu.description}</p>
                <div className="courses">
                  <p className="courses-label">Key Courses:</p>
                  <div className="courses-list">
                    {edu.courses.map((course, idx) => (
                      <span key={idx} className="course-tag">{course}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="skills-summary">
          <h2>Certifications & Skills</h2>
          <div className="certification-grid">
            <div className="cert-card">
              <div className="cert-icon">📜</div>
              <h4>AWS Certified Cloud Practitioner</h4>
              <p>Cloud infrastructure expertise</p>
            </div>
            <div className="cert-card">
              <div className="cert-icon">🏆</div>
              <h4>Google IT Support Certificate</h4>
              <p>IT fundamentals and support</p>
            </div>
            <div className="cert-card">
              <div className="cert-icon">💻</div>
              <h4>Full Stack Development Certified</h4>
              <p>Complete web development stack</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
