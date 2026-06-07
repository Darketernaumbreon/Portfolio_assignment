import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <h3>Debopriyo Purkayastha</h3>
          <p>CS Student & Deep Learning Researcher specializing in Medical Image Analysis</p>
        </div>
        <div className="footer-links">
          <p>Quick Links</p>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/education">Education</Link></li>
            <li><Link to="/skills">Skills</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-contact">
          <p>Get In Touch</p>
          <p>Email: <a href="mailto:debopurk0516@gmail.com">debopurk0516@gmail.com</a></p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} Debopriyo Purkayastha. All rights reserved.</p>
      </div>
    </footer>
  );
}
