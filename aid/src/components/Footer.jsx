import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="custom-footer">
      <div className="footer-container">
        
        {/* Column 1: Brand & About */}
        <div className="footer-col brand-col">
          <h2 className="footer-logo">PW Dyslexia Aid</h2>
          <p className="footer-description">
            PW Dyslexia Aid is dedicated to empowering dyslexic learners by providing accessible reading tools, personalized study environments, and interactive text-to-speech features. We believe every mind learns differently, and we are here to support your unique educational journey.
          </p>
          <div className="social-icons">
            <a href="#facebook">f</a>
            <a href="#twitter">🐦</a>
            <a href="#linkedin">in</a>
            <a href="#instagram">📸</a>
            <a href="#youtube">▶</a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#classroom">Classroom Hub</a></li>
            <li><a href="#reader">Dyslexia Reader</a></li>
            <li><a href="#accessibility">Accessibility Guide</a></li>
            <li><a href="#support">Support & FAQ</a></li>
            <li><a href="#educators">For Educators</a></li>
            <li><a href="#parents" className="highlight-link">Parent Resources</a></li>
          </ul>
        </div>

        {/* Column 3: Key Features (Replaced Popular Courses) */}
        <div className="footer-col">
          <h3 className="footer-heading">Key Features</h3>
          <ul className="footer-links">
            <li><a href="#tts">Text-to-Speech Engine</a></li>
            <li><a href="#fonts">Dyslexia-Friendly Fonts</a></li>
            <li><a href="#spacing">Custom Reading Spacing</a></li>
            <li><a href="#assignments">Classroom Assignments</a></li>
            <li><a href="#progress">Progress Tracking</a></li>
          </ul>
        </div>

        {/* Column 4: Contact Info (App buttons removed) */}
        <div className="footer-col contact-col">
          <h3 className="footer-heading">Contact Info</h3>
          <ul className="contact-info">
            <li><span className="contact-icon">📞</span> +91 98348 87259</li>
            <li><span className="contact-icon">✉️</span> info@pwdyslexia.in</li>
            <li><span className="contact-icon">💬</span> WhatsApp us <span className="online-dot"></span></li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;