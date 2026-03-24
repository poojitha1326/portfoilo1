import React, { useState } from "react";
import Projects from "../components/Project";
import Skills from "../components/skills";
import Contact from "../components/contacts";

const About = () => {

  const [activeSection, setActiveSection] = useState("");

  const changeTheme = () => {
    document.body.classList.toggle("light-mode");
  };

  return (
    <div className="about-container">
      <h1>About Me</h1>
      <div className="divider"></div>

      <p>
        I have around <span className="highlight">1 year of hands-on experience</span> in Python scripting.
      </p>

      {/* Buttons */}
      <div className="button-group">
        <button onClick={() => setActiveSection("projects")}>
          My Projects
        </button>

        <button onClick={() => setActiveSection("skills")}>
          My Skills
        </button>

        <button onClick={() => setActiveSection("contact")}>
          Contact
        </button>

        <button onClick={changeTheme}>
          Change Theme
        </button>
      </div>

      {/* Show ONLY one section */}
      {activeSection === "projects" && <Projects />}
      {activeSection === "skills" && <Skills />}
      {activeSection === "contact" && <Contact />}

    </div>
  );
};

export default About;