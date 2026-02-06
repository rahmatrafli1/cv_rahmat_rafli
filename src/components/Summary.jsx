import React from "react";

const Summary = ({ summary }) => {
  return (
    <section className="cv-section">
      <h3>Ringkasan Profesional</h3>
      <p>{summary}</p>
    </section>
  );
};

export default Summary;
