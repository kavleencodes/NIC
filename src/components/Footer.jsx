// src/components/Footer.jsx
import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.column}>
          <h4>Digital India</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Initiatives</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4>Useful Links</h4>
          <ul>
            <li><a href="#">Events</a></li>
            <li><a href="#">Press Release</a></li>
            <li><a href="#">Videos</a></li>
            <li><a href="#">Digiपहल</a></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4>Help & Support</h4>
          <ul>
            <li><a href="#">Right to Information</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4>Contact Us</h4>
          <address>
            NeGD, Ministry of Electronics & Information Technology (MeitY)<br />
            4th Floor, 6, CGO Complex, Electronics Niketan, Lodhi Road<br />
            New Delhi - 110003, INDIA<br />
            Email: <a href="mailto:webmaster@digitalindia.gov.in">webmaster@digitalindia.gov.in</a>
          </address>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.copy}>
          © 2024 - Copyright Ministry of Electronics & IT, Government of India. All rights reserved.
        </div>
        <div className={styles.links}>
          <a href="#">Terms and Conditions</a>
          <a href="#">Feedback</a>
        </div>
      </div>

      <div className={styles.accessibility}>
        <span>Accessibility:</span>
        <button>Text To Speech</button>
        <button>Bigger Text</button>
        <button>Smaller Text</button>
        <button>Line Height</button>
        <button>Highlight Links</button>
        <button>Dyslexia Friendly</button>
        <button>Hide Images</button>
        <button>Cursor</button>
        <button>Light-Dark</button>
        <button>Invert Colors</button>
        <button>Reset All Settings</button>
      </div>
    </footer>
  );
}
