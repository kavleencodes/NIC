// src/components/Hero.jsx
import { useEffect, useState } from 'react';
import styles from './Hero.module.css';

const images = [
  '/hero1.png',
  '/hero2.png',
  
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  // Auto-change image every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.heroSection}>
      <div className={styles.imageContainer}>
        <img
          src={images[currentImage]}
          alt={`Banner ${currentImage + 1}`}
          className={styles.heroImage}
        />
      </div>

      <div className={styles.textContainer}>
        <h2>Empowering India through Digital Transformation</h2>
        <p>
          The Ministry of Electronics and Information Technology (MeitY) is
          committed to building a digitally empowered society and knowledge economy.
        </p>
        <button className={styles.ctaButton}>Read More</button>
      </div>
    </section>

    
  );
}
