import { useState } from 'react';
import './Home.css';

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to My Portfolio</h1>
        <div className="profile-section">
          <div className="profile-image">
            <div className="avatar">
              <img src="C:\Users\Ayan\Desktop\FSAD\fronted\public\WhatsApp Image 2026-03-08 at 8.34.32 PM.jpeg" alt="Profile image" className="profile-photo" />
            </div>
          </div>
          <div className="bio-section">
            <h2>About Me</h2>
            <p>
              Hello! I'm a passionate full-stack web developer with expertise in React, Node.js, and modern web technologies. 
              I love creating beautiful, responsive, and user-friendly applications that solve real-world problems.
            </p>
            <p>
              With a strong foundation in both frontend and backend development, I'm committed to writing clean, maintainable code 
              and delivering high-quality projects that exceed expectations.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying outdoor activities.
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
