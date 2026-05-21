import React from "react";
import mock01 from "../assets/images/mock01.png";
import mock02 from "../assets/images/mock02.png";
import mock03 from "../assets/images/mock03.png";
import sudoku from "../assets/images/sudoku.jpg";
import searchRecommender from "../assets/images/searchRecommender.jpg";
import chatPlatform from "../assets/images/ChatPlatform.jpg";
import seaTemperature from "../assets/images/seaTemperature.png";
import lopezFarmMap from "../assets/images/lopezFarmMap.png";
import pizzaParlor from "../assets/images/pizzaParlor.png";
import fairShare from "../assets/images/fairShare.png";
import "../assets/styles/Project.scss";

function Project() {
  return (
    <div className="projects-container" id="projects">
      <h1>Projects</h1>
      <div className="projects-grid">
        <div className="project">
          <a href="https://play.google.com/store/apps/details?id=com.thetwai.fairshare" target="_blank" rel="noreferrer">
            <img src={fairShare} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a href="https://play.google.com/store/apps/details?id=com.thetwai.fairshare" target="_blank" rel="noreferrer">
            <h2>Task Distributor: Fair Share </h2>
          </a>
          <p>An android app that automates task distribution using a smart algorithmn based on preference rating. Also supports syncing tasks to Google Calendar for easier management.</p>
        </div>
        <div className="project">
          <a href="https://itc-error505.github.io/frontend/" target="_blank" rel="noreferrer">
            <img src={pizzaParlor} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a href="https://itc-error505.github.io/frontend/" target="_blank" rel="noreferrer">
            <h2>Pizza Parlor Website</h2>
          </a>
          <p>A mobile web application that features 3 mini-games in a pizza-theme and won 2nd place award in the annual Information Technology contest from Cal Poly MISSA club.</p>
        </div>
        <div className="project">
          <a href="https://github.com/thetwai-dev/Chat-Platform" target="_blank" rel="noreferrer">
            <img src={chatPlatform} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a href="https://github.com/thetwai-dev/Chat-Platform" target="_blank" rel="noreferrer">
            <h2>Chat Platform</h2>
          </a>
          <p>A chat platform that allows users to communicate in real-time using sockets.</p>
        </div>
        <div className="project">
          <a href="https://cs2400-src-c2.github.io/src-project/" target="_blank" rel="noreferrer">
            <img src={lopezFarmMap} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a href="https://cs2400-src-c2.github.io/src-project/" target="_blank" rel="noreferrer">
            <h2>Lopez Farm Tour Map</h2>
          </a>
          <p>A tour map built for Lopez farm to help visitors navigate the property and learn about the different attractions using Google Maps API and supports live-time location tracking.</p>
        </div>
        <div className="project">
          <a href="https://github.com/thetwai-dev/Sudoku-In-MIPS" target="_blank" rel="noreferrer">
            <img src={sudoku} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a href="https://github.com/thetwai-dev/Sudoku-In-MIPS" target="_blank" rel="noreferrer">
            <h2>Sudoku in Assembly</h2>
          </a>
          <p>A simple sudoku game implemented in assembly language.</p>
        </div>
        <div className="project">
          <a href="https://github.com/devingineer/CS4250-Assignments" target="_blank" rel="noreferrer">
            <img src={searchRecommender} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a href="https://github.com/devingineer/CS4250-Assignments" target="_blank" rel="noreferrer">
            <h2>Search Recommendation System</h2>
          </a>
          <p>Built a search system that returns the most relevant results among pages collected from a web crawler. Includes different search algorithms and ranking methods and analysis on their performance.</p>
        </div>
        <div className="project">
          <a href="https://github.com/thetwai-dev/Ocean-Temperature-Analysis/tree/main" target="_blank" rel="noreferrer">
            <img src={seaTemperature} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a href="https://github.com/thetwai-dev/Ocean-Temperature-Analysis/tree/main" target="_blank" rel="noreferrer">
            <h2>Sea Temperature Prediction</h2>
          </a>
          <p>Predicts sea temperature based on different data on ocean conditions, and performs analysis using linear and polynomial regression.</p>
        </div>
      </div>
    </div>
  );
}

export default Project;
