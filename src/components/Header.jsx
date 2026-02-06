import React from "react";

const Header = ({ data }) => {
  return (
    <header className="cv-header">
      <div className="header-content">
        <div className="profile-photo">
          <img
            src={data.profilePhoto || "https://placehold.co/60x60"}
            alt={data.name}
          />
        </div>
        <h1>{data.name}</h1>
        <h2>{data.title}</h2>
        <div className="contact-info">
          <span>📧 {data.email}</span>
          <span>📱 {data.phone}</span>
          <span>📍 {data.location}</span>
          <span>
            💼{" "}
            <a href={data.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </span>
          <span>
            🌐{" "}
            <a href={data.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
