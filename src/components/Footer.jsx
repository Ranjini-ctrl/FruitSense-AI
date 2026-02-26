import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">🍎 FruitSense AI</div>
            <p>
              Empowering healthy living through AI-powered fruit recognition technology.
              Know your fruit, eat healthy, stay fresh.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              {['🌐', '📱', '🐦', '📸'].map((icon, i) => (
                <div
                  key={i}
                  style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.1)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', transition: 'background 0.2s',
                    fontSize: '1rem'
                  }}
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/" style={{ color: 'rgba(255,255,255,0.65)' }}>Home</Link></li>
              <li><Link to="/scan" style={{ color: 'rgba(255,255,255,0.65)' }}>Scan a Fruit</Link></li>
              <li><Link to="/fruits" style={{ color: 'rgba(255,255,255,0.65)' }}>Fruit Database</Link></li>
              <li><Link to="/about" style={{ color: 'rgba(255,255,255,0.65)' }}>About</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Fruits</h4>
            <ul>
              {['Apple', 'Mango', 'Banana', 'Strawberry', 'Kiwi', 'Avocado'].map(f => (
                <li key={f}>
                  <Link to="/fruits" style={{ color: 'rgba(255,255,255,0.65)' }}>{f}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Technology</h4>
            <ul>
              {['TensorFlow.js', 'MobileNetV2', 'React + Vite', 'Real-time AI', 'On-Device ML', 'Open Source'].map(t => (
                <li key={t}>
                  <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem' }}>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 FruitSense AI. All rights reserved.</span>
          <span>Made with 🍎 and AI for healthier living</span>
        </div>
      </div>
    </footer>
  );
}
