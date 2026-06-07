import { useState } from 'react';
import './Home.css';

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Debopriyo Purkayastha</h1>
        <div className="profile-section">
          <div className="profile-image">
            <div className="avatar">
              <img src="/WhatsApp Image 2026-03-08 at 8.34.32 PM.jpeg" alt="Debopriyo Purkayastha" className="profile-photo" />
            </div>
          </div>
          <div className="bio-section">
            <h2>About Me</h2>
            <p>
              I am a B. Tech Computer Science student (4th Semester, ASTU, DEC) seeking a research internship in medical image analysis and deep learning. My primary research interests lie in domain adaptation and test-time normalization for multi-site MRI segmentation.
            </p>
            <p>
              I design and build production-ready full-stack systems featuring W3C Verifiable Credentials and real-time machine learning pipelines. Additionally, I am an Oracle Cloud Infrastructure Generative AI Certified Professional.
            </p>
            <p>
              I'm passionate about bridging the gap between cutting-edge deep learning research and reliable, production-ready software systems to solve critical real-world healthcare and agricultural challenges.
            </p>
          </div>
        </div>

        <div className="counter-section">
          <h3>Interactive Counter</h3>
          <div className="counter-display">
            <p>Counter Value: <span className="counter-value">{count}</span></p>
          </div>
          <div className="counter-buttons">
            <button 
              className="btn btn-success"
              onClick={() => setCount(count + 1)}
            >
              ➕ Increment
            </button>
            <button 
              className="btn btn-danger"
              onClick={() => setCount(count - 1)}
            >
              ➖ Decrement
            </button>
            <button 
              className="btn btn-warning"
              onClick={() => setCount(0)}
            >
              🔄 Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
