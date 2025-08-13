// src/components/PMQuote.jsx
import styles from './PMQuote.module.css';

export default function PMQuote() {
  return (<>
    <section className={styles.quoteSection}>
      <div className={styles.imageContainer}>
        <img src="/pm.png" alt="PM Narendra Modi" className={styles.pmImage} />
      </div>
      <div className={styles.quoteContent}>
        <p className={styles.quote}>
          "Sabka Saath, Sabka Vikas, Sabka Vishwas, and Sabka Prayas – this is our path forward to build a new India."
        </p>
        <p className={styles.name}>Shri Narendra Modi</p>
        <p className={styles.designation}>Hon'ble Prime Minister of India</p>
      </div>
    </section>

   
    </>
  );
}
