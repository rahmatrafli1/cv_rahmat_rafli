import React from "react";

const Skills = ({ skills }) => {
  return (
    <section className="cv-section">
      <h3>Keahlian</h3>
      <div className="skills-container">
        {Object.entries(skills).map(([category, items], index) => (
          <div key={index} className="skill-category">
            <h4>{category}</h4>
            <div className="skill-items">
              {items.map((skill, idx) => (
                <span key={idx} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
