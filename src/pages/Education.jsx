import './Education.css';

export default function Education() {
  const educationData = [
    {
      id: 1,
      degree: 'B. Tech – Computer Science & Engineering',
      school: 'Assam Science and Technology University (ASTU)',
      location: 'DEC, Assam, India',
      year: '2023 – 2027 (Expected)',
      grade: 'CGPA: 7.46 / 10 (Semesters 1 & 2; Semester 3 results awaited)',
      description: 'Currently in 4th Semester. Focusing on deep learning research, database management, and algorithm design.',
      courses: ['Data Structures & Algorithms', 'Database Systems', 'Object Oriented Programming', 'Discrete Mathematics', 'Deep Learning & ML']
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
                  <p className="courses-label">Core Curriculum:</p>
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
          <h2>Professional Certifications</h2>
          <div className="certification-grid">
            <div className="cert-card">
              <div className="cert-icon">☁️</div>
              <h4>OCI 2025 Certified Generative AI Professional</h4>
              <p>Oracle Cloud Infrastructure (1Z0-1127-25)</p>
            </div>
            <div className="cert-card">
              <div className="cert-icon">🧠</div>
              <h4>OCI 2025 Certified AI Foundations Associate</h4>
              <p>Oracle Cloud Infrastructure</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
