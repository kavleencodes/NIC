// src/components/MinistryOrgs.jsx
import React from 'react';
import styles from './MinistryOrgs.module.css';

const categories = [
  {
    title: 'Attached Offices',
    items: ['National Informatics Centre (NIC)', 'STQC Directorate'],
  },
  {
    title: 'Statutory Bodies',
    items: ['Controller of Certifying Authorities (CCA)', 'CERT-In'],
  },
  {
    title: 'Autonomous Bodies',
    items: ['C-DAC', 'SAMEER', 'NIELIT', 'C-MET', 'ERNET', 'ESC'],
  },
  {
    title: 'Section-25 Companies',
    items: ['Media Lab Asia', 'NICSI', 'NIXI'],
  },
];

export default function MinistryOrgs() {
  return (
    <section className={styles.ministrySection}>
      <div className={styles.container}>
        <h2 className={styles.heading}>
          Organizations under MeitY Ministry
        </h2>
        <div className={styles.grid}>
          {categories.map((cat, idx) => (
            <div className={styles.card} key={idx}>
              <h3 className={styles.cardTitle}>{cat.title}</h3>
              <ul className={styles.itemList}>
                {cat.items.map((item, i) => (
                  <li key={i} className={styles.item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
