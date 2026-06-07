import { useState, useEffect } from 'react';
import axios from 'axios';
import './Skills.css';

export default function Skills() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const skillsData = [
    {
      category: 'Languages',
      skills: ['Python', 'C']
    },
    {
      category: 'ML / Deep Learning',
      skills: ['PyTorch', 'TensorFlow', 'XGBoost', 'scikit-learn', 'U-Net', 'Domain Adaptation', 'Test-Time Normalization']
    },
    {
      category: 'Medical Imaging',
      skills: ['MONAI', 'SimpleITK', 'DICOM Processing']
    },
    {
      category: 'Backend & Web',
      skills: ['FastAPI', 'SQLModel', 'PostgreSQL', 'REST APIs', 'Firebase']
    },
    {
      category: 'Data & Visualization',
      skills: ['Power BI', 'TensorBoard', 'MySQL']
    },
    {
      category: 'Cloud & Tools',
      skills: ['Oracle Cloud Infrastructure (OCI)', 'CUDA', 'Git', 'Jupyter', 'OpenCV']
    }
  ];

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setUsers(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to load users. Please try again later.');
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="skills-container">
      <div className="skills-content">
        <h1>My Skills & Expertise</h1>
        <p className="skills-intro">A comprehensive overview of my technical and professional abilities</p>

        <div className="skills-grid">
          {skillsData.map((skillGroup, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{skillGroup.category}</h3>
              <div className="skill-list">
                {skillGroup.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <div className="skill-badge">{skill}</div>
                    <div className="skill-bar">
                      <div className="skill-progress"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="users-section">
          <h2>Team Members & Collaborators</h2>
          <p className="users-intro">Users from our development team (Data from JSONPlaceholder API)</p>

          {loading && <div className="loading">Loading team members...</div>}
          {error && <div className="error">{error}</div>}

          <div className="users-grid">
            {users.slice(0, 9).map((user) => (
              <div key={user.id} className="user-card">
                <div className="user-avatar">
                  <div className="avatar-circle">{user.name.charAt(0)}</div>
                </div>
                <h4 className="user-name">{user.name}</h4>
                <p className="user-email">
                  <span className="label">Email:</span>
                  <a href={`mailto:${user.email}`}>{user.email}</a>
                </p>
                <p className="user-phone">
                  <span className="label">Phone:</span> {user.phone}
                </p>
                <p className="user-company">
                  <span className="label">Company:</span> {user.company.name}
                </p>
                <p className="user-website">
                  <span className="label">Website:</span>
                  <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">
                    {user.website}
                  </a>
                </p>
                <div className="user-address">
                  <span className="label">Address:</span>
                  <p>{user.address.street}, {user.address.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
