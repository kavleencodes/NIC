

import React from "react";
import "./initiatives.module.css"

const initiatives = [
  {
    title: "Digital Locker",
    description: "Access your documents anytime, anywhere securely.",
    icon: "/assets/digilocker.svg",
  },
  {
    title: "UMANG",
    description: "Unified platform for Government services on mobile.",
    icon: "/assets/umang.svg",
  },
  {
    title: "Aadhaar",
    description: "A unique identity for every Indian resident.",
    icon: "/assets/aadhaar.svg",
  },
  {
    title: "BharatNet",
    description: "Connecting rural India with high-speed internet.",
    icon: "/assets/bharatnet.svg",
  },
];

const DigitalIndiaInitiatives = () => {
  return (
    <section className="initiatives-section">
      <div className="container">
        <h2 className="initiatives-heading">Digital India Initiatives</h2>
        <div className="initiatives-grid">
          {initiatives.map((item, index) => (
            <div className="initiative-card" key={index}>
              <img src={item.icon} alt={item.title} className="initiative-icon" />
              <h3 className="initiative-title">{item.title}</h3>
              <p className="initiative-description">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DigitalIndiaInitiatives;
