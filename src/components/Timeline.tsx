import React from "react";
import "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import "../assets/styles/Timeline.scss";

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Timeline</h1>
        <VerticalTimeline>
          <VerticalTimelineElement className="vertical-timeline-element--work" date="Sept 2025 - Dec 2025" iconStyle={{ background: "#5000ca", color: "rgb(39, 40, 34)" }} icon={<FontAwesomeIcon icon={faBriefcase} />}>
            <h3 className="vertical-timeline-element-title">Mobile Developer Intern</h3>
            <h4 className="vertical-timeline-element-subtitle">Frigate Global</h4>
            <p>Mobile app development with a Fintech startup</p>
          </VerticalTimelineElement>

          <VerticalTimelineElement className="vertical-timeline-element--work" date="Jan 2025 - Aug 2025" iconStyle={{ background: "#5000ca", color: "rgb(39, 40, 34)" }} icon={<FontAwesomeIcon icon={faBriefcase} />}>
            <h3 className="vertical-timeline-element-title">Undergraduate Research - Custom Database Design</h3>
            <h4 className="vertical-timeline-element-subtitle">California Polytechnic State University, Pomona</h4>
            <p>Research on database design and published a custom in-memory database</p>
          </VerticalTimelineElement>

          <VerticalTimelineElement className="vertical-timeline-element--work" date="Aug 2023 - Current" iconStyle={{ background: "#5000ca", color: "rgb(39, 40, 34)" }} icon={<FontAwesomeIcon icon={faBriefcase} />}>
            <h3 className="vertical-timeline-element-title">Bachelor of Science in Computer Science</h3>
            <h4 className="vertical-timeline-element-subtitle">California Polytechnic State University, Pomona — Pomona, CA</h4>
            <p>An upcoming senior in Computer Science</p>
          </VerticalTimelineElement>
   
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
