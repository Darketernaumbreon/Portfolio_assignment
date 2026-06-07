import './Projects.css';

export default function Projects() {
  const researchData = [
    {
      id: 'mri-segmentation',
      title: 'Domain Adaptation for MRI Segmentation',
      role: 'Deep Learning Researcher (Ongoing Group Research)',
      timeline: 'Jan 2026 – Present',
      target: 'MICCAI Workshop / MIDL Conference 2026',
      details: [
        'Designed a reproducible 2D U-Net pipeline for cross-scanner prostate MRI segmentation, comparing BatchNorm, GroupNorm, and Adaptive Batch Normalization (AdaBN) across 8 controlled experiments using PyTorch and MONAI.',
        'Quantified cross-site domain shift using Dice coefficient ± 95% CI and paired t-tests (p < 0.05), establishing a rigorous statistical evaluation framework for multi-site medical AI systems.',
        'Harmonized multi-site DICOM datasets from the Medical Segmentation Decathlon (~50GB) to ensure reproducible model training across scanner manufacturers.',
        'Authoring a 6–8-page manuscript with publication-quality figures for workshop/conference submission.'
      ],
      tags: ['PyTorch', 'MONAI', 'SimpleITK', 'DICOM Processing', 'Domain Adaptation', 'U-Net', 'AdaBN']
    }
  ];

  const projectData = [
    {
      id: 'agriqcert',
      title: 'AgriQCert — Agricultural Quality Certification Platform',
      event: 'MOSIP Decode Hackathon',
      timeline: 'Dec 1 – Dec 13, 2025',
      github: 'https://github.com/Darketernaumbreon/AgriQCert',
      details: [
        'Built a production-ready end-to-end agricultural export certification platform for Exporters, QA Agencies, Customs Officers, and Admins using W3C Verifiable Credentials (VCs), DID-based identities, and Ed25519 cryptographic signatures via Inji Certify and Inji Verify.',
        'Developed a FastAPI + SQLModel backend with role-based token authentication, audit logging, and VC revocation; React 18 frontend with role-specific dashboards; fully Dockerized for production deployment.'
      ],
      tags: ['FastAPI', 'SQLModel', 'React 18', 'Docker', 'W3C VCs', 'Inji Certify', 'Ed25519', 'PostgreSQL']
    },
    {
      id: 'nexusai',
      title: 'Nexus AI — Flood & Landslide Early Detection System',
      event: 'Drishti NE Hackathon, IIM Shillong (National Semifinalist)',
      timeline: 'Feb – Mar 2026',
      github: 'https://github.com/Darketernaumbreon/Nexus-AI',
      details: [
        'Built an XGBoost-based disaster risk prediction framework for North-East India with OpenRouteService API integration for real-time evacuation routing.',
        'Developed as part of a five-member team at a national-level hackathon, achieving national semifinalist recognition.'
      ],
      tags: ['XGBoost', 'Python', 'OpenRouteService API', 'Machine Learning', 'Disaster Early Detection']
    },
    {
      id: 'attendance-sarathi',
      title: 'Attendance Sarathi — Offline Face Recognition System',
      event: 'Independent Project',
      timeline: '2024',
      github: null,
      details: [
        'Developed an OpenCV-based offline facial recognition system for attendance tracking, designed and evaluated for deployment in low-resource Anganwadi environments.'
      ],
      tags: ['OpenCV', 'Python', 'Face Recognition', 'Local Deployment', 'Low-Resource Environments']
    }
  ];

  return (
    <div className="projects-container">
      <div className="projects-content">
        <h1>Research & Projects</h1>
        <p className="projects-intro">Exploring domain adaptation in medical imaging and building production-ready full-stack systems.</p>

        <section className="research-section">
          <h2>🔬 Academic Research</h2>
          {researchData.map((res) => (
            <div key={res.id} className="research-card">
              <div className="card-header">
                <h3>{res.title}</h3>
                <span className="timeline-badge">{res.timeline}</span>
              </div>
              <p className="role-text"><strong>{res.role}</strong></p>
              <div className="target-pub">
                <span className="pub-icon">📝</span>
                <span>Target Publication: <strong>{res.target}</strong></span>
              </div>
              <ul className="details-list">
                {res.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
              <div className="tech-tags">
                {res.tags.map((tag) => (
                  <span key={tag} className="tech-tag research-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="projects-grid-section">
          <h2>🛠️ Systems & Engineering Projects</h2>
          <div className="projects-grid">
            {projectData.map((proj) => (
              <div key={proj.id} className="project-card">
                <div className="card-header">
                  <h3>{proj.title}</h3>
                  <span className="timeline-badge">{proj.timeline}</span>
                </div>
                {proj.event && <p className="event-text">🏆 {proj.event}</p>}
                <ul className="details-list">
                  {proj.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
                <div className="card-footer">
                  <div className="tech-tags">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="tech-tag project-tag">{tag}</span>
                    ))}
                  </div>
                  {proj.github && (
                    <a href={proj.github} target="_blank" rel="noopener noreferrer" className="github-btn">
                      GitHub Link 🔗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
