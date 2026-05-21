import React from "react";
import "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faReact, faDocker, faAndroid, faMicrosoft } from "@fortawesome/free-brands-svg-icons";
import { faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import Chip from "@mui/material/Chip";
import "../assets/styles/Expertise.scss";

const labelsFirst = ["React.js", "TypeScript", "JavaScript", "C#", "ASP.NET Core", "Java", "Spring Boot", "SQL", "PostgreSQL", "Postman"];

const labelsSecond = ["React Native", "Android Studio", "Google Play Store"];

const labelsThird = ["Git", "GitHub Actions", "Docker", "Azure", ".NET Aspire"];

function Expertise() {
  return (
    <div className="container" id="expertise">
      <div className="skills-container">
        <h1>Expertise</h1>
        <div className="skills-grid">
          <div className="skill">
            <FontAwesomeIcon icon={faLayerGroup} size="3x" />
            <h3>Full Stack Development</h3>
            <p>Experienced with full-stack applications using React for frontend, and ASP.NET Core or Java/Spring Boot for backend.</p>
            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>
              {labelsFirst.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>

          <div className="skill">
            <FontAwesomeIcon icon={faAndroid} size="3x" />
            <h3>Android Development</h3>
            <p>Developed Android applications using React Native and Android Studio, and successfully published them to the Google Play Store.</p>
            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>
              {labelsSecond.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>

          <div className="skill">
            <FontAwesomeIcon icon={faDocker} size="3x" />
            <h3>Cloud, DevOps & Automation</h3>
            <p>Worked with cloud and DevOps tools to streamline deployments and automate workflows, and manage containerized applications using technologies such as Azure, Github Actions, and Docker.</p>{" "}
            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>
              {labelsThird.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expertise;
