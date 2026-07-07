import React from "react";
import profile from "../assets/images/profile.jpg";

const About = () => {
  return (
    <section className="about" id="about">

      <div className="about-title">
        <h2>About Me</h2>
        <p>Get to know me better</p>
      </div>

      <div className="about-card">

        <div className="about-left">
          <div className="about-image">
            <img src={profile} alt="Antima" />
          </div>
        </div>

        <div className="about-right">

          <h3>Who am I?</h3>

          <p>
            Hello! I'm <span>Antima Yadav</span>, a B.Tech 3rd Year
            student specializing in Internet of Things (IoT). I enjoy
            designing modern and responsive websites using React,
            HTML, CSS and JavaScript.
          </p>

          <p>
            I am passionate about creating beautiful and user-friendly
            websites. My goal is to become a Frontend Developer and
            continuously improve my skills by building real-world
            projects.
          </p>

          <div className="about-info">

            <div className="info-box">
              <h4>Education</h4>
              <span>B.Tech (IoT)</span>
            </div>

            <div className="info-box">
              <h4>Experience</h4>
              <span>Frontend Projects</span>
            </div>

            <div className="info-box">
              <h4>Location</h4>
              <span>Lucknow, India</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;