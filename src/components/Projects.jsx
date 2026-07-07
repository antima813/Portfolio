import React from "react";

import portfolio from "../assets/images/portfolio.jpeg";
import srmcem from "../assets/images/srmcem.jpeg";
import techfest from "../assets/images/techfest.jpeg";

import { FaUserCircle, FaUniversity, FaCalendarAlt } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const Projects = () => {
  return (
    <section className="projects" id="projects">

      <div className="projects-heading">
        <h2>My Projects</h2>
        <p>Some of my recent work</p>
      </div>

      <div className="projects-grid">

        {/* Portfolio */}

        <div className="project-card">

          <img src={portfolio} alt="Portfolio"/>

          <div className="project-content">

            <div className="project-title">

              <div className="icon-circle">
                <FaUserCircle/>
              </div>

              <div>
                <h3>Personal Portfolio</h3>

                <p>
                  Responsive portfolio website developed using React.js with
                  modern UI design and smooth animations.
                </p>
              </div>

            </div>

            <div className="tech-stack">
              <span>React</span>
              <span>CSS</span>
              <span>Vite</span>
            </div>

            <button>
              <FiExternalLink/>
              View Project
            </button>

          </div>

        </div>

        {/* SRMCEM */}

        <div className="project-card">

          <img src={srmcem} alt="SRMCEM"/>

          <div className="project-content">

            <div className="project-title">

              <div className="icon-circle">
                <FaUniversity/>
              </div>

              <div>
                <h3>SRMCEM Website</h3>

                <p>
                  Official website of Shri Ramswaroop Memorial College of
                  Engineering & Management, Lucknow.
                </p>
              </div>

            </div>

            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>

            <button>
              <FiExternalLink/>
              View Project
            </button>

          </div>

        </div>

        {/* TechFest */}

        <div className="project-card">

          <img src={techfest} alt="TechFest"/>

          <div className="project-content">

            <div className="project-title">

              <div className="icon-circle">
                <FaCalendarAlt/>
              </div>

              <div>
                <h3>TechFest Registration</h3>

                <p>
                  Event Registration website with gallery, registration form
                  and event schedule.
                </p>
              </div>

            </div>

            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>

            <button>
              <FiExternalLink/>
              View Project
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Projects;