import React from "react";

const Projects = ({ projects }) => {
  return (
    <section className="cv-section">
      <h3>Proyek</h3>
      {projects.map((project, index) => (
        <div key={index} className="project-item">
          <div className="project-header">
            <h4>{project.name}</h4>
          </div>
          <p className="project-description">{project.description}</p>
          <div className="project-tech">
            <strong>Technologies:</strong> {project.technologies.join(", ")}
          </div>
          {project.features && (
            <ul>
              {project.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
};

export default Projects;
