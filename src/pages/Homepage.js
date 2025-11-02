import { Link } from 'react-router-dom';
import './Homepage.css';

function Homepage() {
  return (
    <div className="homepage">
      <header className="header">
        <h1 className="logo">ChatBot</h1>
        <nav className="nav">
          <Link to="/chat" className="nav-link">Start Chatting</Link>
        </nav>
      </header>

      <main className="main-content">
        <div className="hero-section">
          <div className="chatbot-icon">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="45" fill="url(#gradient)"/>
              <path d="M30 40 C30 35, 35 30, 40 30 L60 30 C65 30, 70 35, 70 40 L70 50 C70 55, 65 60, 60 60 L50 60 L45 65 L45 60 L40 60 C35 60, 30 55, 30 50 Z" fill="white" opacity="0.9"/>
              <circle cx="45" cy="45" r="4" fill="#667eea"/>
              <circle cx="55" cy="45" r="4" fill="#667eea"/>
              <path d="M40 55 Q50 60, 60 55" stroke="#667eea" strokeWidth="2" fill="none"/>
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#667eea"/>
                  <stop offset="100%" stopColor="#764ba2"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          
          <h2 className="hero-title">Welcome to ChatBot</h2>
          <p className="hero-subtitle">Your intelligent assistant is here to help. Start a conversation and get instant responses.</p>
          
          <Link to="/chat" className="cta-button">
            Start Chatting
          </Link>
        </div>

        <div className="features-section">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast Responses</h3>
            <p>Get instant answers to your questions</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🧠</div>
            <h3>Intelligent</h3>
            <p>Powered by advanced AI technology</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure</h3>
            <p>Your conversations are private and safe</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Homepage;

