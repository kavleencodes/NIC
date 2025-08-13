// src/components/Header.jsx
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.govLogo}>
          <img src="/Screenshot from 2025-07-31 14-44-14.png" alt="India Emblem" className={styles.image}/>
          <div className={styles.ministryText}>
            <h1>Ministry of Electronics and Information Technology</h1>
            <p>Government of India</p>
          </div>
        </div>
        <div className={styles.languageToggle}>
          <button>English</button>
          <button>हिंदी</button>
        </div>
      </div>

      <nav className={styles.mainNav}>
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Divisions</li>
          <li>Digital India</li>
          <li>Media</li>
          <li>RTI</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}
