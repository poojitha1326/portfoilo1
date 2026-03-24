import React from "react";

const Projects = () => {
  return (
    <div className="project-section">
      <h2>My Projects</h2>

      <div className="project-card">
        <h3>Automation Testing Framework</h3>
        <p>Python + Selenium automation to reduce manual testing.</p>
      </div>

      <div className="project-card">
        <h3>IVI Testing</h3>
        <p>Infotainment testing, CAN protocol validation, log analysis.</p>
      </div>
    </div>
  );
};

export default Projects;