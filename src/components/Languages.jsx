import React from "react";

const Languages = ({ languages }) => {
  return (
    <section className="cv-section">
      <h3>Bahasa</h3>
      <div className="languages-container">
        {languages.map((lang, index) => (
          <div key={index} className="language-item">
            <span className="language-name">{lang.name}</span>
            <span className="language-level">{lang.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Languages;
