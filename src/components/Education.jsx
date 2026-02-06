import React from "react";

const Education = ({ education }) => {
  return (
    <section className="cv-section">
      <h3>Pendidikan</h3>
      {education.map((edu, index) => (
        <div key={index} className="education-item">
          <div className="education-header">
            <h4>{edu.degree}</h4>
            <span className="date">{edu.period}</span>
          </div>
          <h5>{edu.institution}</h5>
          <p className="location">{edu.location}</p>
          {edu.gpa && <p className="gpa">IPK: {edu.gpa}</p>}
        </div>
      ))}
    </section>
  );
};

export default Education;
