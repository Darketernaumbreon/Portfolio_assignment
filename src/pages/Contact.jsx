import './Contact.css';

export default function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-content">
        <h1>Contact Me</h1>
        <p className="contact-intro">Feel free to reach out through any of these channels</p>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon">📧</div>
            <h3>Email</h3>
            <p className="contact-info"><a href="mailto:debopurk0516@gmail.com">debopurk0516@gmail.com</a></p>
            <p className="contact-desc">Send me an email and I'll respond as soon as possible</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">📱</div>
            <h3>Phone</h3>
            <p className="contact-info"><a href="tel:+918011087770">+91 8011087770</a></p>
            <p className="contact-desc">Call or text me for collaboration opportunities</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <h3>Location</h3>
            <p className="contact-info">Silchar, Assam, India</p>
            <p className="contact-desc">ASTU / DEC. Open to remote opportunities and relocation.</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">🕐</div>
            <h3>Availability</h3>
            <p className="contact-info">Open for Research Internships</p>
            <p className="contact-desc">Mainly looking for Medical Image Analysis and Deep Learning research roles.</p>
          </div>
        </div>

        <div className="social-links-section">
          <h2>Professional Networks</h2>
          <div className="social-links">
            <a href="https://linkedin.com/in/debopriyo-purkayastha-917633306" target="_blank" rel="noopener noreferrer" className="social-link linkedin">
              <span>in</span>
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/Darketernaumbreon" target="_blank" rel="noopener noreferrer" className="social-link github">
              <span>⚙️</span>
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="contact-form-section">
          <h2>Send Me a Message</h2>
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                placeholder="Your Name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                placeholder="your.email@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                name="subject" 
                placeholder="Message Subject"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                name="message" 
                placeholder="Your message here..."
                rows="6"
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}
