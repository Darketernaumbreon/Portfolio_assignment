import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <h3>My Portfolio</h3>
          <p>Building beautiful and functional web applications</p>
        </div>
        <div className="footer-links">
          <p>Quick Links</p>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#skills">Skills</a></li>
          </ul>
        </div>
        <div className="footer-contact">
          <p>Get In Touch</p>
          <p>Email: dummy@example.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} My Portfolio. All rights reserved.</p>
      </div>
    </footer>
  );
}
