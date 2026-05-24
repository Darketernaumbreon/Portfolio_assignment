import { Link } from 'react-router-dom';
import './NavBar.css';

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          My Portfolio
        </Link>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Home</Link>
          </li>
          <li className="navbar-item">
            <Link to="/contact" className="navbar-link">Contact</Link>
          </li>
          <li className="navbar-item">
            <Link to="/education" className="navbar-link">Education</Link>
          </li>
          <li className="navbar-item">
            <Link to="/skills" className="navbar-link">Skills</Link>
          </li>
          <li className="navbar-item">
            <Link to="/weather" className="navbar-link">Weather</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
