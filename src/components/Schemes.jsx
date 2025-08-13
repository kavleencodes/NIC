// src/components/SchemesVacanciesTenders.jsx

import React, { useState } from 'react';
import styles from './SchemesVacanciesTenders.module.css';

const data = {
  schemes: [
    {
      title: "Visvesvaraya PhD Scheme for Electronics & IT",
      description: "1000 Full Time PhD seats (support up to 5 years) in ESDM & IT/ITES.",
      link: "#"
    },
    {
      title: "Digital India Internship Scheme",
      description: "Technical internships for students under Digital India promotion.",
      link: "#"
    },
  ],
  vacancies: [
    {
      title: "Full Stack Developer – DIC",
      deadline: "20 August 2025",
      link: "#"
    },
    {
      title: "SeMT Positions – NeGD",
      deadline: "20 August 2025",
      link: "#"
    },
  ],
  tenders: [
    {
      title: "RFP: Augmentation of 8-inch Fab at SCL",
      dueDate: "01 April 2025",
      link: "#"
    },
    {
      title: "Tender Notice through GeM Portal – 23414",
      dueDate: "TBD",
      link: "#"
    },
  ]
};

export default function SchemesVacanciesTenders() {
  const [activeTab, setActiveTab] = useState('schemes');

  return (
    <section className={styles.section}>
      <div className={styles.tabs}>
        {['schemes', 'vacancies', 'tenders'].map((tab) => (
          <button
            key={tab}
            className={`${styles.tabButton} ${activeTab === tab ? styles.active : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        {data[activeTab].map((item, idx) => (
          <div className={styles.card} key={idx}>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            { item.description ? (
              <p className={styles.cardText}>{item.description}</p>
            ) : (
              <p className={styles.cardText}>Deadline: {item.deadline || item.dueDate}</p>
            )}
            <a href={item.link} className={styles.link}>Read More</a>
          </div>
        ))}
      </div>
    </section>
  );
}
