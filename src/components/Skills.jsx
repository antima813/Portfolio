import React from "react";

const Skills = () => {
  return (
    <section className="skills" id="skills">

      <div className="skills-heading">
        <h2>My Skills</h2>
        <p>Technologies I use</p>
      </div>

      <div className="skill-box">

        <div className="skill">
          <div className="skill-title">
            <span>HTML</span>
            <span>95%</span>
          </div>
          <div className="progress">
            <div className="progress-bar html"></div>
          </div>
        </div>

        <div className="skill">
          <div className="skill-title">
            <span>CSS</span>
            <span>90%</span>
          </div>
          <div className="progress">
            <div className="progress-bar css"></div>
          </div>
        </div>

        <div className="skill">
          <div className="skill-title">
            <span>JavaScript</span>
            <span>80%</span>
          </div>
          <div className="progress">
            <div className="progress-bar js"></div>
          </div>
        </div>

        <div className="skill">
          <div className="skill-title">
            <span>React JS</span>
            <span>75%</span>
          </div>
          <div className="progress">
            <div className="progress-bar react"></div>
          </div>
        </div>

        <div className="skill">
          <div className="skill-title">
            <span>Java</span>
            <span>70%</span>
          </div>
          <div className="progress">
            <div className="progress-bar java"></div>
          </div>
        </div>

        <div className="skill">
          <div className="skill-title">
            <span>Git & GitHub</span>
            <span>85%</span>
          </div>
          <div className="progress">
            <div className="progress-bar git"></div>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Skills;