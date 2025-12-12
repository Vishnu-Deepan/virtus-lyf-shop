// src/components/VWTribute.jsx
import React from "react";

const VWTribute = () => {
  const milestones = [
    {
      year: "2022",
      title: "Virtus Launch",
      description: "Volkswagen introduced the Virtus, combining German engineering with Indian sensibilities."
    },
    {
      year: "2023",
      title: "GT Line Introduction",
      description: "The sporty GT variant launched, featuring enhanced performance and styling."
    },
    {
      year: "2024",
      title: "Community Growth",
      description: "Virtus Lyf community reached 5000+ members across India."
    }
  ];

  const philosophy = [
    {
      icon: "🔧",
      title: "Engineering Excellence",
      description: "Precision German engineering meets Indian road conditions, creating the perfect balance."
    },
    {
      icon: "🎨",
      title: "Design Philosophy",
      description: "Clean lines, sporty aesthetics, and premium finishes define the Virtus DNA."
    },
    {
      icon: "⚡",
      title: "Performance Heritage",
      description: "Built on Volkswagen's racing legacy, delivering power and efficiency."
    }
  ];

  return (
    <section className="vw-tribute-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="bold-title section-title">Virtus Heritage</h2>
          <p className="section-subtitle">
            Celebrating the legacy and engineering excellence of Volkswagen Virtus
          </p>
        </div>

        <div className="tribute-content">
          <div className="tribute-intro">
            <h3>The Virtus Story</h3>
            <p>
              The Volkswagen Virtus represents the perfect fusion of German engineering precision 
              and Indian automotive needs. Born from Volkswagen's commitment to excellence, the 
              Virtus has become a symbol of performance, style, and reliability for thousands of 
              enthusiasts across India.
            </p>
            <p>
              From its sleek design to its powerful engine options, every aspect of the Virtus 
              reflects Volkswagen's heritage of innovation and quality. The GT line, in particular, 
              showcases the brand's sporty DNA, offering enthusiasts a platform for personalization 
              and performance enhancement.
            </p>
          </div>

          <div className="milestones-section">
            <h3>Key Milestones</h3>
            <div className="milestones-timeline">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="milestone-item">
                  <div className="milestone-year">{milestone.year}</div>
                  <div className="milestone-content">
                    <h4>{milestone.title}</h4>
                    <p>{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="philosophy-section">
            <h3>Volkswagen Philosophy</h3>
            <div className="philosophy-grid">
              {philosophy.map((item, idx) => (
                <div key={idx} className="philosophy-card">
                  <div className="philosophy-icon">{item.icon}</div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VWTribute;

