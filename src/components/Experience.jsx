import React from "react";

const Experience = ({ experiences }) => {
  return (
    <section className="cv-section">
      <h3>Pengalaman Kerja</h3>
      {experiences.map((exp, index) => (
        <div key={index} className="experience-item">
          <div className="experience-header">
            <h4>{exp.position}</h4>
            <span className="date">{exp.period}</span>
          </div>
          <h5>{exp.company}</h5>
          <p className="location">{exp.location}</p>
          <ul>
            {exp.responsibilities.map((resp, idx) => (
              <li key={idx}>{resp}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

export default Experience;
