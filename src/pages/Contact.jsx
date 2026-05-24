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
            <p className="contact-info">dummy.email@example.com</p>
            <p className="contact-desc">Send me an email and I'll respond as soon as possible</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">📱</div>
            <h3>Phone</h3>
            <p className="contact-info">+1 (555) 123-4567</p>
            <p className="contact-desc">Call or WhatsApp me during business hours</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <h3>Location</h3>
            <p className="contact-info">San Francisco, CA, USA</p>
            <p className="contact-desc">Based in San Francisco, open to remote work</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">🕐</div>
            <h3>Availability</h3>
            <p className="contact-info">Monday - Friday, 9 AM - 6 PM</p>
            <p className="contact-desc">Pacific Standard Time (PST)</p>
          </div>
        </div>

        <div className="social-links-section">
          <h2>Follow Me On Social Media</h2>
          <div className="social-links">
            <a href="https://www.facebook.com/dummy.profile" className="social-link facebook">
              <span>f</span>
              <span>Facebook</span>
            </a>
            <a href="https://www.instagram.com/dummy.profile" className="social-link instagram">
              <span>📷</span>
              <span>Instagram</span>
            </a>
            <a href="https://www.linkedin.com/in/dummy-profile" className="social-link linkedin">
              <span>in</span>
              <span>LinkedIn</span>
            </a>
            <a href="https://twitter.com/dummy_profile" className="social-link twitter">
              <span>𝕏</span>
              <span>Twitter</span>
            </a>
            <a href="https://github.com/dummy-profile" className="social-link github">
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
