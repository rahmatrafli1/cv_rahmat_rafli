import React from "react";
import "./assets/css/App.css";
import Header from "./components/Header";
import Summary from "./components/Summary";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Languages from "./components/Languages";
import PrintButton from "./components/PrintButton";
import cvData from "./data/cvData";

function App() {
  return (
    <div className="cv-container">
      <PrintButton />
      <Header data={cvData.header} />
      <main className="cv-main">
        <Summary summary={cvData.summary} />
        <Experience experiences={cvData.experience} />
        <Education education={cvData.education} />
        <Skills skills={cvData.skills} />
        <Projects projects={cvData.projects} />
        <Languages languages={cvData.languages} />
      </main>
    </div>
  );
}

export default App;
